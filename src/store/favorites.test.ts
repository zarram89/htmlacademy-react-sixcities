import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { configureStore } from '@reduxjs/toolkit';
import { createMemoryHistory } from 'history';

import { ApiRoute, AuthorizationStatus, StoreSlice } from '../const';
import { demoOffers } from '../demo/fixtures';
import { Token } from '../utils';
import { fetchFavoriteOffers, fetchNearbyOffers, fetchOffer, fetchOffers, loginUser, logoutUser, postFavorite } from './action';
import { rootReducer } from './root-reducer';

const first = demoOffers[0];
const second = demoOffers[1];
const savedFirst = { ...first, isFavorite: true };
const savedSecond = { ...second, isFavorite: true };
const credentials = (name: string) => ({ email: `${name}@example.test`, password: 'fixture1' });

const deferredReply = () => {
  let send!: (response: [number, unknown?]) => void;
  const response = new Promise<[number, unknown?]>((resolve) => { send = resolve; });

  return { response, send };
};

function fixtureStore() {
  const api = axios.create();
  const server = new MockAdapter(api);
  const history = createMemoryHistory();
  const store = configureStore({
    reducer: rootReducer,
    middleware: (defaults) => defaults({ thunk: { extraArgument: { api, history } } }),
  });

  server.onPost(ApiRoute.Login).reply(200, { token: 'fixture-session' });
  server.onDelete(ApiRoute.Logout).reply(204);
  server.onGet(ApiRoute.Favorite).reply(200, []);
  server.onGet(ApiRoute.Offers).reply(200, [first, second]);
  server.onGet(`${ApiRoute.Offers}/${first.id}`).reply(200, first);
  server.onGet(`${ApiRoute.Offers}/${first.id}/nearby`).reply(200, [first, second]);

  const data = () => store.getState()[StoreSlice.SiteData];
  const flags = () => ({
    catalog: data().offers.filter(({ isFavorite }) => isFavorite).map(({ id }) => id),
    property: data().offer?.isFavorite,
    nearby: data().nearbyOffers.filter(({ isFavorite }) => isFavorite).map(({ id }) => id),
    favorites: data().favoriteOffers.map(({ id }) => id),
  });
  const openOffer = async () => {
    await Promise.all([
      store.dispatch(fetchOffers()),
      store.dispatch(fetchOffer(first.id)),
      store.dispatch(fetchNearbyOffers(first.id)),
    ]);
  };

  return { store, server, openOffer, flags };
}

