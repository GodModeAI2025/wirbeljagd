# Architektur von Wirbeljagd

Stand der Umsetzung vom 25. Dezember 2026

## Eine Datei für den Browser

Die Quelle in `src/spiel.js` und die zugehörigen Module werden durch esbuild zusammengefasst. `baue.cjs` setzt sie in `src/rahmen.txt` ein. Die erzeugte `index.html` steht mit im Projekt. `npm run check` vergleicht den Bau bytegenau mit dieser Datei. Abhängigkeiten und transitive Fassungen sind im Lockfile festgehalten.

Das Archiv unter `vendor/three` enthält die beiden JavaScript-Module und den Lizenztext aus [Three.js 0.180.0 auf jsDelivr](https://cdn.jsdelivr.net/npm/three@0.180.0/). Die Build-Prüfung vergleicht diese Dateien und das Verbindungsmodul mit ihren SHA-256-Prüfsummen. Eine Inhaltsrichtlinie lässt nur die eingebetteten Skripte mit den beim Bau berechneten Prüfsummen zu. Das Einzelspiel funktioniert ohne CDN oder Spielserver. Alle Bilder und Klänge der laufenden Anwendung entstehen in Programmcode.

## Entscheidung über die Spieltechnik

Die bewegliche Windachse ist eine Kurvenfunktion. Three.js dreht die Wagen in einer vom Können abhängigen Flugphase. Eine frei rotierende Karosserie würde den festgelegten Einfluss der Steuerung und die Erholungsdauer verändern.

Die Oberfläche nutzt HTML und die Dialoge des Browsers. [Three.js](https://github.com/mrdoob/three.js) verarbeitet die Szene und die Kamera. [Godot](https://github.com/godotengine/godot), [Terrain3D](https://github.com/TokisanGames/Terrain3D) und [Godot Voxel](https://github.com/Zylann/godot_voxel) würden für diese Einzeldatei eine weitere Werkzeugkette einführen. Das Gelände wird direkt aus den im Spiel benötigten Daten erzeugt. [Effekseer](https://github.com/effekseer/Effekseer) lohnt sich vor allem mit eigenen Effektdateien und einem Editor. Die hier benötigten kurzen Effekte entstehen mit den vorhandenen Geometrien und Materialien.

Eine vollständige Starrkörpersimulation mit [Jolt](https://github.com/jrouwe/JoltPhysics) würde hier keine zusätzliche Spielregel tragen. Ein begehbares Netz aus [Recast und Detour](https://github.com/recastnavigation/recastnavigation) wäre erst bei frei navigierenden Figuren auf einem komplexen Boden nützlich.

## Online auf zwei Geräten

In drei Minuten zählt die höhere Zahl an Sturmpunkten. Beide Geräte simulieren zusätzlich die fünf Computerwagen.

Die Leitung startet und pausiert die Runde. Beide Browser führen einen eigenen Lauf nach denselben Regeln aus. Der geglättete türkisfarbene Schatten zeigt den empfangenen Standort in der Nähe. Er hat keinen Einfluss auf Kollisionen oder Punkte. Die Wertung beruht auf gegenseitigem Vertrauen.

`src/duo.js` verwaltet zwei Plätze, eine zufällige Einladung, Rundenwechsel, Pausen und die beiden Zusagen für eine Revanche. Der Schlüssel besteht aus 16 zufälligen Bytes. Er steht hinter dem Doppelkreuz im Link. Dieser Teil wird beim Seitenabruf nicht an den Webserver gesendet. Wer den Link bekommt, kann den freien Platz belegen. Links aus einer lokal geöffneten Datei zeigen auf die veröffentlichte Spielseite.

`src/wire.js` öffnet erst nach einer Aktion die Verbindung zur [PeerJS Cloud](https://peerjs.com/server/cloud). Sie vermittelt die Verbindungsdaten unter einer aus Spielkennung und Einladung abgeleiteten Kennung. Google STUN dient der Suche nach einem direkten Weg. Beide Dienste erfahren Verbindungsdaten. Bei [WebRTC](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Connectivity) kann die Gegenstelle die IP-Adresse sehen. Optional leitet ein selbst gewählter TURN-Dienst die geschützten Pakete weiter. Ein eigener Relay-Dienst ist nicht enthalten.

Das unveränderte `vendor/pq.min.js` schützt den Datenkanal zusätzlich mit ML-KEM-768, P-256 und AES-GCM. Es bindet die Einladung an die Sitzung und enthält die Lizenzhinweise der verwendeten Noble-Bibliotheken. Ein fehlgeschlagener Aufbau führt zu keiner ungeschützten Verbindung. Die Anwendung benötigt weder Tonaufnahme noch Kamera. Nach einer kurzen Unterbrechung können die beiden Tabs weiterspielen. Geht beim Neuladen der Spielstand verloren, muss die Runde neu beginnen.

## Fahrhilfe und Darstellung

Die Winkel werden relativ zur Fahrtrichtung berechnet und auf eine Umdrehung begrenzt. Die Fluganzeige berücksichtigt Rollwinkel, Drehgeschwindigkeit und Nickwinkel. Der Timer liest die vorhandene Simulationszeit.

Die Anzeige liest den Stand nach dem simulierten Schritt und wirkt weder auf die Physik noch auf die Punktvergabe zurück. Je Zeigerkennung und Tastaturcode bleibt die gehaltene Aktion bis zum letzten Loslassen aktiv. Fokusverlust, Pause und Neustart leeren die Zuordnung. Mit `prefers-reduced-motion` entfällt die Drehung der Kamera um die Blickachse. Stehende Menüs werden beim Wechsel und nach einer Größenänderung neu gezeichnet.

[Prüfergebnisse und Bildpaar](RENNTEST.md)

## Grenzen der Prüfung

Die Wolkenwand entsteht aus drei ineinander gedrehten Flächen. Gras und Trümmer werden als Instanzen gezeichnet. Die Windbahn folgt einer Kurve und die Flugdynamik ist vereinfacht. Die sechs Fahrzeuge können einander schieben. Stromleitungen und einzelne herumfliegende Teile sind Kulisse. Bei wiederholten Blitzen flackert das Licht kurz auf. Die Bildfolge im [Spielbericht](../README.md) nutzt eine vorgegebene Uhr. Für Leistungswerte zählt der echte Browser-Takt. Das Online-Protokoll dient privaten Runden. Es gibt keine unabhängige Prüfung der Ergebnisse durch einen Turnierserver.

## Grafik und Steuerung · 26. Dezember 2026

Three.js rendert die Szene. Die Spielschleife trennt Halten und Loslassen nach Eingabequelle. Nach der Pause ruht die Zeichenschleife. Eine Größenänderung zeichnet das stehende Bild einmal neu. Die Hilfe liegt im HTML und funktioniert ohne ein weiteres Grafikmodul.

Lenken bleibt auch nach dem Abheben sinnvoll. Darauf weist die Hilfe ausdrücklich hin. Auf schmalen Geräten bleibt die Entfernung ablesbar.

Die Umsetzung liegt in [`src/engine.js`](../src/engine.js), [`src/spiel.js`](../src/spiel.js), [`src/rahmen.txt`](../src/rahmen.txt).

Die Online-Anzeige in [duo.js](../src/duo.js) berücksichtigt die Höhe der Tastenreihen und den unteren Rand. Ein kurzes Hochformat behält die Anordnung für Hochformat. Der [Browsertest](../browser-test.cjs) prüft in neun Touchgrößen, ob die Hilfe oder die Online-Anzeige Eingaben überdeckt. Der Test blendet dafür eine Beispielanzeige ein. Die Verbindung wird gesondert geprüft. Die Spielfläche reicht bis an den Rand. Die Bedienelemente beachten die vom Browser gemeldeten Schutzabstände. Die Prüfung umfasst 852 × 283 Pixel mit seitlich je 59 Pixeln und unten 20 Pixeln Rand.

Die Browserprüfung lief mit zwei getrennten Chrome-Prozessen auf demselben Mac. Sie deckt Einladung, Runde, Unterbrechung, Wiederbeitritt und Revanche ab. Ein zweites physisches Gerät war dabei nicht beteiligt.

Bei laufender Uhr in Chrome auf einem Mac mit M5 Max ergaben sich bei 1.280 × 720 Pixeln 60,3 Bilder pro Sekunde vor und 60,2 nach der Änderung. Bei 844 × 390 Pixeln mit emulierter Berührung und doppelter Pixeldichte waren es 60,3 und 60,3. Gezählt wurden über jeweils 3,1 Sekunden Browserbilder mit WebGL-Zeichnung. Das ist eine kurze Messung auf diesem Mac.

Die [Vergleichsbilder und die Prüfschritte](../PROMPT.md#bildvergleich) gehören zur Dokumentation. Das Spiel lädt das GIF nie. Die Tests öffneten die HTML-Datei lokal und über HTTP in Chromium, Firefox und WebKit. Die schmale Ansicht ist eine Simulation.

Die Hinweise aus [Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) und [GameDev Skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) wurden für die Reihenfolge der Prüfung genutzt. Erst eine Spielaktion ausführen, dann Eingabe und Rückmeldung getrennt beurteilen. Die vorhandenen Browserprüfungen übernehmen die Wiederholung. Dafür braucht die Spielseite keinen zusätzlichen Dienst.
