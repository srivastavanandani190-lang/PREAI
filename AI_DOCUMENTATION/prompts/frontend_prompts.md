# Frontend Reusable Prompts

## 1. Country Autocomplete Dropdown Prompt

### Purpose
Implements a 140+ country dataset autocomplete suggestions dropdown on text inputs.

### Prompt
```text
Implement a country autocomplete suggestion menu for the Country input field in Profile.jsx.
1. Include a comprehensive list of 140+ country names.
2. Filter suggestions dynamically when the candidate types 2 to 3 letters.
3. Render an interactive, styled suggestion list below the Country input.
4. Selecting a suggestion auto-fills the input, hides the dropdown, and updates country state with localStorage persistence.
```

---

## 2. Platform Profile Links Grid Prompt

### Purpose
Generates a 2x2 responsive input grid for LinkedIn, GitHub, LeetCode, and GeeksforGeeks profiles.

### Prompt
```text
Add dedicated profile link inputs for LinkedIn, GitHub, LeetCode, and GeeksforGeeks (GFG) in a 2x2 grid layout.
1. Each field must have an icon, descriptive label, and placeholder URL.
2. Persist entries to localStorage keys: prepai_user_linkedin, prepai_user_github, prepai_user_leetcode, prepai_user_gfg.
3. Dispatch prepai-user-profile-update custom events upon saving.
4. Ensure full responsive design across desktop and mobile screens.
```

---

## 3. Resume Data URL File Upload and Download Prompt

### Purpose
Implements client-side FileReader resume upload and instant Data URL file download generator.

### Prompt
```text
Build a resume manager in Profile.jsx supporting both upload and download:
1. Upload: Use FileReader to convert PDF/DOCX files up to 10MB into Data URLs. Save file name, timestamp, and data to localStorage.
2. Download: Trigger an instant browser file download of the stored Data URL, or generate a structured text resume fallback.
3. Show a green notification toast banner upon successful save or upload.
```
