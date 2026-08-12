const API_HOST = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/$/, '') : 'http://localhost:5000';
const BASE_URL = `${API_HOST}/api/interview`;

/**
 * Gets overview dashboard metrics and AI focus area recommendations.
 * @param {string} [domain] - Optional domain filter to scope stats to a specific domain.
 * @param {string} [timeframe] - Optional timeframe filter ('1W', '1M', '3M', 'ALL').
 */
export async function getDashboardOverview(domain, timeframe) {
  try {
    let url = `${API_HOST}/api/dashboard/overview`;
    const params = new URLSearchParams();
    if (domain) params.append('domain', domain);
    if (timeframe) params.append('timeframe', timeframe);
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
    const res = await fetch(url, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch overview dashboard');
    return await res.json();
  } catch (err) {
    console.error('[API Client] getDashboardOverview error:', err);
    return null;
  }
}

/**
 * Fetches aggregated progress metrics & pie chart breakdown.
 */
export async function getProgressBreakdown() {
  try {
    const res = await fetch(`${API_HOST}/api/analytics/progress-breakdown`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch progress breakdown');
    return await res.json();
  } catch (err) {
    console.error('[API Client] getProgressBreakdown error:', err);
    return null;
  }
}

/**
 * Sends chat message to Gemini AI Assistant.
 * @param {string} message - Candidate's text question.
 * @param {Array} [history] - Previous chat messages.
 */
export async function sendChatMessage(message, history = []) {
  try {
    const res = await fetch(`${API_HOST}/api/chat/assistant`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ message, history })
    });
    if (!res.ok) throw new Error('Failed to get response from Gemini AI Assistant');
    return await res.json();
  } catch (err) {
    console.error('[API Client] sendChatMessage error:', err);
    return { success: false, error: err.message };
  }
}

/**
 * Gets authentication headers containing Bearer token.
 */
export function getAuthHeaders(customHeaders = {}) {
  const token = localStorage.getItem('prepai_token');
  const headers = { ...customHeaders };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

/**
 * Frictionless Login Client Handler
 */
export async function loginUser(email, password) {
  try {
    const res = await fetch(`${API_HOST}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Login failed');
    }

    if (data.token) {
      localStorage.setItem('prepai_token', data.token);
      if (data.user) {
        localStorage.setItem('prepai_user', JSON.stringify(data.user));
      }
    }
    return data;
  } catch (err) {
    console.error('[API Client] loginUser error:', err);
    throw err;
  }
}

/**
 * Changes account password via backend API.
 */
export async function changePassword(email, currentPassword, newPassword) {
  try {
    const res = await fetch(`${API_HOST}/api/auth/change-password`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ email, currentPassword, newPassword })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.error || 'Failed to change password.');
    }
    return data;
  } catch (err) {
    console.error('[API Client] changePassword error:', err);
    throw err;
  }
}

/**
 * Logout Client Handler:
 * Clears localStorage, sessionStorage, and sends server logout notification.
 */
export async function logoutUser() {
  try {
    localStorage.removeItem('prepai_token');
    localStorage.removeItem('prepai_user');
    sessionStorage.clear();

    fetch(`${API_HOST}/api/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }).catch(err => console.warn('[Auth Client] Server logout warning:', err.message));
  } catch (err) {
    console.error('[Auth Client] logoutUser error:', err);
  }
}

/**
 * Checks backend API health.
 */
export async function checkBackendHealth() {
  try {
    const res = await fetch(`${API_HOST}/api/health`);
    if (!res.ok) throw new Error('Express server unreachable');
    return await res.json();
  } catch (err) {
    console.warn('[API Client] Express health check error:', err.message);
    return null;
  }
}

/**
 * Reviews resume using AI and returns ATS score, strengths, improvements, and question previews.
 */
export async function reviewResumeWithAI(domain = 'Software Engineering', resumeFile = null) {
  try {
    const formData = new FormData();
    formData.append('domain', domain);
    if (resumeFile) {
      formData.append('resume', resumeFile);
    }

    const res = await fetch(`${BASE_URL}/review-resume`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: formData
    });

    if (!res.ok) throw new Error('Failed to review resume');
    return await res.json();
  } catch (err) {
    console.error('[API Client] reviewResume error:', err);
    throw err;
  }
}

