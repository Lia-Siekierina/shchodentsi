# Щоденці: моя частина

Сайт про корисні звички. Тут: список авторів, профіль автора зі статтями, повідомлення «немає статей».

Технології: Node.js, Express, MongoDB (Mongoose), Next.js 15, TypeScript, CSS Modules.

## Запуск
1. `cd backend`, `npm install`
2. Скопіювати `.env.example` у `.env` і вписати свій `MONGO_URL`
3. `npm run seed` (один раз), потім `npm run dev`
4. У другому терміналі: `cd frontend`, `npm install`
5. Скопіювати `.env.example` у `.env.local`, потім `npm run dev`
6. Відкрити http://localhost:3000/authors
