# Projektauftrag für Wirbeljagd

## Spielidee und Umsetzung

5. Chase a tornado

Build me a 3D browser game where I chase a tornado in a red pickup.
What I do: I drive over fields and small roads. The closer I get to the tornado, the more points I get every second. Too close, and it lifts my car into the air.
The moment: the wheels leave the ground. I turn slowly in the air next to the dark wall of the storm, and I can still steer a little to land on my wheels.
The tornado: a tall, dark, turning tube, wide on top, with dust at the bottom. It wanders and changes its speed. Wood, leaves and a piece of a roof fly around it.
The world: flat green farm land, wires on poles, a few barns, a sky that is violet on one side and almost black on the other. Rain comes from the side.
The other cars: five computer drivers want to be closest too, and they push me.
The screen: only my distance in metres and my place.
The goal: most points after three minutes.

How to build it:
- Make one page, index.html, in this folder. Use three.js from a CDN. Build every model, picture and sound in code. Nothing to download, nothing to pay for.
- Light comes first, and it fits the weather and the time of day: soft shadows, a real sky that also lights the world, fog that gets thicker far away, film colours and a little glow.
- Nothing may look like clean plastic. Every surface gets small bumps, dirt and a change of colour. No boxes and balls as bodies: round shapes that grow into each other, with joints that move.
- The camera follows softly, gets wider with speed and shakes for a moment on a hit.
- Sound from code: the thing we ride or hold, the wind, every hit.
- It starts with one click and shows the keys for a few seconds. It works with a keyboard and a mouse, and with a finger on a phone.
- 60 pictures a second on a normal laptop. Draw grass, trees and stones as instances, and lower the resolution if it gets slow.
- Now play it yourself. Open it in a hidden Chrome window, press the keys, take 12 screenshots from start to end, two of them exactly in the moment I described, and look at them. Name the three ugliest things and fix them. Do this three times.
- At the end tell me how to start the game and what is still weak.

## Ergänzender Grafikauftrag

17. Make my game look good

Make my browser game look much better. The game is in this folder.
What must stay: how it plays, the keys, the speed, the levels and all rules. Do not make the world bigger and do not add new modes.
First look: start the game, play it and take 12 screenshots. Write down the five things that make it look cheap, the worst first.
Then fix them in this order: light and shadows, the sky and the air far away, the surfaces, the colours of the picture, the camera. Small things like grass, dust and sparks come last.
Show me one picture from before and one from after, from the same place in the game.
If something would make the game slower than 60 pictures a second on a normal laptop, leave it out and tell me.

## Ergänzungen zum Einzelspiel

Veröffentliche das Spiel in einem eigenen öffentlichen Git-Repository mit GitHub Pages. Die gesamte Anwendung öffnet sich direkt als `index.html`. Behalte beim Verbessern der Grafik die ursprünglichen Regeln und Eingaben bei. Ergänze ausdrücklich den Online-Modus für zwei getrennte Geräte per Einladungslink.

In drei Minuten zählt die höhere Zahl an Sturmpunkten. Beide Geräte simulieren zusätzlich die fünf Computerwagen.

Prüfe vor eigener Physik, Gelände, Navigation oder Effekten geeignete Bibliotheken. Bewerte Jolt Physics, Godot, Terrain3D, Godot Voxel, Recast Navigation und Effekseer nach der konkreten Aufgabe und der Browserplattform. Nutze eine festgelegte Three.js-Fassung vom CDN und bette sie beim Bau mit der Lizenz ein. Die Entscheidung und ihre Kosten stehen im [Bauplan](docs/ARCHITEKTUR.md).

## Erkenntnisse aus den Proben

Die bewegliche Windachse ist eine Kurvenfunktion. Three.js dreht die Wagen in einer vom Können abhängigen Flugphase. Eine frei rotierende Karosserie würde den festgelegten Einfluss der Steuerung und die Erholungsdauer verändern.

- Das Gras verschwand im fahlen Licht. Stärkeres Himmelslicht auf den Feldern macht Boden und Reifenkontakt erkennbar.
- Der Horizont verlief als harte Linie durch das Bild. Der Himmel geht nun in einen violetten Dunst über.
- Einzelne Halme sahen wie Kegel aus. Kleinere, gebogene Halme mit Farbunterschieden stehen dichter.
- Der Staub war ein gleichmäßig brauner Fleck. Ein niedrigerer, durchscheinender Kranz legt die Drehung frei.
- Beim Abheben blickte die Kamera zu steil nach unten. Sie dreht seitlich neben den Trichter, sobald die Räder den Boden verlassen.

**Sichtung 1**

- Am Wagen klebte ein Schatten in der Luft. Der Fleck bleibt am Boden und verblasst mit der Höhe. Beim Aufrichten folgt die Karosserie der Neigung.
- Der Tornado war zu gleichmäßig hell. Dunkle Schraubenlinien und hellere Luftbänder drehen sich mit unterschiedlichen Geschwindigkeiten.
- Die Scheunen waren im Regen kaum lesbar. Bretter, Licht und ein ferner Baumsaum geben den Feldern Tiefe.

