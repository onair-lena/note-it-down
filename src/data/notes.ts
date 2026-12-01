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

export const notesData = {
  findAll: async (): Promise<Note[]> => {
    const result = await pool.query('SELECT id, title FROM notes ORDER BY id');
    return result.rows;
  },
  findById: async (id: string): Promise<Note | undefined> => {
    const result = await pool.query(
      'SELECT id, title FROM notes WHERE id = $1',
      [id],
    );
    return result.rows[0];
  },

  create: async (title: string): Promise<Note> => {
    const result = await pool.query(
      'INSERT INTO notes (title) VALUES ($1) RETURNING id, title',
      [title],
    );
    return result.rows[0];
  },

  update: async (id: string, title: string): Promise<Note | undefined> => {
    const result = await pool.query(
      'UPDATE notes SET title = $1 WHERE id = $2 RETURNING id, title',
      [title, id],
    );
    return result.rows[0];
  },
  delete: async (id: string): Promise<boolean> => {
    const result = await pool.query('DELETE FROM notes WHERE id = $1', [id]);
    return (result.rowCount ?? 0) > 0;
  },
};
