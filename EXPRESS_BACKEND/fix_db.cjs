const fs = require('fs');

let c = fs.readFileSync('models/db.js', 'utf8');

const regex = /async updateUserPassword\(email, passwordHash\) \{[\s\S]*?async updateUserProfile/g;
const replacement = `async updateUserPassword(email, passwordHash) {
    const now = new Date().toISOString();
    if (isMongoConnected) {
      await MongoUser.updateOne({ email: email.toLowerCase() }, { $set: { passwordHash, lastPasswordChangeAt: now } });
    } else {
      await userStore.update({ email: email.toLowerCase() }, { $set: { passwordHash, lastPasswordChangeAt: now } });
    }
  },

  async updateUserProfile`;

c = c.replace(regex, replacement);

fs.writeFileSync('models/db.js', c);
console.log('Fixed db.js');
