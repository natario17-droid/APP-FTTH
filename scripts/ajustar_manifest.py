import re
p = "android/app/src/main/AndroidManifest.xml"
s = open(p, encoding="utf-8").read()
for perm in ("ACCESS_FINE_LOCATION", "ACCESS_COARSE_LOCATION"):
    if perm not in s:
        s = s.replace("</manifest>", f'    <uses-permission android:name="android.permission.{perm}" />\n</manifest>')
open(p, "w", encoding="utf-8").write(s)
print("Manifest ajustado")
