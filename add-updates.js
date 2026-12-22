// Run once from the project root: node add-updates.js
const fs = require('fs');

for (const f of ['package.json', 'main.js', 'updater.js']) {
  if (!fs.existsSync(f)) { console.error(`Missing ${f}. Run this in the project root.`); process.exit(1); }
}
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const build = pkg.build || (pkg.build = {});

build.appId = build.appId || 'com.kagemonster87.turbotrax';
build.publish = { provider: 'github', owner: 'kagemonster87', repo: 'Turbo-Trax-Auto-Update', releaseType: 'release' };
if (Array.isArray(build.files) && !build.files.includes('updater.js')) build.files.push('updater.js');

build.linux = { ...build.linux, target: ['AppImage'] };
build.appImage = { ...build.appImage, artifactName: 'Turbo_Trax-${version}-${arch}.AppImage' };
build.win = { ...build.win, target: ['nsis', 'portable'] };
build.nsis = { ...build.nsis, oneClick: true, perMachine: false, createDesktopShortcut: true,
  artifactName: 'Turbo_Trax-${version}-Setup.${ext}' };
build.portable = { ...build.portable, artifactName: 'Turbo_Trax-${version}-Portable.${ext}' };

const [major, minor, patch] = pkg.version.split('.').map(Number);
if (major === 0 && minor === 3 && patch === 9) pkg.version = '0.4.0';
fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');

const main = fs.readFileSync('main.js', 'utf8');
if (!main.includes("require('./updater')")) {
  fs.writeFileSync('main.js', main.replace(/\n*$/, '\n') + "\nrequire('./updater').start();\n");
}
console.log(`Done. Version is ${pkg.version}. Now run: npm install electron-updater@6.8.11 --save-exact`);
