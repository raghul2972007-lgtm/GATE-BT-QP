GATE BT QP  -  GATE Biotechnology Question Papers (2010-2026)
================================================================
Year-wise papers, subject-wise and individual-topic practice/exam, Common 100 Marks Test,
bookmarks, results, dashboard statistics and answer review. Works fully offline: every
question, image and formula is stored inside www/index.html (no internet needed).

FOLDER CONTENTS
  www/index.html            The complete app (all questions, images, code, styles)
  resources/                App icon and splash images (used to build the Android icons)
  scripts/                  Helper scripts (local server, project check, Gradle runner, signing setup)
  android-signing/          Where your release keystore + keystore.properties go (see step 7)
  capacitor.config.json     Android wrapper settings (app name, package id com.gatebtqp.app)
  package.json              Project commands and dependencies
  README.txt                This file

----------------------------------------------------------------
1. QUICK USE ON A COMPUTER (no installation of anything except Node.js is needed)
----------------------------------------------------------------
Option A (simplest): double-click www/index.html. It opens in your browser and works.
Option B: install Node.js 18 or newer from https://nodejs.org , open a terminal in this
folder and run:
      npm start
then open http://localhost:8080

Your progress (attempts, bookmarks, results) is stored in the browser on that device.

----------------------------------------------------------------
2. CHECK THE PROJECT
----------------------------------------------------------------
      npm run verify
All lines should say PASS.

----------------------------------------------------------------
3. INSTALL THE DEPENDENCIES (needed only for building the Android app)
----------------------------------------------------------------
Install: Node.js 18+ , Java JDK 17 , and Android Studio (it installs the Android SDK).
Set the environment variable ANDROID_HOME (or ANDROID_SDK_ROOT) to your Android SDK folder
(Android Studio > Settings > Android SDK shows the path).
Then, in this folder:
      npm install

----------------------------------------------------------------
4. CREATE THE ANDROID PROJECT (once)
----------------------------------------------------------------
      npm run android:add
This creates the "android" folder and adds release-signing support to it.
Optional - generate the launcher icons from resources/icon.png:
      npm run android:icons

----------------------------------------------------------------
5. BUILD A TEST APK  (installs on any Android phone)
----------------------------------------------------------------
      npm run android:debug
Result: android/app/build/outputs/apk/debug/app-debug.apk
Copy it to your phone, open it and allow "install from unknown sources" when asked.

----------------------------------------------------------------
6. OPEN IN ANDROID STUDIO (optional)
----------------------------------------------------------------
      npm run android:open
Use Build > Build Bundle(s) / APK(s) there if you prefer buttons to commands.

----------------------------------------------------------------
7. BUILD A SIGNED RELEASE APK / AAB (for sharing or the Play Store)
----------------------------------------------------------------
a) Create your key once: follow android-signing/create-keystore.txt
b) Copy android-signing/keystore.properties.example to android-signing/keystore.properties
   and type your real passwords in it.
c) Build:
      npm run android:release      -> android/app/build/outputs/apk/release/app-release.apk
      npm run android:bundle       -> android/app/build/outputs/bundle/release/app-release.aab
If keystore.properties is missing, the release APK is created UNSIGNED (it will not install).
Keep your .jks file and passwords safe and backed up - every update must use the same key.
(Manual fallback if step 4's signing patch ever fails: in android/app/build.gradle add a
 signingConfigs { release { ... } } block that reads the four values from keystore.properties
 and set signingConfig signingConfigs.release inside buildTypes { release { } }.)

----------------------------------------------------------------
8. UPDATING THE APP LATER
----------------------------------------------------------------
Edit www/index.html, then run  npm run android:debug  (or android:release) again.
To change the version shown on the phone, edit versionCode and versionName in
android/app/build.gradle (raise versionCode for every new release).
To change the app name or package id, edit capacitor.config.json BEFORE running step 4.

----------------------------------------------------------------
NOTES
----------------------------------------------------------------
* Saving files (for example the exported templates) uses browser downloads; inside the
  Android app this depends on the phone's WebView and may behave differently.
* Do not delete www/index.html - it contains all questions and images.