/**
 * 0. Initializes interview session with resume file upload (PDF/DOCX).
 */
export async function initializeInterviewSession(domain = 'Embedded Systems', difficulty = 'Easy', type = 'Technical', resumeFile = null, userId = 'guest_user') {
  try {
    const formData = new FormData();
    formData.append('userId', userId);
    formData.append('domain', domain);
    formData.append('difficulty', difficulty);
    formData.append('type', type);

    if (resumeFile) {
      formData.append('resume', resumeFile);
    }

    const res = await fetch(`${BASE_URL}/initialize`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: formData
    });

    if (!res.ok) throw new Error('Failed to initialize interview with resume');
    return await res.json();
  } catch (err) {
    console.error('[API Client] initializeSession error:', err);
    throw err;
  }
}

/**
 * 1. Starts a new interview session.
 */
export async function startInterviewSession(domain = 'Software Engineering', difficulty = 'Easy', type = 'Technical', userId = 'guest_user') {
  try {
    const res = await fetch(`${BASE_URL}/start`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ userId, domain, difficulty, type })
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `Failed to start interview session (Status: ${res.status})`);
    }
    return await res.json();
  } catch (err) {
    console.error('[API Client] startSession error:', err);
    throw err;
  }
}

/**
 * 2. Submits candidate turn (audio Blob + transcript) and retrieves next question.
 */
export async function submitInterviewTurn(sessionId, currentQuestion, candidateTranscript, audioBlob = null) {
  try {
    const formData = new FormData();
    formData.append('sessionId', sessionId);
    formData.append('currentQuestion', currentQuestion);
    formData.append('candidateTranscript', candidateTranscript);

    if (audioBlob) {
      formData.append('candidateAudio', audioBlob, `recording-${Date.now()}.webm`);
    }

    const res = await fetch(`${BASE_URL}/turn`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: formData
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `Failed to submit turn (Status: ${res.status})`);
    }
    return await res.json();
  } catch (err) {
    console.error('[API Client] submitTurn error:', err);
    throw err;
  }
}

/**
 * 3. Finishes interview session and triggers AI Analytics evaluation.
 */
export async function finishInterviewSession(sessionId) {
  try {
    const res = await fetch(`${BASE_URL}/finish`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ sessionId })
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `Failed to finish interview (Status: ${res.status})`);
    }
    return await res.json();
  } catch (err) {
    console.error('[API Client] finishInterview error:', err);
    throw err;
  }
}

/**
 * 4. Fetches user interview history with stats & scores.
 */
export async function getUserInterviewHistory(userId = 'guest_user') {
  try {
    const res = await fetch(`${BASE_URL}/history?userId=${encodeURIComponent(userId)}`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch interview history');
    const data = await res.json();
    return data.sessions || [];
  } catch (err) {
    console.error('[API Client] getHistory error:', err);
    return [];
  }
}

/**
 * 5. Fetches granular analytics for a specific interview session.
 */
export async function getSessionAnalytics(sessionId) {
  try {
    const res = await fetch(`${BASE_URL}/analytics/${sessionId}`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch analytics');
    return await res.json();
  } catch (err) {
    console.error('[API Client] getAnalytics error:', err);
    throw err;
  }
}

/**
 * Uploads a resume for ATS score analysis
 */
export async function analyzeResumeATS(resumeFile, targetRole = 'Software Engineering') {
  try {
    const formData = new FormData();
    formData.append('resume', resumeFile);
    formData.append('targetRole', targetRole);

    const res = await fetch(`${API_HOST}/api/resume/analyze-ats`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: formData
    });

    if (!res.ok) throw new Error('Failed to analyze ATS score');
    return await res.json();
  } catch (err) {
    console.error('[API Client] analyzeResumeATS error:', err);
    throw err;
  }
}

/**
 * GET /api/profile
 * Fetches the user profile from the backend.
 */
export async function getUserProfile() {
  try {
    const res = await fetch(`${API_HOST}/api/profile`, {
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
    const res = await fetch(`${API_HOST}/api/profile`, {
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
