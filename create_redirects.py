import os

redirect_content = """<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="refresh" content="0; url=/manasshakti.healthsl.online/manas-shakti/index.html">
  <title>Life Root Ayurveda - Manas Shakti</title>
</head>
<body>
  <p>Redirecting to <a href="/manasshakti.healthsl.online/manas-shakti/index.html">Life Root Ayurveda</a>...</p>
</body>
</html>"""

paths = [
    r"c:\gym website\new clint website\LIFEROOTAYURVEDA\index.html",
    r"c:\gym website\new clint website\LIFEROOTAYURVEDA\manas-shakti\index.html",
    r"c:\gym website\new clint website\manasshakti.healthsl.online\manas_shakti\index.html"
]

for p in paths:
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(redirect_content)
    print(f"Created redirect at: {p}")
