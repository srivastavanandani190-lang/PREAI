import mongoose from 'mongoose';
import Datastore from 'nedb-promises';

let isMongoConnected = false;

// Mongoose Schemas
const sessionSchema = new mongoose.Schema({
  userId: { type: String, default: 'guest_user' },
  domain: { type: String, default: 'Software Engineering' },
  difficulty: { type: String, default: 'Easy' },
  type: { type: String, default: 'Technical' },
  resumeText: { type: String, default: '' },
  status: { type: String, enum: ['in_progress', 'completed'], default: 'in_progress' },
  totalDuration: { type: Number, default: 0 },
  overallScore: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  completedAt: { type: Date }
});

const turnSchema = new mongoose.Schema({
  sessionId: { type: String, required: true },
  turnIndex: { type: Number, default: 1 },
  question: { type: String, default: '' },
  candidateAudioUrl: { type: String, default: '' },
  candidateTranscript: { type: String, default: '' },
  interviewerResponse: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now }
});

const analyticsSchema = new mongoose.Schema({
  sessionId: { type: String, required: true },
  overallScore: { type: Number, default: 85 },
  categoryScores: {
    technicalAccuracy: { type: Number, default: 85 },
    communicationClarity: { type: Number, default: 80 },
    problemSolving: { type: Number, default: 85 }
  },
  keyStrengths: [{ type: String }],
  areasToImprove: [{ type: String }],
  speechAnalytics: {
    fillerWordUsage: { type: String, default: 'Low' },
    pacing: { type: String, default: 'Ideal' }
  },
  questionBreakdown: [{
    question: String,
    candidateAnswer: String,
    score: Number,
    idealAnswerSummary: String
  }],
  summaryFeedback: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, default: '' },
  profile: { type: mongoose.Schema.Types.Mixed, default: {} },
  createdAt: { type: Date, default: Date.now },
  lastLoginAt: { type: Date, default: Date.now },
  lastPasswordChangeAt: { type: Date }
});

const MongoSession = mongoose.model('InterviewSession', sessionSchema);
const MongoTurn = mongoose.model('InterviewTurn', turnSchema);
const MongoAnalytics = mongoose.model('InterviewAnalytics', analyticsSchema);
export const MongoUser = mongoose.model('User', userSchema);

// Persistent Datastore Configuration
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, '../data');

const sessionStore = Datastore.create({ filename: path.join(dataDir, 'sessions.db'), autoload: true });
const turnStore = Datastore.create({ filename: path.join(dataDir, 'turns.db'), autoload: true });
const analyticsStore = Datastore.create({ filename: path.join(dataDir, 'analytics.db'), autoload: true });
const userStore = Datastore.create({ filename: path.join(dataDir, 'users.db'), autoload: true });

export async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/prepai_interview';
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
    isMongoConnected = true;
    console.log('[Database] Connected to MongoDB via Mongoose.');
  } catch (err) {
    isMongoConnected = false;
    console.log('[Database] MongoDB connection unavailable. Using fast In-Memory Datastore fallback.');
  }
}

