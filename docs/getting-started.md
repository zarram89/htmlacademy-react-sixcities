# Локальный запуск

[← Документация](README.md) · [К проекту](../Readme.md)

## Подготовка

Установите Node.js и npm. Версия Node.js в package.json не зафиксирована; проект создан на Create React App 5.0.1. При несовместимости окружения следует подобрать подходящую для существующих зависимостей версию Node.js, не меняя код проекта.

```bash
git clone https://github.com/zarram89/htmlacademy-react-sixcities.git
cd htmlacademy-react-sixcities
npm ci
npm start
```

Стандартный адрес CRA — http://localhost:3000.

В репозитории есть [.env.example](../.env.example) с `PORT=9999` и `DISABLE_ESLINT_PLUGIN=true`. Если скопировать этот файл в локальный `.env`, приложение будет использовать порт 9999, а встроенная проверка ESLint при запуске отключится. Отдельная команда lint остаётся доступной. Копирование шаблона не является обязательным шагом.

## Команды

| Команда | Назначение |
| --- | --- |
| `npm start` | Сервер разработки |
| `npm test` | Интерактивный запуск тестов |
| `npm test -- --watchAll=false` | Однократный запуск тестов |
| `npm run lint` | Проверка TypeScript и TSX через ESLint |
| `npm run build` | Сборка в build/ |

## Результат проверки

На [оригинальной версии `0d1cb31`](https://github.com/zarram89/htmlacademy-react-sixcities/tree/0d1cb31fbcc0b8c3337e70855a18fab448bc2ca4) с Node.js 20.18.1 и npm 10.8.2 установка зависимостей и production-сборка прошли. Все 26 тестов в семи наборах прошли. Общий запуск Jest завершился с кодом 1, потому что восьмой набор [`useMap.test.ts`](../src/hooks/useMap.test.ts) не содержит тестов.

## Внешние сервисы

- Учебный REST API: `https://10.react.htmlacademy.pro/six-cities` (адрес задан в [src/api.ts](../src/api.ts)).
- Тайлы CARTO / OpenStreetMap: исходная версия запрашивает их без ключа. CARTO показывает подложку с надписью `API KEY REQUIRED`, а маркеры и подсветка объектов работают. [Настройка карты](../src/hooks/useMap.ts) · [Требование CARTO](https://carto.com/basemaps/apikey/) · [Кадр каталога](screenshots.md#каталог-жилья)

Работа сетевых сценариев зависит от доступности этих сервисов.

[Исходное руководство курса](getting-started-original.md).
