import type { AxiosAdapter, AxiosRequestConfig, AxiosResponse } from 'axios';

import { ApiRoute, HttpCode, MAX_COMMENT_LENGTH, MIN_COMMENT_LENGTH, STARS_COUNT } from '../const';
import type { CommentAuth } from '../types/types';
import { demoComments, demoGuest, demoOffers } from './fixtures';

const respond = (config: AxiosRequestConfig, status: number, data: unknown): AxiosResponse => ({
  config, status, data, statusText: String(status), headers: {},
});

const reject = (config: AxiosRequestConfig, status: number, message: string): never => {
  throw Object.assign(new Error(message), {
    isAxiosError: true,
    config,
    response: respond(config, status, { error: message }),
  });
};

export const createDemoAdapter = (): AxiosAdapter => {
  const offers = demoOffers.map((offer) => ({ ...offer }));
  const comments = { ...demoComments };
  let isSignedIn = false;
  let nextCommentId = 2;

  return async (config) => {
    const { url, method } = config;
    const [, segment, rawId, action] = (url ?? '').split('/');
    const resource = `/${segment}`;
    const id = Number(rawId);
    const ok = (data: unknown) => respond(config, 200, data);

    if (url === ApiRoute.Login && method === 'post') {
      isSignedIn = true;
      return ok({ ...demoGuest, token: 'demo-session' });
    }

    if (url === ApiRoute.Logout && method === 'delete') {
      isSignedIn = false;
      return respond(config, 204, null);
    }

    if (resource === ApiRoute.Favorite || url === ApiRoute.Login || method === 'post') {
      if (!isSignedIn) {
        return reject(config, HttpCode.NoAuth, 'Sign in to use this demo feature.');
      }
    }

    if (url === ApiRoute.Login && method === 'get') {return ok(demoGuest);}
    if (url === ApiRoute.Offers && method === 'get') {return ok([...offers]);}
    if (url === ApiRoute.Favorite && method === 'get') {return ok(offers.filter(({ isFavorite }) => isFavorite));}

    const index = offers.findIndex((offer) => offer.id === id);
    const offer = offers[index];
    if (!offer) {return reject(config, HttpCode.NotFound, 'This place is unavailable.');}

    if (resource === ApiRoute.Offers && method === 'get') {
      if (action === 'nearby') {return ok(offers.filter((item) => item.id !== id && item.city.name === offer.city.name));}
      if (!action) {return ok(offer);}
    }

    if (resource === ApiRoute.Favorite && method === 'post' && (action === '0' || action === '1')) {
      const updated = { ...offer, isFavorite: action === '1' };
      offers[index] = updated;
      return ok(updated);
    }

    if (resource === ApiRoute.Comments && !action) {
      const current = comments[id] ?? [];
      if (method === 'get') {return ok(current);}
      if (method === 'post') {
        const { comment, rating } = JSON.parse(config.data) as Pick<CommentAuth, 'comment' | 'rating'>;
        if (typeof comment !== 'string' || comment.length < MIN_COMMENT_LENGTH || comment.length > MAX_COMMENT_LENGTH ||
          !Number.isInteger(rating) || rating < 1 || rating > STARS_COUNT) {
          return reject(config, 400, 'Enter a review and a rating.');
        }

        comments[id] = [...current, {
          id: nextCommentId++,
          comment,
          rating,
          date: new Date().toISOString(),
          user: demoGuest,
        }];
        return ok(comments[id]);
      }
    }

    return reject(config, HttpCode.NotFound, 'This demo endpoint is unavailable.');
  };
};
