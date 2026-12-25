# Sichtprüfung und Fahrvergleich

Für jede Serie wurde derselbe Ablauf mit zwölf Bildern wiederholt. Die erste Fahrt zeigt den Stand vor der Überarbeitung. Die letzte zeigt, was sich bei gleichen Eingaben geändert hat.

## 1 · Ausgangslage

1. Auf dem Feld wird die dunkle Seite des Pickups fast unsichtbar.
2. Himmel, Boden und Trichter haben in der Ferne ähnliche Violettwerte.
3. Pfützen und Straße gehen in der Dunkelheit ineinander über.
4. Die Anzeige nennt den Platz, die verbleibende Zeit der dreiminütigen Jagd fehlt.
5. Nach einem Überschlag fehlt die Richtung zum Tornado.
## 2 · Sichtung und nächste Änderungen

1. Nach der Landung ist der Trichter manchmal hinter der Kamera.
2. Punkte sammeln, durch die Luft fliegen und wieder aufsetzen unterscheiden sich im Bild zu wenig.
3. Bei großer Entfernung fehlt eine Rückmeldung, ob der Sturm näher kommt.
## 3 · Sichtung und nächste Änderungen

1. Beim Flug ist nicht auf Anhieb klar, ob der Pfeil noch den Sturm oder das Gegensteuern meint.
2. Eine Landung auf den Rädern und ein Überschlag tragen denselben kurzen Text.
3. Die Feldansicht wird selbst im ruhenden Menü immer wieder gezeichnet.
## 4 · Sichtung und nächste Änderungen

1. Bei schwachem Farbsehen braucht die letzte Annäherung ein zweites Warnzeichen.
2. Die Kamera rollt in der Luft auch bei gewünschter Bewegungsreduktion.
3. Die drei Minuten und der Wechsel zwischen Richtung und Fluglage müssen im Test erkennbar sein.

## 5 · Schlusskontrolle

Der Lauf prüft die Flugkorrektur, einen Überschlag und 254 Punkte bei 2:18 Minuten Restzeit. Nach 10.800 Schritten bleiben es 1.218 Punkte und Platz sechs. Ein weiterer Lauf landet auf den Rädern.

Die Schlussfahrt stimmt an allen zwölf Punkten bei Spielschritt, Spielphase, markiertem Moment und den bisherigen Messwerten mit der Ausgangsfahrt überein. Die zusätzliche Anzeige wird separat geprüft.

| Ausgangsfahrt | Überarbeitete Fassung |
| --- | --- |
| ![Vorher](../bilder/fahrt-alt.jpg) | ![Jetzt](../bilder/fahrt-neu.jpg) |

20 m vom Trichter entfernt beim Gegensteuern in der Luft, Bild 6, Schritt 363, jeweils 1152 × 648 Pixel. Der Test gibt den Browser-Takt vor und steuert die regulären Tasten. Wiederholen mit `node test.cjs bilder-test Serie-5` in einer vorbereiteten Entwicklungsumgebung. Die [Anleitung](../README.md) beschreibt den Bau.

In Chrome 159.0.8154.113 auf dem Mac mit M5 Max ergaben neun Sekunden Fahrt bei 1440 × 810 mit normalem Takt 60 Bilder pro Sekunde. 95 Prozent der Abstände lagen bei höchstens 16,7 ms. In der Stichprobe gab es keinen Abstand über 25 ms. Der gleiche Rechner erreichte bereits in der Ausgangsfahrt 60 Bilder pro Sekunde.

Ein eigener Test mit reduzierter Bewegung zählte in der ruhenden Startansicht und während einer Pause jeweils null weitere WebGL-Zeichenaufrufe über drei Browserbilder. Nach dem Wechsel von Quer- auf Hochformat und beim Fortsetzen wurde wieder gezeichnet.

Die Layoutprüfung lief auf 15 emulierten Bildschirmgrößen zwischen 320 × 568 und 1920 × 1080. Start und Fahrt blieben in diesen Stichproben ohne gemessene Überschneidungen der geprüften Anzeigen und Tasten. Chrome, Firefox und WebKit öffneten die Datei und die HTTP-Fassung. Im Online-Duell wurden Beitritt, Pause, Trennung, Wiederaufnahme, Ergebnis, Revanche und Verlassen mit zwei Chrome-Prozessen erprobt.

Die Empfehlung für die Fluglage ist eine Momentaufnahme. Bei starker Drehung reicht eine kurze Korrektur manchmal nicht. Eine Prüfung auf zwei physischen Geräten in unabhängigen Netzen steht aus.
