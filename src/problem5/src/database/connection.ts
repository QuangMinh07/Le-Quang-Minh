import sqlite3 from 'sqlite3';
import { promisify } from 'util';

const DB_PATH = process.env.DATABASE_PATH || './database.sqlite';

class Database {
  private db: sqlite3.Database;

  constructor() {
    this.db = new sqlite3.Database(DB_PATH);
    this.init();
  }

  private async init(): Promise<void> {
    const run = promisify(this.db.run.bind(this.db));
    
    try {
      // Create resources table
      await run(`
        CREATE TABLE IF NOT EXISTS resources (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          description TEXT,
          category TEXT,
          status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Create indexes for better performance
      await run('CREATE INDEX IF NOT EXISTS idx_resources_category ON resources(category)');
      await run('CREATE INDEX IF NOT EXISTS idx_resources_status ON resources(status)');
      await run('CREATE INDEX IF NOT EXISTS idx_resources_created_at ON resources(created_at)');

      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Database initialization failed:', error);
      throw error;
    }
  }

  getDatabase(): sqlite3.Database {
    return this.db;
  }

  async close(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.db.close((err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });
  }
}

export default new Database();
