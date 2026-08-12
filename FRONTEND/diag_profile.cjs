const fs = require('fs');

let c = fs.readFileSync('src/components/Profile.jsx', 'utf8');

// Find where our fresh code ends (at the toggleMenu line we wrote)
// and where the actual JSX style block in the broken part starts
// Strategy: find the CSS style block that starts the JSX return
const styleBlockMarker = "      {/* TopNavBar */}\r\n      <nav";
const styleBlockIdx = c.indexOf(styleBlockMarker);

if (styleBlockIdx === -1) {
  // Try without carriage return
  const m2 = "      {/* TopNavBar */}\n      <nav";
  const idx2 = c.indexOf(m2);
  if (idx2 === -1) {
    console.log('Looking for nav tag...');
    // Find the outer nav
    const idx3 = c.indexOf('<nav className="fixed top-0');
    console.log('nav at:', idx3);
    process.exit(1);
  }
  console.log('Found at idx2:', idx2);
} else {
  console.log('Found marker at idx:', styleBlockIdx);
}
