// Adds release-signing support to android/app/build.gradle (safe to run more than once).
// If android-signing/keystore.properties does not exist, release builds are simply left unsigned.
const fs = require('fs'), path = require('path');
const g = path.join(__dirname, '..', 'android', 'app', 'build.gradle');
if (!fs.existsSync(g)) { console.error('android/app/build.gradle not found. Run: npm run android:add'); process.exit(1); }
let s = fs.readFileSync(g, 'utf8');
if (s.includes('GATE_BT_SIGNING')) { console.log('Signing already configured.'); process.exit(0); }
const load = `
// GATE_BT_SIGNING: load android-signing/keystore.properties if it exists
def keystorePropsFile = rootProject.file('../android-signing/keystore.properties')
def keystoreProps = new Properties()
if (keystorePropsFile.exists()) { keystorePropsFile.withInputStream { keystoreProps.load(it) } }
`;
const signing = `
    signingConfigs {
        release {
            if (keystorePropsFile.exists()) {
                storeFile rootProject.file('../android-signing/' + keystoreProps['storeFile'])
                storePassword keystoreProps['storePassword']
                keyAlias keystoreProps['keyAlias']
                keyPassword keystoreProps['keyPassword']
            }
        }
    }
`;
// 1) property loader right after the plugin line(s)
s = s.replace(/(apply plugin: ['"]com\.android\.application['"]\s*\n)/, '$1' + load);
// 2) signingConfigs block at the start of the android { } block
s = s.replace(/\nandroid\s*\{\s*\n/, m => m + signing.replace(/^\n/, ''));
// 3) use it in buildTypes.release
s = s.replace(/(buildTypes\s*\{\s*release\s*\{\s*\n)/, '$1            if (keystorePropsFile.exists()) { signingConfig signingConfigs.release }\n');
if (!/signingConfig signingConfigs\.release/.test(s) || !/signingConfigs\s*\{/.test(s) || !/GATE_BT_SIGNING/.test(s)) {
  console.error('Could not patch build.gradle automatically (Capacitor template changed). See README section 7 for the manual steps.'); process.exit(1);
}
fs.writeFileSync(g, s); console.log('Release signing configured in android/app/build.gradle');
