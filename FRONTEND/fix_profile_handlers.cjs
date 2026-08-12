const fs = require('fs');

let c = fs.readFileSync('src/components/Profile.jsx', 'utf8');

// Fix 1: Restore the broken handleResumeDownload closing and add missing functions

const missingCode = `
      setTimeout(() => setSaveBanner(''), 4000);
    } catch (err) {
      console.error('Failed to download resume:', err);
      alert('Error downloading resume file.');
    }
  };

  const handleSaveContext = async (e) => {
    if (e) e.preventDefault();
    try {
      localStorage.setItem('prepai_user_linkedin', linkedin.trim());
      localStorage.setItem('prepai_user_github', github.trim());
      localStorage.setItem('prepai_user_leetcode', leetcode.trim());
      localStorage.setItem('prepai_user_gfg', gfg.trim());
      localStorage.setItem('prepai_user_summary', summary.trim());
      localStorage.setItem('prepai_user_resume_name', resumeFileName);
      localStorage.setItem('prepai_user_resume_updated', resumeLastUpdated);

      // Persist to global Zustand store AND backend via updateProfile
      await updateProfile({
        linkedin: linkedin.trim(),
        github: github.trim(),
        leetcode: leetcode.trim(),
        gfg: gfg.trim(),
        summary: summary.trim()
      });

      window.dispatchEvent(new CustomEvent('prepai-notification', {
        detail: {
          title: 'Professional Context Updated',
          message: 'Your platform profiles & experience summary have been saved for AI interview tailoring.',
          type: 'success',
          category: 'system'
        }
      }));

      setSaveBanner('✓ Professional & Coding Profiles saved successfully!');
      setTimeout(() => setSaveBanner(''), 4000);
    } catch (err) {
      console.error('Failed to save context:', err);
      setSaveBanner('⚠️ Error saving professional context. Please try again.');
      setTimeout(() => setSaveBanner(''), 4000);
    }
  };

  const handleSaveProfile = async (e) => {
    if (e) e.preventDefault();
    try {
      const parts = fullName.trim().split(' ');
      const fn = parts[0] || 'Nandani';
      const ln = parts.slice(1).join(' ') || 'Johnson';

      const fullLocationStr = \`\${city.trim()}, \${stateName.trim()} \${pincode.trim()}, \${country.trim()}\`.replace(/^,\\s*|,\\s*$/g, '');

      localStorage.setItem('prepai_user_fullName', fullName.trim());
      localStorage.setItem('prepai_user_firstName', fn);
      localStorage.setItem('prepai_user_lastName', ln);
      localStorage.setItem('prepai_user_targetRole', targetRole.trim());
      localStorage.setItem('prepai_user_email', email.trim());
      localStorage.setItem('prepai_user_phone', phone.trim());
      localStorage.setItem('prepai_user_city', city.trim());
      localStorage.setItem('prepai_user_state', stateName.trim());
      localStorage.setItem('prepai_user_pincode', pincode.trim());
      localStorage.setItem('prepai_user_country', country.trim());
      localStorage.setItem('prepai_user_location', fullLocationStr);
      setLocation(fullLocationStr);
      localStorage.setItem('prepai_user_age', age.trim());
      localStorage.setItem('prepai_user_sex', sex);
      localStorage.setItem('prepai_user_linkedin', linkedin.trim());
      localStorage.setItem('prepai_user_github', github.trim());
      localStorage.setItem('prepai_user_leetcode', leetcode.trim());
      localStorage.setItem('prepai_user_gfg', gfg.trim());
      localStorage.setItem('prepai_user_summary', summary.trim());

      // Persist to global Zustand store AND backend via updateProfile
      await updateProfile({
        fullName: fullName.trim(),
        targetRole: targetRole.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim(),
        stateName: stateName.trim(),
        pincode: pincode.trim(),
        country: country.trim(),
        age: age.trim(),
        sex,
        linkedin: linkedin.trim(),
        github: github.trim(),
        leetcode: leetcode.trim(),
        gfg: gfg.trim(),
        summary: summary.trim()
      });

      window.dispatchEvent(new CustomEvent('prepai-notification', {
        detail: {
          title: 'Profile Settings Saved',
          message: \`Profile for \${fullName.trim()} updated successfully!\`,
          type: 'feature',
          actionUrl: '/profile',
          actionText: 'View Profile'
        }
      }));

      setSaveBanner(\`✓ Profile changes saved successfully for \${fullName.trim()}!\`);
      setTimeout(() => setSaveBanner(''), 4000);
    } catch (err) {
      console.error('Error saving profile:', err);
      setSaveBanner('⚠️ Error saving profile. Please try again.');
      setTimeout(() => setSaveBanner(''), 4000);
    }
  };

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
`;

// Replace the broken section
c = c.replace(
  `      setSaveBanner(\`✓ Downloading resume: \${storedName}\`);
  };
  const chartRef = useRef(null);`,
  `${missingCode}
  const chartRef = useRef(null);`
);

fs.writeFileSync('src/components/Profile.jsx', c);
console.log('Profile.jsx: Restored all save handlers + wired to Zustand store');
