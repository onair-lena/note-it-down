import { db } from '../prisma/db.js';

export const notesData = {
  findAll: () => db.orm.public.Notes.orderBy((m) => m.createdAt.desc()).all(),

  findById: (id: bigint) => db.orm.public.Notes.where({ id }).first(),

  create: (title: string) => db.orm.public.Notes.create({ title }),

  update: (id: bigint, title: string) =>
    db.orm.public.Notes.where({ id }).update({ title }),

  delete: (id: bigint) => db.orm.public.Notes.where({ id }).delete(),
};
