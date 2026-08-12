const fs = require('fs');

let c = fs.readFileSync('src/components/Profile.jsx', 'utf8');

const missingBlock = `import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { NotificationCenter } from './NotificationCenter.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';
import { t } from '../services/languageService.js';
import screenLogo from './screen.png';
import { useProfileStore } from '../store/useProfileStore.js';

const COUNTRIES_LIST = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
  "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia",
  "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon",
`;

c = missingBlock + c;

fs.writeFileSync('src/components/Profile.jsx', c);
console.log('Restored Profile.jsx imports');
