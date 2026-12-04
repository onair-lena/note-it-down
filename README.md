## Как запустить

### Требования

- Node.js 20.19+ (`node --version`). Если ниже — `nvm install 22 && nvm use 22`
- Docker (`docker --version`)
- Свободный порт `5432`: `sudo ss -ltnp 'sport = :5432'` (пустой вывод = свободен)

### Установка и запуск Docker (если ещё не установлен)

Проверить: `docker --version`. Если команда не найдена — установите:

```bash
sudo apt update
sudo apt install -y docker.io
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
```

Проверить, что Docker работает:

```bash
docker ps
```

Пустой список контейнеров без ошибок = Docker запущен и доступен без `sudo`.

### Установка

```bash
git clone <repo>
cd note-it-down
npm install
cp .env.example .env   # заполните значения
```

Если `.env.example` нет — создайте `.env` с содержимым:

> Креды (`postgres` / `postgres`) и порт `5432` — дефолтные для контейнера ниже. Если меняете их в `docker run`, поменяйте и в `.env`.

### Запуск PostgreSQL

```bash
docker run -d \
  --name notes-pg \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=notesdb \
  -p 5432:5432 \
  postgres:16
```

Проверить: `docker ps` → строка `notes-pg`, статус `Up`, порт `0.0.0.0:5432->5432/tcp`.

> Если порт занят — замените `5432` на `5433` в двух местах: `-p 5433:5432` в команде и `localhost:5433` в `.env`.

### Миграции и тестовые данные

```bash
npx prisma contract emit
npx prisma migration plan --name init
npx prisma db migrate
npx tsx src/prisma/seed.ts
```

Проверить: `docker exec -it notes-pg psql -U postgres -d notesdb -c 'SELECT id, title FROM notes;'` → 4 строки.

### Запуск сервера

```bash
npm run dev
# Сервер: http://localhost:3000
```

Проверить: `curl http://localhost:3000/notes` → JSON-массив из 4 заметок с полями `id`, `title`, `createdAt`.

**Prisma Studio** — запускать из родительской директории:

```bash
cd ..
npx -y prisma@prev studio --url "postgresql://postgres:postgres@localhost:5432/notesdb" --browser none
# → http://localhost:5555
cd note-it-down
```

### Повторный запуск

Миграции и seed нужны только один раз. После перезагрузки:

```bash
docker start notes-pg
npm run dev
```
