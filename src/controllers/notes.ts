import type { Request, Response } from 'express';
import { notesData } from '../data/notes.js';
import { serializeBigInt } from '../utils/serialize.js';

export const getNotes = async (req: Request, res: Response) => {
  const notes = await notesData.findAll();
  res.json(notes.map(serializeBigInt));
};

export const createNote = async (req: Request, res: Response) => {
  const title =
    typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  if (!title) {
    return res.status(400).send({ error: 'Нет title' });
  }
  const newNote = await notesData.create(title);
  res.status(201).json(serializeBigInt(newNote));
};

export const updateNote = async (req: Request, res: Response) => {
  const { id } = req.params;
  const title =
    typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  if (!title) {
    return res.status(400).send({ error: 'Нет title' });
  }
  const note = await notesData.update(BigInt(req.params.id), title);
  res.json(serializeBigInt(note));
};

export const deleteNote = async (req: Request, res: Response) => {
  const { id } = req.params;
  const isDeleted = await notesData.delete(BigInt(id));
  if (!isDeleted) {
    return res.status(404).send({ error: `Заметка с id "${id}" не найдена` });
  }
  return res.sendStatus(204);
};
