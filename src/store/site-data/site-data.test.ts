import type { Offer, User, Comment } from '../../types/types';

import { siteData } from './site-data';
import { cities, CityLocation, HttpCode, LoadStatus, SubmitStatus } from '../../const';
import { fetchComments, fetchFavoriteOffers, fetchNearbyOffers, fetchOffer, fetchOffers, postComment, postFavorite } from '../action';

const user: User = {
  id: 1,
  name: 'Max',
  avatarUrl: 'img/user-1.jpg',
  isPro: false,
  email: 'max@gmail.com'
};

const offers: Offer[] = [
  {
    id: 1,
    price: 120,
    rating: 4.0,
    title: 'Offer 1',
    isPremium: true,
    isFavorite: false,
    city: {
      name: cities[0],
      location: CityLocation[cities[0]]
    },
    location: CityLocation[cities[0]],
    previewImage: 'img/1.jpg',
    description: 'Nice house',
    type: 'hotel',
    goods: ['dish washer', 'wi-fi'],
    bedrooms: 2,
    host: user,
    maxAdults: 3,
    images: ['img/1.jpg', 'img/2.jpg', 'img/3.jpg']
  }
];

const comments: Comment[] = [
  {
    id: 1,
    comment: 'Hello!',
    date: '11-10-2017',
    rating: 1.0,
    user
  }
];

const { reducer } = siteData;
const initialState = reducer(undefined, { type: 'INIT' });
const ids = { list: 'list-request', property: 'property-request', comments: 'comments-request', nearby: 'nearby-request' };
const error = new Error('Network Error');
const missingOffer = (requestId: string, id: number) => ({
  ...fetchOffer.rejected(null, requestId, id),
  payload: HttpCode.NotFound,
});

