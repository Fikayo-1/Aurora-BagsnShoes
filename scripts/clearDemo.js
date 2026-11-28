const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '..', 'public', 'demo-seed.json');
if (fs.existsSync(file)) { fs.unlinkSync(file); console.log('Removed Aurora demo seed data.'); }
else console.log('No Aurora demo seed data was present.');