describe('Favorite requests and authentication', () => {
  afterEach(() => Token.drop());

  it('clears favorite flags across all views on sign-out', async () => {
    const { store, server, openOffer, flags } = fixtureStore();
    await store.dispatch(loginUser(credentials('first')));
    await openOffer();
    server.onPost(`/favorite/${first.id}/1`).reply(200, savedFirst);
    await store.dispatch(postFavorite({ id: first.id, status: 1 }));
    expect(flags()).toEqual({ catalog: [first.id], property: true, nearby: [first.id], favorites: [first.id] });

    await store.dispatch(logoutUser());

    expect(flags()).toEqual({ catalog: [], property: false, nearby: [], favorites: [] });
  });

  it('uses the new account snapshot in all views even when a catalog response carries old flags', async () => {
    const { store, server, openOffer, flags } = fixtureStore();
    await store.dispatch(loginUser(credentials('first')));
    await openOffer();
    server.onPost(`/favorite/${first.id}/1`).reply(200, savedFirst);
    await store.dispatch(postFavorite({ id: first.id, status: 1 }));
    await store.dispatch(logoutUser());
    const oldCatalog = deferredReply();
    server.onGet(ApiRoute.Offers).reply(() => oldCatalog.response);
    const pendingCatalog = store.dispatch(fetchOffers());

    server.onGet(ApiRoute.Favorite).reply(200, [savedSecond]);
    await store.dispatch(loginUser(credentials('second')));
    await store.dispatch(fetchFavoriteOffers());
    oldCatalog.send([200, [savedFirst, second]]);
    await pendingCatalog;

    expect(flags()).toEqual({ catalog: [second.id], property: false, nearby: [second.id], favorites: [second.id] });
  });

  it.each(['signed out', 'signed in again'])('ignores a delayed save from the previous session when %s', async (session) => {
    const { store, server, openOffer, flags } = fixtureStore();
    await store.dispatch(loginUser(credentials('first')));
    await openOffer();
    const delayedSave = deferredReply();
    server.onPost(`/favorite/${first.id}/1`).reply(() => delayedSave.response);
    const pendingSave = store.dispatch(postFavorite({ id: first.id, status: 1 }));

    await store.dispatch(logoutUser());
    expect(store.getState()[StoreSlice.UserProcess].authorizationStatus).toBe(AuthorizationStatus.NoAuth);
    if (session === 'signed in again') {
      await store.dispatch(loginUser(credentials('second')));
      await store.dispatch(fetchFavoriteOffers());
    }
    delayedSave.send([200, savedFirst]);
    await pendingSave;

    expect(flags()).toEqual({ catalog: [], property: false, nearby: [], favorites: [] });
  });

  it('lets the latest list request win when list responses arrive out of order', async () => {
    const { store, server, flags } = fixtureStore();
    await store.dispatch(loginUser(credentials('first')));
    const old = deferredReply();
    server.onGet(ApiRoute.Favorite).replyOnce(() => old.response);
    const stale = store.dispatch(fetchFavoriteOffers());
    server.onGet(ApiRoute.Favorite).reply(200, [savedSecond]);
    await store.dispatch(fetchFavoriteOffers());
    old.send([200, [savedFirst]]);
    await stale;

    expect(flags().favorites).toEqual([second.id]);
  });

  it('does not replace a completed save with an older in-flight list snapshot', async () => {
    const { store, server, openOffer, flags } = fixtureStore();
    await store.dispatch(loginUser(credentials('first')));
    await openOffer();
    const old = deferredReply();
    server.onGet(ApiRoute.Favorite).reply(() => old.response);
    const loading = store.dispatch(fetchFavoriteOffers());
    server.onPost(`/favorite/${first.id}/1`).reply(200, savedFirst);
    await store.dispatch(postFavorite({ id: first.id, status: 1 }));
    old.send([200, [savedSecond]]);
    await loading;

    expect(flags()).toEqual({ catalog: [first.id, second.id], property: true, nearby: [first.id, second.id], favorites: [second.id, first.id] });
  });

  it('does not restore a removed offer from an older in-flight list snapshot', async () => {
    const { store, server, openOffer, flags } = fixtureStore();
    await store.dispatch(loginUser(credentials('first')));
    server.onGet(ApiRoute.Favorite).reply(200, [savedFirst]);
    await store.dispatch(fetchFavoriteOffers());
    await openOffer();
    const old = deferredReply();
    server.onGet(ApiRoute.Favorite).reply(() => old.response);
    const loading = store.dispatch(fetchFavoriteOffers());
    server.onPost(`/favorite/${first.id}/0`).reply(200, first);
    await store.dispatch(postFavorite({ id: first.id, status: 0 }));
    old.send([200, [savedFirst]]);
    await loading;

    expect(flags()).toEqual({ catalog: [], property: false, nearby: [], favorites: [] });
  });

  it('allows parallel writes for different offers and blocks concurrent writes for the same offer', async () => {
    const { store, server, flags } = fixtureStore();
    await store.dispatch(loginUser(credentials('first')));
    const delayed = deferredReply();
    server.onPost(`/favorite/${first.id}/1`).reply(() => delayed.response);
    server.onPost(`/favorite/${first.id}/0`).reply(200, first);
    server.onPost(`/favorite/${second.id}/1`).reply(200, savedSecond);

    const firstWrite = store.dispatch(postFavorite({ id: first.id, status: 1 }));
    const competingWrite = store.dispatch(postFavorite({ id: first.id, status: 0 }));
    await store.dispatch(postFavorite({ id: second.id, status: 1 }));
    await competingWrite;
    delayed.send([200, savedFirst]);
    await firstWrite;

    expect(server.history.post.map(({ url }) => url)).not.toContain(`/favorite/${first.id}/0`);
    expect(flags().favorites).toEqual([second.id, first.id]);
    await store.dispatch(postFavorite({ id: first.id, status: 0 }));
    expect(flags().favorites).toEqual([second.id]);
  });

  it('unlocks the bookmark when the write fails so the action can be retried', async () => {
    const { store, server, flags } = fixtureStore();
    await store.dispatch(loginUser(credentials('first')));
    const url = `/favorite/${first.id}/1`;
    server.onPost(url).replyOnce(500);
    server.onPost(url).reply(200, savedFirst);
    const save = { id: first.id, status: 1 } as const;

    await expect(store.dispatch(postFavorite(save))).resolves.toMatchObject({ type: postFavorite.rejected.type });
    expect(flags().favorites).toEqual([]);
    await expect(store.dispatch(postFavorite(save))).resolves.toMatchObject({ type: postFavorite.fulfilled.type });
    expect(flags().favorites).toEqual([first.id]);
  });
});
