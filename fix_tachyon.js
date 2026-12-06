const fs = require('fs');
let code = fs.readFileSync('$HOME/useTachyon.ts', 'utf8');
console.log(code.match(/catch\s*\([^)]*\)\s*\{[^}]*e\.data[^}]*\}/g));
