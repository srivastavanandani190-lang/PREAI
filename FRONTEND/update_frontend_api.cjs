const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'services', 'api.js');
let content = fs.readFileSync(filePath, 'utf8');

const newMethods = `
/**
 * GET /api/profile
 * Fetches the user profile from the backend.
 */
export async function getUserProfile() {
  try {
    const res = await fetch(\`\${API_HOST}/api/profile\`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch profile');
    return await res.json();
  } catch (err) {
    console.error('[API Client] getUserProfile error:', err);
    return null;
  }
}

/**
 * PUT /api/profile
 * Updates the user profile in the backend.
 */
export async function updateUserProfile(profileData) {
  try {
    const res = await fetch(\`\${API_HOST}/api/profile\`, {
      method: 'PUT',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ profileData })
    });
    if (!res.ok) throw new Error('Failed to update profile');
    return await res.json();
  } catch (err) {
    console.error('[API Client] updateUserProfile error:', err);
    return null;
  }
}
`;

// Append to file
fs.appendFileSync(filePath, newMethods, 'utf8');
console.log('api.js updated with profile methods.');
