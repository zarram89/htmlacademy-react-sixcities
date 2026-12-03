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

## Внешние сервисы

- Учебный REST API: `https://10.react.htmlacademy.pro/six-cities` (адрес задан в [src/api.ts](../src/api.ts)).
- Картографические тайлы CARTO / OpenStreetMap: настройка в [useMap.ts](../src/hooks/useMap.ts).

Работа сетевых сценариев зависит от доступности этих сервисов. Инструкция составлена по существующим конфигурациям; фактический запуск в рамках оформления документации не выполнялся.

[Исходное руководство курса](getting-started-original.md).
