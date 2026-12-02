import { createSelector } from '@reduxjs/toolkit';

import type { State } from '../../types/state';
import type { Offer, Comment } from '../../types/types';
import { Comparator, LoadStatus, MAX_COMMENTS, StoreSlice, SubmitStatus } from '../../const';
import { getCity, getSorting } from '../site-process/selectors';

export const getOffersStatus = ({ [StoreSlice.SiteData]: SITE_DATA }: State): LoadStatus => SITE_DATA.offersRequest.status;
export const getOffers = ({ [StoreSlice.SiteData]: SITE_DATA}: State): Offer[] => SITE_DATA.offers;

export const getFavoriteOffersStatus = ({ [StoreSlice.SiteData]: SITE_DATA }: State): LoadStatus => SITE_DATA.favoriteOffersRequest.status;
export const getFavoriteOffers = ({ [StoreSlice.SiteData]: SITE_DATA}: State): Offer[] => SITE_DATA.favoriteOffers;

export const getActiveOfferId = ({ [StoreSlice.SiteData]: SITE_DATA }: State): Offer['id'] | null => SITE_DATA.activeOfferId;
export const getOfferStatus = ({ [StoreSlice.SiteData]: SITE_DATA }: State): LoadStatus => SITE_DATA.offerRequest.status;
export const getOffer = ({ [StoreSlice.SiteData]: SITE_DATA }: State): Offer | null => SITE_DATA.offer;

export const getNearbyOffers = ({ [StoreSlice.SiteData]: SITE_DATA }: State): Offer[] => SITE_DATA.nearbyOffers;
export const getNearbyStatus = ({ [StoreSlice.SiteData]: SITE_DATA }: State): LoadStatus => SITE_DATA.nearbyRequest.status;
export const getComments = ({ [StoreSlice.SiteData]: SITE_DATA }: State): Comment[] => SITE_DATA.comments;
export const getCommentsStatus = ({ [StoreSlice.SiteData]: SITE_DATA }: State): LoadStatus => SITE_DATA.commentsRequest.status;
export const getCommentStatus = ({ [StoreSlice.SiteData]: SITE_DATA }: State): SubmitStatus => SITE_DATA.commentStatus;

export const selectOffers = createSelector(
  [getOffers, getCity, getSorting],
  (offers, city, sorting) => offers.filter((offer) => offer.city.name === city.name).sort(Comparator[sorting])
);

export const selectComments = createSelector(
  [getComments],
  (comments) => [...comments].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, MAX_COMMENTS)
);