**Sichtung 2**

- Am Boden endete der Tornado wie eine Röhre. Seine Kante wird jetzt im Staub unregelmäßig.
- Das Grün der Felder wirkte aufgemalt. Längere Furchen unterbrechen die Flecken.
- Die Ladefläche des Pickups war fast unsichtbar. Ein dunkler Einsatz mit Schienen und ein Kennzeichen betonen das Heck.

**Sichtung 3**

- Das fliegende Dach sah wie ein Brett aus. Querstreben und ungleiche Latten machen seine Form im Drehen sichtbar.
- Die Rückleuchten endeten am Blech. Das Licht spiegelt sich jetzt auf nasser Straße und fällt auf den Feldern schwächer aus.
- Die Regenstriche wirkten zu parallel und lang. Mehr kurze Tropfen mit seitlichem Wind und versetztem Tempo verdichten den Regen.

## Erneute Abnahme

Der Test fährt 10.800 Schritte und prüft das Ergebnis nach genau drei Spielminuten. In zwei zusätzlichen Starts vergleicht er eine mit Gegenlenken abgefangene Landung mit einem Überschlag und längerer Erholungszeit. Die Räder haben den Boden verlassen. Der Pickup dreht neben dem Staubfuß des Trichters, 16 Meter vom Zentrum entfernt. Prüfe den Vergleich bei identischer Eingabefolge. Miss die Bildrate mit laufender Uhr. Prüfe Start und Steuerung bei 320 Pixeln Breite, Hoch- und Querformat. Spiele zu zweit bis zur Wertung, trenne den Datenkanal und prüfe Wiederaufnahme und Revanche. Protokolliere, was wirklich auf Geräten und was in Browserprozessen geprüft wurde.

Die Windbahn folgt einer Kurve und die Flugdynamik ist vereinfacht. Die sechs Fahrzeuge können einander schieben. Stromleitungen und einzelne herumfliegende Teile sind Kulisse. Bei wiederholten Blitzen flackert das Licht kurz auf.

## Auftrag für die Überarbeitung nach Passregen

Übertrage die Erkenntnisse zur vorausschauenden Kamera, lesbaren Fahrhinweisen und ruckelfreien Bedienung auf Wirbeljagd. Die Fahrregeln, Strecken, Tasten, Geschwindigkeiten, Bestleistungen und das Online-Duell bleiben erhalten. Die Hilfe darf keine Eingabe übernehmen.

Die Kamerarichtung kann nach einem Überschlag von der Richtung der Vorderräder abweichen. Den Sturmwinkel deshalb vom Wagen aus messen. Im Flug den Schwung der Rolle einrechnen, bevor der Lenktipp erscheint.

Pflege die [Technikentscheidung](docs/ARCHITEKTUR.md) und den [neuen Bildvergleich](docs/RENNTEST.md). Halte denselben Moment vor und nach den Änderungen fest. Prüfe mit mindestens zwei getrennten Browserprofilen und teste mehrere Bildschirmgrößen sowie reduzierte Bewegung. Die Messung der Bildrate braucht eine echte Uhr.

## Grafik und Steuerung · 26. Dezember 2026

Verfolge den Tornado im Pickup und halte dich in seiner Nähe. Fange die Drehung beim Abheben ab. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung. Bewahre das Solospiel ohne Netz und den zweiten Platz per Einladungslink.

### Bedienung

↑ – Gas · ← → – Lenken · ↓ – Bremsen und rückwärts fahren · Maus ziehen – Fahrtrichtung wählen

Links nach oben ziehen für Gas, seitlich lenken. In der Luft gegensteuern.

### Was sich im Spiel gezeigt hat

Lenken bleibt auch nach dem Abheben sinnvoll. Darauf weist die Hilfe ausdrücklich hin. Auf schmalen Geräten bleibt die Entfernung ablesbar.

Der nasse Untergrund reflektiert das Sturmlicht. Weniger Nebel hält die Silhouette des Wirbels sichtbar. Der Startblick und die Anzeige lassen der Straße mehr Platz.

### Wiederholbare Prüfung

Prüfe das Querformat auch mit eingeblendeter Safari-Leiste. Bei 852 × 283 Pixeln bleiben links und rechts je 59 Pixel und unten 20 Pixel für den Geräterand frei. Kontrolliere die Bildschirme in beiden Drehrichtungen.

Drehe das Gerät nach dem Start. Prüfe, dass der Spielhinweis und im Duell die Anzeige für den zweiten Platz die Steuerung frei lassen.

Auf den Wirbel zufahren, nach dem Abheben gegensteuern und bei der Landung die Fahrzeuglage kontrollieren. Die Platzierung am Ende ablesen.

Mit eingerichteter Testumgebung laufen `npm test`, `npm run test:browser`, `npm run test:online`. Für die letzte Prüfung brauchen die beiden Browser eine Netzverbindung. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

### Bildvergleich

Bild 4 von 12, Spielschritt 270 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![Wirbeljagd vor der Änderung](bilder/steuerung-vorher.jpg) | ![Wirbeljagd nach der Änderung](bilder/steuerung-nachher.jpg) |
