import { configureStore } from '@reduxjs/toolkit';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { createMemoryHistory } from 'history';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import { ApiRoute, AppRoute, AuthorizationStatus, LoadStatus, StoreSlice } from '../../const';
import { demoOffers } from '../../demo/fixtures';
import { rootReducer } from '../../store/root-reducer';
import Bookmark from './bookmark';

const offer = demoOffers[0];

function renderBookmark(status: LoadStatus, isActive = false, auth = AuthorizationStatus.Auth) {
  const api = axios.create();
  const server = new MockAdapter(api);
  const history = createMemoryHistory();
  const state = rootReducer(undefined, { type: 'INIT' });
  const store = configureStore({
    reducer: rootReducer,
    preloadedState: {
      ...state,
      [StoreSlice.UserProcess]: { user: 'fixture@example.test', authorizationStatus: auth },
      [StoreSlice.SiteData]: {
        ...state[StoreSlice.SiteData],
        favoriteOffersRequest: { status, requestId: null },
      },
    },
    middleware: (defaults) => defaults({ thunk: { extraArgument: { api, history } } }),
  });
  server.onPost(new RegExp(`^${ApiRoute.Favorite}/${offer.id}/[01]$`)).reply(200, offer);

  render(
    <Provider store={store}>
      <MemoryRouter>
        <Routes>
          <Route path={AppRoute.Root} element={<Bookmark id={offer.id} isActive={isActive} />} />
          <Route path={AppRoute.Login} element={<h1>Sign in</h1>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );

  return { server, user: userEvent.setup() };
}

describe('Bookmark', () => {
  it.each([LoadStatus.Idle, LoadStatus.Loading, LoadStatus.Error])('blocks changes while favorites are %s', async (status) => {
    const { server, user } = renderBookmark(status);
    const bookmark = screen.getByRole('button', { name: 'To bookmarks' });

    await user.click(bookmark);

    expect(server.history.post).toHaveLength(0);
    expect(bookmark).toBeDisabled();
  });

  it('removes an already saved offer after favorites load', async () => {
    const { server, user } = renderBookmark(LoadStatus.Success, true);

    await user.click(screen.getByRole('button', { name: 'From bookmarks' }));

    await waitFor(() => expect(server.history.post.map(({ url }) => url)).toEqual([`${ApiRoute.Favorite}/${offer.id}/0`]));
  });

  it('lets a signed-out visitor open the login page', async () => {
    const { server, user } = renderBookmark(LoadStatus.Idle, false, AuthorizationStatus.NoAuth);

    await user.click(screen.getByRole('button', { name: 'To bookmarks' }));

    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(server.history.post).toHaveLength(0);
  });
});