export const db = {
  async createSession(data) {
    if (isMongoConnected) {
      const doc = await MongoSession.create(data);
      return doc.toObject();
    }
    const doc = {
      userId: data.userId || 'guest_user',
      domain: data.domain || 'Software Engineering',
      difficulty: data.difficulty || 'Easy',
      type: data.type || 'Technical',
      resumeText: data.resumeText || '',
      status: 'in_progress',
      totalDuration: 0,
      overallScore: 0,
      createdAt: new Date().toISOString()
    };
    return await sessionStore.insert(doc);
  },

  async getSession(sessionId) {
    if (isMongoConnected) {
      try {
        if (mongoose.Types.ObjectId.isValid(sessionId)) {
          const doc = await MongoSession.findById(sessionId);
          if (doc) return doc.toObject();
        }
      } catch (e) {
        console.warn('[MongoDB Warning] getSession fallback to NeDB:', e.message);
      }
    }
    return await sessionStore.findOne({ _id: sessionId });
  },

  async updateSession(sessionId, updates) {
    if (isMongoConnected) {
      try {
        if (mongoose.Types.ObjectId.isValid(sessionId)) {
          const doc = await MongoSession.findByIdAndUpdate(sessionId, { $set: updates }, { new: true });
          if (doc) return doc.toObject();
        }
      } catch (e) {
        console.warn('[MongoDB Warning] updateSession fallback to NeDB:', e.message);
      }
      // fallback to nedb if not found or invalid id
      await sessionStore.update({ _id: sessionId }, { $set: updates });
      return await sessionStore.findOne({ _id: sessionId });
    }
    await sessionStore.update({ _id: sessionId }, { $set: updates });
    return await sessionStore.findOne({ _id: sessionId });
  },

  async getAllSessions(userId) {
    if (isMongoConnected) {
      const query = userId ? { userId } : {};
      const docs = await MongoSession.find(query).sort({ createdAt: -1 });
      return docs.map(d => d.toObject());
    }
    const query = userId ? { userId } : {};
    return await sessionStore.find(query).sort({ createdAt: -1 });
  },

  async createTurn(data) {
    if (isMongoConnected) {
      const doc = await MongoTurn.create(data);
      return doc.toObject();
    }
    const doc = {
      sessionId: data.sessionId,
      turnIndex: data.turnIndex || 1,
      question: data.question || '',
      candidateAudioUrl: data.candidateAudioUrl || '',
      candidateTranscript: data.candidateTranscript || '',
      interviewerResponse: data.interviewerResponse || '',
      timestamp: new Date().toISOString()
    };
    return await turnStore.insert(doc);
  },

  async getTurnsBySession(sessionId) {
    if (isMongoConnected) {
      const docs = await MongoTurn.find({ sessionId }).sort({ turnIndex: 1 });
      return docs.map(d => d.toObject());
    }
    return await turnStore.find({ sessionId }).sort({ turnIndex: 1 });
  },

  async createAnalytics(data) {
    if (isMongoConnected) {
      const doc = await MongoAnalytics.create(data);
      return doc.toObject();
    }
    const doc = {
      sessionId: data.sessionId,
      overallScore: data.overallScore || 85,
      categoryScores: data.categoryScores || { technicalAccuracy: 85, communicationClarity: 80, problemSolving: 85 },
      keyStrengths: data.keyStrengths || [],
      areasToImprove: data.areasToImprove || [],
      speechAnalytics: data.speechAnalytics || { fillerWordUsage: 'Low', pacing: 'Ideal' },
      questionBreakdown: data.questionBreakdown || [],
      summaryFeedback: data.summaryFeedback || '',
      createdAt: new Date().toISOString()
    };
    return await analyticsStore.insert(doc);
  },

  async getAnalyticsBySession(sessionId) {
    if (isMongoConnected) {
      const doc = await MongoAnalytics.findOne({ sessionId });
      return doc ? doc.toObject() : null;
    }
    return await analyticsStore.findOne({ sessionId });
  },

  async getAllAnalytics() {
    if (isMongoConnected) {
      const docs = await MongoAnalytics.find({});
      return docs.map(d => d.toObject());
    }
    return await analyticsStore.find({});
  },

  async findUserByEmail(email) {
    if (isMongoConnected) {
      const user = await MongoUser.findOne({ email: email.toLowerCase() });
      return user ? user.toObject() : null;
    }
    return await userStore.findOne({ email: email.toLowerCase() });
  },

  async createUser(data) {
    const userPayload = {
      email: data.email.toLowerCase(),
      passwordHash: data.passwordHash || '',
      profile: data.profile || {},
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    };
    if (isMongoConnected) {
      const doc = await MongoUser.create(userPayload);
      return doc.toObject();
    }
    return await userStore.insert(userPayload);
  },

  async updateUserLogin(email) {
    const now = new Date().toISOString();
    if (isMongoConnected) {
      await MongoUser.updateOne({ email: email.toLowerCase() }, { $set: { lastLoginAt: now } });
    } else {
      await userStore.update({ email: email.toLowerCase() }, { $set: { lastLoginAt: now } });
    }
  },

  async updateUserPassword(email, passwordHash) {
    const now = new Date().toISOString();
    if (isMongoConnected) {
      await MongoUser.updateOne({ email: email.toLowerCase() }, { $set: { passwordHash, lastPasswordChangeAt: now } });
    } else {
      await userStore.update({ email: email.toLowerCase() }, { $set: { passwordHash, lastPasswordChangeAt: now } });
    }
  },

  async updateUserProfile(email, profileData) {
    if (isMongoConnected) {
      const doc = await MongoUser.findOneAndUpdate(
        { email: email.toLowerCase() },
        { $set: { profile: profileData } },
        { new: true }
      );
      return doc ? doc.toObject() : null;
    } else {
      await userStore.update({ email: email.toLowerCase() }, { $set: { profile: profileData } });
      return await userStore.findOne({ email: email.toLowerCase() });
    }
  }
};
