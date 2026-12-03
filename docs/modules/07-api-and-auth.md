# 07. Серверные данные, вход и отзывы

[↑ Оглавление](../README.md) · [← 06 Выбор города, сортировка и синхронизация карты](06-state-management.md) · [08 Разделение состояния и серверное избранное →](08-optimization.md)

[Подход](#подход-к-решению) · [Реализация](#техническая-реализация) · [Результат](#результат) · [Проверка](#проверка-результата) · [Навыки](#демонстрируемые-навыки) · [История](#история-разработки) · [Учебные задания](#учебные-задания)

## Краткое содержание

Каталог загружает предложения с сервера и показывает ожидание ответа. Приложение узнаёт, вошёл ли пользователь, а страница предложения получает описание, соседние варианты и отзывы по адресу.

## Цель и проблема

Локальные данные подходят для разработки экрана. Каталогу с реальными записями нужны запросы, обработка ожидания и единое правило передачи сессии.

## Подход к решению

1. Подключить клиент Axios для запросов каталога и хранить состояние загрузки.
2. Проверять сессию при запуске и обновлять её после входа.
3. Загружать страницу предложения по идентификатору и связывать отправку отзыва с этим объектом.

## Техническая реализация

В `7.10` хранилище передаёт Axios в асинхронное действие `fetchOffers`, а `Spinner` зависит от флага загрузки. `7.11` добавляет проверку сессии `fetchUserStatus` и вход `loginUser`. `Token` хранит полученное значение в `localStorage`, а перехватчик Axios подставляет его в заголовок `x-token`. В снимке `274b636` вход вызывает `window.history.back()`. В `7.12` появляется общий объект `history`. В итоговой версии после входа приложение ведёт в каталог.

[`src/pages/property/property.tsx`](https://github.com/zarram89/htmlacademy-react-sixcities/blob/edfb494b36467599bbf1631dc3ecb476815b2836/src/pages/property/property.tsx#L23-L30)

```tsx
    const { id } = params;
    if (id) {
      const parsedId = Number(id);
      dispatch(fetchOffer(parsedId));
      dispatch(fetchNearbyOffers(parsedId));
      dispatch(fetchComments(parsedId));
    }
  }, [params, dispatch]);
```

Эффект запускает три операции для одного идентификатора. `fetchOffer` обрабатывает ответ 404 переходом на экран ошибки, а `fetchNearbyOffers` и `fetchComments` обновляют отдельные поля хранилища. `ReviewList` показывает форму вошедшему пользователю. `postComment` отправляет отзыв, а ответ API обновляет список.

## Обоснование подхода

Ретроспективно общий Axios-клиент устраняет повторение настроек и заголовка в отдельных запросах. Внедрение клиента в асинхронные действия позволяет позже подменять ответы в тестах. Правило показа формы проверяется в интерфейсе, само разрешение на запись проверяет сервер.

## Результат

Приложение перешло от локального каталога к учебному API. В исходниках прослеживаются статусы ожидания, клиентская проверка сессии, загрузка деталей и отправка отзыва.

## Проверка результата

В финальном оригинале браузерная проверка подтвердила загрузку каталога из учебного API и открытие предложения. Проверка входа с аккаунтом и отправки отзыва в этой браузерной сверке отсутствует. Для примеров автоматизированных проверок см. [модуль 09](09-testing-and-finalization.md).

## Демонстрируемые навыки

- Axios, типизированные асинхронные действия Redux Toolkit и работа с состоянием запроса.
- Передача сессии, загрузка связанных данных и отображение ошибок маршрута.

## История разработки

- **7.10.** Axios, каталог из API и индикатор загрузки. Историческая ветка `module7-task1`. [7aca90f](https://github.com/zarram89/htmlacademy-react-sixcities/commit/7aca90f791caebc0b3c2bd9a6a03f6f6ccd7488a) · [№6](https://github.com/zarram89/htmlacademy-react-sixcities/pull/6) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/c66a781af2d153f52b01cf8496255d12fed1408d)
- **7.11.** Проверка сессии, вход и токен. Историческая ветка `module7-task2`. [274b636](https://github.com/zarram89/htmlacademy-react-sixcities/commit/274b636726f04ac7624906876c3afeac5ac7013b) · [№7](https://github.com/zarram89/htmlacademy-react-sixcities/pull/7) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/126c612a32f3e25e9edb73031acd84128ed13b97)
- **7.12.** Детали объекта, соседние предложения и отзывы. Историческая ветка `module7-task3`. [edfb494](https://github.com/zarram89/htmlacademy-react-sixcities/commit/edfb494b36467599bbf1631dc3ecb476815b2836) · [№8](https://github.com/zarram89/htmlacademy-react-sixcities/pull/8) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/df0b4436fc5d247a31d088e5c0d48f71fb90e713)

### Исходники этапа

- [`src/store/action.ts` в 7aca90f](https://github.com/zarram89/htmlacademy-react-sixcities/blob/7aca90f791caebc0b3c2bd9a6a03f6f6ccd7488a/src/store/action.ts)
- [`src/api.ts` в 274b636](https://github.com/zarram89/htmlacademy-react-sixcities/blob/274b636726f04ac7624906876c3afeac5ac7013b/src/api.ts)
- [`src/pages/login/login.tsx` в 274b636](https://github.com/zarram89/htmlacademy-react-sixcities/blob/274b636726f04ac7624906876c3afeac5ac7013b/src/pages/login/login.tsx)
- [`src/store/action.ts` в edfb494](https://github.com/zarram89/htmlacademy-react-sixcities/blob/edfb494b36467599bbf1631dc3ecb476815b2836/src/store/action.ts)
- [`src/pages/property/property.tsx` в edfb494](https://github.com/zarram89/htmlacademy-react-sixcities/blob/edfb494b36467599bbf1631dc3ecb476815b2836/src/pages/property/property.tsx)

## Учебные задания

Ниже приведены исходные задания, пояснения и примеры HTML Academy. Подписи показывают назначение известных файлов. [Оригинальный раздел README](https://github.com/zarram89/htmlacademy-react-sixcities/blob/0d1cb31fbcc0b8c3337e70855a18fab448bc2ca4/Readme.md#L2298-L3973)

### 7.10. Истина где-то на сервере

Пришло время подключить проект к боевому серверу, избавиться от тестовых данных и попрактиковаться в работе с новыми инструментами: axios и redux-thunk. В этом задании мы сконфигурируем проект для взаимодействия с удалённым сервером, а затем загрузим реальные данные.

На примере проекта «Шесть городов» вы можете посмотреть, как должен выглядеть проект после выполнения этого задания.

#### Задача

six-cities
Отключите и удалите файл с тестовыми данными. Больше они не понадобятся.

Создайте новый модуль (например, `api.ts`), подключите в нём пакет axios, который уже предустановлен в вашем проекте. Опишите функцию для конфигурирования нового экземпляра axios:

- baseURL — основной адрес сервера (URL). Он будет использоваться для всех относительных адресов. Адрес сервера определён в техническом задании к проекту.
- timeout — 5000.
В файле src/store/index.ts воспользуйтесь функцией из предыдущего шага и сохраните настроенный экземпляр axios в переменную. Затем обновите конфигурирование хранилища: настройте middleware thunk и передайте в extraArgument экземпляр axios.

Напишите код для загрузки и отрисовки списка предложений аренды с сервера. Подробная информация о взаимодействии с сервером приведена в техническом задании. Список предложений должен загружаться при старте приложения.

Создайте новый компонент «Спиннер». Компонент должен отображаться, пока происходит загрузка списка предложений по аренде. Дизайн спиннера остаётся на ваше усмотрение.

### Истина где-то на сервере

В данном задании вы научитесь работать с сервером, а так же управлять асинхронными действиями в redux.

Перед началом выполнения задания удалите папку mocks, в данном задании к серверу мы будем подключать только главную страницу Main, поэтому во всех остальных страницах можно временно передать пустые массивы с данными

Подключаем axios:
Axios позволяет более удобно взаимодействовать с сервером, чем нативный fetch, например, он позволяет создать экземпляры с нужными настройками (это удобно для аутентификации), а так же является кроссбраузерным. Подключим его в соответствующий модуль, а затем создадим экземпляр api:

`src/api.ts`

```ts
import axios, { AxiosInstance } from 'axios';

const BACKEND_URL = 'https://10.react.pages.academy/six-cities';
const REQUEST_TIMEOUT = 5000;

export const createAPI = (): AxiosInstance => {
  const api = axios.create({
    baseURL: BACKEND_URL,
    timeout: REQUEST_TIMEOUT,
  });

  return api;
};
```

`src/store/index.ts`

```ts
import { configureStore } from '@reduxjs/toolkit';

import { createAPI } from '../api';
import { reducer } from './reducer';
import { fetchOffers } from './action';

const api = createAPI();
const store = configureStore({
  reducer
});
```

После создания экземпляра axios, передадим его в качестве дополнительного параметра для нашего store — это удобно тем, что доступ к экземпляру будет доступен во всех action:

`src/store/index.ts`

```ts
import { configureStore } from '@reduxjs/toolkit';

import { createAPI } from '../api';
import { reducer } from './reducer';
import { fetchOffers } from './action';

const api = createAPI();
const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    thunk: {
      extraArgument: api,
    },
  }),
});
```

Делаем запросы к серверу
Ранее мы создавали actionsetOffers, однако теперь action будет не только записывать нужные предложения в store, но и делать запрос, изменим имя у данного action и добавим логики работы с сервером — в этом нам поможет `createAsyncThunk` и наш axios экземпляр, переданный в качестве дополнительного аргумента в наш thunkApi:

`src/store/action.ts`

```ts
import type { AxiosInstance } from 'axios';
import { createAction, createAsyncThunk } from '@reduxjs/toolkit';

import type { CityName, Offer, SortName } from '../types/types';
import { ApiRoute } from '../const';

export const Action = {
  SET_CITY: 'city/set',
  FETCH_OFFERS: 'offers/fetch',
  SET_SORTING: 'sorting/set'
};

export const setCity = createAction<CityName>(Action.SET_CITY);
export const setSorting = createAction<SortName>(Action.SET_SORTING);

export const fetchOffers = createAsyncThunk<Offer[], undefined, { extra: AxiosInstance }>(
  Action.FETCH_OFFERS,
  async (_, { extra: api }) => {
    const { data } = await api.get<Offer[]>(ApiRoute.Offers);

    return data;
  });
```

Обратите внимание, что первый аргумент в асинхронной функции не используется — он нужен для передачи каких-то параметров при dispatch, однако в данном action это не нужно, но будет нужно позднее, например, при загрузке данных конкретного объявления по ID

Далее стоит обновить логику в нашем reducer:

`src/store/reducer.ts`

```ts
import { createReducer } from '@reduxjs/toolkit';

import type { City, Offer, SortName } from '../types/types';

import { setCity, fetchOffers, setSorting } from './action';
import { cities, CityLocation, Sorting } from '../const';

type State = {
  city: City;
  offers: Offer[];
  sorting: SortName;
};

const initialState: State = {
  city: {
    name: cities[0],
    location: CityLocation[cities[0]],
  },
  offers: [],
  sorting: Sorting.Popular,
};

export const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setCity, (state, action) => {
      state.city = {
        name: action.payload,
        location: CityLocation[action.payload],
      };
    })
    .addCase(fetchOffers.fulfilled, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(setSorting, (state, action) => {
      state.sorting = action.payload;
    });
});
```

Обратите внимание, что мы используем свойство `fulfilled`, оно схоже с состоянием Promise и гласит, что запрос был выполнен успешно. Таким образом при успешном запросе в store запишутся нужные предложения об аренде.

Логично, что запрос делается не мгновенно, на задержку влияет множество факторов, в теории пользователь может ждать загрузки несколько секунд, однако его следует как-то уведомить о том, что процесс идёт — нужно показывать индикатор (лоадер, спиннер и тд). Для реализации данной логики создадим дополнительное поле isOffersLoading в store, которое будет гласить, что загрузка активна, по этому признаку в интерфейсе приложения будет рисоваться нужный компонент спиннера. Смена флага isOffersLoading будет происходить благодаря статусам `fulfilled` и `pending`:

`src/store/reducer.ts`

```ts
import { createReducer } from '@reduxjs/toolkit';

import type { City, Offer, SortName } from '../types/types';

import { setCity, fetchOffers, setSorting } from './action';
import { cities, CityLocation, Sorting } from '../const';

type State = {
  city: City;
  offers: Offer[];
  isOffersLoading: boolean;
  sorting: SortName;
};

const initialState: State = {
  city: {
    name: cities[0],
    location: CityLocation[cities[0]],
  },
  offers: [],
  isOffersLoading: false,
  sorting: Sorting.Popular,
};

export const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setCity, (state, action) => {
      state.city = {
        name: action.payload,
        location: CityLocation[action.payload],
      };
    })
    .addCase(fetchOffers.pending, (state, action) => {
      state.isOffersLoading = true;
    })
    .addCase(fetchOffers.fulfilled, (state, action) => {
      state.offers = action.payload;
      state.isOffersLoading = false;
    })
    .addCase(fetchOffers.rejected, (state, action) => {
      state.isOffersLoading = false;
    })
    .addCase(setSorting, (state, action) => {
      state.sorting = action.payload;
    });
});
```

Остаётся только создать компонент Spinner и отрисовывать его в CardList вместо списка карточек и карты, пока идёт загрузка:

`src/components/spinner/spinner.tsx`

```tsx
const Spinner = (): JSX.Element => <div>Загрузка...</div>;
```

`src/components/card-list/card-list.tsx`

```tsx
import type { SortName } from '../../types/types';

import { useState } from 'react';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { setSorting } from '../../store/action';
import { Comparator} from '../../const';
import Card from '../card/card';
import Map from '../map/map';
import SortingList from '../sorting-list/sorting-list';
import Spinner from '../spinner/spinner';

const CardList = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const activeSorting = useAppSelector((state) => state.sorting);
  const activeCity = useAppSelector((state) => state.city);
  const isOffersLoading = useAppSelector((state) => state.isOffersLoading);
  const offers = useAppSelector((state) => state.offers.filter((offer) => offer.city.name === state.city.name).sort(Comparator[state.sorting]));
  const [activeOffer, setActiveOffer] = useState<number | null>(null);

  const handleCardMouseEnter = (id: number) => {
    setActiveOffer(id);
  };

  const handleCardMouseLeave = () => {
    setActiveOffer(null);
  };

  const onSortingChange = (name: SortName) => {
    dispatch(setSorting(name));
  };

  if (isOffersLoading) {
    return <Spinner />;
  }

  return (
    <>
      <section className="cities__places places">
        <h2 className="visually-hidden">Places</h2>
        <b className="places__found">{offers.length} places to stay in {activeCity.name}</b>
        <SortingList onChange={onSortingChange} activeSorting={activeSorting} />
        <div className="cities__places-list places__list tabs__content">
          {offers.map((offer) => (
            <Card
              key={offer.id}
              {...offer}
              onMouseEnter={handleCardMouseEnter}
              onMouseLeave={handleCardMouseLeave}
            />
          ))}
        </div>
      </section>
      <div className="cities__right-section">
        <Map locations={offers.map(({ id, location }) => ({ id, ...location }))} city={activeCity} activeOffer={activeOffer} />
      </div>
    </>
  );
};
```

Убедимся, что спиннер показывается и данные загружаются:

### 7.11. Добро пожаловать, или посторонним вход воспрещён (часть 1)

Продолжаем взаимодействовать с сервером и на этот раз решим задачу аутентификации. В каждом проекте предусмотрена страница для входа в приложение с помощью комбинации из логина и пароля. В этом задании мы запрограммируем новый компонент и на практике разберёмся с процессом аутентификации.

На примере проекта «Шесть городов» вы можете посмотреть, как должен выглядеть проект после выполнения этого задания.

#### Задача

Определите в глобальном состоянии приложения новое поле authorizationStatus. В нём будем хранить информацию о прохождении авторизации. На основании значения этого поля мы будем принимать решение о необходимости рендеринга компонента авторизации.

Создайте новое действие (action) и обновите функцию-редьюсер для изменения значения поля, созданного в предыдущем шаге.

Опишите новое асинхронное действие (login). Для этого вам потребуется с помощью axios сделать GET-запрос к ресурсу /login на сервере (полная информация о взаимодействии с сервером приведена в техническом задании). Для обработки статуса 401 можно воспользоваться механизмом перехватчиков в axios.

Воспользуйтесь действием (action), созданным в прошлом шаге, и напишите код для проверки прохождения авторизации. Этот код должен выполняться при старте приложения. Если авторизация пройдена, необходимо обновить значение поля authorizationStatus (смотри первый шаг).

Обратите внимание. Пока мы не реализовали код для выполнения авторизации, результатом проверки прохождения авторизации всегда будет отсутствие авторизации. Это нормально.

Обновите ранее созданный компонент `PrivateRoute`. Компонент должен опираться на значение поля authorizationStatus в глобальном состоянии. Для этого вам потребуется подключить компонент `PrivateRoute` к хранилищу.

Доработайте компонент главной страницы. Для гостей в шапке страницы отображается ссылка для перехода на страницу ввода логина и пароля. Для авторизованных пользователей — информация о пользователе (смотри пример в макете) и кнопка для выхода.

Опишите новое асинхронное действие для авторизации. Для этого вам потребуется с помощью axios сделать POST-запрос к ресурсу /login с данными email, password на сервер. В случае успешной авторизации не забудьте поменять статус authorizationStatus на «авторизован».

Обратите внимание. В случае успешной аутентификации сервер вернёт код 200, а в теле запроса вернёт объект вида AuthInfo (подробности в техническом задании). Он содержит токен, который необходимо отправлять на сервер вместе с запросами (подробности в техническом задании).

Сервер может вернуть код 400 (Bad request), который означает, что были переданы не все данные (например, только email). Более подробную информацию об ошибке вы сможете узнать из ответа сервера.

В приложении отсутствует регистрация, поэтому вы можете вводить любые корректные комбинации email/пароль. Пароль не должен состоять из пробелов.

С помощью созданного действия в предыдущем шаге и экрана авторизации реализуйте авторизацию пользователя в приложении по маршруту /login.

Реализуйте логику перехода от экрана авторизации к главной странице.

### Добро пожаловать, или посторонним вход воспрещён (часть 1)

В данном задании мы закрепим знания по работе с сервером, а так же разберем один из методов авторизации.

Добавляем признак авторизации
Статус авторизации — глобальное свойство, которое может понадобиться даже в самых отдаленных уголках нашего приложения, поэтому его однозначно стоит вынести в store:

`src/store/reducer.ts`

```ts
import type { City, Offer, SortName, User } from '../types/types';

import { AuthorizationStatus, cities, CityLocation } from '../const';

type State = {
  city: City;
  offers: Offer[];
  isOffersLoading: boolean;
  sorting: SortName;
  authorizationStatus: AuthorizationStatus;
};

const initialState: State = {
  city: {
    name: cities[0],
    location: CityLocation[cities[0]],
  },
  offers: [],
  isOffersLoading: false,
  sorting: 'Popular',
  authorizationStatus: AuthorizationStatus.NoAuth,
};
```

Логично, что это свойство следует менять после авторизации или окончании сессии, нужный нам action будет делать запрос к серверу, который будет сообщать нам авторизованы мы или нет, а так же возвращать информацию о текущем пользователе User, по какому признаку сервер будет это понимать — разберем позднее. Заведём соответствующий асинхронный action при помощи уже знакомого нам `createAsyncThunk`:

`src/store/action.ts`

```ts
import type { AxiosInstance } from 'axios';
import { createAction, createAsyncThunk } from '@reduxjs/toolkit';

import type { CityName, User, Offer, SortName } from '../types/types';
import { ApiRoute } from '../const';

export const Action = {
  SET_CITY: 'city/set',
  FETCH_OFFERS: 'offers/fetch',
  SET_SORTING: 'sorting/set',
  FETCH_USER_STATUS: 'user/fetch-status'
};

...

export const fetchUserStatus = createAsyncThunk<User, undefined, { extra: AxiosInstance }>(
  Action.FETCH_USER_STATUS,
  async (_, { extra: api }) => {
    const { data } = await api.get<User>(ApiRoute.Login);

    return data;
  });
```

`src/store/reducer.ts`

```ts
import { createReducer } from '@reduxjs/toolkit';

import type { City, Offer, SortName, User } from '../types/types';

import { setCity, fetchOffers, setSorting, fetchUserStatus, loginUser } from './action';
import { AuthorizationStatus, cities, CityLocation, Sorting } from '../const';

type State = {
  city: City;
  offers: Offer[];
  isOffersLoading: boolean;
  sorting: SortName;
  authorizationStatus: AuthorizationStatus;
};

const initialState: State = {
  city: {
    name: cities[0],
    location: CityLocation[cities[0]],
  },
  offers: [],
  isOffersLoading: false,
  sorting: Sorting.Popular,
  authorizationStatus: AuthorizationStatus.NoAuth,
};

export const reducer = createReducer(initialState, (builder) => {
  builder
    ...
    .addCase(fetchUserStatus.fulfilled, (state, action) => {
      state.user = action.payload.email;
      state.authorizationStatus = AuthorizationStatus.Auth;
    })
    .addCase(fetchUserStatus.rejected, (state) => {
      state.authorizationStatus = AuthorizationStatus.NoAuth;
    })
});
```

Логично, что статус авторизации нужно получать сразу при старте приложения, как и знакомый нам ранее fetchOffers, задиспатчим action авторизации (да, пока статус всегда отрицательный, мы расширим эту логику позднее):

`src/store/index.ts`

```ts
import { configureStore } from '@reduxjs/toolkit';

import { createAPI } from '../api';
import { reducer } from './reducer';
import { fetchOffers, fetchUserStatus } from './action';

const api = createAPI();
const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    thunk: {
      extraArgument: api,
    },
  }),
});

store.dispatch(fetchUserStatus());
store.dispatch(fetchOffers());
```

Обновляем компоненты, которые опираются на статус авторизации
Вспомним, созданный нами ранее компонент `PrivateRoute`, ранее мы передавали статус авторизации «в лоб» — через `props`, однако теперь мы можем читать статус авторизации прямо из store, отредактируем наш компонент с уже привычным `useAppSelector`:

`src/components/private-route/private-route.tsx`

```tsx
import { Navigate } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppSelector } from '../../hooks';

type PrivateRouteProps = {
  children: JSX.Element;
}

const PrivateRoute = ({ children }: PrivateRouteProps): JSX.Element => {
  const authorizationStatus = useAppSelector((state) => state.authorizationStatus);

  return (
    authorizationStatus === AuthorizationStatus.Auth
      ? children
      : <Navigate to={AppRoute.Login} />
  );
};
```

`src/components/app/app.tsx`

```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import PrivateRoute from '../private-route/private-route';
import { AppRoute } from '../../const';

const App = (): JSX.Element => (
  <BrowserRouter>
    <Routes>
      ...
      <Route
        path={AppRoute.Favorites}
        element={
          <PrivateRoute>
            <Favorites offers={[]} />
          </PrivateRoute>
        }
      />
            ...
    </Routes>
  </BrowserRouter>
);
```

Так же нам следует создать компонент шапки (Header) нашего приложения — в нём находятся личные данные о пользователи и кнопки для входа или выхода:

`src/components/header/header.tsx`

```tsx
import { Link } from 'react-router-dom';

import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppSelector } from '../../hooks';

const Header = () => {
  const authorizationStatus = useAppSelector((state) => state.authorizationStatus);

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
                      Oliver.conner@gmail.com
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

Обратите внимание, что Header дублируется на всех страницах нашего приложения, добавлять его на все страницы не нужно (а только на главную) — мы сделаем это более гибко в одном из следующих заданий.

Авторизация пользователя
Признак авторизации готов, потребители тоже (наши компоненты), осталось добавить саму логику авторизации по логину и паролю, подготовим соответствующий action, новое свойство user в store для почты пользователя, которая будет отображаться в шапке, а так же схему данных для авторизации UserAuth:

`src/types/types.ts`

```ts
export type User = {
    id: number;
    name: string;
    avatarUrl: string;
    isPro: boolean;
    email: string;
    token: string;
};

export type UserAuth = Pick<User, 'email'> & { password: string };
```

`src/store/action.ts`

```ts
import type { AxiosInstance } from 'axios';
import { createAction, createAsyncThunk } from '@reduxjs/toolkit';

import type { CityName, UserAuth, User, Offer, SortName } from '../types/types';
import { ApiRoute } from '../const';

export const Action = {
  SET_CITY: 'city/set',
  FETCH_OFFERS: 'offers/fetch',
  SET_SORTING: 'sorting/set',
  LOGIN_USER: 'user/login',
  FETCH_USER_STATUS: 'user/fetch-status'
};

...

export const loginUser = createAsyncThunk<UserAuth['email'], UserAuth, { extra: AxiosInstance }>(
  Action.LOGIN_USER,
  async ({ email, password }, { extra: api }) => {
    const { data } = await api.post<User>(ApiRoute.Login, { email, password });

    return email;
  });
```

Обратите внимание, что мы отправляем данные на сервер, для этого используем HTTP метод POST, вместо привычного нам GET. Подробнее про HTTP методы можно прочитать на MDN.

`src/store/reducer.ts`

```ts
import { createReducer } from '@reduxjs/toolkit';

import type { City, Offer, SortName, User } from '../types/types';

import { setCity, fetchOffers, setSorting, fetchUserStatus, loginUser } from './action';
import { AuthorizationStatus, cities, CityLocation, Sorting } from '../const';

type State = {
  city: City;
  offers: Offer[];
  isOffersLoading: boolean;
  sorting: SortName;
  authorizationStatus: AuthorizationStatus;
  user: User['email'];
};

const initialState: State = {
  city: {
    name: cities[0],
    location: CityLocation[cities[0]],
  },
  offers: [],
  isOffersLoading: false,
  sorting: Sorting.Popular,
  authorizationStatus: AuthorizationStatus.NoAuth,
  user: ''
};

export const reducer = createReducer(initialState, (builder) => {
  builder
    ...
    .addCase(loginUser.fulfilled, (state, action) => {
      state.user = action.payload;
      state.authorizationStatus = AuthorizationStatus.Auth;
    });
});
```

Также в теле ответа на запрос loginUser будет приходить token — значение, которое следует посылать с каждым запросом в соответствующем заголовке — так сервер поймёт, что мы авторизованы. Для начала подготовим утилитарный класс Token, который поможет нам забирать, сохранять и удалять token, а сам token будет храниться в `localStorage` для того, чтобы «не терять» его между сессиями:

`src/utils.ts`

```ts
export class Token {
  private static _name = 'six-cities-auth-token';

  static get() {
    const token = localStorage.getItem(this._name);

    return token ?? '';
  }

  static save(token: string) {
    localStorage.setItem(this._name, token);
  }

  static drop() {
    localStorage.removeItem(this._name);
  }
}
```

Помимо сохранения token после успешной авторизации, исходя из ТЗ, нам следует перенаправлять пользователя на предыдущую страницу, для этого воспользуемся API из пакета history, он уже есть в package.json:

`src/history.ts`

```ts
import { createBrowserHistory } from 'history';

const history = createBrowserHistory();
```

`src/components/app/app.tsx`

```tsx
import { unstable_HistoryRouter as HistoryRouter, } from 'react-router-dom';

...

const App = (): JSX.Element => (
  <HistoryRouter history={history}>
    ...
  </HistoryRouter>
);
```

Для более удобной работы с браузерной историей внутри action добавим её, как дополнительный аргумент в наш store, как мы делали это ранее с api:

`src/store/index.ts`

```ts
import { configureStore } from '@reduxjs/toolkit';

import { createAPI } from '../api';
import { reducer } from './reducer';
import history from '../history';

const api = createAPI();
const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    thunk: {
      extraArgument: {
        api,
        history
      },
    },
  }),
});
```

Доработаем наш action для сохранения token и перенаправлением с history, не забывая про обновление остальных action новой схемой extra аргумента:

`src/store/action.ts`

```ts
import type { History } from 'history';
import type { AxiosInstance } from 'axios';
import { createAction, createAsyncThunk } from '@reduxjs/toolkit';

import type { CityName, UserAuth, User, Offer, SortName } from '../types/types';
import { ApiRoute, AppRoute } from '../const';
import { Token } from '../utils';

type Extra = {
  api: AxiosInstance,
  history: History
}

export const Action = {
  SET_CITY: 'city/set',
  FETCH_OFFERS: 'offers/fetch',
  SET_SORTING: 'sorting/set',
  LOGIN_USER: 'user/login',
  FETCH_USER_STATUS: 'user/fetch-status'
};

...

export const loginUser = createAsyncThunk<UserAuth['email'], UserAuth, Extra>(
  Action.LOGIN_USER,
  async ({ email, password }, { extra }) => {
        const { api, history } = extra;
    const { data } = await api.post<User>(ApiRoute.Login, { email, password });
    const { token } = data;

    Token.save(token);
    history.push(AppRoute.Root);

    return email;
  });
```

Наш token сохранён, однако теперь следует его «приклеить» к каждому запросу пользователя в заголовок x-token, в этом нам помогут axios интерцепторы — механизмы, которые позволяют делать различные действия до запроса или после ответа сервера:

`src/api.ts`

```ts
import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { Token } from './utils';

const BACKEND_URL = 'https://10.react.pages.academy/six-cities';
const REQUEST_TIMEOUT = 5000;

export const createAPI = (): AxiosInstance => {
  const api = axios.create({
    baseURL: BACKEND_URL,
    timeout: REQUEST_TIMEOUT,
  });

  api.interceptors.request.use(
    (config: AxiosRequestConfig) => {
      const token = Token.get();

      if (token) {
        config.headers['x-token'] = token;
      }

      return config;
    },
  );

  return api;
};
```

Логика авторизации готова, однако теперь нужно доработать страницу Login, чтобы она могла диспатчить нужный нам action с логином и паролем. Для сбора данных с формы воспользуемся FormData:

`src/pages/login/login.tsx`

```tsx
import type { FormEvent } from 'react';
import type { UserAuth } from '../../types/types';

import { useAppDispatch } from '../../hooks';
import { loginUser } from '../../store/action';

const Login = (): JSX.Element => {
  const dispatch = useAppDispatch();

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const formData = new FormData(form) as Iterable<[UserAuth]>;
    const data = Object.fromEntries(formData);

    dispatch(loginUser(data));
  };
  return (
    <div className="page page--gray page--login">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <a className="header__logo-link" href="main.html">
                <img
                  className="header__logo"
                  src="img/logo.svg"
                  alt="6 cities logo"
                  width={81}
                  height={41}
                />
              </a>
            </div>
          </div>
        </div>
      </header>
      <main className="page__main page__main--login">
        <div className="page__login-container container">
          <section className="login">
            <h1 className="login__title">Sign in</h1>
            <form className="login__form form" action="#" method="post" onSubmit={handleFormSubmit}>
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden">E-mail</label>
                <input
                  className="login__input form__input"
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                />
              </div>
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden">Password</label>
                <input
                  className="login__input form__input"
                  type="password"
                  name="password"
                  placeholder="Password"
                  required
                />
              </div>
              <button
                className="login__submit form__submit button"
                type="submit"
              >
                Sign in
              </button>
            </form>
          </section>
          <section className="locations locations--login locations--current">
            <div className="locations__item">
              <a className="locations__item-link" href="#">
                <span>Amsterdam</span>
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
```

Обратите внимание, что наша форма является неконтролируемой (мы не работаем с ней через state) — это удобно в тех случаях, когда в форме много полей, либо они добавляются/удаляются динамически.

И теперь последнее, что остается сделать — обновить компонент Header данными о нашем пользователе:

`src/components/header/header.tsx`

```tsx
import { Link } from 'react-router-dom';

import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppSelector } from '../../hooks';

const Header = () => {
  const authorizationStatus = useAppSelector((state) => state.authorizationStatus);
  const user = useAppSelector((state) => state.user);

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

Убедимся, что процесс авторизации работает от начала ввода данных пользователем до перехода на приватную страницу Favorites, чтобы убедиться что данные о пользователе «живут», а статус авторизации на сервере определяется корректно — нужно обновить страницу:

### 7.12. Добро пожаловать, или посторонним вход воспрещён (часть 2)

На этот раз мы займёмся комментариями. Авторизованные пользователи могут выразить своё мнение с помощью отправки комментариев. Гости приложения не должны иметь такую возможность — они только могут их прочитать. В этом задании мы реализуем функциональность для отправки комментариев.

На примере проекта «Шесть городов» вы можете посмотреть, как должен выглядеть проект после выполнения этого задания.

#### Задача

six-cities
Напишите всю необходимую логику для получения информации по одному предложению об аренде на странице «Room». Когда пользователь переходит на страницу с детальной информацией о предложении (`/offer/:id`), с сервера должна быть запрошена информация только по этому предложению. Дополнительно нужно запросить информацию по предложениям неподалёку и списку комментариев предложения.

Предусмотрите ситуацию, когда пользователь пытается получить информацию о несуществующем предложении по аренде. В этом случае пользователь перенаправляется на страницу «404». Дизайн страницы остаётся на ваше усмотрение.

Напишите всю необходимую логику для отправки комментария на сервер. Информация о взаимодействии с сервером приведена в техническом задании. В случае успешной отправки, комментарий появляется в списке комментариев.

На странице «Room» доработайте отображение формы отправки нового комментария. Форма должна отображаться только для авторизованных пользователей.

### Добро пожаловать, или посторонним вход воспрещён (часть 2)

Архив проекта

В данном задании мы закрепим знания по работе с сервером, а так же полностью доработаем страницу предложения Property.

Дорабатываем страницу предложения: получаем нужные данные
Страница предложения стоит из нескольких частей:

Общая информация
Список комментариев и форма
Список предложений неподалёку
Чтобы получить все данные, которые нам нужны, нам понадобится 3 отдельных запроса на сервер, по уже знакомой нам схеме создадим нужные action при помощи `createAsyncThunk`, а так же обновим схему reducer, начнём с общей информации о предложении:

`src/store/action.ts`

```ts
import type { History } from 'history';
import type { AxiosInstance } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

import type { Offer } from '../types/types';
import { ApiRoute } from '../const';

type Extra = {
  api: AxiosInstance,
  history: History
}

export const Action = {
  ...
  FETCH_OFFERS: 'offers/fetch',
};

...

export const fetchOffer = createAsyncThunk<Offer, Offer['id'], { extra: Extra }>(
  Action.FETCH_OFFER,
  async (id, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<Offer>(`${ApiRoute.Offers}/${id}`);

    return data;
  });
```

`src/store/reducer.ts`

```ts
import { createReducer } from '@reduxjs/toolkit';

import type { Offer } from '../types/types';

import {  fetchOffer } from './action';

type State = {
  ...
  offer: Offer | null;
    isOffersLoading: boolean;
};

const initialState: State = {
  ...
  offer: null,
    isOffersLoading: false,
};

export const reducer = createReducer(initialState, (builder) => {
  builder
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
});
```

Не забываем про уже знакомый нам механизм флага загрузки, чтобы показать Spinner на странице, пока предложение загружается.

Дополним схему Offer недостающими типами:

`src/types/types.ts`

```ts
export type Offer = {
    id: number;
    price: number;
    rating: number;
    title: string;
    isPremium: boolean;
    isFavorite: boolean;
    city: City;
    location: Location;
    previewImage: string;
    type: 'apartment' | 'room' | 'house' | 'hotel';
    bedrooms: number;
    description: string;
    goods: [string];
    host: User;
    images: [string];
    maxAdults: number;
};
```

Далее подключим страницу предложения Property к нашему store, и добавим логику по отрисовке компонента Spinner:

`src/pages/property/property.tsx`

```tsx
import { useAppDispatch, useAppSelector } from '../../hooks';
import Spinner from '../../components/spinner/spinner';

const Property = (): JSX.Element | null => {
  const isOfferLoading = useAppSelector((state) => state.isOfferLoading);
  const offer = useAppSelector((state) => state.offer);

  if (!offer) {
    return null;
  }

  if (isOfferLoading) {
    return <Spinner />;
  }

  return (
    <div className="page">
     ...
    </div>
  );
};
```

Готово, однако сейчас мы лишь забираем данные, но не диспатчим наш actionfetchOffer. Этот action должен учитывать id страницы, на которой мы находимся, например offers/2, чтобы получить эту информацию, воспользуемся хуком useParams, а так же задиспатчим action загрузки информации о предложении в хуке `useEffect`, который будет опираться на id текущей страницы:

`src/pages/property/property.tsx`

```tsx
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { fetchOffer } from '../../store/action';
import Spinner from '../../components/spinner/spinner';

const Property = (): JSX.Element | null => {
  const params = useParams();
  const dispatch = useAppDispatch();
  const isOfferLoading = useAppSelector((state) => state.isOfferLoading);
  const offer = useAppSelector((state) => state.offer);

  useEffect(() => {
    const { id } = params;
    if (id) {
      const parsedId = Number(id);
      dispatch(fetchOffer(parsedId));
    }
  }, [params, dispatch]);

  if (isOfferLoading) {
    return <Spinner />;
  }

  if (!offer) {
    return null;
  }

  const { id, images, isPremium, title, rating, type, bedrooms, maxAdults, price, goods, host, description, city, location } = offer;

  return (
    <div className="page">
      ...
    </div>
  );
};
```

Теперь у нас «на руках» есть все нужные данные, заполним ими разметку:

`src/pages/property/property.tsx`

```tsx
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '../../hooks';
import { fetchOffer } from '../../store/action';
import Spinner from '../../components/spinner/spinner';

const Property = (): JSX.Element | null => {
  const params = useParams();
  const dispatch = useAppDispatch();
  const isOfferLoading = useAppSelector((state) => state.isOfferLoading);
  const offer = useAppSelector((state) => state.offer);

  useEffect(() => {
    const { id } = params;
    if (id) {
      const parsedId = Number(id);
      dispatch(fetchOffer(parsedId));
    }
  }, [params, dispatch]);

  if (!offer) {
    return null;
  }

  if (isOfferLoading) {
    return <Spinner />;
  }

const { id, images, isPremium, title, rating, type, bedrooms, maxAdults, price, goods, host, description, city, location } = offer;

return (
    <div className="page">
        ...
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
                <button className="property__bookmark-button button" type="button">
                  <svg className="property__bookmark-icon" width={31} height={33}>
                    <use xlinkHref="#icon-bookmark" />
                  </svg>
                  <span className="visually-hidden">To bookmarks</span>
                </button>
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
                            ...
            </div>
          </div>
                        ...
        </section>
      </main>
    </div>
  );
};
```

Отлично, наша страница «ожила», однако мы не обработали случай, если пользователь ввел несуществующий id — в таком случае пользователя следует перенаправлять на 404 страницу, добавим соответствующую логику в fetchOffer:

`src/const.ts`

```ts
export enum AppRoute {
  ...
  NotFound = '/404'
}

export enum HttpCode {
  NotFound = 404
}
```

`src/store/action.ts`

```ts
import type { History } from 'history';
import type { AxiosInstance } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

import type { Offer } from '../types/types';
import { ApiRoute, AppRoute, HttpCode } from '../const';

type Extra = {
  api: AxiosInstance,
  history: History
}

export const Action = {
  ...
  FETCH_OFFERS: 'offers/fetch',
};

...

export const fetchOffer = createAsyncThunk<Offer, Offer['id'], { extra: Extra }>(
  Action.FETCH_OFFER,
  async (id, { extra }) => {
    const { api, history } = extra;

        try {
      const { data } = await api.get<Offer>(`${ApiRoute.Offers}/${id}`);

      return data;
    } catch (error) {
      const axiosError = error as AxiosError;

      if (axiosError.response?.status === HttpCode.NotFound) {
        history.push(AppRoute.NotFound);
      }

      return Promise.reject(error);
    }
  });
```

Обратите внимание, что при ответе от сервера статус-кодом 404, мы специально возвращаем Promise.reject(axiosError) — это позволит попасть в нужную ветку в reducer — fetchOffer.`rejected`. Подробнее про то, что может возвращать action можно прочитать в документации к `createAsyncThunk`.

Логика перенаправления готова, теперь допишем недостающие action — для комментариев и объявлений неподалеку:

`src/store/action.ts`

```ts
import type { History } from 'history';
import type { AxiosInstance } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

import type { Offer, Comment } from '../types/types';
import { ApiRoute } from '../const';

type Extra = {
  api: AxiosInstance,
  history: History
}

export const Action = {
  ...
  FETCH_NEARBY_OFFERS: 'offers/fetch-nearby',
  FETCH_COMMENTS: 'offer/fetch-comments',
};

...

export const fetchNearbyOffers = createAsyncThunk<Offer[], Offer['id'], { extra: Extra }>(
  Action.FETCH_NEARBY_OFFERS,
  async (id, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<Offer[]>(`${ApiRoute.Offers}/${id}/nearby`);

    return data;
  });

export const fetchComments = createAsyncThunk<Comment[], Offer['id'], { extra: Extra }>(
  Action.FETCH_COMMENTS,
  async (id, { extra }) => {
    const { api } = extra;
    const { data } = await api.get<Comment[]>(`${ApiRoute.Comments}/${id}`);

    return data;
  });
```

`src/store/reducer.ts`

```ts
import { createReducer } from '@reduxjs/toolkit';

import type { Comment, Offer } from '../types/types';

import { fetchNearbyOffers, fetchComments } from './action';

type State = {
  ...
  nearbyOffers: Offer[];
  comments: Comment[];
};

const initialState: State = {
  ...
  nearbyOffers: [],
  comments: [],
};

export const reducer = createReducer(initialState, (builder) => {
  builder
      ...
    .addCase(fetchNearbyOffers.fulfilled, (state, action) => {
      state.nearbyOffers = action.payload;
    })
    .addCase(fetchComments.fulfilled, (state, action) => {
      state.comments = action.payload;
    })
});
```

Диспатчим и «забираем» нужные данные по уже знакомой нам схеме на странице Property, так же следует вспомнить несколько нюансов из ТЗ:

Форма с отзывом доступна только авторизованным пользователям — прокидываем authorizationStatus в качестве пропа в компонент ReviewsList
На карте должно быть отображено 4 метки — одна активная (текущая) и три из предложений неподалёку: формируем массив locations по уже знакомой нам схеме (как мы делали ранее на главной странице Main), а так же передаём проп activeOffer — id текущего объявления

`src/pages/property/property.tsx`

```tsx
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

import ReviewList from '../../components/review-list/review-list';
import Map from '../../components/map/map';
import Card from '../../components/card/card';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { fetchOffer, fetchNearbyOffers, fetchComments } from '../../store/action';
import Spinner from '../../components/spinner/spinner';
import { getStarsWidth } from '../../utils';

const Property = (): JSX.Element | null => {
  const params = useParams();
  const dispatch = useAppDispatch();
  const authorizationStatus = useAppSelector((state) => state.authorizationStatus);
  const isOfferLoading = useAppSelector((state) => state.isOfferLoading);
  const offer = useAppSelector((state) => state.offer);
  const nearbyOffers = useAppSelector((state) => state.nearbyOffers);
  const comments = useAppSelector((state) => state.comments);

  useEffect(() => {
    const { id } = params;
    if (id) {
      const parsedId = Number(id);
      dispatch(fetchOffer(parsedId));
      dispatch(fetchNearbyOffers(parsedId));
      dispatch(fetchComments(parsedId));
    }
  }, [params, dispatch]);

  if (!offer) {
    return null;
  }

  if (isOfferLoading) {
    return <Spinner />;
  }

  const { id, images, isPremium, title, rating, type, bedrooms, maxAdults, price, goods, host, description, city, location } = offer;

  const locations = nearbyOffers.map(({ id: nearbyId, location: nearbyLocation, }) => ({ id: nearbyId, ...nearbyLocation }));
  locations.push({ id, ...location });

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
                <button className="property__bookmark-button button" type="button">
                  <svg className="property__bookmark-icon" width={31} height={33}>
                    <use xlinkHref="#icon-bookmark" />
                  </svg>
                  <span className="visually-hidden">To bookmarks</span>
                </button>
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
              <ReviewList reviews={comments} authorizationStatus={authorizationStatus} />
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

`src/components/review-list/review-list.tsx`

```tsx
import { AuthorizationStatus } from '../../const';
import type { Comment } from '../../types/types';

import Form from '../form/form';
import Review from '../review/review';

type ReviewListProps = {
    reviews: Comment[];
    authorizationStatus: AuthorizationStatus;
}

const ReviewList = ({ reviews, authorizationStatus }: ReviewListProps) => {
  if (reviews.length === 0) {
    return (
      <section className="property__reviews reviews">
        {authorizationStatus === AuthorizationStatus.Auth && <Form />}
      </section>
    );
  }

  return (
    <section className="property__reviews reviews">
      <h2 className="reviews__title">
          Reviews · <span className="reviews__amount">{reviews.length}</span>
      </h2>
      <ul className="reviews__list">
        {reviews.map((review) => (
          <Review key={review.id} {...review} />
        ))}
      </ul>
      {authorizationStatus === AuthorizationStatus.Auth && <Form />}
    </section>
  );
};
```

Дорабатываем страницу предложения: отправляем нужные данные
Подготовим новый асинхронный action для отправки комментария на сервер, он будет принимать id предложения, оценку rating и текст комментария comment:

Обратите внимание, что никакие данные о пользователе передавать не нужно, поскольку эту логику мы реализовали ранее с помощью token в заголовках запросов.

`src/types/types.ts`

```ts
export type Comment = {
    id: number;
    comment: string;
    date: string;
    rating: number;
    user: User;
};

export type Offer = {
    id: number;
    price: number;
    rating: number;
    title: string;
    isPremium: boolean;
    isFavorite: boolean;
    city: City;
    location: Location;
    previewImage: string;
    type: 'apartment' | 'room' | 'house' | 'hotel';
    bedrooms: number;
    description: string;
    goods: [string];
    host: User;
    images: [string];
    maxAdults: number;
};

export type CommentAuth = Pick<Comment, 'comment' | 'rating'> & Pick<Offer, 'id'>;
```

`src/store/action.ts`

```ts
import type { History } from 'history';
import type { AxiosInstance } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

import type { Comment, CommentAuth } from '../types/types';
import { ApiRoute } from '../const';

type Extra = {
  api: AxiosInstance,
  history: History
}

export const Action = {
    ...
  POST_COMMENT: 'offer/post-comment',
};

export const postComment = createAsyncThunk<Comment[], CommentAuth, { extra: Extra }>(
  Action.POST_COMMENT,
  async ({ id, comment, rating }, { extra }) => {
    const { api } = extra;
    const { data } = await api.post<Comment[]>(`${ApiRoute.Comments}/${id}`, { comment, rating });

    return data;
  });
```

После успешного отправки, сервер вернет нам новый массив отзывов, включая наш, поэтому просто перетрём старый массив comments на новый:

`src/store/reducer.ts`

```ts
import { createReducer } from '@reduxjs/toolkit';

import type { Comment } from '../types/types';

import { postComment } from './action';

type State = {
    ...
  comments: Comment[];
};

const initialState: State = {
  ...
  comments: [],
};

export const reducer = createReducer(initialState, (builder) => {
    .addCase(postComment.fulfilled, (state, action) => {
      state.comments = action.payload;
    });
});
```

Обратите внимание, что пока мы не обрабатываем сценарии с серверными ошибками — мы сделаем в одном из последних заданий.

Далее создадим советующий callback на событие onSubmit внутри нашей страницы Property т.к именно она подключена к store, а затем передадим этот callback в качестве пропа в нашу форму:

`src/pages/property/property.tsx`

```tsx
import ReviewList from '../../components/review-list/review-list';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { postComment } from '../../store/action';
import { CommentAuth } from '../../types/types';

const Property = (): JSX.Element | null => {
  const dispatch = useAppDispatch();
  const offer = useAppSelector((state) => state.offer);

    ...

  if (!offer) {
    return null;
  }

  const { id, comments, ... } = offer;

  const onFormSubmit = (formData: Omit<CommentAuth, 'id'>) => {
    dispatch(postComment({ id, ...formData }));
  };

  return (
    <div className="page">
      ...
       <ReviewList reviews={comments} authorizationStatus={authorizationStatus} onSubmit={onFormSubmit} />
      ...
    </div>
  );
};
```

`src/components/review-list/review-list.tsx`

```tsx
import { AuthorizationStatus } from '../../const';
import type { CommentAuth, Comment } from '../../types/types';

import Form from '../form/form';
import Review from '../review/review';

type ReviewListProps = {
    reviews: Comment[];
    authorizationStatus: AuthorizationStatus;
    onSubmit: (formData: Omit<CommentAuth, 'id'>) => void
}

const ReviewList = ({ reviews, authorizationStatus, onSubmit }: ReviewListProps) => {
  if (reviews.length === 0) {
    return (
      <section className="property__reviews reviews">
        {authorizationStatus === AuthorizationStatus.Auth && <Form onSubmit={onSubmit} />}
      </section>
    );
  }

  return (
    <section className="property__reviews reviews">
      <h2 className="reviews__title">
          Reviews · <span className="reviews__amount">{reviews.length}</span>
      </h2>
      <ul className="reviews__list">
        {reviews.map((review) => (
          <Review key={review.id} {...review} />
        ))}
      </ul>
      {authorizationStatus === AuthorizationStatus.Auth && <Form onSubmit={onSubmit} />}
    </section>
  );
};
```

`src/components/form/form.tsx`

```tsx
import type { ChangeEvent, FormEvent } from 'react';
import { Fragment, useState } from 'react';

import type { CommentAuth } from '../../types/types';
import { STARS_COUNT } from '../../const';

type FormProps = {
  onSubmit: (formData: Omit<CommentAuth, 'id'>) => void
}

const Form = ({ onSubmit }: FormProps) => {
  const [text, setText] = useState<string>('');
  const [rating, setRating] = useState<number>(0);

  const handleTextareaChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setRating(Number(e.target.value));
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    onSubmit({
      comment: text,
      rating
    });
  };

  return (
    <form className="reviews__form form" action="#" method="post" onSubmit={handleFormSubmit}>
      <label className="reviews__label form__label" htmlFor="review">
                Your review
      </label>
      <div className="reviews__rating-form form__rating">
        {Array.from({ length: STARS_COUNT}, (_,i) => (
          <Fragment key={`Star ${STARS_COUNT - i}`}>
            <input
              className="form__rating-input visually-hidden"
              name="rating"
              defaultValue={STARS_COUNT - i}
              id={`${STARS_COUNT - i}-stars`}
              type="radio"
              checked={STARS_COUNT - i === rating}
              onChange={handleInputChange}
            />
            <label
              htmlFor={`${STARS_COUNT - i}-stars`}
              className="reviews__rating-label form__rating-label"
            >
              <svg className="form__star-image" width={37} height={33}>
                <use xlinkHref="#icon-star" />
              </svg>
            </label>
          </Fragment>
        ))}
      </div>
      <textarea
        className="reviews__textarea form__textarea"
        id="review">
        name="review"
        placeholder="Tell how was your stay, what you like and what can be improved"
        value={text}
        onChange={handleTextareaChange}
      />
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
            To submit review please make sure to set{' '}
          <span className="reviews__star">rating</span> and describe your stay
            with at least <b className="reviews__text-amount">50 characters</b>.
        </p>
        <button
          className="reviews__submit form__submit button"
          type="submit"
        >
            Submit
        </button>
      </div>
    </form>
  );
};
```

Таким образом компонент Form будет вызывать наш callbackonFormSubmit, передавая ему comment и rating, сам же callback будет добавлять к этим данным id предложения, а затем диспатчить наш action, после отправки комментария массив comments изменится — компонент ReviewList перерисуется, но уже с нашим отзывом.

## Навигация

[↑ Оглавление](../README.md) · [← 06 Выбор города, сортировка и синхронизация карты](06-state-management.md) · [08 Разделение состояния и серверное избранное →](08-optimization.md)
