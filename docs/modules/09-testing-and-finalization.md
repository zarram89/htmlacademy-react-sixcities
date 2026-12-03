# 09. Автоматизированные тесты и финальные сценарии

[↑ Оглавление](../README.md) · [← 08 Разделение состояния и серверное избранное](08-optimization.md)

[Подход](#подход-к-решению) · [Реализация](#техническая-реализация) · [Результат](#результат) · [Проверка](#проверка-результата) · [Навыки](#демонстрируемые-навыки) · [История](#история-разработки) · [Учебные задания](#учебные-задания)

## Краткое содержание

К завершающему этапу в проекте появились тесты маршрутов, элементов интерфейса и состояния. Доработаны выход, форма отзыва и сообщения об ошибках. Итоговая проверка выявила ограничение тестового набора карты.

## Цель и проблема

Перед сдачей нужно проверить сценарии пользователя и требования к состояниям интерфейса. Для проекта с серверными запросами важно проверять реакцию приложения на ответ без зависимости от доступности внешнего API.

## Подход к решению

1. Проверить переходы состояния и асинхронные операции на управляемых данных.
2. Проверить рендеринг и переходы с помощью React Testing Library.
3. Сопоставить формы, выход и пустые состояния с техническим заданием.

## Техническая реализация

В `1d1ff11` появились тесты `App`, `City`, `PrivateRoute`, трёх редьюсеров и запросов проверки сессии. Для запросов используется `axios-mock-adapter`. Хотя курс разбирает `PrivateRoute` в `9.8`, файл добавлен уже в `9.7`. В `f172738` новый тест проверяет экземпляр Leaflet `Map`.

[`src/hooks/useMap.test.ts`](https://github.com/zarram89/htmlacademy-react-sixcities/blob/f1727381fb85510042bb630f2210439c5dc74f76/src/hooks/useMap.test.ts#L16-L26)

```ts
describe('Hook: useMap', () => {
  it('should return map', () => {
    const { result } = renderHook(() =>
      useMap(ref, city),
    );

    const map = result.current;

    expect(map).toBeInstanceOf(Map);
  });
});
```

`renderHook` вызывает `useMap` для тестового контейнера. Проверка сравнивает тип результата с `Map`. В следующем коммите содержимое этого тестового файла заменено реализацией хука, поэтому итоговый Jest находит файл без тестов.

В `f360b04` форма блокирует отправку без оценки или при длине текста за пределами 50–300 символов. На время запроса блокируются поля, при статусе успеха они очищаются. `selectComments` сортирует отзывы от новых к старым и ограничивает список десятью записями. Коммит также добавляет выход, переадресацию вошедшего пользователя со страницы входа, быстрый переход к случайному городу, пустое избранное, общую шапку и уведомления о сетевых ошибках.

[`src/components/form/form.tsx`](https://github.com/zarram89/htmlacademy-react-sixcities/blob/f360b04b373900d321501a9c226e9b7440eb84af/src/components/form/form.tsx#L34-L40)

```tsx
  useEffect(() => {
    if (submitStatus === SubmitStatus.Fullfilled) {
      setText('');
      setRating(0);
    }

  }, [submitStatus]);
```

Эффект следит за статусом отправки. При `SubmitStatus.Fullfilled` он сбрасывает текст и оценку. Написание перечисления приведено из исходника.

## Обоснование подхода

Ретроспективно тесты редьюсеров проверяют изменения состояния изолированно, а подменённые ответы Axios делают тесты повторяемыми. Тесты по роли и подписи проверяют взаимодействие с отображаемыми элементами. Фрагмент истории с `useMap.test.ts` показывает, почему наличие файла недостаточно для вывода о выполнении теста.

## Результат

В оригинале `0d1cb31` доступны описанные изменения формы, маршрутов, выхода и обработки ошибок. Проверено наличие тестов для основных частей состояния и нескольких экранов. Полнота покрытия компонентов и требований ТЗ отдельно не измерялась.

## Проверка результата

На `0d1cb31` TypeScript и ESLint прошли. Production-сборка прошла с предупреждениями. Jest успешно выполнил 26 тестов в семи наборах, общий код завершения равен `1` из-за `useMap.test.ts` без тестов. Браузерная проверка подтверждает гостевые и каталожные сценарии. Записи о проверке исторических снимков `1d1ff11` и `f172738` отсутствуют. [Окружение и результат](../getting-started.md#результат-проверки)

## Демонстрируемые навыки

- Тестирование React-интерфейса, маршрутов, редьюсеров и асинхронных действий.
- Управление состояниями формы и обработка ошибок на нескольких экранах.

## История разработки

- **9.7.** Тесты редьюсеров, запросов, интерфейса и маршрутов. Историческая ветка `module9-task1`. [1d1ff11](https://github.com/zarram89/htmlacademy-react-sixcities/commit/1d1ff11033edaf6b412001c064a140db9f5e8015) · [№11](https://github.com/zarram89/htmlacademy-react-sixcities/pull/11) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/83253f49b0d77a2e0c913d7a392438caed943fb9)
- **9.8.** Изолированный тест хука карты. Историческая ветка `module9-task2`. [f172738](https://github.com/zarram89/htmlacademy-react-sixcities/commit/f1727381fb85510042bb630f2210439c5dc74f76) · [№12](https://github.com/zarram89/htmlacademy-react-sixcities/pull/12) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/7b631b2107e722b00c6097b1808d6a1b4af2e695)
- **9.9.** Финальные сценарии и обновление тестов. Историческая ветка `module9-task3`. [f360b04](https://github.com/zarram89/htmlacademy-react-sixcities/commit/f360b04b373900d321501a9c226e9b7440eb84af) · [№13](https://github.com/zarram89/htmlacademy-react-sixcities/pull/13) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/0d1cb31fbcc0b8c3337e70855a18fab448bc2ca4)

### Исходники этапа

- [`src/components/app/app.test.tsx` в 1d1ff11](https://github.com/zarram89/htmlacademy-react-sixcities/blob/1d1ff11033edaf6b412001c064a140db9f5e8015/src/components/app/app.test.tsx)
- [`src/store/actions.test.ts` в 1d1ff11](https://github.com/zarram89/htmlacademy-react-sixcities/blob/1d1ff11033edaf6b412001c064a140db9f5e8015/src/store/actions.test.ts)
- [`src/hooks/useMap.test.ts` в f172738](https://github.com/zarram89/htmlacademy-react-sixcities/blob/f1727381fb85510042bb630f2210439c5dc74f76/src/hooks/useMap.test.ts)
- [`src/hooks/useMap.test.ts` в f360b04](https://github.com/zarram89/htmlacademy-react-sixcities/blob/f360b04b373900d321501a9c226e9b7440eb84af/src/hooks/useMap.test.ts)
- [`src/components/form/form.tsx` в f360b04](https://github.com/zarram89/htmlacademy-react-sixcities/blob/f360b04b373900d321501a9c226e9b7440eb84af/src/components/form/form.tsx)
- [`src/components/header/header.tsx` в f360b04](https://github.com/zarram89/htmlacademy-react-sixcities/blob/f360b04b373900d321501a9c226e9b7440eb84af/src/components/header/header.tsx)

## Учебные задания

Ниже приведены исходные задания, пояснения и примеры HTML Academy. Подписи показывают назначение известных файлов. [Оригинальный раздел README](https://github.com/zarram89/htmlacademy-react-sixcities/blob/0d1cb31fbcc0b8c3337e70855a18fab448bc2ca4/Readme.md#L4932-L6917)

### 9.7. Прикрой меня тестом

В этом задании мы начнём практиковаться в написании автоматизированных тестов. Всё необходимое окружение у нас установлено и настроено. Дело остаётся за написанием тестов.

На примере проекта «Шесть городов» вы можете посмотреть, как должен выглядеть проект после выполнения этого задания.

#### Задача

1. Напишите тесты для всех редьюсеров.

2. Напишите тесты для асинхронных операций. Тестировать асинхронные операции, где есть взаимодействие с внешними зависимостями, такими как `localStorage`, пока не нужно.

3. Воспользуйтесь React Testing Library и напишите тесты для простых компонентов. Простые компоненты — компоненты, в которых не используются хуки эффектов, нет взаимодействия с не React-компонентами (карты, плееры и так далее). Ограничьтесь проверками на корректность отрисовки. Взаимодействовать с элементами (эмулировать нажатие на кнопки и так далее) — тоже не нужно. Это тема следующего раздела.

4. Тестировать HOC, middleware, собственные хуки пока не нужно. К ним вернёмся в следующем задании. Создавать снепшот-тесты не нужно. В демо-проекте они представлены лишь для ознакомления.

5. Напишите тесты для проверки маршрутизации в приложении.

### Прикрой меня тестом
Архив проекта

В этом задании вы научитесь тестировать логику store, а так же базовые компоненты.

Тесты обычно лежат в той же папке, что и тестируемый файл с постфиксом .test, например, `something.test.tsx`. Для тестирования будем использовать библиотеку jest, устанавливать и импортировать её не нужно, всё для написания тестов в проекте уже настроено за вас.

#### Покрываем тестом редьюсеры

За что люди любят тестировать редьюсеры? Их очень просто и понятно писать — передаём action в reducer и говорим, как должен был поменяться наш store,, а если есть расхождения, то что-то пошло не так.

Начнем писать тесты со слайса SiteProcess т.к все экшены в нём синхронные и отсутствуют какие-либо запросы к серверу. Тест будет проверять три сценария:

- Базовый — редьюсер остается неизменным при передачи неизвестных экшенов
- Установка города
- Установка типа сортировки

`src/store/site-process/site-process.test.ts`

```ts
import type { SortName } from '../../types/types';

import { siteProcess, setCity, setSorting } from './site-process';
import { cities, CityLocation, Sorting } from '../../const';

describe('Reducer: userProcess', () => {
  it('without additional parameters should return initial state', () => {
    expect(siteProcess.reducer(void 0, { type: 'UNKNOWN_ACTION' }))
      .toEqual({
        city: {
          name: cities[0],
          location: CityLocation[cities[0]],
        },
        sorting: Sorting.Popular
      });
  });

  it('should set city by a given name', () => {
    const state = {
      city: {
        name: cities[0],
        location: CityLocation[cities[0]],
      },
      sorting: Sorting.Popular as SortName
    };

    expect(siteProcess.reducer(state, setCity(cities[1])))
      .toEqual({
        city: {
          name: cities[1],
          location: CityLocation[cities[1]],
        },
        sorting: Sorting.Popular
      });
  });

  it('should set sorting by a given name', () => {
    const state = {
      city: {
        name: cities[0],
        location: CityLocation[cities[0]],
      },
      sorting: Sorting.Popular as SortName
    };

    expect(siteProcess.reducer(state, setSorting(Object.keys(Sorting)[1] as SortName)))
      .toEqual({
        city: {
          name: cities[0],
          location: CityLocation[cities[0]],
        },
        sorting: Object.keys(Sorting)[1]
      });
  });
});
```

Далее протестируем слайсы с асинхронными действиями, воспользовавшись, созданными экшенами и их сигнатурами `pending`, fullfilled и reejcted:

`src/store/user-process/user-process.test.ts`

```ts
import { userProcess } from './user-process';
import { AuthorizationStatus } from '../../const';
import { fetchUserStatus, loginUser } from '../action';

const email = 'abc123@gmail.com';

describe('Reducer: userProcess', () => {
  it('without additional parameters should return initial state', () => {
    expect(userProcess.reducer(void 0, { type: 'UNKNOWN_ACTION' }))
      .toEqual({
        authorizationStatus: AuthorizationStatus.Unknown,
        user: ''
      });
  });

  it('should fetch authorization status', () => {
    const state = {
      authorizationStatus: AuthorizationStatus.Unknown,
      user: ''
    };

    expect(userProcess.reducer(state, { type: fetchUserStatus.rejected.type }))
      .toEqual({
        authorizationStatus: AuthorizationStatus.NoAuth,
        user: ''
      });

    expect(userProcess.reducer(state, { type: fetchUserStatus.fulfilled.type, payload: email }))
      .toEqual({
        authorizationStatus: AuthorizationStatus.Auth,
        user: email
      });
  });

  it('should login user', () => {
    const state = {
      authorizationStatus: AuthorizationStatus.NoAuth,
      user: ''
    };

    expect(userProcess.reducer(state, { type: loginUser.fulfilled.type, payload: email }))
      .toEqual({
        authorizationStatus: AuthorizationStatus.Auth,
        user: email
      });
  });
});
```

И напоследок самый большой слайс — SiteData. Алгоритм аналогичен предыдущему, однако, добавим немного моков:

`src/store/site-data/site-data.test.ts`

```ts
import type { Offer, User, Comment } from '../../types/types';

import { siteData } from './site-data';
import { cities, CityLocation } from '../../const';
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

describe('Reducer: siteData', () => {
  it('without additional parameters should return initial state', () => {
    expect(siteData.reducer(void 0, { type: 'UNKNOWN_ACTION' }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
      });
  });

  it('should fetch offers', () => {
    const state = {
      offers: [],
      isOffersLoading: false,
      offer: null,
      isOfferLoading: false,
      favoriteOffers: [],
      isFavoriteOffersLoading: false,
      nearbyOffers: [],
      comments: [],
    };

    expect(siteData.reducer(state, { type: fetchOffers.pending.type }))
      .toEqual({
        offers: [],
        isOffersLoading: true,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
      });

    expect(siteData.reducer(state, { type: fetchOffers.fulfilled.type, payload: offers }))
      .toEqual({
        offers,
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
      });

    expect(siteData.reducer(state, { type: fetchOffers.rejected.type }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
      });
  });

  it('should fetch offer', () => {
    const state = {
      offers: [],
      isOffersLoading: false,
      offer: null,
      isOfferLoading: false,
      favoriteOffers: [],
      isFavoriteOffersLoading: false,
      nearbyOffers: [],
      comments: [],
    };

    expect(siteData.reducer(state, { type: fetchOffer.pending.type }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: true,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
      });

    expect(siteData.reducer(state, { type: fetchOffer.fulfilled.type, payload: offers[0] }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: offers[0],
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
      });

    expect(siteData.reducer(state, { type: fetchOffer.rejected.type }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
      });
  });

  it('should fetch favorite offers', () => {
    const state = {
      offers: [],
      isOffersLoading: false,
      offer: null,
      isOfferLoading: false,
      favoriteOffers: [],
      isFavoriteOffersLoading: false,
      nearbyOffers: [],
      comments: [],
    };

    expect(siteData.reducer(state, { type: fetchFavoriteOffers.pending.type }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: true,
        nearbyOffers: [],
        comments: [],
      });

    expect(siteData.reducer(state, { type: fetchFavoriteOffers.fulfilled.type, payload: offers }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: offers,
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
      });

    expect(siteData.reducer(state, { type: fetchFavoriteOffers.rejected.type }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
      });
  });

  it('should fetch nearby offers', () => {
    const state = {
      offers: [],
      isOffersLoading: false,
      offer: null,
      isOfferLoading: false,
      favoriteOffers: [],
      isFavoriteOffersLoading: false,
      nearbyOffers: [],
      comments: [],
    };

    expect(siteData.reducer(state, { type: fetchNearbyOffers.fulfilled.type, payload: offers }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: offers,
        comments: [],
      });
  });

  it('should fetch nearby comments', () => {
    const state = {
      offers: [],
      isOffersLoading: false,
      offer: null,
      isOfferLoading: false,
      favoriteOffers: [],
      isFavoriteOffersLoading: false,
      nearbyOffers: [],
      comments: [],
    };

    expect(siteData.reducer(state, { type: fetchComments.fulfilled.type, payload: comments }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments,
      });
  });

  it('should post comment', () => {
    const state = {
      offers: [],
      isOffersLoading: false,
      offer: null,
      isOfferLoading: false,
      favoriteOffers: [],
      isFavoriteOffersLoading: false,
      nearbyOffers: [],
      comments: [],
    };

    expect(siteData.reducer(state, { type: postComment.fulfilled.type, payload: comments }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments,
      });
  });

  it('should post favorite', () => {
    const state = {
      offers,
      isOffersLoading: false,
      offer: null,
      isOfferLoading: false,
      favoriteOffers: [] as Offer[],
      isFavoriteOffersLoading: false,
      nearbyOffers: [],
      comments: [],
    };

    expect(siteData.reducer(state, { type: postFavorite.fulfilled.type, payload: {...offers[0], isFavorite: true } }))
      .toEqual({
        offers: [{...offers[0], isFavorite: true }],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [{...offers[0], isFavorite: true }],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
      });

    state.offers = [{...offers[0], isFavorite: true }];
    state.favoriteOffers = [{...offers[0], isFavorite: true }];

    expect(siteData.reducer(state, { type: postFavorite.fulfilled.type, payload: {...offers[0], isFavorite: false } }))
      .toEqual({
        offers,
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
      });
  });
});
```

#### Тестируем асинхронные экшены

С экшенами всё сложнее — это асинхронные операции, которые обрабатываются thunk, к тому же конечный сервер может быть недоступен, но наши тесты должны по прежнему проходить — ведь это не наша вина, что сервер в данный момент не отвечает. Поэтому здесь следует замокать ответ от сервера — эмулировать его работу, а так же имплементировать работу store, ведь единственный способ проверить action — задиспатчить его. В данных двух задачах нам помогут пакеты axios-mock-adapter и @jedmao/redux-mock-store соответственно. Рассмотрим пример протестировав экшн проверки статуса авторизации:

`src/store/actions.test.ts`

```ts
import type { Action } from 'redux';
import type { State } from '../types/state';
import type { History } from 'history';
import type { AxiosInstance } from 'axios';

import thunk, { ThunkDispatch } from 'redux-thunk';
import MockAdapter from 'axios-mock-adapter';
import { configureMockStore } from '@jedmao/redux-mock-store';

import { createAPI } from '../api';
import { ApiRoute } from '../const';
import { fetchUserStatus } from './action';

describe('Async actions', () => {
  const api = createAPI();
  const mockAPI = new MockAdapter(api);
  const middlewares = [thunk.withExtraArgument({ api })];

  const mockStore = configureMockStore<
      State,
      Action,
      ThunkDispatch<State, { api: AxiosInstance, history: History }, Action>
    >(middlewares);

  it('fetchUserStatus should be fullfilled when server returns 200', async () => {
    const store = mockStore();

    mockAPI
      .onGet(ApiRoute.Login)
      .reply(200, {});
    expect(store.getActions()).toEqual([]);

    await store.dispatch(fetchUserStatus());

    const actions = store.getActions().map(({ type }) => type);

    expect(actions).toEqual([
      fetchUserStatus.pending.type,
      fetchUserStatus.fulfilled.type
    ]);
  });

  it('fetchUserStatus should be rejected when server returns 401', async () => {
    const store = mockStore();

    mockAPI
      .onGet(ApiRoute.Login)
      .reply(401, {});

    expect(store.getActions()).toEqual([]);

    await store.dispatch(fetchUserStatus());

    const actions = store.getActions().map(({ type }) => type);

    expect(actions).toEqual([
      fetchUserStatus.pending.type,
      fetchUserStatus.rejected.type
    ]);
  });
});
```

Таким образом мы убедились, что при определенных ответах от сервера в store передаются нужные экшены с нужными сигнатурами, а дальнейшую логику (обработки этих экшенов редьюсером) мы уже проверили в предыдущих тестах.

#### Тестируем компоненты

Помимо теста хранилища стоит научиться тестировать компоненты. В тестировании нам поможет @testing-library/react, библиотека будет маунтить наш компонент, передавая соответствующие пропы, имитируя отрисовку в DOM, а мы уже будем проверять то, какие классы содержит компонент, какой текст находится внутри него и т. п.

Возьмем, например, простой компонент City — он принимает только пропы и не обладает сайд-эффектами. Проверим, что компонент действительно содержит в себе название передаваемого города, а так же активный класс, если это требуется. Помимо этого мы можем узнать был ли вызван передаваемый callback и с какими аргументами:

`src/components/city/city.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import City from './city';
import { cities } from '../../const';

describe('Component: City', () => {
  it('should be rendered correctly', () => {
    const onClick = jest.fn();

    render(
      <City
        name={cities[0]}
        isActive
        onClick={onClick}
      />);

    expect(screen.getByText(cities[0])).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveClass('tabs__item--active');
  });

  it('onClick should be called when user has chosen a city', async () => {
    const onClick = jest.fn();

    render(
      <City
        name={cities[0]}
        isActive={false}
        onClick={onClick}
      />);

    await userEvent.click(screen.getByRole('link'));

    expect(onClick).toBeCalledWith(cities[0]);
  });
});
```

#### Тестируем маршрутизацию

С маршрутизацией дела обстоят абсолютно так же, как и в предыдущих тестах — мокаем store и api (потому что на странице Property делается запрос к серверу), но дополнительно используем history для смены страницы, а далее просто проверяем, что должно находиться на странице:

`src/components/app/app.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureMockStore } from '@jedmao/redux-mock-store';
import thunk from 'redux-thunk';
import MockAdapter from 'axios-mock-adapter';

import App from './app';
import history from '../../history';
import { ApiRoute, AppRoute, AuthorizationStatus, cities, CityLocation, Sorting, StoreSlice } from '../../const';
import { createAPI } from '../../api';

const user = {
  id: 1,
  name: 'Max',
  avatarUrl: 'img/user-1.jpg',
  isPro: false,
  email: 'max@gmail.com'
};

const offers = [
  {
    id: 1,
    price: 120,
    rating: 4.0,
    title: 'Offer 1',
    isPremium: true,
    isFavorite: true,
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

const comments = [
  {
    id: 1,
    comment: 'Hello!',
    date: '11-10-2017',
    rating: 1.0,
    user
  }
];

const api = createAPI();
const mockAPI = new MockAdapter(api);
const middlewares = [thunk.withExtraArgument({ api })];

mockAPI
  .onGet(`${ApiRoute.Offers}/1`)
  .reply(200, offers[0]);

const mockStore = configureMockStore(middlewares);

const store = mockStore({
  [StoreSlice.UserProcess]: {
    authorizationStatus: AuthorizationStatus.Auth,
    user: user.email
  },
  [StoreSlice.SiteProcess]: {
    sorting: Sorting.Popular,
    city: {
      name: cities[0],
      location: CityLocation[cities[0]]
    }
  },
  [StoreSlice.SiteData]: {
    offers,
    isOffersLoading: false,
    offer: offers[0],
    isOfferLoading: false,
    favoriteOffers: offers,
    isFavoriteOffersLoading: false,
    nearbyOffers: [],
    comments,
  },
});

const fakeApp = (
  <Provider store={store}>
    <App />
  </Provider>
);

describe('Application Routing', () => {
  it('should render "Main" when user navigates to "/"', () => {
    history.push(AppRoute.Root);

    render(fakeApp);

    expect(screen.getByText(user.email)).toBeInTheDocument();
    expect(screen.getByText('Sign out')).toBeInTheDocument();
    expect(screen.getByText(`1 places to stay in ${cities[0]}`)).toBeInTheDocument();
    expect(screen.getByText(Sorting.Popular)).toBeInTheDocument();
    expect(screen.getByText('Premium')).toBeInTheDocument();
    expect(screen.getByText(offers[0].title)).toBeInTheDocument();

  });

  it('should render "Login" when user navigates to "/login"', () => {
    history.push(AppRoute.Login);

    render(fakeApp);

    expect(screen.getByRole('heading')).toHaveTextContent('Sign in');
    expect(screen.getByLabelText('E-mail')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('should render "Favorites" when user navigates to "/favorites"', () => {
    history.push(`${AppRoute.Favorites}`);

    render(fakeApp);

    expect(screen.getByText(offers[0].title)).toBeInTheDocument();
    expect(screen.getByText(offers[0].type)).toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveClass('place-card__bookmark-button--active');
    expect(screen.getByRole('img', { name: 'Place' })).toHaveAttribute('src', offers[0].previewImage);
  });

  it('should render "NotFound" when user navigates to "/not-exists"', () => {
    history.push('/not-exists');

    render(fakeApp);

    expect(screen.getByText('Not Found 404')).toBeInTheDocument();
  });

  it('should render "Property" when user navigates to "/offer/:id"', () => {
    history.push(`${AppRoute.Property}/1`);

    render(fakeApp);

    expect(screen.getByText(offers[0].title)).toBeInTheDocument();
    expect(screen.getByText(offers[0].description)).toBeInTheDocument();
    expect(screen.getByText(offers[0].type)).toBeInTheDocument();
  });
});
```

Обратите внимание, что тесты уже помогают нам находить ошибки, например, чтобы элементы формы на странице Login находились корректно — нам пришлось добавить атрибуты for для лейблов, которые относятся к инпутам.

`src/pages/login/login.tsx`

```tsx
const Login = (): JSX.Element => {
  ...
  return (
         ...
      <div className="login__input-wrapper form__input-wrapper">
        <label className="visually-hidden" htmlFor="email">E-mail</label>
        <input
          id="email">
          className="login__input form__input"
          type="email"
          name="email"
          placeholder="Email"
          required
        />
      </div>
      <div className="login__input-wrapper form__input-wrapper">
        <label className="visually-hidden" htmlFor="password">Password</label>
        <input
          id="password">
          className="login__input form__input"
          type="password"
          name="password"
          placeholder="Password"
          required
        />
      </div>
      ...
  );
};
```

Оставшиеся асинхронные экшены и компоненты стоит протестировать по аналогии.

### 9.8. Последнее испытание. Часть 1

В этом задании мы продолжим практиковаться в написании тестов и познакомимся с ещё одним пакетом. С его помощью мы сможем написать тесты для собственных хуков.

На примере проекта «Шесть городов» вы можете посмотреть, как должен выглядеть проект после выполнения этого задания.

#### Задача

1. Воспользуйтесь возможностями пакета @testing-library/react-hooks (он уже установлен) и напишите тесты для всех созданных хуков. Обратите внимание: речь идёт о хуках, которые были созданы именно вами, а не предоставлены React или другими пакетами. Если вы не создавали собственные хуки, пропустите этот шаг.

2. Напишите тесты для созданных middleware в Redux. Если вы не создавали middleware, пропустите этот шаг.

3. Покройте тестами все HOC (High Order Components). Если вы не создавали HOC, пропустите этот шаг.

4. Напишите тесты для компонента `PrivateRoute` (приватный маршрут).

5. Покройте тестами остальные компоненты. Пройдитесь по всему проекту и напишите тесты для оставшихся компонентов. Пересмотрите ранее созданные тесты. Если в компоненте есть элементы управления, убедитесь, что при взаимодействии с ними выполняются действия. Например, нажатие на кнопку приводит к какому-то действию. При необходимости допишите тест-кейсы.

### Последнее испытание (часть 1)

Архив проекта

В данном задании мы научимся тестировать кастомные хуки, а так же протестируем компонент `PrivateRoute`. В этом нам поможет уже известная нам библиотека @testing-library/react.

#### Тестируем компонент приватного маршрута

Вспомним, что логика компонента подразумевает редиректы, если того требует AuthorizationStatus. Поскольку компонент подключен к хранилищу, то нам снова понадобится redux-mock-store:

`src/components/private-route/private-route.test.tsx`

```tsx
import { unstable_HistoryRouter as HistoryRouter, Routes, Route } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureMockStore } from '@jedmao/redux-mock-store';

import PrivateRoute from './private-route';
import history from '../../history';
import { AppRoute, AuthorizationStatus, StoreSlice } from '../../const';

const mockStore = configureMockStore();

describe('Component: PrivateRouter', () => {
  beforeEach(() => {
    history.push('/private');
  });

  it('should render component for the public route, when a user is not authorized', () => {
    const store = mockStore({
      [StoreSlice.UserProcess]: {
        authorizationStatus: AuthorizationStatus.NoAuth
      }
    });

    render(
      <Provider store={store}>
        <HistoryRouter history={history}>
          <Routes>
            <Route
              path={AppRoute.Login}
              element={<h1>Public Route</h1>}
            />
            <Route
              path='/private'
              element={
                <PrivateRoute>
                  <h1>Private Route</h1>
                </PrivateRoute>
              }
            />
          </Routes>
        </HistoryRouter>
      </Provider>,
    );

    expect(screen.getByText(/Public Route/i)).toBeInTheDocument();
    expect(screen.queryByText(/Private Route/i)).not.toBeInTheDocument();
  });

  it('should render component for the private route, when a user is authorized', () => {
    const store = mockStore({
      [StoreSlice.UserProcess]: {
        authorizationStatus: AuthorizationStatus.Auth
      }
    });

    render(
      <Provider store={store}>
        <HistoryRouter history={history}>
          <Routes>
            <Route
              path={AppRoute.Login}
              element={<h1>Public Route</h1>}
            />
            <Route
              path='/private'
              element={
                <PrivateRoute>
                  <h1>Private Route</h1>
                </PrivateRoute>
              }
            />
          </Routes>
        </HistoryRouter>
      </Provider>,
    );

    expect(screen.getByText(/Private Route/i)).toBeInTheDocument();
    expect(screen.queryByText(/Public Route/i)).not.toBeInTheDocument();
  });
});
```

#### Тестируем хук useMap

У нас в проекте не так много кастомных хуков — всего один. Тестировать их несложно, ведь на самом деле хук — это обычная функция, которая что-то принимает и что-то возвращает. Давайте рассмотрим на примере тестирование хука `useMap`:

```tsx
import { render, screen, renderHook } from '@testing-library/react';
import { Map } from 'leaflet';

import { cities, CityLocation } from '../const';
import useMap from './useMap';

const DummyComponent = () => <div data-testid="dummy"> />;

const city = {
  name: cities[0],
  location: CityLocation[cities[0]]
};

describe('Hook: useMap', () => {
  it('should return map', () => {
    render(<DummyComponent />);
    const mapContainer = screen.getByTestId('dummy');

    expect(mapContainer).toBeEmptyDOMElement();

    const { result } = renderHook(() =>
      useMap({ current: mapContainer}, city),
    );

    const map = result.current;

    expect(map).toBeInstanceOf(Map);
    expect(mapContainer).not.toBeEmptyDOMElement();
  });
});
```

Первое что мы сделали — создали тестовый компонент DummyComponent, в котором будет отрисовываться наша карта, а так же передали все данные для города. Убедились, что в исходном состоянии компонент пуст, а после запустили хук `useMap`, передав в него ref объект со ссылкой на наш компонент-контейнер. Далее выполнили две проверки — что возвращаемое значение действительно является картой и наш контейнер теперь не пуст.

### 9.9. Последнее испытание. Часть 2

Вот мы и добрались до самого последнего задания. Оно одинаково для двух проектов и заключается в доработке проекта до соответствия техническому заданию.

На примере проекта «Шесть городов» вы можете посмотреть, как должен выглядеть проект после выполнения этого задания.

#### Задача

1. Ознакомьтесь с техническим заданием к проекту. Реализуйте в проекте недостающую функциональность.

2. Если при выполнении предыдущего шага были созданы или обновлены компоненты, не забудьте написать для них автоматизированные тесты.

### Последнее испытание (часть 2)
Архив проекта

В данном задании мы окончательно закончим работу над нашим проект, чтобы он соответствовал критериям и ТЗ.

#### Мелкие правки «по макету»

Обратим внимание, что на странице предложения не обрабатывается ситуация, когда количество maxAdults или bedrooms равно единице т.е число единственное, заведем вспомогательную функцию и обернем в нее maxAdults и bedrooms на странице Property:

`src/utils.ts`

```ts
export const pluralize = (str: string, count: number) => count === 1 ? str : `${str}s`;
```

`src/pages/property/property.tsx`

```tsx
<li className="property__feature property__feature--bedrooms">
    {bedrooms} {pluralize('Bedroom', bedrooms)}
</li>
<li className="property__feature property__feature--adults">
  Max {maxAdults} {pluralize('adult', maxAdults)}
</li>
```

Так же type объявления стоит писать с большой буквы, добавим вспомогательную функцию, которая будет начинать слово с заглавной буквы:

`src/utils.ts`

```ts
export const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
```

Добавим изменения на страницу Property, а так же карточку Card:

`src/components/card/card.tsx`

```tsx
<p className="place-card__type">{capitalize(type)}</p>
```

`src/pages/property/property.tsx`

```tsx
<li className="property__feature property__feature--entire">
  {capitalize(type)}
</li>
```

А еще рейтинг в звездочках следует округлять в ближайшую сторону до целых:

`src/utils.ts`

```ts
export const getStarsWidth = (rating: number) =>
  `${(MAX_PERCENT_STARS_WIDTH * Math.round(rating)) / STARS_COUNT}%`;
```

#### Замечания eslint

В консоли по прежнему остались замечания на не валидные ссылки href="#", т.к данные элементы не являются ссылками (не выполняют переходов), перепишем их на div, но с ролью кнопки, так мы сохраним нужные стили и не испортим семантику:

`src/components/city/city.tsx`

```tsx
import { memo } from 'react';

import type { CityName } from '../../types/types';

type CityProps = {
    name: CityName,
    isActive: boolean;
    onClick: (name: CityName) => void;
}

const City = ({ name, isActive, onClick }: CityProps): JSX.Element => {
  const handleCityClick = () => {
    onClick(name);
  };

  return (
    <li className="locations__item">
      <div className={`locations__item-link tabs__item${isActive ? ' tabs__item--active' : ''}`} onClick={handleCityClick} role="button" tabIndex={0}>
        <span>{name}</span>
      </div>
    </li>
  );
};

export default memo(City);
```

И не забываем про обновление теста — теперь мы ищем элемент не по роли link, а button:

`src/components/city/city.test.tsx`

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import City from './city';
import { cities } from '../../const';

describe('Component: City', () => {
  it('should be rendered correctly', () => {
    const onClick = jest.fn();

    render(
      <City
        name={cities[0]}
        isActive
        onClick={onClick}
      />);

    expect(screen.getByText(cities[0])).toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveClass('tabs__item--active');
  });

  it('onClick should be called when user has chosen a city', async () => {
    const onClick = jest.fn();

    render(
      <City
        name={cities[0]}
        isActive={false}
        onClick={onClick}
      />);

    await userEvent.click(screen.getByRole('button'));

    expect(onClick).toBeCalledWith(cities[0]);
  });
});
```

#### Добавляем логику в форму отправки комментария

В ТЗ сказано, что кнопка отправки комментария должна быть недоступна, если длина текста менее 50 и более 300 символов, а так же не выбран рейтинг, реализуем соответствующую логику:

`src/const.ts`

```ts
export const MIN_COMMENT_LENGTH = 50;
export const MAX_COMMENT_LENGTH = 300;
```

`src/components/form/form.tsx`

```tsx
type FormProps = {
  onSubmit: (formData: Omit<CommentAuth, 'id'>) => void;
}

const Form = ({ onSubmit }: FormProps) => {
  const [text, setText] = useState<string>('');
  const [rating, setRating] = useState<number>(0);

  ...

  return (
    <form className="reviews__form form" action="#" method="post">
          ...
        <button
          disabled={!rating || (text.length < MIN_COMMENT_LENGTH || text.length > MAX_COMMENT_LENGTH)}
          className="reviews__submit form__submit button"
          type="submit"
        >
            Submit
        </button>
      ...
    </form>
  );
};
```

Далее сказано, что форма должна быть заблокирована в момент отправки, а после успешной отправки должна очищаться. С этим немного сложнее, придётся добавить в store дополнительный флаг commentStatus:

`src/const.ts`

```ts
export enum SubmitStatus {
  Still = 'STILL',
  Pending = 'PENDING',
  Fullfilled = 'FULLFILLED',
  Rejected = 'REJECTED'
}
```

`src/store/site-data/site-data.ts`

```ts
import { createSlice } from '@reduxjs/toolkit';

import type { SiteData } from '../../types/state';
import { StoreSlice, SubmitStatus } from '../../const';
import { postComment } from '../action';

const initialState: SiteData = {
    ...
  comments: [],
  commentStatus: SubmitStatus.Still,
};

export const siteData = createSlice({
  name: StoreSlice.SiteData,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
        ...
      .addCase(postComment.pending, (state) => {
        state.commentStatus = SubmitStatus.Pending;
      })
      .addCase(postComment.fulfilled, (state, action) => {
        state.comments = action.payload;
        state.commentStatus = SubmitStatus.Fullfilled;
      })
      .addCase(postComment.rejected, (state) => {
        state.commentStatus = SubmitStatus.Rejected;
      })
  }
});
```

`src/store/site-data/selectors.ts`

```ts
import { createSelector } from '@reduxjs/toolkit';

import type { State } from '../../types/state';
import { StoreSlice, SubmitStatus } from '../../const';

export const getCommentStatus = ({ [StoreSlice.SiteData]: SITE_DATA }: State): SubmitStatus => SITE_DATA.commentStatus;
```

И не забываем обновить наши тесты:

`src/store/site-data/site-data.test.ts`

```ts
import type { Comment } from '../../types/types';

import { siteData } from './site-data';
import { SubmitStatus } from '../../const';
import {  postComment } from '../action';

...

const comments: Comment[] = [
  {
    id: 1,
    comment: 'Hello!',
    date: '11-10-2017',
    rating: 1.0,
    user
  }
];

...

it('should post comment', () => {
    const state = {
      ...
      comments: [],
      commentStatus: SubmitStatus.Still,
    };

    expect(siteData.reducer(state, { type: postComment.pending.type }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
        commentStatus: SubmitStatus.Pending,
      });

    expect(siteData.reducer(state, { type: postComment.fulfilled.type, payload: comments }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments,
        commentStatus: SubmitStatus.Fullfilled,
      });

    expect(siteData.reducer(state, { type: postComment.rejected.type }))
      .toEqual({
        offers: [],
        isOffersLoading: false,
        offer: null,
        isOfferLoading: false,
        favoriteOffers: [],
        isFavoriteOffersLoading: false,
        nearbyOffers: [],
        comments: [],
        commentStatus: SubmitStatus.Rejected,
      });
  });
```

Прокидываем нужный флаг в качестве пропа со страницы Property:

`src/pages/property/property.tsx`

```tsx
import { useAppSelector } from '../../hooks';
import { getCommentStatus } from '../../store/site-data/selectors';

const Property = (): JSX.Element | null => {
    ...
    const commentStatus = useAppSelector(getCommentStatus);
    ...

return (
    ...
      <ReviewList ... submitStatus={commentStatus} />
  ...
  );
}
```

`src/components/review-list/review-list.tsx`

```tsx
import { SubmitStatus } from '../../const';

import Form from '../form/form';

type ReviewListProps = {
    ...
    submitStatus: SubmitStatus;
}

const ReviewList = ({ ..., submitStatus }: ReviewListProps) => (
  <section className="property__reviews reviews">
    <Form ... submitStatus={submitStatus} />}
  </section>
);
```

Обновим компонент — при помощи хука `useEffect` будем очищать заполненные поля, а при флаге Fullfilled, а при помощи флага Pending блокировать их:

`src/components/form/form.tsx`

```tsx
import type { ChangeEvent, FormEvent } from 'react';
import { Fragment, useState, useEffect } from 'react';

import type { CommentAuth } from '../../types/types';
import { STARS_COUNT, MIN_COMMENT_LENGTH, MAX_COMMENT_LENGTH, SubmitStatus } from '../../const';

type FormProps = {
  onSubmit: (formData: Omit<CommentAuth, 'id'>) => void;
  submitStatus: SubmitStatus;
}

const Form = ({ onSubmit, submitStatus }: FormProps) => {
  const [text, setText] = useState<string>('');
  const [rating, setRating] = useState<number>(0);
  const isSubmiting = submitStatus === SubmitStatus.Pending;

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

  useEffect(() => {
    if (submitStatus === SubmitStatus.Fullfilled) {
      setText('');
      setRating(0);
    }

  }, [submitStatus]);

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
              disabled={isSubmiting}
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
        disabled={isSubmiting}
      />
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
            To submit review please make sure to set{' '}
          <span className="reviews__star">rating</span> and describe your stay
            between <b className="reviews__text-amount">{MIN_COMMENT_LENGTH} and {MAX_COMMENT_LENGTH} characters</b>.
        </p>
        <button
          disabled={isSubmiting || !rating || (text.length < MIN_COMMENT_LENGTH || text.length > MAX_COMMENT_LENGTH)}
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

#### Обновляем список комментариев

В ТЗ сказано, что комментарии должны идти от новых (сверху) к старым (снизу), а так же их должно быть не больше 10. Тут мы отделаемся малой кровью — достаточно обновить нужный селектор:

`src/const.ts`

```ts
export const MAX_COMMENTS = 10;
```

`src/store/site-data/selectors.ts`

```ts
import { createSelector } from '@reduxjs/toolkit';

import type { State } from '../../types/state';
import type { Comment } from '../../types/types';
import { MAX_COMMENTS, StoreSlice } from '../../const';

...
export const getComments = ({ [StoreSlice.SiteData]: SITE_DATA }: State): Comment[] => SITE_DATA.comments;
export const selectComments = createSelector(
  [getComments],
  (comments) => [...comments].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, MAX_COMMENTS)
);
```

`src/pages/property/property.tsx`

```tsx
import { selectComments } from '../../store/site-data/selectors';

const Property = (): JSX.Element | null => {
  const comments = useAppSelector(selectComments);
    ...
};
```

#### Разлогиниваем пользователя

Ранее мы делали аутентификацию пользователя и логин, однако разлогин еще не готов, давайте его подготовим:

`src/store/action.ts`

```ts
import type { History } from 'history';
import type { AxiosInstance } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

import { ApiRoute, AppRoute, HttpCode } from '../const';
import { Token } from '../utils';

type Extra = {
  api: AxiosInstance,
  history: History
}

export const Action = {
  ...
  LOGOUT_USER: 'user/logout',
};

export const logoutUser = createAsyncThunk<void, undefined, { extra: Extra }>(
  Action.LOGOUT_USER,
  async (_, { extra }) => {
    const { api } = extra;
    await api.delete(ApiRoute.Logout);

    Token.drop();
  });
```

`src/store/user-process/user-process.ts`

```ts
import { createSlice } from '@reduxjs/toolkit';

import type { UserProcess } from '../../types/state';
import { logoutUser } from '../action';
import { AuthorizationStatus, StoreSlice } from '../../const';

const initialState: UserProcess = {
  authorizationStatus: AuthorizationStatus.Unknown,
  user: ''
};

export const userProcess = createSlice({
  name: StoreSlice.UserProcess,
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      ...
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = '';
        state.authorizationStatus = AuthorizationStatus.NoAuth;
      });
  }
});
```

Не забываем добавить новый тест:

`src/store/user-process/user-process.test.ts`

```ts
import { logout, userProcess } from './user-process';
import { AuthorizationStatus } from '../../const';

...

it('should logout user', () => {
    const state = {
      authorizationStatus: AuthorizationStatus.Auth,
      user: email
    };

    expect(userProcess.reducer(state, { type: logoutUser.fulfilled.type }))
      .toEqual({
        authorizationStatus: AuthorizationStatus.NoAuth,
        user: ''
      });
  });
```

И конечно же не забываем задиспатчить новый action в компоненте Header:

`src/components/header/header.tsx`

```tsx
import { Link } from 'react-router-dom';

import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getAuthorizationStatus, getUser } from '../../store/user-process/selectors';
import { logout } from '../../store/user-process/user-process';

const Header = () => {
  const dispatch = useAppDispatch();
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
    const user = useAppSelector(getUser);
  ...

  const handleLogoutClick = () => {
    if (authorizationStatus === AuthorizationStatus.Auth) {
      dispatch(logout());
    }
  };

  return (
        ...
      <li className="header__nav-item">
        <Link className="header__nav-link" to={authorizationStatus === AuthorizationStatus.Auth ? AppRoute.Root : AppRoute.Login} onClick={handleLogoutClick}>
          <span className="header__signout">{authorizationStatus === AuthorizationStatus.Auth ? 'Sign out' : 'Sign in'}</span>
        </Link>
      </li>
      ...
  );
};
```

Обратите внимание, что после разлогина выбранные ранее избранные предложения остаются выбранными. ТЗ не требует доработки данной логики, однако такое поведение логично.

Для решения этой проблемы доработаем компонент Bookmark и к проверке на isActive добавим проверку на статус авторизации:

`src/components/bookmark/bookmark.tsx`

```tsx
import { useAppSelector } from '../../hooks';
import { getAuthorizationStatus } from '../../store/user-process/selectors';
import { AuthorizationStatus } from '../../const';

type BookmarkProps = {
    id: Offer['id'];
    isActive: boolean;
    place?: 'place-card' | 'property'
}

const Bookmark = ({ id, isActive, place = 'place-card' }: BookmarkProps) => {
  ...
  const authorizationStatus = useAppSelector(getAuthorizationStatus);

  return (
    <button
      ...
      className={`${place}__bookmark-button button${(isActive && authorizationStatus === AuthorizationStatus.Auth) ? ` ${place}__bookmark-button--active` : ''
      }`}
      type="button"
    >
      <svg className="place-card__bookmark-icon" width={place === 'property' ? 31 : 18} height={place === 'property' ? 33 : 19}>
        <use xlinkHref="#icon-bookmark"></use>
      </svg>
      <span className="visually-hidden">{(isActive && authorizationStatus === AuthorizationStatus.Auth) ? 'From' : 'To'} bookmarks</span>
    </button>
  );
};
```

#### Доработаем компонент PrivateRoute

Если залогиниться, а затем руками перейти по `AppRoute`.Login, то страница отобразиться, однако этот роут должен быть защищен, как защищена страница Favorite для неавторизованных пользователей. Доработаем компонент `PrivateRoute`, добавив два новых пропа — кому недоступна страница и куда в таком случае перенаправлять:

`src/components/private-route/private-route.tsx`

```tsx
import { Navigate } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppSelector } from '../../hooks';
import { getAuthorizationStatus } from '../../store/user-process/selectors';
import Spinner from '../spinner/spinner';

type PrivateRouteProps = {
  restrictedFor: AuthorizationStatus;
  redirectTo: AppRoute;
  children: JSX.Element;
}

const PrivateRoute = ({ children, restrictedFor, redirectTo }: PrivateRouteProps): JSX.Element => {
  const authorizationStatus = useAppSelector(getAuthorizationStatus);

  if (authorizationStatus === AuthorizationStatus.Unknown) {
    return <Spinner />;
  }

  return (
    authorizationStatus !== restrictedFor
      ? children
      : <Navigate to={redirectTo} />
  );
};
```

Обновим соответствующие тесты:

`src/components/private-route/private-route.test.tsx`

```tsx
import { unstable_HistoryRouter as HistoryRouter, Routes, Route } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureMockStore } from '@jedmao/redux-mock-store';

import PrivateRoute from './private-route';
import history from '../../history';
import { AppRoute, AuthorizationStatus, StoreSlice } from '../../const';

const mockStore = configureMockStore();

describe('Component: PrivateRouter', () => {
  beforeEach(() => {
    history.push('/private');
  });

  it('should render component for the public route, when a user is not authorized', () => {
    const store = mockStore({
      [StoreSlice.UserProcess]: {
        authorizationStatus: AuthorizationStatus.NoAuth
      }
    });

    render(
      <Provider store={store}>
        <HistoryRouter history={history}>
          <Routes>
            <Route
              path={AppRoute.Login}
              element={<h1>Public Route</h1>}
            />
            <Route
              path='/private'
              element={
                <PrivateRoute restrictedFor={AuthorizationStatus.NoAuth} redirectTo={AppRoute.Login}>
                  <h1>Private Route</h1>
                </PrivateRoute>
              }
            />
          </Routes>
        </HistoryRouter>
      </Provider>,
    );

    expect(screen.getByText(/Public Route/i)).toBeInTheDocument();
    expect(screen.queryByText(/Private Route/i)).not.toBeInTheDocument();
  });

  it('should render component for the private route, when a user is authorized', () => {
    const store = mockStore({
      [StoreSlice.UserProcess]: {
        authorizationStatus: AuthorizationStatus.Auth
      }
    });

    render(
      <Provider store={store}>
        <HistoryRouter history={history}>
          <Routes>
            <Route
              path={AppRoute.Login}
              element={<h1>Public Route</h1>}
            />
            <Route
              path='/private'
              element={
                <PrivateRoute restrictedFor={AuthorizationStatus.NoAuth} redirectTo={AppRoute.Login}>
                  <h1>Private Route</h1>
                </PrivateRoute>
              }
            />
          </Routes>
        </HistoryRouter>
      </Provider>,
    );

    expect(screen.getByText(/Private Route/i)).toBeInTheDocument();
    expect(screen.queryByText(/Public Route/i)).not.toBeInTheDocument();
  });
});
```

И роутинг в компоненте App:

`src/components/app/app.tsx`

```tsx
...
<Route
      path={AppRoute.Favorites}
      element={
        <PrivateRoute restrictedFor={AuthorizationStatus.NoAuth} redirectTo={AppRoute.Login}>
          <Favorites />
        </PrivateRoute>
      }
    />
    <Route
      path={AppRoute.Login}
      element={
        <PrivateRoute restrictedFor={AuthorizationStatus.Auth} redirectTo={AppRoute.Root}>
          <Login />
        </PrivateRoute>
      }
    />
...
```

Сразу после этого у нас упадет тест на проверку маршрутизации should render "Login" when user navigates to "/login", что логично, ведь будучи авторизированным мы не должны иметь доступа к странице, поправим тест:

`src/components/app/app.test.tsx`

```tsx
...

it('should render "Login" when user navigates to "/login"', () => {
    // logout
    store.getState()[StoreSlice.UserProcess].authorizationStatus = AuthorizationStatus.NoAuth;
    store.getState()[StoreSlice.UserProcess].user = '';

    history.push(AppRoute.Login);

    render(fakeApp);

    expect(screen.getByRole('heading')).toHaveTextContent('Sign in');
    expect(screen.getByLabelText('E-mail')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

...
```

#### Оповещаем пользователя об ошибках

Обратите внимание, если отключить интернет и попытаться добавить предложение в избранное, то пользователь никак не узнает об ошибке.

Чтобы централизовано оповещать пользователя о проблемах установим специальный пакет: `npm install --save react-toastify`

Далее подключим специальный компонент к странице, а так же стили для наших тоастов (модальных окон в углу приложения):

`src/index.tsx`

```tsx
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { ToastContainer } from 'react-toastify';

import App from './components/app/app';
import store from './store';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement,
);

root.render(
  <Provider store={store}>
    <ToastContainer />
    <App />
  </Provider>
);
```

Вспомним, что ранее мы писали интерцепторы для наших запросов — это отличное место, чтобы перехватывать ошибки и сообщать о них пользователю:

`src/api.ts`

```ts
import axios, { AxiosInstance, AxiosError } from 'axios';
import { toast } from 'react-toastify';

const BACKEND_URL = 'https://10.react.pages.academy/six-cities';
const REQUEST_TIMEOUT = 5000;

export const createAPI = (): AxiosInstance => {
  const api = axios.create({
    baseURL: BACKEND_URL,
    timeout: REQUEST_TIMEOUT,
  });

    ...

  api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      toast.dismiss();
      toast.warn(error.response ? error.response.data.error : error.message);

      return Promise.reject(error);
    }
  );

  return api;
};
```

#### Доработаем страницу Login

В ТЗ есть пункт, что справа от формы логина должна находится кнопка с рандомным названием города, клип по которой выполнит переход на страницу Main, а так же в фильтре выберет соответствующий город. Напишем функцию рандомизации и добавим новую логику на страницу Login:

`src/utils.ts`

```ts
export const getRandomElement = <T>(array: readonly T[]): T => array[Math.floor(Math.random() * array.length)];
```

`src/pages/login/login.tsx`

```tsx
import { Link } from 'react-router-dom';
import type { MouseEvent } from 'react';
import type { CityName } from '../../types/types';

import { useAppDispatch } from '../../hooks';
import { getRandomElement } from '../../utils';
import { AppRoute, cities } from '../../const';
import { setCity } from '../../store/site-process/site-process';

const Login = (): JSX.Element => {
  const dispatch = useAppDispatch();

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const cityName = e.currentTarget.textContent as CityName;
    dispatch(setCity(cityName));
  };

  return (
       ...
      <section className="locations locations--login locations--current">
        <div className="locations__item">
          <Link className="locations__item-link" onClick={handleLinkClick} to={AppRoute.Root}>
            <span>{getRandomElement<CityName>(cities)}</span>
          </Link>
        </div>
      </section>
    ...
  );
};
```

Далее обратим внимание, что пароль может состоять минимум из одной буквы и цифры, добавим обработку пароля, о неудаче оповестим пользователя с помощью toast:

`src/const.ts`

```ts
export const INVALID_PASSWORD_MESSAGE = 'Password should contains at least one letter and digit';
export const VALID_PASSWORD_REGEXP = /^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+)$/;
```

`src/pages/login/login.tsx`

```tsx
import { toast } from 'react-toastify';
import type { FormEvent } from 'react';
import type { UserAuth } from '../../types/types';

import { useAppDispatch } from '../../hooks';
import { loginUser } from '../../store/action';
import { VALID_PASSWORD_REGEXP } from '../../const';

const Login = (): JSX.Element => {
  const dispatch = useAppDispatch();

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const formData = new FormData(form) as Iterable<[UserAuth]>;
    const data = Object.fromEntries(formData);

    if (!data.password.match(VALID_PASSWORD_REGEXP)) {
      toast.warn(INVALID_PASSWORD_MESSAGE);
      return;
    }

    dispatch(loginUser(data));
  };

    ...
};
```

#### Добавим заглушку для пустого списка избранных

Создаем компонент заглушку FavoritesEmpty:

`src/components/favorites-empty/favorites-empty.tsx`

```tsx
const FavoritesEmpty = () => (
  <div className="page__favorites-container container">
    <section className="favorites favorites--empty">
      <h1 className="visually-hidden">Favorites (empty)</h1>
      <div className="favorites__status-wrapper">
        <b className="favorites__status">Nothing yet saved.</b>
        <p className="favorites__status-description">Save properties to narrow down search or plan your future trips.</p>
      </div>
    </section>
  </div>);
```

И вставляем компонент на страницу Favorites, не забывая в нужных местах добавить дополнительные классы:

`src/pages/favorites/favorites.tsx`

```tsx
import Card from '../../components/card/card';
import FavoritesEmpty from '../../components/favorites-empty/favorites-empty';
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
                      {groupedOffers.map((offer) => <Card key={offer.id} {...offer} place="favorites" />)}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>)}
      </main>
      <footer className="footer container">
        <a className="footer__logo-link" href="main.html">
          <img className="footer__logo" src="img/logo.svg" alt="6 cities logo" width={64} height={33} />
        </a>
      </footer>
    </>
  );
};
```

Обратите внимание, что помимо всего нам нужно навесить нужный класс page--favorites-empty на корень страницы, однако мы сделаем это в следующем шаге.

#### Доработаем компонент шапки

И последнее о чем следует позаботиться — компонент Header. Дело в том, что сейчас он подключен только на главной странице, однако на других страницах он тоже нужен, а еще стоит заметить, что некоторые страницы имеют собственные классы. Первое, что следует сделать — это очистить страницы от хедера и обертки `<div className="page ..." />` т.к эта обёртка, как и Header повторяется на всех страницах. Далее следует централизованно добавить наш Header ко всем страницам — сделать это можно внутри роутинга:

`src/components/app/app.tsx`

```tsx
import { unstable_HistoryRouter as HistoryRouter, Routes, Route } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';

import Main from '../../pages/main/main';
import Login from '../../pages/login/login';
import Favorites from '../../pages/favorites/favorites';
import Property from '../../pages/property/property';
import NotFound from '../../pages/not-found/not-found';
import PrivateRoute from '../private-route/private-route';
import { AppRoute, AuthorizationStatus } from '../../const';
import history from '../../history';
import Header from '../header/header';

const App = (): JSX.Element => (
  <HistoryRouter history={history}>
    <Routes>
      <Route element={<Header />}>
        <Route index element={<Main />} />
        <Route path={`${AppRoute.Property}/:id`} element={<Property />} />
        <Route
          path={AppRoute.Favorites}
          element={
            <PrivateRoute restrictedFor={AuthorizationStatus.NoAuth} redirectTo={AppRoute.Login}>
              <Favorites />
            </PrivateRoute>
          }
        />
        <Route
          path={AppRoute.Login}
          element={
            <PrivateRoute restrictedFor={AuthorizationStatus.Auth} redirectTo={AppRoute.Root}>
              <Login />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </HistoryRouter>
);
```

Далее следует доработать компонент Header той самой обёрткой с нужными классами в зависимости от `AppRoute`, а так же воспользоваться компонентом Outlet из react-router-dom для того, чтобы рисовать содержимое страницы, дополнительно обратим внимание, что кнопки Sign In на странице Login быть не должно:

`src/components/header/header.tsx`

```tsx
import { Link, Outlet, useLocation } from 'react-router-dom';

import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getFavoriteOffers } from '../../store/site-data/selectors';
import { getAuthorizationStatus, getUser } from '../../store/user-process/selectors';
import { logout } from '../../store/user-process/user-process';

const Header = () => {
  const { pathname } = useLocation() as { pathname: AppRoute };
  const dispatch = useAppDispatch();
  const authorizationStatus = useAppSelector(getAuthorizationStatus);
  const user = useAppSelector(getUser);
  const favoriteOffers = useAppSelector(getFavoriteOffers);

  const handleLogoutClick = () => {
    if (authorizationStatus === AuthorizationStatus.Auth) {
      dispatch(logout());
    }
  };

const RootClassName: Record<AppRoute, string> = {
    [AppRoute.Root]: 'page--gray page--main',
    [AppRoute.Login]: 'page--gray page--login',
    [AppRoute.Favorites]: favoriteOffers.length === 0 ? 'page--favorites-empty' : '',
    [AppRoute.Property]: '',
    [AppRoute.NotFound]: '',
  };

  return (
    <div className={`page ${RootClassName[pathname]}`}>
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
                      <span className="header__favorite-count">{favoriteOffers.length}</span>
                    </Link>
                  </li>)}
                {pathname !== AppRoute.Login && (
                  <li className="header__nav-item">
                    <Link className="header__nav-link" to={authorizationStatus === AuthorizationStatus.Auth ? AppRoute.Root : AppRoute.Login} onClick={handleLogoutClick}>
                      <span className="header__signout">{authorizationStatus === AuthorizationStatus.Auth ? 'Sign out' : 'Sign in'}</span>
                    </Link>
                  </li>)}
              </ul>
            </nav>
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  );
};
```

Обратите внимание, что наш компонент Header превратился в обёртку над другими страницами, которая повторяется везде — такие компоненты обычно называют Layout

#### Дополнительный селектор

Заметим, что в коде очень много похожих конструкций на проверку авторизации authorizationStatus === AuthorizationStatus.Auth, чтобы не повторять данную проверку во всех компонентах — вынесем её в отдельный селектор и добавим в нужные компоненты:

`src/store/user-process/selectors.ts`

```ts
import { AuthorizationStatus, StoreSlice } from '../../const';
import type { State } from '../../types/state';

export const getIsAuthorized = ({ [StoreSlice.UserProcess]: USER_PROCESS }: State): boolean => USER_PROCESS.authorizationStatus === AuthorizationStatus.Auth;
```

#### Дорабатываем компонент карточки

Ранее, чтобы модифицировать карточку, мы пользовались свойством place, в котором перечисляли все возможные классы. Но это негибко — страниц и мест с разными классами может быть намного больше чем три, однако, заметим, что вариаций карточки всего две — маленькая и большая. Добавим соответствующий проп для размера isMini, а вариативность классов оставим за разработчиком:

`src/components/card/card.tsx`

```tsx
import { memo } from 'react';
import { Link } from 'react-router-dom';

import type { Offer } from '../../types/types';
import { AppRoute } from '../../const';
import { capitalize, getStarsWidth } from '../../utils';
import Bookmark from '../bookmark/bookmark';

type CardProps = Offer & {
  onMouseEnter?: (id: number) => void;
  onMouseLeave?: () => void;
  isMini?: boolean;
  classPrefix?: string;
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
  isMini = false,
  classPrefix = 'cities',
  onMouseEnter = () => void 0,
  onMouseLeave = () => void 0,
}: CardProps): JSX.Element => {
  const handleMouseEnter = () => {
    onMouseEnter(id);
  };

  return (
    <article
      className={`${classPrefix}__card place-card`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className={`${classPrefix}__image-wrapper place-card__image-wrapper`}>
        <img
          className="place-card__image"
          src={previewImage}
          width={isMini ? 150 : 260}
          height={isMini ? 110 : 200}
          alt={title}
        />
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
        <p className="place-card__type">{capitalize(type)}</p>
      </div>
    </article>
  );
};
```

Поздравляем с завершением проекта!

## Навигация

[↑ Оглавление](../README.md) · [← 08 Разделение состояния и серверное избранное](08-optimization.md)
