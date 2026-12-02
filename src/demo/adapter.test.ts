import axios from 'axios';
import { configureStore } from '@reduxjs/toolkit';
import { createMemoryHistory } from 'history';

import { createAPI } from '../api';
import { ApiRoute, HttpCode, MAX_COMMENT_LENGTH, MIN_COMMENT_LENGTH, STARS_COUNT, StoreSlice } from '../const';
import { fetchFavoriteOffers, fetchOffers, fetchUserStatus, loginUser, logoutUser, postFavorite } from '../store/action';
import { rootReducer } from '../store/root-reducer';
import type { Comment, Offer, User } from '../types/types';
import { Token } from '../utils';
import { createDemoAdapter } from './adapter';
import { demoGuest, demoOffers } from './fixtures';

jest.mock('../data-mode', () => ({ isDemoMode: true }));

const http = () => axios.create({ adapter: createDemoAdapter() });
const [first, second] = demoOffers;
const offerUrl = `${ApiRoute.Offers}/${first.id}`;
const reviewUrl = `${ApiRoute.Comments}/${first.id}`;
const otherReviewsUrl = `${ApiRoute.Comments}/${second.id}`;
const addUrl = `${ApiRoute.Favorite}/${first.id}/1`;
const removeUrl = `${ApiRoute.Favorite}/${first.id}/0`;
const login = { email: demoGuest.email, password: '' };
const review = { comment: 'a'.repeat(MIN_COMMENT_LENGTH), rating: STARS_COUNT };
const status = (code: number) => ({ isAxiosError: true, response: { status: code } });

