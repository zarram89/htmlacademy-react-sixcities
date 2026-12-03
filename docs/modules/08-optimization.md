# 08. Разделение состояния и серверное избранное

[↑ Оглавление](../README.md) · [← 07 Серверные данные, вход и отзывы](07-api-and-auth.md) · [09 Автоматизированные тесты и финальные сценарии →](09-testing-and-finalization.md)

[Подход](#подход-к-решению) · [Реализация](#техническая-реализация) · [Результат](#результат) · [Проверка](#проверка-результата) · [Навыки](#демонстрируемые-навыки) · [История](#история-разработки) · [Учебные задания](#учебные-задания)

## Краткое содержание

Интерфейс показывает пустой каталог, когда для города нет предложений. Закладка сохраняется через сервер, список избранного и счётчик в шапке используют общие данные. Внутреннее устройство приложения стало проще читать по областям ответственности.

## Цель и проблема

По мере роста приложения один редьюсер обслуживал данные каталога, выбор пользователя и сессию. Сохранённая закладка при этом должна одинаково отображаться на нескольких экранах.

## Подход к решению

Разделить состояние на данные, настройки интерфейса и сессию. Собирать производные списки через селекторы, а ответ сервера об изменённой закладке применять ко всем связанным представлениям.

## Техническая реализация

`8.9` вводит `createSlice` для `siteData`, `siteProcess` и `userProcess`. `combineReducers` объединяет их. `useCallback` сохраняет ссылку обработчика выбора города, а `memo` используется для `City`.

[`src/store/site-data/selectors.ts`](https://github.com/zarram89/htmlacademy-react-sixcities/blob/f0158792534030a1d3488bb4c74716e22a4facdb/src/store/site-data/selectors.ts#L18-L21)

```ts
export const selectOffers = createSelector(
  [getOffers, getCity, getSorting],
  (offers, city, sorting) => offers.filter((offer) => offer.city.name === city.name).sort(Comparator[sorting])
);
```

`createSelector` вычисляет список по предложениям, городу и сортировке. Когда входы совпадают, селектор может вернуть результат предыдущего вычисления. В `8.10` `fetchFavoriteOffers` загружает избранное, `Bookmark` отправляет `postFavorite`, а `siteData` применяет ответ к каталогу, текущему предложению при совпадении `id` и избранному. `CardListEmpty` сообщает об отсутствии предложений.

## Обоснование подхода

Ретроспективно слайсы показывают, где искать правила каждой области, а общий селектор предотвращает дублирование логики фильтрации. В `d726f22` компаратор `memo` для `Card` сравнивает только `isFavorite`. Он может пропустить обновление другого свойства. История подтверждает добавление мемоизации, замеров ускорения в ней нет.

## Результат

Появились серверные закладки, страница сохранённых вариантов и пустое состояние каталога. Разбор ответа на изменение закладки сосредоточен в редьюсере.

## Проверка результата

Статически проверены селектор, вызовы API и обновление трёх связанных частей состояния. В итоговом оригинале есть [тесты операций с избранным](https://github.com/zarram89/htmlacademy-react-sixcities/blob/f360b04b373900d321501a9c226e9b7440eb84af/src/store/site-data/site-data.test.ts). Браузерная сверка исходного снимка подтверждает сортировку и переадресацию гостя. Изменение закладок после входа и замеры производительности в неё не входили.

## Демонстрируемые навыки

- Модульное устройство Redux Toolkit, селекторы и мемоизация.
- Работа с асинхронными изменениями и согласование данных между экранами.

## История разработки

- **8.9.** Слайсы Redux и мемоизация. Историческая ветка `module8-task1`. [f015879](https://github.com/zarram89/htmlacademy-react-sixcities/commit/f0158792534030a1d3488bb4c74716e22a4facdb) · [№9](https://github.com/zarram89/htmlacademy-react-sixcities/pull/9) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/fb3c187913e5e12d2e75d622211e620300c501cf)
- **8.10.** Серверное избранное и пустой каталог. Историческая ветка `module8-task2`. [d726f22](https://github.com/zarram89/htmlacademy-react-sixcities/commit/d726f22a07a33c3c6dfe210e94c10c2fbac6f26c) · [№10](https://github.com/zarram89/htmlacademy-react-sixcities/pull/10) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/43d6625d33f0722a209b10d1fb6c4a9d95c14328)

### Исходники этапа

- [`src/store/root-reducer.ts` в f015879](https://github.com/zarram89/htmlacademy-react-sixcities/blob/f0158792534030a1d3488bb4c74716e22a4facdb/src/store/root-reducer.ts)
- [`src/store/site-data/selectors.ts` в f015879](https://github.com/zarram89/htmlacademy-react-sixcities/blob/f0158792534030a1d3488bb4c74716e22a4facdb/src/store/site-data/selectors.ts)
- [`src/components/bookmark/bookmark.tsx` в d726f22](https://github.com/zarram89/htmlacademy-react-sixcities/blob/d726f22a07a33c3c6dfe210e94c10c2fbac6f26c/src/components/bookmark/bookmark.tsx)
- [`src/store/site-data/site-data.ts` в d726f22](https://github.com/zarram89/htmlacademy-react-sixcities/blob/d726f22a07a33c3c6dfe210e94c10c2fbac6f26c/src/store/site-data/site-data.ts)
- [`src/components/card/card.tsx` в d726f22](https://github.com/zarram89/htmlacademy-react-sixcities/blob/d726f22a07a33c3c6dfe210e94c10c2fbac6f26c/src/components/card/card.tsx)

## Учебные задания

Ниже приведены исходные задания, пояснения и примеры HTML Academy. Подписи показывают назначение известных файлов. [Оригинальный раздел README](https://github.com/zarram89/htmlacademy-react-sixcities/blob/0d1cb31fbcc0b8c3337e70855a18fab448bc2ca4/Readme.md#L3974-L4931)

### 8.9. Оптимизируй это (Часть 1)

Пришло время посмотреть на приложение под углом оптимизации. Главной целью этого задания станет практика работы с инструментами разработчика (React DevTools, Redux DevTools) и поиском узких мест в производительности.

На примере проекта «Шесть городов» вы можете посмотреть, как должен выглядеть проект после выполнения этого задания.

#### Задача

Запустите приложение и посмотрите на него со стороны инструментов React DevTools и Redux DevTools. Посмотрите, как выполняется перерисовка компонентов (с включённым флагом «highlight»), посмотрите, как работает Timeline-отладка. Найдите узкие места и попытайтесь устранить их с помощью:

`useMemo`,
React.memo,
`useCallback`,
`createSelector` (из пакета RTK),
созданием вспомогательных компонентов,
и так далее.
Пересмотрите код для взаимодействия с Redux. Разбейте редьюсер в соответствии с предметной областью. Убедитесь, что редьюсеры не содержат побочных эффектов.

### Оптимизируй это (часть 1)

Архив проекта

В данном задании мы научимся разбивать наш store на несколько частей для удобной поддержки и расширения.

Пересматриваем поля в хранилище, упрощаем reducer
Наше хранилище можно разделить на три логические части:

- SITE_DATA — кусок с данными о предложениях, отзывах и т.п
- SITE_PROCESS — кусок данных о процессах, происходящих на сайте (типы сортировок, текущий активный город)
- USER_PROCESS — кусок данных о процессах, которые касаются пользователя (авторизация, данные о пользователе)

`src/const.ts`

```ts
export enum StoreSlice {
  SiteData = 'SITE_DATA',
  SiteProcess = 'SITE_PROCESS',
  UserProcess = 'USER_PROCESS',
}
```

Создадим соответствующие слайсы в папке store, разобьем большой reducer на три маленьких:

`src/store/site-data/site-data.ts`

```ts
import { createSlice } from '@reduxjs/toolkit';

import type { SiteData } from '../../types/state';
import { StoreSlice } from '../../const';
import { fetchOffers, fetchOffer, fetchNearbyOffers, fetchComments, postComment } from '../action';

const initialState: SiteData = {
  offers: [],
  isOffersLoading: false,
  offer: null,
  isOfferLoading: false,
  nearbyOffers: [],
  comments: [],
};

export const siteData = createSlice({
  name: StoreSlice.SiteData,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchOffers.pending, (state) => {
        state.isOffersLoading = true;
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.offers = action.payload;
        state.isOffersLoading = false;
      })
      .addCase(fetchOffer.pending, (state) => {
        state.isOfferLoading = true;
      })
      .addCase(fetchOffer.fulfilled, (state, action) => {
        state.offer = action.payload;
        state.isOfferLoading = false;
      })
      .addCase(fetchOffer.rejected, (state) => {
        state.isOfferLoading = false;
      })
      .addCase(fetchNearbyOffers.fulfilled, (state, action) => {
        state.nearbyOffers = action.payload;
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.comments = action.payload;
      })
      .addCase(postComment.fulfilled, (state, action) => {
        state.comments = action.payload;
      });
  }
});
```

`src/store/site-process/site-process.ts`

```ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { SiteProcess } from '../../types/state';
import type { CityName, SortName } from '../../types/types';
import { cities, CityLocation, StoreSlice } from '../../const';

const initialState: SiteProcess = {
  city: {
    name: cities[0],
    location: CityLocation[cities[0]],
  },
  sorting: 'Popular',
};

export const siteProcess = createSlice({
  name: StoreSlice.SiteProcess,
  initialState,
  reducers: {
    setCity: (state, action: PayloadAction<CityName>) => {
      state.city = {
        name: action.payload,
        location: CityLocation[action.payload],
      };
    },
    setSorting: (state, action: PayloadAction<SortName>) => {
      state.sorting = action.payload;
    }
  },
});

export const { setCity, setSorting } = siteProcess.actions;
```

Обратите внимание, что синхронные action созданные при помощи createAction переносятся сразу в поле reducers, а затем экспортируются как slice.actions

`src/store/user-process/user-process.ts`

```ts
import { createSlice } from '@reduxjs/toolkit';

import type { UserProcess } from '../../types/state';
import { fetchUserStatus, loginUser } from '../action';
import { AuthorizationStatus, StoreSlice } from '../../const';

const initialState: UserProcess = {
  authorizationStatus: AuthorizationStatus.NoAuth,
  user: ''
};

export const userProcess = createSlice({
  name: StoreSlice.UserProcess,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchUserStatus.fulfilled, (state, action) => {
        state.user = action.payload.email;
        state.authorizationStatus = AuthorizationStatus.Auth;
      })
      .addCase(fetchUserStatus.rejected, (state) => {
        state.authorizationStatus = AuthorizationStatus.NoAuth;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.authorizationStatus = AuthorizationStatus.Auth;
      });
  }
});
```

`src/types/state.ts`

```ts
import type { Offer, Comment, City, SortName, User } from './types';
import { AuthorizationStatus } from '../const';

export type SiteData = {
    offers: Offer[];
    isOffersLoading: boolean;
    offer: Offer | null;
    isOfferLoading: boolean;
    nearbyOffers: Offer[];
    comments: Comment[];
};

export type SiteProcess = {
    city: City;
    sorting: SortName;
}

export type UserProcess = {
    authorizationStatus: AuthorizationStatus;
    user: User['email'];
}
```

После разбивания одного большого reducer на несколько маленьких, нам следует их как-то соединить с нашим store — воспользуемся combineReducers:

`src/store/root-reducer.ts`

```ts
import { combineReducers } from '@reduxjs/toolkit';

import { siteData } from './site-data/site-data';
import { siteProcess } from './site-process/site-process';
import { userProcess } from './user-process/user-process';
import { StoreSlice } from '../const';

export const rootReducer = combineReducers({
  [StoreSlice.SiteData]: siteData.reducer,
  [StoreSlice.SiteProcess]: siteProcess.reducer,
  [StoreSlice.UserProcess]: userProcess.reducer,
});
```

Обратите внимание, что на самом деле в конечном у нас будет один reducer, как и раньше, но теперь поддержка и его расширение стали намного проще — каждому логическому кусочку будет соответствовать своё поле в store.

Готово, однако теперь эти данные нужно забирать по новым полям, познакомимся с новым понятием — selectors. Помните те анонимные функции, которые мы передавали в `useAppSelector` хук? Это и есть селекторы, давайте создадим для каждого слайса свои селекторы, чтобы в дальнейшем использовать их в наших компонентах:

`src/store/site-data/selectors.ts`

```ts
import type { State } from '../../types/state';
import type { Offer, Comment } from '../../types/types';
import { Comparator, StoreSlice } from '../../const';
import { getCity, getSorting } from '../site-process/selectors';

export const getIsOffersLoading = ({ [StoreSlice.SiteData]: SITE_DATA }: State): boolean => SITE_DATA.isOffersLoading;
export const getOffers = ({ [StoreSlice.SiteData]: SITE_DATA}: State): Offer[] => SITE_DATA.offers;

export const getIsOfferLoading = ({ [StoreSlice.SiteData]: SITE_DATA }: State): boolean => SITE_DATA.isOfferLoading;
export const getOffer = ({ [StoreSlice.SiteData]: SITE_DATA }: State): Offer | null => SITE_DATA.offer;

export const getNearbyOffers = ({ [StoreSlice.SiteData]: SITE_DATA }: State): Offer[] => SITE_DATA.nearbyOffers;
export const getComments = ({ [StoreSlice.SiteData]: SITE_DATA }: State): Comment[] => SITE_DATA.comments;
```

`src/store/site-process/selectors.ts`

```ts
import { StoreSlice } from '../../const';
import type { State } from '../../types/state';
import type { City, SortName } from '../../types/types';

export const getCity = ({ [StoreSlice.SiteProcess]: SITE_PROCESS }: State): City => SITE_PROCESS.city;
export const getSorting = ({ [StoreSlice.SiteProcess]: SITE_PROCESS }: State): SortName => SITE_PROCESS.sorting;
```

`src/store/user-process/selectors.ts`

```ts
import { AuthorizationStatus, StoreSlice } from '../../const';
import type { State } from '../../types/state';
import type { User } from '../../types/types';

export const getAuthorizationStatus = ({ [StoreSlice.UserProcess]: USER_PROCESS }: State): AuthorizationStatus => USER_PROCESS.authorizationStatus;
export const getUser = ({ [StoreSlice.UserProcess]: USER_PROCESS }: State): User['email'] => USER_PROCESS.user;
```

Теперь обновим все наши компоненты, передав нужные селекторы в `useAppSelector`, например:

`src/components/header/header.tsx`

```tsx
import { Link } from 'react-router-dom';

import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppSelector } from '../../hooks';
import { getAuthorizationStatus, getUser } from '../../store/user-process/selectors';

const Header = () => {
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const user = useAppSelector(getUser);

  return (
    <header className="header">
      <div className="container">
        <div className="header__wrapper">
          <div className="header__left">
            <Link className="header__logo-link header__logo-link--active" to={AppRoute.Root}>
              <img
                className="header__logo"
                src="img/logo.svg"
                alt="6 cities logo"
                width="81"
                height="41"
              />
            </Link>
          </div>
          <nav className="header__nav">
            <ul className="header__nav-list">
              {authorizationStatus === AuthorizationStatus.Auth && (
                <li className="header__nav-item user">
                  <Link
                    className="header__nav-link header__nav-link--profile"
                    to={AppRoute.Favorites}
                  >
                    <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                    <span className="header__user-name user__name">
                      {user}
                    </span>
                    <span className="header__favorite-count">3</span>
                  </Link>
                </li>)}
              <li className="header__nav-item">
                <Link className="header__nav-link" to={AppRoute.Login}>
                  <span className="header__signout">{authorizationStatus === AuthorizationStatus.Auth ? 'Sign out' : 'Sign in'}</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};
```

Займёмся оптимизацией
Первое о чём можно позаботиться — это сложные селекторы, у нас есть один такой, который фильтрует данные по городам, а затем сортирует. Этот селектор будет выполняться на каждом изменении store, однако его можно мемоизировать при помощи функции `createSelector`:

`src/store/site-data/selectors.ts`

```ts
import { createSelector } from '@reduxjs/toolkit';

import type { State } from '../../types/state';
import type { Offer } from '../../types/types';
import { Comprator, StoreSlice } from '../../const';
import { getCity, getSorting } from '../site-process/selectors';

export const getOffers = ({ [StoreSlice.SiteData]: SITE_DATA}: State): Offer[] => SITE_DATA.offers;

export const selectOffers = createSelector(
  [getOffers, getCity, getSorting],
  (offers, city, sorting) => offers.filter((offer) => offer.city.name === city.name).sort(Comprator[sorting])
);
```

Второе, о чем следует подумать — ререндеринг множественных элементов, например, в компоненте Header — при выборе нового города перерисовывается весь список, хотя по логике должно перерисовываться только два пункта — новый активный и тот, что был активным до этого. Сделать это мы можем при помощи React.memo — HOC функции, в которую будет оборачиваться наш компонент. При совпадении новых `props` к старым компонент перестанет ререндриться. Рассмотрим, какие `props` есть у компонента элемента списка City:

- name — строка
- isActive — булево значение
- `onClick` — функция callback
Поскольку memo сравнивает значения shallow (по ссылке), нужно убедиться, чтобы ссылка на `onClick` не менялась между рендерами. В этом нам поможет хук `useCallback`:

`src/components/cities-list/cities-list.tsx`

```tsx
import { useCallback } from 'react';

import type { CityName } from '../../types/types';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { setCity } from '../../store/site-process/site-process';
import City from '../city/city';
import { cities } from '../../const';
import { getCity } from '../../store/site-process/selectors';

const CitiesList = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const activeCity = useAppSelector(getCity);

  const handleCityClick = useCallback((name: CityName) => {
    dispatch(setCity(name));
  }, [dispatch]);

  return (
    <ul className="locations__list tabs__list">
      {cities.map((city) => (
        <City key={city} name={city} isActive={city === activeCity.name} onClick={handleCityClick} />
      ))}
    </ul>
  );
};
```

Убедимся, что элементы списка теперь не перерендриваются лишний раз, а store разделён на несколько слайсов:

### 8.10. Оптимизируй это (Часть 2)

На примере проекта «Шесть городов» вы можете посмотреть, как должен выглядеть проект после выполнения этого задания.

six-cities
Пришло время подумать и предусмотреть ситуацию, когда предложения по аренде отсутствуют (например, сервер не вернул предложений). В этом случае необходимо как-то сообщить пользователю, что информации для него нет. Для подобных ситуаций у главной страницы предусмотрено отдельное состояние.

В первой части этого задания необходимо создать дополнительный компонент. Он должен рендериться на главной странице, если сервер не вернул предложения по аренде. А во второй части задания реализовать функцию добавления понравившегося предложения по аренде в избранное.

#### Задача

Создайте новый компонент. Компонент рендерится на главной странице в случае отсутствия предложений по аренде. Разметку для компонента вы можете найти в файле `main-empty.html`.

Реализуйте функцию добавления понравившегося объявления в избранное. Клик по кнопке «Избранное» отправляет серверу запрос на добавление предложения по аренде в избранное. При успешном выполнении операции меняется состояние кнопки «Добавить в избранное» и актуализируется количество объявлений в избранном (отображается в шапке, рядом с email авторизованного пользователя).

Повторный клик по кнопке «Добавить в избранное» приводит к обратному действию: формируется запрос к серверу на удаление объявления из избранного. При успешном выполнении актуализируется количество объявлений в избранном.

Если пользователь не авторизован, то выполняется перенаправление на страницу «Login». Подробная информация о взаимодействии с сервером приведена в техническом задании к проекту.

Предложения по аренде, добавленные в «Избранное», отображаются на странице «Favorites». Для получения списка предложений, добавленных в избранное, необходимо выполнить соответствующий запрос к серверу (смотри техническое задание к проекту). Страница «Favorites» доступна только авторизованным пользователям. Если пользователь не авторизован, выполняется перенаправление на страницу «Login».

### Оптимизируй это (часть 2)

Архив проекта

В этом задании мы доработаем работы с избранными предложениями.

#### Создаём заглушку, если не пришло ни одного предложения

Могут быть такие ситуации, что сервер ничего не прислал или пользователь выбрал такие фильтры, что по ним ничего не нашлось. Нужно предусмотреть такой случай, добавив компонент CardListEmpty:

`src/components/card-list-empty/card-list-empty.tsx`

```tsx
import { CityName } from '../../types/types';

type CardListEmptyProps = {
  city: CityName
}

const CardListEmpty = ({ city }: CardListEmptyProps): JSX.Element => (
  <section className="cities__no-places">
    <div className="cities__status-wrapper tabs__content">
      <b className="cities__status">No places to stay available</b>
      <p className="cities__status-description">We could not find any property available at the moment in {city}</p>
    </div>
  </section>
);
```

Подключим вновь созданный компонент, а так же доработаем старый — CardList:

`src/components/card-list/card-list.tsx`

```tsx
import type { SortName } from '../../types/types';

import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { setSorting } from '../../store/site-process/site-process';
import Card from '../card/card';
import Map from '../map/map';
import SortingList from '../sorting-list/sorting-list';
import Spinner from '../spinner/spinner';
import { getCity, getSorting } from '../../store/site-process/selectors';
import { getIsOffersLoading, selectOffers } from '../../store/site-data/selectors';
import CardListEmpty from '../card-list-empty/card-list-empty';

const CardList = (): JSX.Element => {
  ...
  const activeCity = useAppSelector(getCity);
  const offers = useAppSelector(selectOffers);

  const isEmpty = offers.length === 0;

    ...

  return (
    <div className={`cities__places-container container${isEmpty ? ' cities__places-container page__main--index-empty' : ''}`}>
      {isEmpty ? <CardListEmpty city={activeCity.name} /> : (
        <section className="cities__places places">
          ...
        </section>)}
      <div className="cities__right-section">
        {!isEmpty && <Map locations={offers.map(({ id, location }) => ({ id, ...location }))} city={activeCity} activeOffer={activeOffer} />}
      </div>
    </div>
  );
};
```

#### Обращаемся к серверу за избранными предложениями

Повторяем уже известную нам схему async action → reducer → компонент (и не забываем про флаг загрузки — он поможет нам показать Spinner):

`src/store/action.ts`

```ts
import type { History } from 'history';
import type { AxiosInstance } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

import type { Offer } from '../types/types';
import { ApiRoute, HttpCode } from '../const';
import { Token } from '../utils';

type Extra = {
  api: AxiosInstance,
  history: History
}

export const Action = {
  FETCH_FAVORITE_OFFERS: 'offers/fetch-favorite',
};

export const fetchFavoriteOffers = createAsyncThunk<Offer[], undefined, { extra: Extra }>(
  Action.FETCH_FAVORITE_OFFERS,
  async (_, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<Offer[]>(ApiRoute.Favorite);

    return data;
  });
```

`src/store/site-data/site-data.ts`

```ts
import { createSlice } from '@reduxjs/toolkit';

import type { SiteData } from '../../types/state';
import { StoreSlice } from '../../const';
import { fetchFavoriteOffers } from '../action';

const initialState: SiteData = {
    ...
  favoriteOffers: [],
  isFavoriteOffersLoading: false,
};

export const siteData = createSlice({
  name: StoreSlice.SiteData,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchFavoriteOffers.pending, (state) => {
        state.isFavoriteOffersLoading = true;
      })
      .addCase(fetchFavoriteOffers.fulfilled, (state, action) => {
        state.favoriteOffers = action.payload;
        state.isFavoriteOffersLoading = false;
      })
      .addCase(fetchFavoriteOffers.rejected, (state) => {
        state.isFavoriteOffersLoading = false;
      })
    }
});
```

`src/store/site-data/selectors.ts`

```ts
export const getIsFavoriteOffersLoading = ({ [StoreSlice.SiteData]: SITE_DATA }: State): boolean => SITE_DATA.isFavoriteOffersLoading;
export const getFavoriteOffers = ({ [StoreSlice.SiteData]: SITE_DATA}: State): Offer[] => SITE_DATA.favoriteOffers;
```

`src/pages/favorites/favorites.tsx`

```tsx
import Card from '../../components/card/card';
import Spinner from '../../components/spinner/spinner';
import { useAppSelector } from '../../hooks';
import { getFavoriteOffers, getIsFavoriteOffersLoading } from '../../store/site-data/selectors';
import type { Offer } from '../../types/types';

const Favorites = (): JSX.Element => {
  const isFavoriteOffersLoading = useAppSelector(getIsFavoriteOffersLoading);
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

  if (isFavoriteOffersLoading) {
    return <Spinner />;
  }

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <a className="header__logo-link" href="main.html">
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width={81} height={41} />
              </a>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <a className="header__nav-link header__nav-link--profile" href="#">
                    <div className="header__avatar-wrapper user__avatar-wrapper">
                    </div>
                    <span className="header__user-name user__name">Oliver.conner@gmail.com</span>
                    <span className="header__favorite-count">3</span>
                  </a>
                </li>
                <li className="header__nav-item">
                  <a className="header__nav-link" href="#">
                    <span className="header__signout">Sign out</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
      <main className="page__main page__main--favorites">
        <div className="page__favorites-container container">
          <section className="favorites">
            <h1 className="favorites__title">Saved listing</h1>
            <ul className="favorites__list">
              {Object.entries(groupedOffersByCity).map(([city, groupedOffers]) => (
                <li className="favorites__locations-items" key={city}>
                  <div className="favorites__locations locations locations--current">
                    <div className="locations__item">
                      <a className="locations__item-link" href="#">
                        <span>{city}</span>
                      </a>
                    </div>
                  </div>
                  <div className="favorites__places">
                    {groupedOffers.map((offer) => <Card key={offer.id} {...offer} place="favorites" />)}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <footer className="footer container">
        <a className="footer__logo-link" href="main.html">
          <img className="footer__logo" src="img/logo.svg" alt="6 cities logo" width={64} height={33} />
        </a>
      </footer>
    </div>
  );
};
```

Обратите внимание, что если зайти на страницу Favorite, то мы не увидим ожидаемого поведения — списка избранных предложений, а получим перенаправление на страницу Login.

Дело в логике компонента `PrivateRoute` — он перенаправляет нас, если мы не залогинены, однако процесс проверки авторизации асинхронный, поэтому стоит подождать какое-то время. Добавим соответствующую логику:

`src/const.ts`

```ts
export enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknown = 'UNKNOWN',
}
```

`src/components/private-route/private-route.tsx`

```tsx
import { Navigate } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppSelector } from '../../hooks';
import { getAuthorizationStatus } from '../../store/user-process/selectors';
import Spinner from '../spinner/spinner';

type PrivateRouteProps = {
  children: JSX.Element;
}

const PrivateRoute = ({ children }: PrivateRouteProps): JSX.Element => {
  const authorizationStatus = useAppSelector(getAuthorizationStatus);

  if (authorizationStatus === AuthorizationStatus.Unknown) {
    return <Spinner />;
  }

  return (
    authorizationStatus === AuthorizationStatus.Auth
      ? children
      : <Navigate to={AppRoute.Login} />
  );
};
```

#### Добавляем предложения в избранное

Теперь добавим логику добавления предложения в избранное — подготовим очередной action:

`src/types/types.ts`

```ts
export type FavoriteAuth = Pick<Offer, 'id'> & { status: 1 | 0 }
```

`src/store/action.ts`

```ts
import type { History } from 'history';
import type { AxiosInstance, AxiosError } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

import type { Offer, FavoriteAuth } from '../types/types';
import { ApiRoute, AppRoute, HttpCode } from '../const';
import { Token } from '../utils';

type Extra = {
  api: AxiosInstance,
  history: History
}

export const Action = {
  POST_FAVORITE: 'offer/post-favorite',
};

export const postFavorite = createAsyncThunk<Offer, FavoriteAuth, { extra: Extra }>(
  Action.POST_FAVORITE,
  async ({ id, status }, { extra }) => {
    const { api, history } = extra;

    try {
      const { data } = await api.post<Offer>(`${ApiRoute.Favorite}/${id}/${status}`);

      return data;
    } catch (error) {
      const axiosError = error as AxiosError;

      if (axiosError.response?.status === HttpCode.NoAuth) {
        history.push(AppRoute.Login);
      }

      return Promise.reject(error);
    }
  });
```

Обратите внимание, что если пользователь незалогинен, то его стоит перенаправлять на страницу Login. Похожий механизм мы реализовали в fetchOffer со страницей NotFound.

`src/store/site-data/site-data.ts`

```ts
import { createSlice } from '@reduxjs/toolkit';

import type { SiteData } from '../../types/state';
import { StoreSlice } from '../../const';
import { postFavorite } from '../action';

const initialState: SiteData = {
  offers: [],
  offer: null,
  favoriteOffers: [],
};

export const siteData = createSlice({
  name: StoreSlice.SiteData,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(postFavorite.fulfilled, (state, action) => {
        const updatedOffer = action.payload;
        state.offers = state.offers.map((offer) => offer.id === updatedOffer.id ? updatedOffer : offer);

        if (state.offer && state.offer.id === updatedOffer.id) {
          state.offer = updatedOffer;
        }

        if (updatedOffer.isFavorite) {
          state.favoriteOffers = state.favoriteOffers.concat(updatedOffer);
        } else {
          state.favoriteOffers = state.favoriteOffers.filter((favoriteOffer) => favoriteOffer.id !== updatedOffer.id);
        }
      });
  }
});
```

Обратите внимание, что нам стоит изменить три поля:

- offer — изменить текущее предложение, если изменение было произведен по нему
- offers — обновить нужное предложение в списке всех объявлений
- favoriteOffers — добавить или удалить нужное предложение
Далее стоит отметить, что элемент закладки встречается сразу в нескольких местах — в компоненте карточки Card и на странице избранного, чтобы логику добавления было легче поддерживать — вынесем этот элемент в отдельный компонент Bookmark:

`src/components/bookmark/bookmark.tsx`

```tsx
import { Offer } from '../../types/types';

import { useAppDispatch } from '../../hooks';
import { postFavorite } from '../../store/action';

type BookmarkProps = {
    id: Offer['id'];
    isActive: boolean;
    place?: 'place-card' | 'property'
}

const Bookmark = ({ id, isActive, place = 'place-card' }: BookmarkProps) => {
  const dispatch = useAppDispatch();

  const handleButtonClick = () => {
    dispatch(postFavorite({
      id,
      status: isActive ? 0 : 1
    }));
  };

  return (
    <button
      onClick={handleButtonClick}
      className={`${place}__bookmark-button button${isActive ? ` ${place}__bookmark-button--active` : ''
      }`}
      type="button"
    >
      <svg className="place-card__bookmark-icon" width={place === 'property' ? 31 : 18} height={place === 'property' ? 33 : 19}>
        <use xlinkHref="#icon-bookmark"></use>
      </svg>
      <span className="visually-hidden">{isActive ? 'From' : 'To'} bookmarks</span>
    </button>
  );
};
```

Обратите внимание, что в данном компоненте мы используем через хук только dispatch, а данные мы будем принимать через `props`:isActive — статус избранного и id — чтобы понимать к какому предложению относится данная закладка.
Дополнительно можно заметить, что в компоненте Card и на странице Property компонент отличается размером и классом, поэтому будем использовать уже известный нам подход через propplace.

Подключим наш компонент Bookmark в нужные места, а так же дополнительно произведем оптимизацию через memo в компоненте Card, чтобы он обновлялся только в том случае, когда флаг `isFavorite` сменился на противоположный:

`src/components/card/card.tsx`

```tsx
import { memo } from 'react';
import { Link } from 'react-router-dom';

import type { Offer } from '../../types/types';
import { AppRoute } from '../../const';
import { getStarsWidth } from '../../utils';
import Bookmark from '../bookmark/bookmark';

type CardProps = Offer & {
  onMouseEnter?: (id: number) => void;
  onMouseLeave?: () => void;
  place?: 'cities' | 'favorites' | 'near-places';
};

const Card = ({
  id,
  price,
  rating,
  title,
  isPremium,
  isFavorite,
  previewImage,
  type,
  place = 'cities',
  onMouseEnter = () => void 0,
  onMouseLeave = () => void 0,
}: CardProps): JSX.Element => {
  const handleMouseEnter = () => {
    onMouseEnter(id);
  };

  return (
    <article
      className={`${place}__card place-card`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className={`${place}__image-wrapper place-card__image-wrapper`}>
        <a href="#">
          <img
            className="place-card__image"
            src={previewImage}
            width={place === 'favorites' ? 150 : 260}
            height={place === 'favorites' ? 110 : 200}
            alt="Place"
          />
        </a>
      </div>
      <div className="place-card__info">
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{price}</b>
            <span className="place-card__price-text">&#47;&nbsp;night</span>
          </div>
          <Bookmark id={id} isActive={isFavorite} />
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span
              style={{
                width: getStarsWidth(rating),
              }}
            >
            </span>
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <h2 className="place-card__name">
          <Link to={`${AppRoute.Property}/${id}`}>{title}</Link>
        </h2>
        <p className="place-card__type">{type}</p>
      </div>
    </article>
  );
};

export default memo(Card, (prevProps, nextProps) => prevProps.isFavorite === nextProps.isFavorite);
```

`src/pages/property/property.tsx`

```tsx
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

import ReviewList from '../../components/review-list/review-list';
import Map from '../../components/map/map';
import Card from '../../components/card/card';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { fetchOffer, fetchNearbyOffers, fetchComments, postComment } from '../../store/action';
import Spinner from '../../components/spinner/spinner';
import { getStarsWidth } from '../../utils';
import { CommentAuth } from '../../types/types';
import { getAuthorizationStatus } from '../../store/user-process/selectors';
import { getComments, getIsOfferLoading, getNearbyOffers, getOffer } from '../../store/site-data/selectors';
import Bookmark from '../../components/bookmark/bookmark';

const Property = (): JSX.Element | null => {
  const params = useParams();
  const dispatch = useAppDispatch();
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const isOfferLoading = useAppSelector(getIsOfferLoading);
  const offer = useAppSelector(getOffer);
  const nearbyOffers = useAppSelector(getNearbyOffers);
  const comments = useAppSelector(getComments);

  useEffect(() => {
    const { id } = params;
    if (id) {
      const parsedId = Number(id);
      dispatch(fetchOffer(parsedId));
      dispatch(fetchNearbyOffers(parsedId));
      dispatch(fetchComments(parsedId));
    }
  }, [params, dispatch]);

  if (isOfferLoading) {
    return <Spinner />;
  }

  if (!offer) {
    return null;
  }

  const { id, images, isPremium, isFavorite, title, rating, type, bedrooms, maxAdults, price, goods, host, description, city, location } = offer;

  const locations = nearbyOffers.map(({ id: nearbyId, location: nearbyLocation, }) => ({ id: nearbyId, ...nearbyLocation }));
  locations.push({ id, ...location });

  const onFormSubmit = (formData: Omit<CommentAuth, 'id'>) => {
    dispatch(postComment({ id, ...formData }));
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <a className="header__logo-link" href="main.html">
                <img className="header__logo" src="img/logo.svg" alt="6 cities logo" width={81} height={41} />
              </a>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <a className="header__nav-link header__nav-link--profile" href="#">
                    <div className="header__avatar-wrapper user__avatar-wrapper">
                    </div>
                    <span className="header__user-name user__name">Oliver.conner@gmail.com</span>
                    <span className="header__favorite-count">3</span>
                  </a>
                </li>
                <li className="header__nav-item">
                  <a className="header__nav-link" href="#">
                    <span className="header__signout">Sign out</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
      <main className="page__main page__main--property">
        <section className="property">
          <div className="property__gallery-container container">
            <div className="property__gallery">
              {images.map((image) => (
                <div key={image} className="property__image-wrapper">
                  <img className="property__image" src={image} alt="Studio" />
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
                  {type}
                </li>
                <li className="property__feature property__feature--bedrooms">
                  {bedrooms} Bedrooms
                </li>
                <li className="property__feature property__feature--adults">
                  Max {maxAdults} adults
                </li>
              </ul>
              <div className="property__price">
                <b className="property__price-value">€{price}</b>
                <span className="property__price-text">&nbsp;night</span>
              </div>
              <div className="property__inside">
                <h2 className="property__inside-title">What's inside</h2>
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
              <ReviewList reviews={comments} authorizationStatus={authorizationStatus} onSubmit={onFormSubmit} />
            </div>
          </div>
          <Map city={city} locations={locations} activeOffer={id} place="property" />
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">Other places in the neighbourhood</h2>
            <div className="near-places__list places__list">
              {nearbyOffers.map((nearbyOffer) => <Card key={nearbyOffer.id} {...nearbyOffer} place="near-places" />)}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
```

Проверяем избранные предложения, добавление в избранное, а так же пустую страницу объявлений, а бонусом — оптимизацию Card:

## Навигация

[↑ Оглавление](../README.md) · [← 07 Серверные данные, вход и отзывы](07-api-and-auth.md) · [09 Автоматизированные тесты и финальные сценарии →](09-testing-and-finalization.md)
