# Lost and Found Client (ЛР №7)

Интерфейс для сервера из ЛР №6.

## Сайт репозитория

https://nikita1romadov-crypto.github.io/lost-and-found-client/

## Сервер

Docker-образ сервера: `lost-and-found:latest`

### Запуск сервера

    docker run -d -p 8000:8000 lost-and-found:latest

После запуска сервер доступен по адресу `http://localhost:8000`.

## Команды

- `npm run dev` — запуск в режиме разработки
- `npm run build` — сборка
- `npm run test` — тесты
- `npm run lint` — проверка кода
