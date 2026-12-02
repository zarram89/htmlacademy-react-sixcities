import store from '../store';

import type { Offer, Comment, City, SortName, User } from './types';
import { AuthorizationStatus, LoadStatus, SubmitStatus } from '../const';

export type LoadRequest = {
    status: LoadStatus;
    requestId: string | null;
};

export type SiteData = {
    offers: Offer[];
    offersRequest: LoadRequest;
    offer: Offer | null;
    activeOfferId: Offer['id'] | null;
    offerRequest: LoadRequest;
    favoriteOffers: Offer[];
    favoriteOffersRequest: LoadRequest;
    favoriteWriteRequests: Partial<Record<Offer['id'], string>>;
    favoriteWritesDuringRead: Partial<Record<Offer['id'], true>>;
    nearbyOffers: Offer[];
    nearbyRequest: LoadRequest;
    comments: Comment[];
    commentsRequest: LoadRequest;
    commentStatus: SubmitStatus;
    commentSubmitRequestId: string | null;
};

export type SiteProcess = {
    city: City;
    sorting: SortName;
}

export type UserProcess = {
    authorizationStatus: AuthorizationStatus;
    user: User['email'];
}

export type State = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
