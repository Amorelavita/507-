# 507 Mechanical Movements – als Offline-App aufs iPhone

Diese Dateien sind eine fertige PWA (Progressive Web App). Sie braucht nur eine eigene
Webadresse. GitHub Pages bietet sie kostenlos an. Danach läuft die App auf dem iPhone
auch ohne Internet.

## 1. GitHub-Konto anlegen
Registriere dich kostenlos auf https://github.com (falls du noch kein Konto hast).

## 2. Neues Repository erstellen
1. Oben rechts auf **+** → **New repository** tippen.
2. Name: z. B. `507` (der Name wird Teil der Adresse).
3. **Public** auswählen (GitHub Pages ist im kostenlosen Tarif nur für öffentliche
   Repositories verfügbar; das Buch ist gemeinfrei).
4. **Create repository** tippen.

## 3. Dateien hochladen
Am besten am Computer:
1. Diese ZIP-Datei entpacken.
2. Im neuen Repository auf **uploading an existing file** klicken.
3. **Den Inhalt** des Ordners (nicht den Ordner selbst) ins Browserfenster ziehen:
   `index.html`, `data.json`, `sw.js`, `manifest.webmanifest`, die Icons und den Ordner `plates`.
   `index.html` muss danach direkt auf der obersten Ebene liegen.
4. Unten auf **Commit changes** klicken.

## 4. GitHub Pages einschalten
1. Im Repository **Settings** → **Pages** öffnen.
2. Bei *Source* **Deploy from a branch** wählen, Branch **main** und Ordner **/(root)**, dann **Save**.
3. Ein bis zwei Minuten warten. Oben erscheint die Adresse, z. B.
   `https://amorelavita.github.io/507-/`

## 5. Auf dem iPhone installieren
1. Die Adresse in **Safari** öffnen (mit Internet).
2. Warten, bis neben der Zahl der Mechanismen **„✓ Offline verfügbar“** steht.
   Dann sind alle Tafeln (ca. 8 MB) auf dem Gerät gespeichert.
3. **Teilen** → **Zum Home-Bildschirm** → **Hinzufügen**.

Die App startet jetzt vom Home-Bildschirm im Vollbild und funktioniert auch im Flugmodus.
Android: in Chrome öffnen → Menü ⋮ → **App installieren** bzw. **Zum Startbildschirm hinzufügen**.

## Später etwas ändern
Wenn du Dateien änderst und neu hochlädst, in `sw.js` die Zeile
`const VERSION='mm507-v1';` auf `v2` usw. hochzählen. Sonst zeigt das iPhone weiter die alte
gespeicherte Version. Nach dem Hochladen die App einmal mit Internet öffnen und dann neu starten.

## Hinweise
- Merkliste und Einstellungen liegen nur auf dem jeweiligen Gerät.
- Der Link „Animation ansehen“ führt zu 507movements.com und braucht Internet.
- Die Schrift wird beim ersten Online-Besuch geladen; offline ohne vorherigen Besuch erscheint
  eine Ersatzschrift.
