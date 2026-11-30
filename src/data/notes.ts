import pg from 'pg';

export interface Note {
  id: string;
  title: string;
}

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (err) => {
  console.error('Error on PostgreSQL client', err);
});

// const notes = new Map<string, Note>();
// let nextId = 1;

export const notesData = {
  // findAll: (): Note[] => Array.from(notes.values()),
  findAll: async (): Promise<Note[]> => {
    const result = await pool.query<Note>(
      'SELECT id, title FROM notes ORDER BY id',
    );
    return result.rows;
  },
  // findById: (id: string): Note | undefined => notes.get(id),
  findById: async (id: string): Promise<Note | undefined> => {
    const result = await pool.query<Note>(
      'SELECT id, title FROM notes WHERE id = $1',
      [id],
    );
    return result.rows[0];
  },
  // create: (title: string): Note => {
  //   const id = String(nextId++);
  //   const newNote: Note = { id, title };
  //   notes.set(id, newNote);
  //   return newNote;
  // },
  create: async (title: string): Promise<Note> => {
    const result = await pool.query<Note>(
      'INSERT INTO notes (title) VALUES ($1) RETURNING id, title',
      [title],
    );
    return result.rows[0];
  },
  // update: (id: string, title: string): Note | undefined => {
  //   if (!notes.has(id)) return undefined;
  //   const updatedNote: Note = { id, title };
  //   notes.set(id, updatedNote);
  //   return updatedNote;
  // },
  update: async (id: string, title: string): Promise<Note | undefined> => {
    const result = await pool.query<Note>(
      'UPDATE notes SET title = $1 WHERE id = $2 RETURNING id, title',
      [title, id],
    );
    return result.rows[0];
  },
  // delete: (id: string): boolean => notes.delete(id),
  delete: async (id: string): Promise<boolean> => {
    const result = await pool.query('DELETE FROM notes WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  },
};
