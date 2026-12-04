// src/prisma/seed.ts
import 'dotenv/config';
import { db } from './db.js';

async function main() {
  const notes = [
    { title: 'Первая заметка' },
    { title: 'Вторая заметка' },
    { title: 'Третья заметка' },
    { title: 'Четвёртая заметка' },
  ];

  for (const note of notes) {
    await db.orm.public.Notes.create({ title: note.title });
  }

  console.log(`Seeded ${notes.length} notes`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.close?.();
  });
