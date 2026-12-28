// Runs a Gradle task inside ./android (works on Windows, macOS, Linux)
const { spawnSync } = require('child_process'), path = require('path'), fs = require('fs');
const dir = path.join(__dirname, '..', 'android');
if (!fs.existsSync(dir)) { console.error('The android folder does not exist yet. Run:  npm run android:add'); process.exit(1); }
const win = process.platform === 'win32', cmd = win ? 'gradlew.bat' : './gradlew';
const r = spawnSync(cmd, process.argv.slice(2), { cwd: dir, stdio: 'inherit', shell: win });
if (r.status === 0) console.log('\nDone. Look in android/app/build/outputs/ for your .apk / .aab file.');
process.exit(r.status === null ? 1 : r.status);
