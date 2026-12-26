# Wirbeljagd

[**Spielen**](https://godmodeai2025.github.io/wirbeljagd/)

[**Spielszene als GIF** · 3,0 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

Drei Minuten lang verfolgst du in einem roten Pickup einen wandernden Tornado. Fünf andere Wagen versuchen ebenfalls, ihm möglichst nahe zu kommen. Nähe bringt in jeder Sekunde Punkte, solange die Reifen am Boden bleiben. Der laufende Rang ergibt sich aus der Summe.

## Start und Steuerung

„Motor starten“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Three.js 0.180.0 ist eingebettet. Alleine kannst du auch ohne Netz spielen. Modelle, Texturen und Ton entstehen im Browser.

- Oben oder W gibt Gas. Unten oder S bremst und fährt anschließend rückwärts. Mit Links und Rechts oder A und D lenken.
- In der Luft kannst du die Drehung seitlich abfangen und mit Oben und Unten die Nase ausrichten. Eine saubere Landung spart rund zwei Sekunden.
- Alternativ mit gedrückter Maus in die gewünschte Richtung ziehen oder den Steuerkreis auf dem Handy verwenden.
- Im Einzelspiel mit P oder Escape pausieren oder weiterspielen.
- Der Lautsprecher schaltet den Ton um.

## Online zu zweit

In drei Minuten zählt die höhere Zahl an Sturmpunkten. Beide Geräte simulieren zusätzlich die fünf Computerwagen.

1. Auf der Startseite „Online zu zweit“ wählen. „Raum erstellen“ anklicken und den Link an eine Person schicken. Den Tab geöffnet lassen.
2. Link auf dem zweiten Gerät öffnen und „Beitreten“ wählen. Sobald beide da sind, startet die erste Person die Runde.
3. Die Online-Anzeige öffnet die gemeinsame Pause. Nach einer kurzen Unterbrechung auf „Fortsetzen“ drücken. Für eine Revanche stimmen beide zu.

Die Leitung startet und pausiert die Runde. Beide Browser führen einen eigenen Lauf nach denselben Regeln aus. Der geglättete türkisfarbene Schatten zeigt den empfangenen Standort in der Nähe. Er hat keinen Einfluss auf Kollisionen oder Punkte. Die Wertung beruht auf gegenseitigem Vertrauen.

Den Link privat behandeln. Er öffnet den freien Platz. Für den Verbindungsaufbau werden PeerJS Cloud und Google STUN verwendet. Beim direkten Spielen kann die andere Person deine IP-Adresse sehen. Bei gesperrten Verbindungen hilft gegebenenfalls ein eigener TURN-Server. Einstellungen dafür bleiben im Tab. Wird der Tab mit dem Spielstand geschlossen, ist die Runde beendet. [Technik und Datenschutz](docs/ARCHITEKTUR.md)

Die Einstellung für den Ton bleibt lokal im Browser.

## Fahrhinweise und Kameraführung

Am Boden zeigt der Pfeil vom Pickup aus zum Sturm. In der Luft wechselt er auf die Richtung zum Gegensteuern. Dazu kommen Restzeit, Sturmpunkte und eine Rückmeldung zur Landung.

Bei reduzierter Bewegung in den Systemeinstellungen bleibt der Horizont waagerecht. Die Einstellung wird beim Laden gelesen. [Fahrvergleich und Prüfung](docs/RENNTEST.md)

| Vorher | Jetzt |
| --- | --- |
| ![Wirbeljagd, frühere Fahrt](bilder/fahrt-alt.jpg) | ![Wirbeljagd, optimierte Fahrt](bilder/fahrt-neu.jpg) |

20 m vom Trichter entfernt beim Gegensteuern in der Luft, jeweils bei Spielschritt 363.

## Erster Bildvergleich

Die Räder haben den Boden verlassen. Der Pickup dreht neben dem Staubfuß des Trichters, 16 Meter vom Zentrum entfernt. Beide Aufnahmen zeigen denselben Spielschritt 292 bei gleicher Eingabe und 1152 × 648 Pixeln.

| Vorher | Nachher |
| --- | --- |
| [![Erste Fassung](bilder/vorher.jpg)](bilder/vorher.jpg) | [![Geprüfte Fassung](bilder/nachher.jpg)](bilder/nachher.jpg) |

### Erster Durchgang

1. Das Gras verschwand im fahlen Licht. Stärkeres Himmelslicht auf den Feldern macht Boden und Reifenkontakt erkennbar.
2. Der Horizont verlief als harte Linie durch das Bild. Der Himmel geht nun in einen violetten Dunst über.
3. Einzelne Halme sahen wie Kegel aus. Kleinere, gebogene Halme mit Farbunterschieden stehen dichter.
4. Der Staub war ein gleichmäßig brauner Fleck. Ein niedrigerer, durchscheinender Kranz legt die Drehung frei.
5. Beim Abheben blickte die Kamera zu steil nach unten. Sie dreht seitlich neben den Trichter, sobald die Räder den Boden verlassen.

### Drei weitere Durchgänge

**Runde 1**

- Am Wagen klebte ein Schatten in der Luft. Der Fleck bleibt am Boden und verblasst mit der Höhe. Beim Aufrichten folgt die Karosserie der Neigung.
- Der Tornado war zu gleichmäßig hell. Dunkle Schraubenlinien und hellere Luftbänder drehen sich mit unterschiedlichen Geschwindigkeiten.
- Die Scheunen waren im Regen kaum lesbar. Bretter, Licht und ein ferner Baumsaum geben den Feldern Tiefe.

**Runde 2**

- Am Boden endete der Tornado wie eine Röhre. Seine Kante wird jetzt im Staub unregelmäßig.
- Das Grün der Felder wirkte aufgemalt. Längere Furchen unterbrechen die Flecken.
- Die Ladefläche des Pickups war fast unsichtbar. Ein dunkler Einsatz mit Schienen und ein Kennzeichen betonen das Heck.

**Runde 3**

- Das fliegende Dach sah wie ein Brett aus. Querstreben und ungleiche Latten machen seine Form im Drehen sichtbar.
- Die Rückleuchten endeten am Blech. Das Licht spiegelt sich jetzt auf nasser Straße und fällt auf den Feldern schwächer aus.
- Die Regenstriche wirkten zu parallel und lang. Mehr kurze Tropfen mit seitlichem Wind und versetztem Tempo verdichten den Regen.

## Prüfung und Grenzen

Der Test fährt 10.800 Schritte und prüft das Ergebnis nach genau drei Spielminuten. In zwei zusätzlichen Starts vergleicht er eine mit Gegenlenken abgefangene Landung mit einem Überschlag und längerer Erholungszeit. Für die erste Sichtung, die drei Verbesserungsrunden und die Schlusskontrolle entstanden je zwölf Bilder in Chrome, davon jeweils mindestens zwei im beschriebenen Moment. Die Bildfolge lässt sich mit Node.js, Playwright und installiertem Google Chrome erneut erzeugen. Der Test steuert den Animationstakt und verwendet die Eingaben des Spiels.

```sh
npm ci --ignore-scripts
node test.cjs wirbeljagd-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,8 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Die Wolkenwand entsteht aus drei ineinander gedrehten Flächen. Gras und Trümmer werden als Instanzen gezeichnet.

Die Windbahn folgt einer Kurve und die Flugdynamik ist vereinfacht. Die sechs Fahrzeuge können einander schieben. Stromleitungen und einzelne herumfliegende Teile sind Kulisse. Bei wiederholten Blitzen flackert das Licht kurz auf.

## Nachbauen und prüfen

Für die Entwicklung braucht es Node.js, npm und Google Chrome. Firefox und WebKit werden für die zusätzliche Browserprüfung über Playwright installiert.

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm test
npx playwright install firefox webkit
npm run test:browser
npm run test:online
```

Die Browserprüfung startet die Datei und eine lokale Website jeweils in Chrome, Firefox und WebKit. Sie kontrolliert in Chrome zusätzlich ausgewählte Hinweise zur Barrierefreiheit mit axe-core. Die Online-Prüfung benötigt Internet. Zwei getrennte Chrome-Prozesse öffnen einen echten Raum, unterbrechen die Verbindung und prüfen Fortsetzen, Ergebnis, Revanche und Verlassen. Das ist keine Prüfung an zwei physischen Geräten in verschiedenen Netzen.

[Projektauftrag und Erkenntnisse](PROMPT.md) · [Architektur](docs/ARCHITEKTUR.md)
