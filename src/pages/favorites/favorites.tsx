import { Link } from 'react-router-dom';

import Card from '../../components/card/card';
import FavoritesEmpty from '../../components/favorites-empty/favorites-empty';
import RequestError from '../../components/request-error/request-error';
import Spinner from '../../components/spinner/spinner';
import { AppRoute, LoadStatus } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { fetchFavoriteOffers } from '../../store/action';
import { getFavoriteOffers, getFavoriteOffersStatus } from '../../store/site-data/selectors';
import type { Offer } from '../../types/types';
import { logoUrl } from '../../demo/media';

const Favorites = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const status = useAppSelector(getFavoriteOffersStatus);
  const favoriteOffers = useAppSelector(getFavoriteOffers);

  const groupedOffersByCity = favoriteOffers.reduce<{ [key: string ]: Offer[] }>((acc, curr) => {
    if (curr.isFavorite) {
      const city = curr.city.name;

      if (!(city in acc)) {
        acc[city] = [];
      }

      acc[city].push(curr);
    }

    return acc;
  }, {});

  if (status === LoadStatus.Idle || status === LoadStatus.Loading) {
    return <main><Spinner message="Loading saved places…" /></main>;
  }

  if (status === LoadStatus.Error) {
    return <main><RequestError message="Could not load saved places." onRetry={() => dispatch(fetchFavoriteOffers())} /></main>;
  }

  return (
    <>
      <main className={`page__main page__main--favorites${favoriteOffers.length === 0 ? ' page__main--favorites-empty' : ''}`}>
        {favoriteOffers.length === 0 ? <FavoritesEmpty /> : (
          <div className="page__favorites-container container">
            <section className="favorites">
              <h1 className="favorites__title">Saved listing</h1>
              <ul className="favorites__list">
                {Object.entries(groupedOffersByCity).map(([city, groupedOffers]) => (
                  <li className="favorites__locations-items" key={city}>
                    <div className="favorites__locations locations locations--current">
                      <div className="locations__item">
                        <div className="locations__item-link">
                          <span>{city}</span>
                        </div>
                      </div>
                    </div>
                    <div className="favorites__places">
                      {groupedOffers.map((offer) => <Card key={offer.id} {...offer} classPrefix="favorites" isMini />)}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>)}
      </main>
      <footer className="footer container">
        <Link className="footer__logo-link" to={AppRoute.Root}>
          <img className="footer__logo" src={logoUrl} alt="6 cities logo" width={64} height={33} />
        </Link>
      </footer>
    </>
  );
};

export default Favorites;
