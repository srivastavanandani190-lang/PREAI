const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'models', 'db.js');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Replace userSchema
const oldSchema = `const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  lastLoginAt: { type: Date, default: Date.now }
});`;

const newSchema = `const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  profile: {
    avatarUrl: { type: String, default: '' },
    fullName: { type: String, default: 'Nandani Johnson' },
    targetRole: { type: String, default: 'Computer Science and Engineering Student' },
    phone: { type: String, default: '7896541236' },
    age: { type: String, default: '16' },
    sex: { type: String, default: 'Female' },
    city: { type: String, default: 'Ghaziabad' },
    stateName: { type: String, default: 'Uttar Pradesh' },
    pincode: { type: String, default: '201009' },
    country: { type: String, default: 'India' },
    linkedin: { type: String, default: '' },
    github: { type: String, default: '' },
    leetcode: { type: String, default: '' },
    gfg: { type: String, default: '' },
    summary: { type: String, default: '' },
    memberSince: { type: String, default: 'Oct 2023' },
    interviewsCompleted: { type: Number, default: 5 },
    streakData: {
      totalInterviews: { type: Number, default: 5 },
      streakDays: { type: Number, default: 5 },
      weeklyActivity: { type: Array, default: [] }
    }
  },
  createdAt: { type: Date, default: Date.now },
  lastLoginAt: { type: Date, default: Date.now }
});`;

content = content.replace(oldSchema, newSchema);

// 2. Replace createUser
const oldCreateUser = `  async createUser(data) {
    const userPayload = {
      email: data.email.toLowerCase(),
      passwordHash: data.passwordHash,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    };`;

const newCreateUser = `  async createUser(data) {
    const userPayload = {
      email: data.email.toLowerCase(),
      passwordHash: data.passwordHash,
      profile: {
        avatarUrl: '/assets/screen-EGqRxC_M.png', // Fallback if no URL
        fullName: 'Nandani Johnson',
        targetRole: 'Computer Science and Engineering Student',
        phone: '7896541236',
        age: '16',
        sex: 'Female',
        city: 'Ghaziabad',
        stateName: 'Uttar Pradesh',
        pincode: '201009',
        country: 'India',
        memberSince: 'Oct 2023',
        interviewsCompleted: 5,
        streakData: {
          totalInterviews: 5,
          streakDays: 5,
          weeklyActivity: [
            { day: 'W', active: true, isToday: false },
            { day: 'T', active: true, isToday: false },
            { day: 'F', active: true, isToday: false },
            { day: 'S', active: true, isToday: false },
            { day: 'S', active: true, isToday: false },
            { day: 'M', active: true, isToday: false },
            { day: 'T', active: false, isToday: true }
          ]
        }
      },
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    };`;

content = content.replace(oldCreateUser, newCreateUser);

// 3. Append updateUserProfile
const newMethod = `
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
};`;

content = content.replace(/};\s*$/, newMethod);

fs.writeFileSync(filePath, content, 'utf8');
console.log('db.js updated successfully.');
