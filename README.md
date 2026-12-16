# Dampf & Säbel – Web-App zum Selbsthosten

Dieser Ordner enthält das Spiel als installierbare Web-App (PWA). Sie läuft ohne Claude und nach dem ersten Laden auch offline.

## Online stellen

Am einfachsten geht es mit Netlify Drop: https://app.netlify.com/drop öffnen und den entpackten Ordner ins Browserfenster ziehen. Du bekommst sofort eine Web-Adresse. Alternativ legst du die Dateien in ein GitHub-Repository und aktivierst unter Settings → Pages die Veröffentlichung. Jeder andere Webspace mit HTTPS funktioniert ebenso, denn der Offline-Modus braucht HTTPS.

## Auf dem iPhone installieren

Die Adresse in Safari öffnen, auf Teilen tippen und „Zum Home-Bildschirm“ wählen. Das Spiel startet dann im Vollbild mit eigenem Symbol und funktioniert auch ohne Netz. Unter Android bietet Chrome im Hauptmenü des Spiels einen Knopf „App installieren“ an.

## Aktualisieren

Nach Änderungen an den Dateien in sw.js den Wert VERSION erhöhen (z. B. 'ds-v4'), damit installierte Geräte die neue Fassung laden.

## Lizenzen

Spiel, Grafik und Musik sind für dieses Projekt neu erstellt. Die Schriften Rye und Alegreya Sans stehen unter der SIL Open Font License 1.1; die Lizenztexte liegen im Ordner fonts.