describe('createDemoAdapter', () => {
  it('serves the catalog and its individual offers through Axios', async () => {
    const api = http();
    const catalog = await api.get<Offer[]>(ApiRoute.Offers);
    const detail = await api.get<Offer>(offerUrl);

    expect(catalog.status).toBe(200);
    expect(catalog.data).toEqual(demoOffers);
    expect(detail.data).toEqual(first);
  });

  it('returns an Axios-compatible 404 for an unknown offer', async () => {
    await expect(http().get(`${ApiRoute.Offers}/999`)).rejects.toMatchObject(status(HttpCode.NotFound));
  });

  it('signs in the demo guest and clears the session on logout', async () => {
    const api = http();

    await expect(api.get(ApiRoute.Login)).rejects.toMatchObject(status(HttpCode.NoAuth));
    await expect(api.post(ApiRoute.Login, login)).resolves.toMatchObject({ status: 200, data: demoGuest });
    await expect(api.get<User>(ApiRoute.Login)).resolves.toMatchObject({ data: demoGuest });
    await expect(api.delete(ApiRoute.Logout)).resolves.toMatchObject({ status: 204 });
    await expect(api.get(ApiRoute.Login)).rejects.toMatchObject(status(HttpCode.NoAuth));
  });

  it('rejects reading favorites or writing as a visitor while allowing public reviews', async () => {
    const api = http();

    await expect(api.get(ApiRoute.Favorite)).rejects.toMatchObject(status(HttpCode.NoAuth));
    await expect(api.post(addUrl)).rejects.toMatchObject(status(HttpCode.NoAuth));
    await expect(api.post(removeUrl)).rejects.toMatchObject(status(HttpCode.NoAuth));
    await expect(api.post(reviewUrl, review)).rejects.toMatchObject(status(HttpCode.NoAuth));
    await expect(api.get(reviewUrl)).resolves.toMatchObject({ status: 200 });
  });

  it('adds and removes an offer and preserves the guest favorites through re-login', async () => {
    const api = http();
    await api.post(ApiRoute.Login, login);
    await expect(api.post(addUrl)).resolves.toMatchObject({ data: { id: first.id, isFavorite: true } });
    await expect(api.get<Offer[]>(ApiRoute.Favorite)).resolves.toMatchObject({ data: [{ id: first.id, isFavorite: true }] });
    await expect(api.get(offerUrl)).resolves.toMatchObject({ data: { isFavorite: true } });

    await api.delete(ApiRoute.Logout);
    await api.post(ApiRoute.Login, login);
    await expect(api.get<Offer[]>(ApiRoute.Favorite)).resolves.toMatchObject({ data: [{ id: first.id }] });
    await expect(api.post(removeUrl)).resolves.toMatchObject({ data: { id: first.id, isFavorite: false } });
    await expect(api.get(ApiRoute.Favorite)).resolves.toMatchObject({ data: [] });
    await expect(api.get(offerUrl)).resolves.toMatchObject({ data: { isFavorite: false } });
  });

  it.each([
    ['short comment', { ...review, comment: 'a'.repeat(MIN_COMMENT_LENGTH - 1) }],
    ['long comment', { ...review, comment: 'a'.repeat(MAX_COMMENT_LENGTH + 1) }],
    ['missing rating', { comment: review.comment }],
    ['zero rating', { ...review, rating: 0 }],
    ['high rating', { ...review, rating: STARS_COUNT + 1 }],
    ['fractional rating', { ...review, rating: 2.5 }],
  ])('rejects a review with %s without changing the review list', async (_, invalid) => {
    const api = http();
    await api.post(ApiRoute.Login, login);
    const before = await api.get<Comment[]>(reviewUrl);

    await expect(api.post(reviewUrl, invalid)).rejects.toMatchObject(status(400));
    await expect(api.get<Comment[]>(reviewUrl)).resolves.toMatchObject({ data: before.data });
  });

  it('accepts boundary values and keeps reviews on their own offers', async () => {
    const api = http();
    await api.post(ApiRoute.Login, login);
    const longReview = { comment: 'b'.repeat(MAX_COMMENT_LENGTH), rating: 1 };
    const firstBefore = await api.get<Comment[]>(reviewUrl);

    await api.post(reviewUrl, review);
    await api.post(otherReviewsUrl, longReview);
    const firstAfter = await api.get<Comment[]>(reviewUrl);
    const secondAfter = await api.get<Comment[]>(otherReviewsUrl);

    expect(firstAfter.data).toEqual([...firstBefore.data, expect.objectContaining(review)]);
    expect(secondAfter.data).toEqual([expect.objectContaining(longReview)]);
  });

  it('isolates guest sessions, favorites and reviews between adapter instances', async () => {
    const firstClient = http();
    const secondClient = http();
    const before = await secondClient.get<Comment[]>(reviewUrl);

    await firstClient.post(ApiRoute.Login, login);
    await firstClient.post(addUrl);
    await firstClient.post(reviewUrl, review);

    await expect(secondClient.get(ApiRoute.Login)).rejects.toMatchObject(status(HttpCode.NoAuth));
    await secondClient.post(ApiRoute.Login, login);
    await expect(secondClient.get(ApiRoute.Favorite)).resolves.toMatchObject({ data: [] });
    await expect(secondClient.get(reviewUrl)).resolves.toMatchObject({ data: before.data });
  });

  it('uses the local adapter from createAPI and ignores the regular token throughout the demo session', async () => {
    localStorage.setItem('six-cities-auth-token', 'fixture-api-token');
    const readToken = jest.spyOn(Token, 'get');
    const saveToken = jest.spyOn(Token, 'save');
    const dropToken = jest.spyOn(Token, 'drop');
    const open = jest.spyOn(XMLHttpRequest.prototype, 'open').mockImplementation(() => {
      throw new Error('Network requests are unavailable in this test.');
    });
    try {
      const api = createAPI();
      const history = createMemoryHistory();
      const store = configureStore({
        reducer: rootReducer,
        middleware: (defaults) => defaults({ thunk: { extraArgument: { api, history } } }),
      });

      await expect(store.dispatch(fetchUserStatus())).resolves.toMatchObject({ type: fetchUserStatus.rejected.type });
      await expect(store.dispatch(fetchOffers())).resolves.toMatchObject({ type: fetchOffers.fulfilled.type, payload: demoOffers });
      await expect(store.dispatch(loginUser(login))).resolves.toMatchObject({ type: loginUser.fulfilled.type, payload: demoGuest.email });
      await expect(store.dispatch(fetchFavoriteOffers())).resolves.toMatchObject({ type: fetchFavoriteOffers.fulfilled.type });
      await expect(store.dispatch(postFavorite({ id: first.id, status: 1 }))).resolves.toMatchObject({ type: postFavorite.fulfilled.type });
      expect(store.getState()[StoreSlice.SiteData].favoriteOffers).toHaveLength(1);
      await expect(store.dispatch(logoutUser())).resolves.toMatchObject({ type: logoutUser.fulfilled.type });

      expect(open).not.toHaveBeenCalled();
      expect(readToken).not.toHaveBeenCalled();
      expect(saveToken).not.toHaveBeenCalled();
      expect(dropToken).not.toHaveBeenCalled();
      expect(localStorage.getItem('six-cities-auth-token')).toBe('fixture-api-token');
    } finally {
      open.mockRestore();
      readToken.mockRestore();
      saveToken.mockRestore();
      dropToken.mockRestore();
      localStorage.removeItem('six-cities-auth-token');
    }
  });
});
