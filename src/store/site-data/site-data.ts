import { createSlice } from '@reduxjs/toolkit';

import type { LoadRequest, SiteData } from '../../types/state';
import type { Offer } from '../../types/types';
import { HttpCode, LoadStatus, StoreSlice, SubmitStatus } from '../../const';
import { fetchOffers, fetchOffer, fetchNearbyOffers, fetchComments, postComment, postFavorite, fetchFavoriteOffers, loginUser, logoutUser } from '../action';

const idleRequest: LoadRequest = { status: LoadStatus.Idle, requestId: null };
const loadingRequest = (requestId: string): LoadRequest => ({ status: LoadStatus.Loading, requestId });

const initialState: SiteData = {
  offers: [],
  offersRequest: idleRequest,
  offer: null,
  activeOfferId: null,
  offerRequest: idleRequest,
  favoriteOffers: [],
  favoriteOffersRequest: idleRequest,
  favoriteWriteRequests: {},
  favoriteWritesDuringRead: {},
  nearbyOffers: [],
  nearbyRequest: idleRequest,
  comments: [],
  commentsRequest: idleRequest,
  commentStatus: SubmitStatus.Still,
  commentSubmitRequestId: null,
};

const withFavoriteFlag = (offer: Offer, isFavorite: boolean): Offer =>
  offer.isFavorite === isFavorite ? offer : { ...offer, isFavorite };

const syncFavoriteFlags = (offers: Offer[], favorites: Offer[]): Offer[] => {
  const favoriteIds = new Set(favorites.map(({ id }) => id));
  return offers.map((offer) => withFavoriteFlag(offer, favoriteIds.has(offer.id)));
};

const setFavorites = (state: SiteData, favorites: Offer[]) => {
  state.favoriteOffers = favorites;
  state.offers = syncFavoriteFlags(state.offers, favorites);
  state.nearbyOffers = syncFavoriteFlags(state.nearbyOffers, favorites);

  if (state.offer) {
    const offer = state.offer;
    state.offer = withFavoriteFlag(offer, favorites.some(({ id }) => id === offer.id));
  }
};

const resetFavoriteSession = (state: SiteData) => {
  setFavorites(state, []);
  state.favoriteOffersRequest = idleRequest;
  state.favoriteWriteRequests = {};
  state.favoriteWritesDuringRead = {};
};

