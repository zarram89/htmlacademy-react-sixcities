import type { History } from 'history';
import type { AxiosInstance, AxiosError } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

import type { UserAuth, User, Offer, Comment, CommentAuth, FavoriteAuth } from '../types/types';
import type { SiteData, UserProcess } from '../types/state';
import { ApiRoute, AppRoute, AuthorizationStatus, HttpCode, StoreSlice } from '../const';
import { Token } from '../utils';
import { isDemoMode } from '../data-mode';

type Extra = {
  api: AxiosInstance,
  history: History
}

type FavoriteState = {
  [StoreSlice.SiteData]: SiteData;
  [StoreSlice.UserProcess]: UserProcess;
};

const inlineErrors = { errorHandledInView: true };

export const Action = {
  FETCH_OFFERS: 'offers/fetch',
  FETCH_OFFER: 'offer/fetch',
  FETCH_FAVORITE_OFFERS: 'offers/fetch-favorite',
  FETCH_NEARBY_OFFERS: 'offers/fetch-nearby',
  FETCH_COMMENTS: 'offer/fetch-comments',
  POST_COMMENT: 'offer/post-comment',
  POST_FAVORITE: 'offer/post-favorite',
  LOGIN_USER: 'user/login',
  LOGOUT_USER: 'user/logout',
  FETCH_USER_STATUS: 'user/fetch-status'
};

export const fetchOffers = createAsyncThunk<Offer[], undefined, { extra: Extra }>(
  Action.FETCH_OFFERS,
  async (_, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<Offer[]>(ApiRoute.Offers, inlineErrors);

    return data;
  });

export const fetchFavoriteOffers = createAsyncThunk<Offer[], undefined, { extra: Extra }>(
  Action.FETCH_FAVORITE_OFFERS,
  async (_, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<Offer[]>(ApiRoute.Favorite, inlineErrors);

    return data;
  });

export const fetchOffer = createAsyncThunk<Offer, Offer['id'], { extra: Extra; rejectValue: HttpCode.NotFound }>(
  Action.FETCH_OFFER,
  async (id, { extra, rejectWithValue }) => {
    const { api } = extra;

    try {
      const { data } = await api.get<Offer | null>(`${ApiRoute.Offers}/${id}`, inlineErrors);

      return data || rejectWithValue(HttpCode.NotFound);
    } catch (error) {
      const axiosError = error as AxiosError;

      if (axiosError.response?.status === HttpCode.NotFound) {
        return rejectWithValue(HttpCode.NotFound);
      }

      throw error;
    }
  });

export const fetchNearbyOffers = createAsyncThunk<Offer[], Offer['id'], { extra: Extra }>(
  Action.FETCH_NEARBY_OFFERS,
  async (id, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<Offer[]>(`${ApiRoute.Offers}/${id}/nearby`, inlineErrors);

    return data;
  });

export const fetchComments = createAsyncThunk<Comment[], Offer['id'], { extra: Extra }>(
  Action.FETCH_COMMENTS,
  async (id, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<Comment[]>(`${ApiRoute.Comments}/${id}`, inlineErrors);

    return data;
  });

export const fetchUserStatus = createAsyncThunk<UserAuth['email'], undefined, { extra: Extra }>(
  Action.FETCH_USER_STATUS,
  async (_, { extra }) => {
    const { api } = extra;

    try {
      const { data } = await api.get<User>(ApiRoute.Login, inlineErrors);

      return data.email;
    } catch (error) {
      const axiosError = error as AxiosError;

      if (!isDemoMode && axiosError.response?.status === HttpCode.NoAuth) {
        Token.drop();
      }

      return Promise.reject(error);
    }
  });

export const loginUser = createAsyncThunk<UserAuth['email'], UserAuth, { extra: Extra }>(
  Action.LOGIN_USER,
  async ({ email, password }, { extra }) => {
    const { api } = extra;
    const { data } = await api.post<User & { token: string }>(ApiRoute.Login, { email, password });
    const { token } = data;

    if (!isDemoMode) {
      Token.save(token);
    }
    return email;
  });

export const logoutUser = createAsyncThunk<void, undefined, { extra: Extra }>(
  Action.LOGOUT_USER,
  async (_, { extra }) => {
    const { api } = extra;
    await api.delete(ApiRoute.Logout);

    if (!isDemoMode) {
      Token.drop();
    }
  });


export const postComment = createAsyncThunk<Comment[], CommentAuth, { extra: Extra }>(
  Action.POST_COMMENT,
  async ({ id, comment, rating }, { extra }) => {
    const { api } = extra;
    const { data } = await api.post<Comment[]>(`${ApiRoute.Comments}/${id}`, { comment, rating }, inlineErrors);

    return data;
  });

export const postFavorite = createAsyncThunk<Offer, FavoriteAuth, { extra: Extra; state: FavoriteState }>(
  Action.POST_FAVORITE,
  async ({ id, status }, { extra, getState, requestId }) => {
    const { api, history } = extra;
    const locationKey = history.location.key;

    try {
      const { data } = await api.post<Offer>(`${ApiRoute.Favorite}/${id}/${status}`);

      return data;
    } catch (error) {
      const axiosError = error as AxiosError;

      const isCurrent = getState()[StoreSlice.SiteData].favoriteWriteRequests[id] === requestId;
      if (isCurrent && axiosError.response?.status === HttpCode.NoAuth && history.location.key === locationKey) {
        history.push(AppRoute.Login);
      }

      return Promise.reject(error);
    }
  },
  {
    condition: ({ id }, { getState }) => {
      const state = getState();
      return state[StoreSlice.UserProcess].authorizationStatus === AuthorizationStatus.Auth &&
        !state[StoreSlice.SiteData].favoriteWriteRequests[id];
    },
  });

