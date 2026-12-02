import { useNavigate } from 'react-router-dom';

import { AppRoute, AuthorizationStatus, LoadStatus, StoreSlice } from '../../const';
import type { Offer } from '../../types/types';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { postFavorite } from '../../store/action';
import { getFavoriteOffersStatus } from '../../store/site-data/selectors';
import { getAuthorizationStatus } from '../../store/user-process/selectors';

type BookmarkProps = {
    id: Offer['id'];
    isActive: boolean;
    place?: 'place-card' | 'property'
}

const Bookmark = ({ id, isActive, place = 'place-card' }: BookmarkProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector(getAuthorizationStatus);
  const favoritesStatus = useAppSelector(getFavoriteOffersStatus);
  const isSaving = useAppSelector((state) => Boolean(state[StoreSlice.SiteData].favoriteWriteRequests[id]));
  const isSaved = isActive && auth === AuthorizationStatus.Auth;
  const isDisabled = isSaving || auth === AuthorizationStatus.Unknown ||
    (auth === AuthorizationStatus.Auth && favoritesStatus !== LoadStatus.Success);

  const handleButtonClick = () => {
    if (auth === AuthorizationStatus.NoAuth) {
      navigate(AppRoute.Login);
      return;
    }

    dispatch(postFavorite({
      id,
      status: isSaved ? 0 : 1
    }));
  };

  return (
    <button
      onClick={handleButtonClick}
      className={`${place}__bookmark-button button${isSaved ? ` ${place}__bookmark-button--active` : ''
      }`}
      type="button"
      disabled={isDisabled}
    >
      <svg className="place-card__bookmark-icon" width={place === 'property' ? 31 : 18} height={place === 'property' ? 33 : 19} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1Z" strokeLinejoin="round" />
      </svg>
      <span className="visually-hidden">{isSaved ? 'From' : 'To'} bookmarks</span>
    </button>
  );
};

export default Bookmark;
