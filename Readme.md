# Six Cities / Шесть городов

**[Открыть Live Demo](https://zarram89-six-cities.netlify.app/)** · [Развёртывание и известные ограничения](docs/deployment.md)

**SPA для поиска жилья в шести европейских городах.** Пользователь выбирает город, сравнивает предложения, изучает их на карте, сохраняет понравившиеся варианты и оставляет отзывы.

Учебный frontend-проект курса [«React. Разработка сложных клиентских приложений»](https://htmlacademy.ru/intensive/react) от HTML Academy. Реализация клиентской части на React и TypeScript по предоставленному макету и техническому заданию.

[Скриншоты](docs/screenshots.md) · [Возможности](#возможности) · [Технологии](#технологии) · [Архитектура](#архитектура) · [Запуск](#запуск) · [Документация](#документация)

[![Страница предложения в Six Cities с галереей жилья, рейтингом и ценой за ночь](docs/screenshots/offer-details.webp)](docs/screenshots/offer-details.webp)

Страница предложения в локальной сборке. [Исходная версия `0d1cb31`](https://github.com/zarram89/htmlacademy-react-sixcities/tree/0d1cb31fbcc0b8c3337e70855a18fab448bc2ca4).

## Возможности

| Сценарий | Реализация |
| --- | --- |
| Поиск жилья | Выбор одного из шести городов, сортировка по цене и рейтингу |
| Интерактивная карта | Маркеры предложений и выделение объекта при наведении на карточку |
| Страница предложения | Фотографии, описание, характеристики, отзывы и жильё поблизости |
| Авторизация | Вход, выход, проверка сессии и приватные маршруты |
| Избранное | Добавление и удаление предложений, отдельная страница сохранённых объектов |
| Отзывы | Оценка, валидация текста, отправка и обновление списка |
| Состояния интерфейса | Индикаторы загрузки, пустые списки, уведомления об ошибках и страница 404 |

## Технологии

| Направление | Инструменты |
| --- | --- |
| Интерфейс | React 18, TypeScript 4.7, HTML, CSS |
| Состояние | Redux Toolkit, React Redux, мемоизированные селекторы |
| Маршрутизация | React Router 6, History |
| Взаимодействие с сервером | Axios, REST API, createAsyncThunk |
| Карты | Leaflet, OpenStreetMap / CARTO |
| Тестирование | Jest, React Testing Library, axios-mock-adapter |
| Инструменты | Create React App, ESLint |

## Архитектура

```mermaid
flowchart TD
    UI["Pages / Components"] --> Hooks["Typed hooks"]
    Hooks --> Store["Redux store"]
    Store --> Data["Site data"]
    Store --> Process["Site process"]
    Store --> User["User process"]
    UI --> Thunks["Async thunks"]
    Thunks --> API["Axios client"]
    API --> Server["HTML Academy REST API"]
    Thunks --> Store
    Store --> Selectors["Selectors"]
    Selectors --> UI
```

- [Redux store](src/store/) разделён на данные сервера, состояние интерфейса и состояние пользователя.
- [Асинхронные операции](src/store/action.ts) реализованы через `createAsyncThunk`.
- [Селекторы](src/store/site-data/selectors.ts) вычисляют отфильтрованный и отсортированный список предложений.
- [Клиент API](src/api.ts) добавляет токен к запросам и обрабатывает ошибки через interceptors.
- [Компоненты и хуки](src/components/) отделены от страниц; [useMap](src/hooks/useMap.ts) инкапсулирует инициализацию карты.
- [Тесты асинхронных операций](src/store/actions.test.ts) и [приватного маршрута](src/components/private-route/private-route.test.tsx) доступны в репозитории.

Подробнее: [архитектура и технические решения](docs/architecture.md).

## Запуск

Потребуются Node.js и npm. Команды выполняются из корня репозитория.

```bash
git clone https://github.com/zarram89/htmlacademy-react-sixcities.git
cd htmlacademy-react-sixcities
npm ci
npm start
```

По умолчанию приложение доступно по адресу http://localhost:3000. Если используется локальный `.env` с настройками из [шаблона](.env.example), порт может отличаться.

```bash
npm test       # тесты
npm run lint   # статический анализ
npm run build  # production-сборка
```

Проект использует внешний учебный API HTML Academy, поэтому получение предложений и авторизация зависят от его доступности. [Подробности запуска](docs/getting-started.md).

## Документация

| Документ | Содержание |
| --- | --- |
| [Техническое задание](docs/specification.md) | Исходные требования курса |
| [Архитектура](docs/architecture.md) | Структура приложения и ссылки на реализацию |
| [Запуск](docs/getting-started.md) | Окружение, команды и внешние сервисы |
| [Учебные модули](docs/README.md#учебные-модули) | Задания и сопровождающие примеры решений по этапам |

## Автор и контекст

**Рамиль Зарипов** — [GitHub](https://github.com/zarram89) · [HTML Academy](https://htmlacademy.ru/profile/id241042).

Проект создан в рамках обучения HTML Academy. Макет, исходные задания и учебные примеры принадлежат контексту курса; репозиторий демонстрирует реализацию и освоенные навыки, а не самостоятельную разработку дизайна или серверной части.
