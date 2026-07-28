import { describe, it, expect } from 'vitest';
import Database from 'better-sqlite3';

describe('Database', () => {
  it('should create an in-memory database and execute queries', () => {
    const db = new Database(':memory:');

    db.exec('CREATE TABLE test (id INTEGER PRIMARY KEY, name TEXT)');
    db.prepare('INSERT INTO test (name) VALUES (?)').run('agentclinic');
    const row = db.prepare('SELECT count(*) as count FROM test').get() as {
      count: number;
    };

    expect(row.count).toBe(1);
    db.close();
  });

  it('should support transactions', () => {
    const db = new Database(':memory:');

    db.exec('CREATE TABLE items (id INTEGER PRIMARY KEY, value TEXT)');
    const insert = db.prepare('INSERT INTO items (value) VALUES (?)');

    db.transaction(() => {
      insert.run('alpha');
      insert.run('beta');
      insert.run('gamma');
    })();

    const row = db.prepare('SELECT count(*) as count FROM items').get() as {
      count: number;
    };
    expect(row.count).toBe(3);
    db.close();
  });
});
