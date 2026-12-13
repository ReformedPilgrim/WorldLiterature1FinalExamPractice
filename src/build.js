const fs = require('fs');
const dir = __dirname;
const page = fs.readFileSync(dir + '/page.html', 'utf8');
const js = ['data.js', 'core.js', 'app.js'].map(f => fs.readFileSync(dir + '/' + f, 'utf8')).join('\n');
if (js.includes('</script')) throw new Error('script tag in data');
const out = page.replace('/*DATA*/', () => js);
fs.writeFileSync(dir + '/../index.html', out);
// local test copy with doctype wrapper
fs.writeFileSync(dir + '/../test.html', '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>' + out + '</body></html>');
console.log('built', out.length, 'bytes');
