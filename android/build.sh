#!/bin/bash
set -e
SDK=${ANDROID_SDK:-$HOME/Android/Sdk}
BT=$SDK/build-tools/34.0.0
PLAT=$SDK/platforms/android-34/android.jar
export PATH=$JAVA_HOME/bin:$PATH
cd "$(dirname "$0")"
rm -rf build
mkdir -p build/res build/gen build/classes build/dex
$BT/aapt2 compile --dir res -o build/res/res.zip
$BT/aapt2 link -o build/base.apk -I $PLAT --manifest AndroidManifest.xml -A assets \
  --java build/gen --min-sdk-version 23 --target-sdk-version 34 --version-code 7 --version-name 1.0.6 build/res/res.zip
javac -nowarn -encoding UTF-8 -source 8 -target 8 -classpath $PLAT -d build/classes $(find src build/gen -name '*.java')
$BT/d8 --lib $PLAT --min-api 23 --output build/dex $(find build/classes -name '*.class')
cp build/dex/classes.dex build/classes.dex
(cd build && zip -q -j base.apk classes.dex)
$BT/zipalign -f -p 4 build/base.apk build/aligned.apk
: "${KEYSTORE_PASS:?set KEYSTORE_PASS (your keystore password)}"
if [ ! -f keystore.jks ]; then
  keytool -genkeypair -keystore keystore.jks -storepass "$KEYSTORE_PASS" -keypass "$KEYSTORE_PASS" -alias "${KEY_ALIAS:-segel}" \
    -keyalg RSA -keysize 2048 -validity 10950 -dname "${KEY_DNAME:-CN=Segel, OU=Tutor, O=Segel, L=Cairo, C=EG}"
fi
$BT/apksigner sign --ks keystore.jks --ks-pass env:KEYSTORE_PASS --key-pass env:KEYSTORE_PASS --out ../segel.apk build/aligned.apk
$BT/apksigner verify --print-certs ../segel.apk | head -6
ls -la ../segel.apk
