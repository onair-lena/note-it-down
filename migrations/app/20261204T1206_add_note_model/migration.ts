#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/fc6bafc73dcd5b5acd8c26c2ce9c78c4f9e52081db0d745dbb33454226eb12af/contract';
import endContract from '../../snapshots/fc6bafc73dcd5b5acd8c26c2ce9c78c4f9e52081db0d745dbb33454226eb12af/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'notes',
        columns: [
          col('created_at', 'timestamptz(6)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('id', 'BIGSERIAL', { notNull: true, codecRef: { codecId: 'pg/int8@1' } }),
          col('title', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
        ],
        constraints: [primaryKey(['id'], { name: 'notes_pkey' })],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
