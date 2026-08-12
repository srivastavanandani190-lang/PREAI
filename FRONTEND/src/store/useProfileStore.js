import { create } from 'zustand';
import { updateUserProfile, getUserProfile } from '../services/api.js';
import screenLogo from '../components/screen.png'; // default avatar

// Read persisted avatar from localStorage so it shows immediately on load
const savedAvatar = (() => {
  try { return localStorage.getItem('prepai_user_avatar') || screenLogo; } catch { return screenLogo; }
})();

const defaultProfile = {
  avatarUrl: savedAvatar,
  fullName: 'Nandani Johnson',
  email: 'nandanihoney3@gmail.com',
  targetRole: 'Computer Science and Engineering Student',
  phone: '7896541236',
  age: '16',
  sex: 'Female',
  city: 'Ghaziabad',
  stateName: 'Uttar Pradesh',
  pincode: '201009',
  country: 'India',
  linkedin: '',
  github: '',
  leetcode: '',
  gfg: '',
  summary: '',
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
};

export const useProfileStore = create((set, get) => ({
  profile: defaultProfile,
  isLoading: false,
  error: null,

  // Initialize or Hydrate Profile
  hydrateProfile: async () => {
    set({ isLoading: true });
    try {
      // Read all saved profile fields from localStorage first (instant load)
      const lsProfile = {};
      const lsAvatar = (() => { try { return localStorage.getItem('prepai_user_avatar'); } catch { return null; } })();
      if (lsAvatar) lsProfile.avatarUrl = lsAvatar;
      const lsFullName = (() => { try { return localStorage.getItem('prepai_user_fullName'); } catch { return null; } })();
      if (lsFullName) lsProfile.fullName = lsFullName;
      const lsEmail = (() => { try { return localStorage.getItem('prepai_user_email'); } catch { return null; } })();
      if (lsEmail) lsProfile.email = lsEmail;
      const lsTargetRole = (() => { try { return localStorage.getItem('prepai_user_targetRole'); } catch { return null; } })();
      if (lsTargetRole) lsProfile.targetRole = lsTargetRole;
      const lsPhone = (() => { try { return localStorage.getItem('prepai_user_phone'); } catch { return null; } })();
      if (lsPhone) lsProfile.phone = lsPhone;
      const lsCity = (() => { try { return localStorage.getItem('prepai_user_city'); } catch { return null; } })();
      if (lsCity) lsProfile.city = lsCity;
      const lsState = (() => { try { return localStorage.getItem('prepai_user_state'); } catch { return null; } })();
      if (lsState) lsProfile.stateName = lsState;
      const lsCountry = (() => { try { return localStorage.getItem('prepai_user_country'); } catch { return null; } })();
      if (lsCountry) lsProfile.country = lsCountry;
      const lsAge = (() => { try { return localStorage.getItem('prepai_user_age'); } catch { return null; } })();
      if (lsAge) lsProfile.age = lsAge;
      const lsSex = (() => { try { return localStorage.getItem('prepai_user_sex'); } catch { return null; } })();
      if (lsSex) lsProfile.sex = lsSex;

      if (Object.keys(lsProfile).length > 0) {
        set((state) => ({ profile: { ...state.profile, ...lsProfile } }));
      }

      // If user data is stored from login, use it too
      const storedUser = localStorage.getItem('prepai_user');
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        if (parsed.profile) {
          set((state) => ({ profile: { ...state.profile, ...parsed.profile } }));
        }
      }

      // Fetch latest from backend (overrides local if fresher)
      const res = await getUserProfile();
      if (res && res.success && res.profile && Object.keys(res.profile).length > 0) {
        set((state) => ({
          profile: { ...state.profile, ...res.profile },
          isLoading: false
        }));
      } else {
        set({ isLoading: false });
      }
    } catch (err) {
      console.error('[Profile Store] Hydrate error:', err);
      set({ error: err.message, isLoading: false });
    }
  },

  // Optimistic Update
  updateProfile: async (updates) => {
    // 1. Optimistic local state update
    const previousProfile = get().profile;
    const newProfile = { ...previousProfile, ...updates };
    set({ profile: newProfile });

    // Persist avatar to localStorage for instant restore on reload
    if (updates.avatarUrl) {
      try { localStorage.setItem('prepai_user_avatar', updates.avatarUrl); } catch (e) {}
    }

    // 2. Best-effort persist to backend (does NOT revert UI if backend is down)
    try {
      const res = await updateUserProfile(newProfile);
      if (!res || !res.success) {
        console.warn('[Profile Store] Backend sync failed, saved locally only:', res?.error);
      }
    } catch (err) {
      console.warn('[Profile Store] Backend unreachable, saved locally only:', err.message);
      // Do NOT revert optimistic update — localStorage has the data
    }
  }
}));
