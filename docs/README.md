# Документация Six Cities

[← К проекту](../Readme.md)

## Основные документы

- [Скриншоты](screenshots.md) — каталог, страница предложения и форма входа.
- [Техническое задание](specification.md) — исходный текст требований.
- [Архитектура](architecture.md) — описание текущей реализации со ссылками на исходники.
- [Запуск](getting-started.md) — инструкция по текущей структуре проекта.
- [Исходное руководство курса](getting-started-original.md) — сохранённый текст стартового README.

## Учебные модули

Начните с краткого содержания модуля, чтобы увидеть задачу и результат. Технический разбор показывает, как связаны части приложения, и приводит фрагменты кода из соответствующего коммита. В конце каждого модуля находятся оригинальные учебные задания HTML Academy со всеми пояснениями и примерами. Их содержание сохранено, форматирование улучшено. [Оригинальный README](https://github.com/zarram89/htmlacademy-react-sixcities/blob/0d1cb31fbcc0b8c3337e70855a18fab448bc2ca4/Readme.md)

Курс предоставил техническое задание, макеты, ресурсы и учебные примеры. Реализация автора репозитория прослеживается по коммитам. Обоснования в модулях представляют ретроспективный анализ. Условия использования материалов указаны в [README проекта](../Readme.md#автор-и-контекст).

- [01. Подготовка рабочего окружения](modules/01-setup.md) — Шаблон приложения, браузерная точка входа и ресурсы. Create React App, npm, TypeScript. Настройка проекта и воспроизводимая установка.
- [02. Компоненты каталога и страницы](modules/02-components.md) — Повторяемые карточки и передача количества из точки входа. React, TSX. Декомпозиция интерфейса и типизация props.
- [03. Адреса страниц и доступ к избранному](modules/03-routing.md) — Отдельные адреса, страница 404 и перенаправление гостя. React Router. Маршрутизация и правила доступа.
- [04. Карточки из данных и интерактивная форма](modules/04-interactivity.md) — Пробные объявления, наведение, группировка избранного и ввод отзыва. TypeScript, React, useState. Моделирование данных и обработка событий.
- [05. Координаты предложений и карта](modules/05-offer-details.md) — Карта каталога с маркерами из пробных данных. Leaflet, useRef, useEffect. Интеграция карты и работа с координатами.
- [06. Выбор города, сортировка и синхронизация карты](modules/06-state-management.md) — Общее состояние каталога и выделение маркера по карточке. Redux Toolkit, React Redux, Leaflet. Управление общим состоянием и сортировка коллекций.
- [07. Серверные данные, вход и отзывы](modules/07-api-and-auth.md) — Запросы каталога, сессии, сведений об объекте и отзывов. Axios, createAsyncThunk, React Router. Интеграция API и управление состояниями запроса.
- [08. Разделение состояния и серверное избранное](modules/08-optimization.md) — Слайсы состояния, повторное использование вычислений и сохранение закладок. Redux Toolkit, createSelector, memo. Декомпозиция хранилища и согласование отображаемых данных.
- [09. Автоматизированные тесты и финальные сценарии](modules/09-testing-and-finalization.md) — Тесты маршрутов и состояния, валидация отзыва, выход и пустое избранное. Jest, React Testing Library, Axios Mock Adapter. Тестирование поведения и завершение сценариев по ТЗ.

## Хронология

Таблица связывает задания с изменениями кода. Коммит показывает исходники ветки задания, ссылка «Слияние» ведёт к снимку `main` после PR. Названия учебных веток восстановлены по merge-коммитам. Сейчас доступны `main` и `docs/portfolio-six-cities`.

| Дата в Git | Задания | Историческая ветка | Коммит и PR |
| --- | --- | --- | --- |
| 2026-03-26 | 1.10, 1.11 и 2.10 | Корневой снимок | [a60338b](https://github.com/zarram89/htmlacademy-react-sixcities/commit/a60338bc02f6558288a0f8458c22da6c57951b78) |
| 2026-06-13 | 3.9 | `module3-task1` | [b79e43a](https://github.com/zarram89/htmlacademy-react-sixcities/commit/b79e43a8d1bec301c2655cb5febe215ef637ba5d) · [№1](https://github.com/zarram89/htmlacademy-react-sixcities/pull/1) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/d49a28a01b11d667b8beaf50137684169d0ac6ab) |
| 2026-08-22 | 4.12 | `module4-task1` | [9b0f4bc](https://github.com/zarram89/htmlacademy-react-sixcities/commit/9b0f4bc5c1004df1520fd85fad490a6598427a07) · [№2](https://github.com/zarram89/htmlacademy-react-sixcities/pull/2) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/b6351fcf21012f19cd3f8b4745b011f84023d2f4) |
| 2026-08-24 | 5.17 | `module5-task1` | [e5b1055](https://github.com/zarram89/htmlacademy-react-sixcities/commit/e5b1055d174ae80ccedfe67b7ff0adf6b570de52) · [№3](https://github.com/zarram89/htmlacademy-react-sixcities/pull/3) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/7740c4edcb4de3c7e4b2e7a14dfe5adef0ec8ff3) |
| 2026-08-25 | 6.8 | `module6-task1` | [f5520e5](https://github.com/zarram89/htmlacademy-react-sixcities/commit/f5520e553bca54dc592119d483753dc203c85e2f) · [№4](https://github.com/zarram89/htmlacademy-react-sixcities/pull/4) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/6c52639913da9e16495253ec11d3fd342f51cc27) |
| 2026-08-25 | 6.9 | `module6-task2` | [0afd32b](https://github.com/zarram89/htmlacademy-react-sixcities/commit/0afd32bfe2e4f6f4548674087461f2180d27972a) · [№5](https://github.com/zarram89/htmlacademy-react-sixcities/pull/5) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/3eb073909c006c75c33ca453aac34024bbd5b550) |
| 2026-08-26 | 7.10 | `module7-task1` | [7aca90f](https://github.com/zarram89/htmlacademy-react-sixcities/commit/7aca90f791caebc0b3c2bd9a6a03f6f6ccd7488a) · [№6](https://github.com/zarram89/htmlacademy-react-sixcities/pull/6) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/c66a781af2d153f52b01cf8496255d12fed1408d) |
| 2026-08-26 | 7.11 | `module7-task2` | [274b636](https://github.com/zarram89/htmlacademy-react-sixcities/commit/274b636726f04ac7624906876c3afeac5ac7013b) · [№7](https://github.com/zarram89/htmlacademy-react-sixcities/pull/7) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/126c612a32f3e25e9edb73031acd84128ed13b97) |
| 2026-08-26 | 7.12 | `module7-task3` | [edfb494](https://github.com/zarram89/htmlacademy-react-sixcities/commit/edfb494b36467599bbf1631dc3ecb476815b2836) · [№8](https://github.com/zarram89/htmlacademy-react-sixcities/pull/8) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/df0b4436fc5d247a31d088e5c0d48f71fb90e713) |
| 2026-08-27 | 8.9 | `module8-task1` | [f015879](https://github.com/zarram89/htmlacademy-react-sixcities/commit/f0158792534030a1d3488bb4c74716e22a4facdb) · [№9](https://github.com/zarram89/htmlacademy-react-sixcities/pull/9) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/fb3c187913e5e12d2e75d622211e620300c501cf) |
| 2026-08-27 | 8.10 | `module8-task2` | [d726f22](https://github.com/zarram89/htmlacademy-react-sixcities/commit/d726f22a07a33c3c6dfe210e94c10c2fbac6f26c) · [№10](https://github.com/zarram89/htmlacademy-react-sixcities/pull/10) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/43d6625d33f0722a209b10d1fb6c4a9d95c14328) |
| 2026-08-28 | 9.7 | `module9-task1` | [1d1ff11](https://github.com/zarram89/htmlacademy-react-sixcities/commit/1d1ff11033edaf6b412001c064a140db9f5e8015) · [№11](https://github.com/zarram89/htmlacademy-react-sixcities/pull/11) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/83253f49b0d77a2e0c913d7a392438caed943fb9) |
| 2026-08-28 | 9.8 | `module9-task2` | [f172738](https://github.com/zarram89/htmlacademy-react-sixcities/commit/f1727381fb85510042bb630f2210439c5dc74f76) · [№12](https://github.com/zarram89/htmlacademy-react-sixcities/pull/12) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/7b631b2107e722b00c6097b1808d6a1b4af2e695) |
| 2026-08-28 | 9.9 | `module9-task3` | [f360b04](https://github.com/zarram89/htmlacademy-react-sixcities/commit/f360b04b373900d321501a9c226e9b7440eb84af) · [№13](https://github.com/zarram89/htmlacademy-react-sixcities/pull/13) · [Слияние](https://github.com/zarram89/htmlacademy-react-sixcities/commit/0d1cb31fbcc0b8c3337e70855a18fab448bc2ca4) |

Первый доступный снимок уже содержит основу CRA и компоненты. Отдельных коммитов настройки окружения в доступной истории нет. Для `PrivateRoute` тест добавлен в PR №11 и обновлён в PR №13, хотя курс разбирает его в задании 9.8. PR №12 добавил тест карты, а PR №13 заменил его содержимое. [История тестов](modules/09-testing-and-finalization.md#история-разработки)

Итоговая версия учебной разработки — слияние PR №13. PR №14 и №15 относятся к более поздним экспериментам, отменённым при восстановлении оригинала. PR №16 содержит оформление портфолио. [Оригинальный снимок](https://github.com/zarram89/htmlacademy-react-sixcities/tree/0d1cb31fbcc0b8c3337e70855a18fab448bc2ca4) · [№14](https://github.com/zarram89/htmlacademy-react-sixcities/pull/14) · [№15](https://github.com/zarram89/htmlacademy-react-sixcities/pull/15) · [№16](https://github.com/zarram89/htmlacademy-react-sixcities/pull/16)
