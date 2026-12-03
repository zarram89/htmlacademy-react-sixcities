# 03. Адреса страниц и доступ к избранному

[↑ Оглавление](../README.md) · [← 02 Компоненты каталога и страницы](02-components.md) · [04 Карточки из данных и интерактивная форма →](04-interactivity.md)

[Подход](#подход-к-решению) · [Реализация](#техническая-реализация) · [Результат](#результат) · [Проверка](#проверка-результата) · [Навыки](#демонстрируемые-навыки) · [История](#история-разработки) · [Учебные задания](#учебные-задания)

## Краткое содержание

Экраны получают собственные адреса. Пользователь видит страницу 404 для неизвестного адреса, а прямой переход в избранное может вести на экран входа.

## Цель и проблема

Каталог, вход, избранное и сведения об объекте должны открываться по предсказуемым адресам. Приложению нужно отдельно обработать неизвестный адрес и вход гостя в раздел избранного.

## Подход к решению

Таблица маршрутов связывает адрес с экраном. Один адрес с параметром обслуживает все предложения, а проверка доступа оборачивает экран избранного.

## Техническая реализация

В `App` связка `BrowserRouter`, `Routes` и `Route` соединяет адреса с React-компонентами. Маршрут `/offer/:id` принимает идентификатор. `*` ведёт к `NotFound`. В этом снимке `App` передаёт в `PrivateRoute` фиксированный `AuthorizationStatus.NoAuth`. Проверка сессии появляется в [модуле 07](07-api-and-auth.md).

[`src/components/private-route/private-route.tsx`](https://github.com/zarram89/htmlacademy-react-sixcities/blob/b79e43a8d1bec301c2655cb5febe215ef637ba5d/src/components/private-route/private-route.tsx#L9-L17)

```tsx
const PrivateRoute = (props: PrivateRouteProps): JSX.Element => {
  const { authorizationStatus, children } = props;

  return (
    authorizationStatus === AuthorizationStatus.Auth
      ? children
      : <Navigate to={AppRoute.Login} />
  );
};
```

Компонент показывает дочерний экран при статусе `Auth`. Для других статусов `Navigate` переводит пользователя на страницу входа.

## Обоснование подхода

Ретроспективно вынесенная проверка позволяет менять правило доступа в одном месте. Именованные адреса `AppRoute` связывают таблицу маршрутов и переадресацию.

## Результат

В приложении появились отдельные адреса каталога, входа, избранного и предложения, экран 404 и переадресация гостя.

## Проверка результата

Для исторического снимка проверены правила маршрутизации по diff. В более позднем снимке сценарии переходов покрыты [тестами маршрутизации](09-testing-and-finalization.md). В браузерной проверке итогового оригинала подтверждены экран 404 и переадресация гостя. [Условия проверки](../screenshots.md)

## Демонстрируемые навыки

- Маршрутизация одностраничного приложения и параметризованные адреса.
- Клиентские правила доступа и обработка неизвестного адреса.

## История разработки

- **3.9.** Адреса экранов, 404 и защита избранного. Историческая ветка `module3-task1`. [b79e43a](https://github.com/zarram89/htmlacademy-react-sixcities/commit/b79e43a8d1bec301c2655cb5febe215ef637ba5d) · [№1](https://github.com/zarram89/htmlacademy-react-sixcities/pull/1) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/d49a28a01b11d667b8beaf50137684169d0ac6ab)

### Исходники этапа

- [`src/components/app/app.tsx` в b79e43a](https://github.com/zarram89/htmlacademy-react-sixcities/blob/b79e43a8d1bec301c2655cb5febe215ef637ba5d/src/components/app/app.tsx)
- [`src/components/private-route/private-route.tsx` в b79e43a](https://github.com/zarram89/htmlacademy-react-sixcities/blob/b79e43a8d1bec301c2655cb5febe215ef637ba5d/src/components/private-route/private-route.tsx)
- [`src/const.ts` в b79e43a](https://github.com/zarram89/htmlacademy-react-sixcities/blob/b79e43a8d1bec301c2655cb5febe215ef637ba5d/src/const.ts)

## Учебные задания

Ниже приведены исходные задания, пояснения и примеры HTML Academy. Подписи показывают назначение известных файлов. [Оригинальный раздел README](https://github.com/zarram89/htmlacademy-react-sixcities/blob/0d1cb31fbcc0b8c3337e70855a18fab448bc2ca4/Readme.md#L384-L561)

### 3.9. Маршрут по тайным тропам

Маршрутизация — важная часть одностраничного приложения (Single Page Application). Парадокс, но в нашем одностраничном приложении есть несколько страниц. Нужно как-то организовать связь между ними. Решить эту задачу поможет библиотека React Router. С её помощью мы построим маршрутизацию.

На примере проекта «Шесть городов» вы можете посмотреть, как должен выглядеть проект после выполнения этого задания.

#### Задача

Создайте отдельный компонент для страницы «404» (если вы его не создали в прошлом задании). Дизайн остаётся на ваше усмотрение. В самом простом случае, это может быть страница с текстом «404 Not Found» и ссылкой для перехода на главную страницу приложения. На эту страницу пользователь будет перенаправлен в случае обращения к несуществующей странице (например, через адресную строку).

Импортируйте все необходимые компоненты из пакета react-router-dom (`BrowserRouter`, Route, Routes).

six-cities
С помощью перечисленных ниже компонентов опишите все маршруты в приложении. По каждому адресу должен отрисовываться соответствующий компонент страницы.

```text
Main /
Login /login
Favorites /favorites
Room /offer/:id
```

Предусмотрите маршрут для обработки ситуаций, когда пользователь обращается к несуществующей странице (например, с помощью адресной строки). В этом случае он перенаправляется на страницу «404».

Создайте компонент для описания приватных маршрутов. Этот компонент должен перенаправлять пользователя на страницу «Login», если он не авторизован. Воспользуйтесь новым компонентом и обновите маршрут для страницы «Favorites». Доступ к этой странице доступен только для авторизованных пользователей. Пока мы не взаимодействуем с настоящим сервером, передавайте компоненту информацию, что пользователь всегда не авторизован. Полноценную реализацию сделаем позже.

Обратите внимание, что перелинковывать (связывать страницы ссылками) страницы пока не обязательно. Мы сделаем это позже. Чтобы не ругался ESLint, вы можете передать в пропс href ссылку-заглушку. Например, ссылку / (на главную страницу) или #todo.

### 3. Маршрутизация (React Router)
Маршрут по тайным тропам
Архив проекта

Зачастую сайты в интернете имеют несколько страниц, это помогает пользователям проще ориентироваться, а разработчикам — поддерживать сайт. Классически, сервер отдает конкретный html для конкретного адреса, однако в одностраничных приложениях за маршрутизацию отвечает клиент, например, библиотека react-router-dom, поэтому при таком сценарии сервер не беспокоится о том, какую страницу посетил пользователь, ведь ему больше не нужно отвечать за маршрутизацию, а нужно только передавать одну html страницу вместе с js файлом, внутри которого в т.ч будет реализована логика маршрутизации, для всех нужных адресов. Конечно, на более сложных проектах, могут встречаться комбинированные варианты, поскольку у двух подходов есть свои плюсы и минусы.

В своих проектах мы будем использовать подход одностраничного приложения, который имеет следующие плюсы:

Быстрая загрузка страниц (в классическом подходе Вы каждый раз обращаетесь к серверу, чтобы получить нужную страницу вместе со стилями и js файлами, когда в SPA эта страница отрисовывается при помощи js без дополнительной загрузки)
Более приятный клиентский опыт (пользователю не нужно наблюдать за тем, как пропадает предыдущая страница, выполняется загрузка, а затем и отрисовка следующей страницы)
Простота и скорость добавления новой страницы (доработка и доставка фронтенда проще, чем доработка бекенда)
Однако у этого подхода есть и свои минусы (которые можно будет решить):

Плохая поддержка SEO (как мы выяснили ранее, сервер всегда отдает нам одинаковый html, внутри которого уже происходит отрисовка страницы на клиенте, что лишает его уникальности для поисковых роботов — для них это просто пустая html страница).
Быстродействие приложения прямо пропорционально производительности устройства (поскольку вся отрисовка страницы ложится на плечи браузера)
Проблемы с безопасностью (поскольку отрисовка страницы напрямую зависит от нас, то нужно быть особенно аккуратными, что мы вставляем в DOM дерево, поскольку мы можем стать жертвой xss атаки)

#### Маршрутизация одностраничного приложения

Ранее мы создавали соответствующие компоненты для всех страниц нашего приложения, пришло время связать эти компоненты с нужными адресами. Для этого воспользуемся библиотекой react-router-dom. В компоненте `app.tsx` импортируем нужные компоненты `BrowserRouter`, Routes и Route из react-router-dom. При помощи компонента Route мы можем связать компонент с соответствующим ему адресом:

```text
→ «/»
→ «/login»
→ «/favorites»
→ «/offer/: id»
```

`src/components/app/app.tsx`

```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Main from '../../pages/main/main';
import Login from '../../pages/login/login';
import Favorites from '../../pages/favorites/favorites';
import Property from '../../pages/property/property';

type AppProps = {
offersCount: number
}

const App = ({ offersCount }: AppProps): JSX.Element => (
<BrowserRouter>
<Routes>
<Route index element={<Main offersCount={offersCount} />}/>
<Route path="/login" element={<Login />} />
<Route path="/favorites" element={<Favorites />} />
<Route path="/offer/:id" element={<Property />} />
</Routes>
</BrowserRouter>
);
```

Обратите внимание, что для главной страницы вместо path="/" можно задать специальный проп index. Так же заметим, что страница предложения об аренде должна быть динамической, то есть доступной по одному адресу, но с уникальным постфиксом, например, /offer/1, offer/2 и так далее, для этого воспользуемся сигнатурой /:id, в будущем мы будем использовать этот id для запроса нужного объявления с сервера.

#### Страница 404

Безусловно наше приложение должно вести себя корректно при посещении несуществующего маршрута — нужно дать понять пользователю, что запрашиваемой страницы не существует, для этого воспользуемся сигнатурой path="*", а саму страницу добавим в конец списка маршрутов (если ни один из вышеперечисленных Route не совпадет с запрашиваемым, то path="*" покроет все остальные сценарии).

`src/components/app/app.tsx`

```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Main from '../../pages/main/main';
import Login from '../../pages/login/login';
import Favorites from '../../pages/favorites/favorites';
import Property from '../../pages/property/property';

type AppProps = {
offersCount: number
}

const App = ({ offersCount }: AppProps): JSX.Element => (
<BrowserRouter>
<Routes>
<Route index element={<Main offersCount={offersCount} />}/>
<Route path="/login" element={<Login />} />
<Route path="/favorites" element={<Favorites />} />
<Route path="/offer/:id" element={<Property />} />
<Route path="*" element={<NotFound />} />
</Routes>
</BrowserRouter>
);
```

#### Приватные маршруты

Дополнительно в техническом задании проекта описано, что страница избранных предложений должна быть приватной т.е недоступной для неавторизованных пользователей — что логично, поскольку у каждого пользователя будет свой уникальный список таких предложений.

Для реализации данной логики нам потребуется свой компонент, который будет перенаправлять неавторизованного пользователя на страницу логина. Для того, чтобы перенаправить пользователя используем специальный компонент Navigate из react-router-dom, признаком для перенаправления будет являться AuthorizationStatus.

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
import { AuthorizationStatus } from '../../const';

type PrivateRouteProps = {
authorizationStatus: AuthorizationStatus;
children: JSX.Element;
}

const PrivateRoute = (props: PrivateRouteProps): JSX.Element => {
const { authorizationStatus, children } = props;

return (
authorizationStatus === AuthorizationStatus.Auth
? children
: <Navigate to="/login" />
);
};
```

Если пользователь будет авторизован, то `PrivateRoute` будет отрисовывать children (своего потомка по дереву), иначе перенаправлять на страницу логина.

Теперь обернем страницу избранного в `PrivateRoute` (обратите внимание, что на данном этапе статус авторизации всегда будет равен неавторизированному, логику авторизации мы добавим в последующих заданиях):

`src/components/app/app.tsx`

```tsx
<Route path={AppRoute.Favorites}
element={
<PrivateRoute
authorizationStatus={AuthorizationStatus.NoAuth}
>
<Favorites />
</PrivateRoute>
}
/>
```

Заключительно создадим специальную константу `AppRoute`, которая будет содержать все адреса для нужных страниц — это поможет нам в дальнейшей поддержке и расширении нашего приложения:

`src/const.ts`

```ts
export enum AppRoute {
Root = '/',
Login = '/login',
Favorites = '/favorites',
Property = '/offer',
}
```

`src/components/app/app.tsx`

```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Main from '../../pages/main/main';
import Login from '../../pages/login/login';
import Favorites from '../../pages/favorites/favorites';
import Property from '../../pages/property/property';
import NotFound from '../../pages/not-found/not-found';
import PrivateRoute from '../private-route/private-route';
import { AppRoute, AuthorizationStatus } from '../../const';

type AppProps = {
offersCount: number
}

const App = ({ offersCount }: AppProps): JSX.Element => (
<BrowserRouter>
<Routes>
<Route index element={<Main offersCount={offersCount} />}/>
<Route path={AppRoute.Login} element={<Login />} />
<Route path={`${AppRoute.Property}/:id`} element={<Property />} />
<Route path={AppRoute.Favorites}
element={
<PrivateRoute
authorizationStatus={AuthorizationStatus.NoAuth}
>
<Favorites />
</PrivateRoute>
}
/>
</Routes>
</BrowserRouter>
);
```

Для проверки маршрутизации посетите ряд созданных адресов и убедитесь, что страницы соответствуют своим адресам.

## Навигация

[↑ Оглавление](../README.md) · [← 02 Компоненты каталога и страницы](02-components.md) · [04 Карточки из данных и интерактивная форма →](04-interactivity.md)
