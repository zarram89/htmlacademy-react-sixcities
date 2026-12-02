import { useNavigate } from 'react-router-dom';

import { AppRoute, AuthorizationStatus, StoreSlice } from '../../const';
import type { Offer } from '../../types/types';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { postFavorite } from '../../store/action';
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
  const isSaving = useAppSelector((state) => Boolean(state[StoreSlice.SiteData].favoriteWriteRequests[id]));
  const isSaved = isActive && auth === AuthorizationStatus.Auth;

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
      disabled={isSaving || auth === AuthorizationStatus.Unknown}
    >
      <svg className="place-card__bookmark-icon" width={place === 'property' ? 31 : 18} height={place === 'property' ? 33 : 19}>
        <use xlinkHref="#icon-bookmark"></use>
      </svg>
      <span className="visually-hidden">{isSaved ? 'From' : 'To'} bookmarks</span>
    </button>
  );
};

export default Bookmark;
