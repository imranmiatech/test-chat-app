import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { config } from 'dotenv';

const envPath = existsSync(join(process.cwd(), '.env'))
  ? join(process.cwd(), '.env')
  : join(__dirname, '..', '..', '.env');

config({ path: envPath });
