import { Navigate, useParams } from 'react-router-dom';
import { useCallback, useEffect, useState } from 'react';

import ReviewList from '../../components/review-list/review-list';
import Map from '../../components/map/map';
import Card from '../../components/card/card';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { fetchOffer, fetchNearbyOffers, fetchComments, postComment } from '../../store/action';
import Spinner from '../../components/spinner/spinner';
import RequestError from '../../components/request-error/request-error';
import { capitalize, getStarsWidth, pluralize } from '../../utils';
import { CommentAuth } from '../../types/types';
import { getIsAuthorized } from '../../store/user-process/selectors';
import { getActiveOfferId, getOfferStatus, getNearbyOffers, getNearbyStatus, getOffer, selectComments, getCommentsStatus, getCommentStatus } from '../../store/site-data/selectors';
import Bookmark from '../../components/bookmark/bookmark';
import { AppRoute, LoadStatus } from '../../const';
import { isDemoMode } from '../../data-mode';

const PropertyDetails = ({ offerId }: { offerId: number }): JSX.Element => {
  const dispatch = useAppDispatch();
  const isAuthorized = useAppSelector(getIsAuthorized);
  const activeOfferId = useAppSelector(getActiveOfferId);
  const offerStatus = useAppSelector(getOfferStatus);
  const offer = useAppSelector(getOffer);
  const nearbyOffers = useAppSelector(getNearbyOffers);
  const nearbyStatus = useAppSelector(getNearbyStatus);
  const comments = useAppSelector(selectComments);
  const commentsStatus = useAppSelector(getCommentsStatus);
  const commentStatus = useAppSelector(getCommentStatus);
  const [hasRequested, setHasRequested] = useState(false);

  const loadProperty = useCallback(() => {
    dispatch(fetchOffer(offerId));
    dispatch(fetchNearbyOffers(offerId));
    dispatch(fetchComments(offerId));
    setHasRequested(true);
  }, [dispatch, offerId]);

  useEffect(loadProperty, [loadProperty]);

  if (!hasRequested || activeOfferId !== offerId || offerStatus === LoadStatus.Loading) {
    return <main><Spinner message="Loading this place…" /></main>;
  }

  if (offerStatus === LoadStatus.NotFound) {
    return <Navigate to={AppRoute.NotFound} replace />;
  }

  if (offerStatus === LoadStatus.Error || !offer) {
    return <main><RequestError message="Could not load this place." onRetry={loadProperty} /></main>;
  }

  const { id, images, isPremium, isFavorite, title, rating, type, bedrooms, maxAdults, price, goods, host, description, city, location } = offer;

  const locations = nearbyOffers.map(({ id: nearbyId, location: nearbyLocation }) => ({ id: nearbyId, ...nearbyLocation }));
  locations.push({ id, ...location });

  const onFormSubmit = (formData: Omit<CommentAuth, 'id'>) => {
    dispatch(postComment({ id, ...formData }));
  };

  return (
    <div className="page">
      <main className="page__main page__main--property">
        <section className="property">
          <div className="property__gallery-container container">
            <div className="property__gallery">
              {images.map((image, index) => (
                <div key={image} className="property__image-wrapper">
                  <img className="property__image" src={image} alt={`${isDemoMode ? 'Illustration' : 'Photo'} ${index + 1} of ${title}`} />
                </div>
              ))}
            </div>
          </div>
          <div className="property__container container">
            <div className="property__wrapper">
              {isPremium && (
                <div className="property__mark">
                  <span>Premium</span>
                </div>
              )}
              <div className="property__name-wrapper">
                <h1 className="property__name">
                  {title}
                </h1>
                <Bookmark id={id} isActive={isFavorite} place="property" />
              </div>
              <div className="property__rating rating">
                <div className="property__stars rating__stars">
                  <span style={{width: getStarsWidth(rating)}} />
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="property__rating-value rating__value">{rating}</span>
              </div>
              <ul className="property__features">
                <li className="property__feature property__feature--entire">
                  {capitalize(type)}
                </li>
                <li className="property__feature property__feature--bedrooms">
                  {bedrooms} {pluralize('Bedroom', bedrooms)}
                </li>
                <li className="property__feature property__feature--adults">
                  Max {maxAdults} {pluralize('adult', maxAdults)}
                </li>
              </ul>
              <div className="property__price">
                <b className="property__price-value">€{price}</b>
                <span className="property__price-text">&nbsp;night</span>
              </div>
              <div className="property__inside">
                <h2 className="property__inside-title">What&apos;s inside</h2>
                {goods.length > 0 && (
                  <ul className="property__inside-list">
                    {goods.map((good) => (
                      <li key={good} className="property__inside-item">
                        {good}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="property__host">
                <h2 className="property__host-title">Meet the host</h2>
                <div className="property__host-user user">
                  <div className={`property__avatar-wrapper${host.isPro ? ' property__avatar-wrapper--pro' : ''} user__avatar-wrapper`}>
                    <img className="property__avatar user__avatar" src={host.avatarUrl} width={74} height={74} alt={host.name} />
                  </div>
                  <span className="property__user-name">
                    {host.name}
                  </span>
                  {host.isPro && <span className="property__user-status">Pro</span>}
                </div>
                <div className="property__description">
                  <p className="property__text">
                    {description}
                  </p>
                </div>
              </div>
              {commentsStatus === LoadStatus.Error && (
                <RequestError message="Could not load reviews." onRetry={() => dispatch(fetchComments(offerId))} />
              )}
              {(commentsStatus === LoadStatus.Idle || commentsStatus === LoadStatus.Loading) && <Spinner message="Loading reviews…" />}
              {commentsStatus === LoadStatus.Success && (
                <ReviewList reviews={comments} isAuthorized={isAuthorized} onSubmit={onFormSubmit} submitStatus={commentStatus} />
              )}
            </div>
          </div>
          <Map city={city} locations={locations} activeOffer={id} place="property" />
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">Other places in the neighbourhood</h2>
            {nearbyStatus === LoadStatus.Error && (
              <RequestError message="Could not load nearby places." onRetry={() => dispatch(fetchNearbyOffers(offerId))} />
            )}
            {(nearbyStatus === LoadStatus.Idle || nearbyStatus === LoadStatus.Loading) && <Spinner message="Loading nearby places…" />}
            {nearbyStatus === LoadStatus.Success && nearbyOffers.length === 0 && <p className="request-state">No nearby places found.</p>}
            <div className="near-places__list places__list">
              {nearbyOffers.map((nearbyOffer) => <Card key={nearbyOffer.id} {...nearbyOffer} classPrefix="near-places" />)}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

const Property = (): JSX.Element => {
  const { id } = useParams();
  const offerId = Number(id);

  if (!Number.isSafeInteger(offerId) || offerId < 1) {
    return <Navigate to={AppRoute.NotFound} replace />;
  }

  return <PropertyDetails key={offerId} offerId={offerId} />;
};

export default Property;