describe('Reducer: siteData', () => {
  it('without additional parameters should return initial state', () => {
    const idle = { status: LoadStatus.Idle, requestId: null };

    expect(reducer(undefined, { type: 'UNKNOWN_ACTION' })).toEqual({
      offers: [],
      offersRequest: idle,
      offer: null,
      activeOfferId: null,
      offerRequest: idle,
      favoriteOffers: [],
      favoriteOffersRequest: idle,
      favoriteWriteRequests: {},
      favoriteWritesDuringRead: {},
      nearbyOffers: [],
      nearbyRequest: idle,
      comments: [],
      commentsRequest: idle,
      commentStatus: SubmitStatus.Still,
      commentSubmitRequestId: null,
    });
  });

  it('should fetch offers', () => {
    const pending = reducer(undefined, fetchOffers.pending(ids.list, undefined));

    expect(pending.offersRequest.status).toBe(LoadStatus.Loading);
    expect(reducer(pending, fetchOffers.fulfilled(offers, ids.list, undefined))).toMatchObject({
      offers, offersRequest: { status: LoadStatus.Success },
    });
    expect(reducer(pending, fetchOffers.rejected(error, ids.list, undefined))).toMatchObject({
      offers: [], offersRequest: { status: LoadStatus.Error },
    });
  });

  it('should fetch offer', () => {
    const pending = reducer(undefined, fetchOffer.pending(ids.property, 1));

    expect(pending.offerRequest.status).toBe(LoadStatus.Loading);
    expect(reducer(pending, fetchOffer.fulfilled(offers[0], ids.property, 1))).toMatchObject({
      offer: offers[0], offerRequest: { status: LoadStatus.Success }, activeOfferId: 1,
    });
    expect(reducer(pending, fetchOffer.rejected(error, ids.property, 1))).toMatchObject({
      offer: null, offerRequest: { status: LoadStatus.Error },
    });
  });

  it('should fetch favorite offers', () => {
    const pending = reducer(undefined, fetchFavoriteOffers.pending(ids.list, undefined));
    const favorites = [{ ...offers[0], isFavorite: true }];

    expect(pending.favoriteOffersRequest.status).toBe(LoadStatus.Loading);
    expect(reducer(pending, fetchFavoriteOffers.fulfilled(favorites, ids.list, undefined))).toMatchObject({
      favoriteOffers: favorites, favoriteOffersRequest: { status: LoadStatus.Success },
    });
    expect(reducer(pending, fetchFavoriteOffers.rejected(error, ids.list, undefined))).toMatchObject({
      favoriteOffers: [], favoriteOffersRequest: { status: LoadStatus.Error },
    });
  });

  it('should fetch nearby offers', () => {
    const property = reducer(undefined, fetchOffer.pending(ids.property, 1));
    const pending = reducer(property, fetchNearbyOffers.pending(ids.nearby, 1));

    expect(reducer(pending, fetchNearbyOffers.fulfilled(offers, ids.nearby, 1))).toMatchObject({
      nearbyOffers: offers, nearbyRequest: { status: LoadStatus.Success },
    });
  });

  it('should fetch nearby comments', () => {
    const property = reducer(undefined, fetchOffer.pending(ids.property, 1));
    const pending = reducer(property, fetchComments.pending(ids.comments, 1));

    expect(reducer(pending, fetchComments.fulfilled(comments, ids.comments, 1))).toMatchObject({
      comments, commentsRequest: { status: LoadStatus.Success },
    });
  });

  it('should post comment', () => {
    const args = { id: 1, rating: 5, comment: 'Review body' };
    const property = reducer(undefined, fetchOffer.pending(ids.property, 1));
    const pending = reducer(property, postComment.pending('post', args));

    expect(pending.commentStatus).toBe(SubmitStatus.Pending);
    expect(reducer(pending, postComment.fulfilled(comments, 'post', args))).toMatchObject({
      comments, commentStatus: SubmitStatus.Fullfilled,
    });
    expect(reducer(pending, postComment.rejected(error, 'post', args))).toMatchObject({
      comments: [], commentStatus: SubmitStatus.Rejected,
    });
  });

  it('should post favorite', () => {
    const favorited = { ...offers[0], isFavorite: true };
    const state = { ...initialState, offers };
    const add = { id: 1, status: 1 } as const;
    const remove = { id: 1, status: 0 } as const;
    const saving = reducer(state, postFavorite.pending('save', add));
    const saved = reducer(saving, postFavorite.fulfilled(favorited, 'save', add));
    const removing = reducer(saved, postFavorite.pending('remove', remove));

    expect(saved).toMatchObject({ offers: [favorited], favoriteOffers: [favorited] });
    expect(reducer(removing, postFavorite.fulfilled(offers[0], 'remove', remove)))
      .toMatchObject({ offers, favoriteOffers: [] });
  });

  it('distinguishes successful emptiness from error during a retry', () => {
    const pending = reducer(undefined, fetchOffers.pending(ids.list, undefined));
    const failed = reducer(pending, fetchOffers.rejected(error, ids.list, undefined));
    const retrying = reducer(failed, fetchOffers.pending('retry', undefined));

    expect(failed.offersRequest.status).toBe(LoadStatus.Error);
    expect(retrying.offersRequest.status).toBe(LoadStatus.Loading);
    expect(reducer(retrying, fetchOffers.rejected(error, ids.list, undefined))).toBe(retrying);
    expect(reducer(retrying, fetchOffers.fulfilled([], 'retry', undefined))).toMatchObject({
      offers: [], offersRequest: { status: LoadStatus.Success },
    });
  });

  it('clears prior detail, nearby places and comments on navigation', () => {
    const old = {
      ...initialState,
      activeOfferId: 1,
      offer: offers[0],
      nearbyOffers: offers,
      comments,
      commentStatus: SubmitStatus.Pending,
      commentSubmitRequestId: 'post-1',
    };

    expect(reducer(old, fetchOffer.pending('property-2', 2))).toMatchObject({
      activeOfferId: 2,
      offer: null,
      offerRequest: { status: LoadStatus.Loading, requestId: 'property-2' },
      nearbyOffers: [],
      comments: [],
      commentStatus: SubmitStatus.Still,
      commentSubmitRequestId: null,
    });
  });

  it('keeps the current loader when old detail and section reads resolve or fail', () => {
    const previous = [
      fetchOffer.pending('old-offer', 1),
      fetchNearbyOffers.pending('old-nearby', 1),
      fetchComments.pending('old-comments', 1),
      postComment.pending('old-post', { id: 1, comment: 'Old review', rating: 4 }),
    ].reduce((state, action) => reducer(state, action), initialState);
    const current = [
      fetchOffer.pending('new-offer', 2),
      fetchNearbyOffers.pending('new-nearby', 2),
      fetchComments.pending('new-comments', 2),
    ].reduce((state, action) => reducer(state, action), previous);

    const staleActions = [
      fetchOffer.fulfilled(offers[0], 'old-offer', 1),
      missingOffer('old-offer', 1),
      fetchNearbyOffers.fulfilled(offers, 'old-nearby', 1),
      fetchNearbyOffers.rejected(error, 'old-nearby', 1),
      fetchComments.fulfilled(comments, 'old-comments', 1),
      fetchComments.rejected(error, 'old-comments', 1),
      postComment.fulfilled(comments, 'old-post', { id: 1, comment: 'Old review', rating: 4 }),
      postComment.rejected(error, 'old-post', { id: 1, comment: 'Old review', rating: 4 }),
    ];

    staleActions.forEach((action) => expect(reducer(current, action)).toBe(current));
    expect(current.offerRequest.status).toBe(LoadStatus.Loading);
    expect(reducer(current, missingOffer('new-offer', 2)).offerRequest.status)
      .toBe(LoadStatus.NotFound);
  });

  it('ignores an earlier request for the same offer after leaving and returning', () => {
    const first = reducer(undefined, fetchOffer.pending('first-visit', 1));
    const away = reducer(first, fetchOffer.pending('away', 2));
    const revisit = reducer(away, fetchOffer.pending('second-visit', 1));

    expect(reducer(revisit, fetchOffer.fulfilled(offers[0], 'first-visit', 1))).toBe(revisit);
    expect(reducer(revisit, fetchOffer.fulfilled(offers[0], 'second-visit', 1)).offer).toEqual(offers[0]);
  });
});
