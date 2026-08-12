import Datastore from '@seald-io/nedb';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'data');

const sessionStore = new Datastore({ filename: path.join(dataDir, 'sessions.db'), autoload: true });

// Remove existing seeded sessions first
await sessionStore.removeAsync({}, { multi: true });

const now = new Date('2026-08-08T12:00:00.000Z');

// Generate realistic historic mock interview sessions
const seedSessions = [
  // Past 7 Days (1W) - Daily distribution
  { userId: 'guest_user', domain: 'Software Engineering', difficulty: 'Medium', type: 'Technical', status: 'completed', overallScore: 82, totalDuration: 1800, createdAt: new Date(now.getTime() - 6 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Software Engineering', difficulty: 'Easy', type: 'Behavioral', status: 'completed', overallScore: 85, totalDuration: 1500, createdAt: new Date(now.getTime() - 5 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Software Engineering', difficulty: 'Hard', type: 'Technical', status: 'completed', overallScore: 78, totalDuration: 2400, createdAt: new Date(now.getTime() - 4 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Software Engineering', difficulty: 'Medium', type: 'Technical', status: 'completed', overallScore: 88, totalDuration: 2000, createdAt: new Date(now.getTime() - 3 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Software Engineering', difficulty: 'Hard', type: 'System Design', status: 'completed', overallScore: 91, totalDuration: 2200, createdAt: new Date(now.getTime() - 2 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Software Engineering', difficulty: 'Medium', type: 'Technical', status: 'completed', overallScore: 86, totalDuration: 1900, createdAt: new Date(now.getTime() - 1 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Software Engineering', difficulty: 'Hard', type: 'Technical', status: 'completed', overallScore: 94, totalDuration: 2100, createdAt: now.toISOString() },

  // Embedded Systems across 3 months
  { userId: 'guest_user', domain: 'Embedded Systems', difficulty: 'Medium', type: 'Technical', status: 'completed', overallScore: 68, totalDuration: 1900, createdAt: new Date(now.getTime() - 60 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Embedded Systems', difficulty: 'Hard', type: 'Technical', status: 'completed', overallScore: 72, totalDuration: 2500, createdAt: new Date(now.getTime() - 35 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Embedded Systems', difficulty: 'Medium', type: 'Technical', status: 'completed', overallScore: 75, totalDuration: 2000, createdAt: new Date(now.getTime() - 15 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Embedded Systems', difficulty: 'Hard', type: 'Technical', status: 'completed', overallScore: 82, totalDuration: 2200, createdAt: new Date(now.getTime() - 2 * 24 * 3600 * 1000).toISOString() },

  // Data Science across months
  { userId: 'guest_user', domain: 'Data Science', difficulty: 'Easy', type: 'Technical', status: 'completed', overallScore: 80, totalDuration: 1500, createdAt: new Date(now.getTime() - 75 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Data Science', difficulty: 'Medium', type: 'Behavioral', status: 'completed', overallScore: 86, totalDuration: 1800, createdAt: new Date(now.getTime() - 40 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Data Science', difficulty: 'Hard', type: 'Technical', status: 'completed', overallScore: 92, totalDuration: 2100, createdAt: new Date(now.getTime() - 5 * 24 * 3600 * 1000).toISOString() },

  // Cybersecurity
  { userId: 'guest_user', domain: 'Cybersecurity', difficulty: 'Medium', type: 'Technical', status: 'completed', overallScore: 70, totalDuration: 2000, createdAt: new Date(now.getTime() - 45 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Cybersecurity', difficulty: 'Hard', type: 'Technical', status: 'completed', overallScore: 84, totalDuration: 2300, createdAt: new Date(now.getTime() - 3 * 24 * 3600 * 1000).toISOString() },

  // Cloud Engineering
  { userId: 'guest_user', domain: 'Cloud Engineering', difficulty: 'Medium', type: 'Technical', status: 'completed', overallScore: 78, totalDuration: 1800, createdAt: new Date(now.getTime() - 30 * 24 * 3600 * 1000).toISOString() },
  { userId: 'guest_user', domain: 'Cloud Engineering', difficulty: 'Hard', type: 'Technical', status: 'completed', overallScore: 88, totalDuration: 2400, createdAt: new Date(now.getTime() - 1 * 24 * 3600 * 1000).toISOString() }
];

console.log('Seeding rich time-series interview session data...');

let inserted = 0;
for (const session of seedSessions) {
  await sessionStore.insertAsync(session);
  inserted++;
}

console.log(`Successfully seeded ${inserted} scored sessions across multiple timeframes (1W, 1M, 3M, ALL).`);
process.exit(0);