export const siteData = createSlice({
  name: StoreSlice.SiteData,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchOffers.pending, (state, { meta }) => {
        state.offersRequest = loadingRequest(meta.requestId);
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        if (state.offersRequest.requestId === action.meta.requestId) {
          state.offers = syncFavoriteFlags(action.payload, state.favoriteOffers);
          state.offersRequest.status = LoadStatus.Success;
        }
      })
      .addCase(fetchOffers.rejected, (state, { meta }) => {
        if (state.offersRequest.requestId === meta.requestId) {
          state.offersRequest.status = LoadStatus.Error;
        }
      })
      .addCase(fetchFavoriteOffers.pending, (state, { meta }) => {
        state.favoriteOffersRequest = loadingRequest(meta.requestId);
        state.favoriteWritesDuringRead = {};
      })
      .addCase(fetchFavoriteOffers.fulfilled, (state, action) => {
        if (state.favoriteOffersRequest.requestId === action.meta.requestId) {
          const changed = state.favoriteWritesDuringRead;
          // A write confirmed while this snapshot was loading takes precedence for that offer.
          const snapshot = action.payload.filter(({ id }) => !changed[id]).map((offer) => withFavoriteFlag(offer, true));
          const writes = state.favoriteOffers.filter(({ id }) => changed[id]);
          setFavorites(state, snapshot.concat(writes));
          state.favoriteOffersRequest.status = LoadStatus.Success;
          state.favoriteWritesDuringRead = {};
        }
      })
      .addCase(fetchFavoriteOffers.rejected, (state, { meta }) => {
        if (state.favoriteOffersRequest.requestId === meta.requestId) {
          state.favoriteOffersRequest.status = LoadStatus.Error;
          state.favoriteWritesDuringRead = {};
        }
      })
      .addCase(loginUser.fulfilled, resetFavoriteSession)
      .addCase(logoutUser.fulfilled, resetFavoriteSession)
      .addCase(fetchOffer.pending, (state, { meta }) => {
        state.activeOfferId = meta.arg;
        state.offer = null;
        state.offerRequest = loadingRequest(meta.requestId);
        state.nearbyOffers = [];
        state.nearbyRequest = idleRequest;
        state.comments = [];
        state.commentsRequest = idleRequest;
        state.commentStatus = SubmitStatus.Still;
        state.commentSubmitRequestId = null;
      })
      .addCase(fetchOffer.fulfilled, (state, action) => {
        if (state.offerRequest.requestId === action.meta.requestId) {
          state.offer = withFavoriteFlag(action.payload, state.favoriteOffers.some(({ id }) => id === action.payload.id));
          state.offerRequest.status = LoadStatus.Success;
        }
      })
      .addCase(fetchOffer.rejected, (state, { meta, payload }) => {
        if (state.offerRequest.requestId === meta.requestId) {
          state.offerRequest.status = payload === HttpCode.NotFound ? LoadStatus.NotFound : LoadStatus.Error;
        }
      })
      .addCase(fetchNearbyOffers.pending, (state, { meta }) => {
        if (state.activeOfferId === meta.arg) {
          state.nearbyRequest = loadingRequest(meta.requestId);
        }
      })
      .addCase(fetchNearbyOffers.fulfilled, (state, action) => {
        if (state.nearbyRequest.requestId === action.meta.requestId) {
          state.nearbyOffers = syncFavoriteFlags(action.payload, state.favoriteOffers);
          state.nearbyRequest.status = LoadStatus.Success;
        }
      })
      .addCase(fetchNearbyOffers.rejected, (state, { meta }) => {
        if (state.nearbyRequest.requestId === meta.requestId) {
          state.nearbyRequest.status = LoadStatus.Error;
        }
      })
      .addCase(fetchComments.pending, (state, { meta }) => {
        if (state.activeOfferId === meta.arg) {
          state.commentsRequest = loadingRequest(meta.requestId);
        }
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        if (state.commentsRequest.requestId === action.meta.requestId) {
          state.comments = action.payload;
          state.commentsRequest.status = LoadStatus.Success;
        }
      })
      .addCase(fetchComments.rejected, (state, { meta }) => {
        if (state.commentsRequest.requestId === meta.requestId) {
          state.commentsRequest.status = LoadStatus.Error;
        }
      })
      .addCase(postComment.pending, (state, { meta }) => {
        if (state.activeOfferId === meta.arg.id) {
          state.commentSubmitRequestId = meta.requestId;
          state.commentStatus = SubmitStatus.Pending;
        }
      })
      .addCase(postComment.fulfilled, (state, action) => {
        if (state.commentSubmitRequestId === action.meta.requestId) {
          state.comments = action.payload;
          state.commentsRequest = { status: LoadStatus.Success, requestId: null };
          state.commentStatus = SubmitStatus.Fullfilled;
        }
      })
      .addCase(postComment.rejected, (state, { meta }) => {
        if (state.commentSubmitRequestId === meta.requestId) {
          state.commentStatus = SubmitStatus.Rejected;
        }
      })
      .addCase(postFavorite.pending, (state, { meta }) => {
        state.favoriteWriteRequests[meta.arg.id] = meta.requestId;
      })
      .addCase(postFavorite.fulfilled, (state, { meta, payload }) => {
        const id = meta.arg.id;
        if (state.favoriteWriteRequests[id] !== meta.requestId) {
          return;
        }

        delete state.favoriteWriteRequests[id];
        if (state.favoriteOffersRequest.status === LoadStatus.Loading) {
          state.favoriteWritesDuringRead[id] = true;
        }
        const favorites = state.favoriteOffers.filter((offer) => offer.id !== id);
        setFavorites(state, payload.isFavorite ? favorites.concat(payload) : favorites);
      })
      .addCase(postFavorite.rejected, (state, { meta }) => {
        if (state.favoriteWriteRequests[meta.arg.id] === meta.requestId) {
          delete state.favoriteWriteRequests[meta.arg.id];
        }
      });
  }
});
