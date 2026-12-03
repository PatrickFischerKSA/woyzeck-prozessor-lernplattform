# Woyzeck · Montagewerkstatt

Offene Lernumgebung zu Georg Büchners *Woyzeck*. Die Lernenden entwickeln eine Frage, entwerfen eine eigene Szenenfolge, prüfen sie an Textbelegen und Gegenperspektiven und überarbeiten ihre Deutung.

## Didaktischer Aufbau

- **Frage entwickeln:** eigene Forschungsfrage und erste Vermutung; drei optionale Anstösse.
- **Fassung bauen:** kompakte Szenenkarten neben der bearbeitbaren Montage. Die Nummern dienen der Orientierung und bilden keine autorisierte Szenenfolge ab. Deutungsimpulse und regelbasierte Vorschläge sind zunächst eingeklappt.
- **Perspektiven prüfen:** Wahrnehmung, institutionelle Deutung und Betroffene als Gegenproben. Werkvergleich und simulierte Figurengespräche sind optionale Vertiefungen. Das Öffnen eines Angebots gilt nicht als nachgewiesener Lernerfolg.
- **Denkprotokoll:** zwei gesicherte Fassungen A/B, Textbeleg, eigene Deutung, Gegenbeleg, selbst notierte Rückmeldung aus einem Gespräch und revidierte These. Keine automatische Bewertung.

Die Karten sind Inhaltsparaphrasen und Interpretationsangebote. Belege werden in der benutzten Textausgabe nachgewiesen. Die Textgrundlage und Handschriften sind im [Büchnerportal](https://buechnerportal.de/werke/woyzeck/) verlinkt. Vergleichshinweise ersetzen die Lektüre der anderen Werke nicht. Figurenantworten sind Textbaustein-Simulationen, keine Büchner-Zitate.

## Daten und Export

Die aktuelle Montage und Regiebegründung verwenden weiterhin die bisherigen lokalen Speicherschlüssel (`woyzeckBuild`, `woyzeckNotes`). Forschungsfrage und Denkprotokoll (`woyzeckJournal`) sowie A/B (`woyzeckVersions`) liegen ebenfalls ausschliesslich im Browser. Es gibt keine gemeinsame Klassenablage und keine Übertragung von Lernendenantworten.

Der Text-Export enthält das Denkprotokoll, die aktuelle Montage und beide gesicherten Fassungen. Die JSON-Sicherung lässt sich nach Validierung und Bestätigung wieder importieren. Sie wird vor einem Gerätewechsel oder dem Löschen von Browserdaten benötigt. Der Druck erzeugt lesbare Textabsätze aus den Eingabefeldern.

## Lokal ansehen

Die eigentliche Anwendung ist buildlos in `public/woyzeck/`:

```sh
python3 -m http.server 4173 --directory public
```

Dann `http://localhost:4173/woyzeck/index.html` öffnen.

## GitHub Pages

Die Next.js-Hülle bindet die statische Anwendung ein. Der bestehende Workflow `.github/workflows/pages.yml` baut mit Node 22 und veröffentlicht `out/` unter `/woyzeck-prozessor-lernplattform`.

```sh
NEXT_PUBLIC_BASE_PATH=/woyzeck-prozessor-lernplattform npx next build
node --test tests/rendered-html.test.mjs
```

Die vorhandene Sites-/Vinext-Konfiguration bleibt für diesen zweiten Hostingweg bestehen; der GitHub-Pages-Workflow nutzt Next.js.

## Anmoderation und Fassungsvergleich

Der Einstieg erklärt Flucht, wissenschaftliche Qualifikation, Zürcher Lehrtätigkeit, parallele Schreibarbeit und Tod im Februar 1837. Die Ansteckung beim Präparieren bleibt ausdrücklich eine Vermutung. Quellen: Patrick Fischers [Georg B.](https://www.zurichstories.org/georgbPatrickFischer/index.html), der [Editionsbericht der Marburger Ausgabe, Band 7.2, S. 86](https://www.marburger-buechner-ausgabe.de/textview?ccl1=8&p1=86&l1=1), HLS und Deutsche Biographie. Der Übergang zur Textwerkstatt erklärt Handschriftengruppen und editorische Entscheidungen. Eine kleine Leseprobe motiviert das Montieren und speichert einen ersten Befund.

Der A/B-Vergleich unterscheidet Umordnungen von blossen Positionsverschiebungen durch Einfügen oder Weglassen. Geänderte Nachbarschaften einschliesslich Anfang und Schluss erhalten eigene Begründungsfelder. Texte bleiben dem exakten Paar von Szenenfolgen zugeordnet (`woyzeckTransitionNotes`), sind im Text-Export und in der JSON-Sicherung enthalten und werden beim Import wiederhergestellt. Alte Sicherungen bleiben lesbar.

`node --test tests/comparison.test.mjs` prüft Reihenfolge, Übergänge und Zuordnung der Begründungen unabhängig vom Build.

## Originalhandschrift als Leseexperiment

Die Einführung enthält Foliohandschrift I, p. 1 (Marburger Ausgabe Digital, Band 7.1, Faksimile S. 5). Das lokale Bild `public/woyzeck/assets/woyzeck-h1-p1.jpg` wurde aus den Deep-Zoom-Kacheln auf Stufe 11 ohne Retusche zusammengesetzt (1320 × 1969 Pixel). Quelle: https://www.marburger-buechner-ausgabe.de/textview?ccl1=43-faksimile&p1=5

Drei auswählbare Stellen zeigen die Streichungen „Liebling“ (H1,1, Z. 6), „Ist“ (Z. 7) und den nachgetragenen Dialog Soldat/Margreth (Z. 8–9, editorisch als Späteintrag erläutert). Daneben stehen ausdrücklich didaktisch vereinfachte Auszüge der differenzierten Umschrift (MBA 7.1, S. 4): https://www.marburger-buechner-ausgabe.de/textview?ccl1=43&p1=4&l1=6

Die roten Bildrahmen sind Lernhilfen und kein Teil des Originals. Zoom und Seitenübersicht erschliessen das Bild per Maus und Tastatur; alle Auszüge werden auch gedruckt. Die eigene Beobachtung wird unter `manuscriptObservation` im bestehenden Denkprotokoll gespeichert und mit exportiert/gesichert.

### Zuerst selbst entziffern

Die drei Auswahlknöpfe benennen zunächst nur Textspur A–C und die Zeilen. Umschrift und Erläuterung sind im ausgelieferten HTML verborgen. Für jede Stelle müssen ein eigener Entzifferungsversuch und eine Vermutung zur Überarbeitung vorliegen; Leerzeichen allein schalten nichts frei, inhaltliche Unsicherheit ist erlaubt. Das Aufdecken ist eine bewusste Aktion und bewertet die Einträge nicht. Ein gesondertes Vergleichsfeld hält spätere Korrekturen fest, ohne den ersten Versuch zu ersetzen. Die neun neuen Felder nutzen das bestehende Denkprotokoll und sind in Export und JSON-Sicherung enthalten. Beim Neuladen oder Sicherungsimport bleiben die Antworten erhalten, die Umschriften sind wieder zugedeckt. Geschlossene Umschriften werden auch beim Drucken nicht aufgedeckt.

`tests/manuscript-inquiry.test.mjs` prüft die Freischaltung pro Textspur, das Bewahren eigener Versuche und das erneute Zudecken beim Import.

## Eigene Deutung vor automatischen Montagevorschlägen

In der Montage werden zuerst eine eigene Deutung und begründende Textbelege erfasst. Erst danach lässt sich die regelbasierte Interpretation bewusst aufdecken. Die Prüfung bestätigt nur vorhandene Einträge, nicht ihre inhaltliche Richtigkeit. Ein eigenes Vergleichsfeld hält Einwände und Revisionen fest. Vorschläge werden vor dem Aufdecken nicht erzeugt; auch der Aktualisieren-Knopf kann die Freischaltung nicht umgehen. Der Schrittmodus enthält nur eine Beschreibung der bisherigen Anordnung und eine offene Frage.

Die Argumente liegen unter `woyzeckMontageArguments`, zugeordnet zur exakten Szenenfolge. Umstellen, Hinzufügen oder Entfernen deckt die Vorschläge wieder zu und lädt die Begründung der neuen Folge (falls schon vorhanden). Beim Wiederherstellen einer alten Folge erscheinen deren eigene Einträge wieder; die Vorschläge bleiben zunächst verborgen. A/B-Anzeige und Text-Export enthalten die eigenen Deutungen, Belege und Vergleiche. JSON-Sicherungen bewahren alle Argumente; ältere Sicherungen ohne diese Daten bleiben importierbar. Automatische Vorschläge werden nicht in den Text-Export eingefügt oder beim Druck aufgedeckt.

`tests/montage-inquiry.test.mjs` prüft Freischaltung, explizites Aufdecken, direkte Aktualisierung, Umstellen, erneutes Laden und Validierung der Sicherungsdaten.

## Rückwärts erzählter Auftakt (23. November 2026)

Der Einstieg beginnt mit Büchners Tod am 19. Februar 1837 in der Spiegelgasse und führt rückwärts über Forschung und Schreiben, Ankunft in Zürich und Flucht aus Hessen. Die mögliche Ansteckung beim Präparieren bleibt ausdrücklich eine Vermutung. Die Lernwege und Freischaltungen bleiben erhalten.

Bildquellen: `assets/buechner-sterbezimmer-rekonstruktion.jpg` stammt aus Peter Brunners [„Danke den Wörtlichnehmern“](https://geschwisterbuechner.de/?p=2820), veröffentlicht am 18. Februar 2016. Sichtbare Bildlegende: Rekonstruktion des Sterbezimmers in der Darmstädter Ausstellung 2013, Foto Peter Brunner. Es wird nicht als historische Raumaufnahme ausgegeben. `assets/georg-b-zurichstories.jpg` ist das Titelbild aus Patrick Fischers [Georg B.](https://www.zurichstories.org/georgbPatrickFischer/index.html), Porträt nach Alexis Muston. Beide Bilder liegen unverändert lokal.

## Barben, Schädelnerven und Präparate

Der Rückblick unterscheidet jetzt ausdrücklich die Strassburger Dissertation `Mémoire sur le système nerveux du barbeau` (Grundlage der Promotion am 3. September 1836) von der Zürcher Probevorlesung `Über Schädelnerven` (5. November 1836). Ein eigener Abschnitt erklärt das Präparieren frischer Fische, die Unterscheidung von Hirn- und Rückenmarksnerven, das Freilegen, Vergleichen und Dokumentieren. Die mögliche Ansteckung bei der Präparationsarbeit wird als Hypothese behandelt; ein bestimmter Infektionsmechanismus wird nicht behauptet. Quellen sind direkt am jeweiligen Abschnitt verlinkt: Deutsche Biographie, Zürcher Taschenbuch, Bartelmus/Rickenbacher (2021), Patrick Fischers Georg B. sowie Jan Wagners Büchnerpreisrede 2017. Der Übergang führt zur Editionsphilologie und zur eigenen Arbeit an der Handschrift.

## Zurichstories-Filme und visuelle Erzählung

Vier native Videoplayer binden die Originaldateien direkt von Zurichstories ein: `teil_1`, `mein-film_teil3` (3sat-Ausschnitte, 33 bzw. 93 Sekunden), `barbe_loop` sowie Patrick Fischers eigene Grabaufnahme. Quellen und direkte Fallbacklinks stehen sichtbar am Film; Filme starten nur auf Nutzeraktion, mit Controls, Playsinline und Preload none. Die 3sat-Poster sind unveränderte Einzelbilder aus den jeweiligen Clips. Barben- und Grabposter kommen von der Originalseite. Videoausfall lässt die Texte und Fallbacklinks zugänglich. Die Grabgeschichte folgt der Zurichstories-Angabe: zunächst Krautgarten, seit 1875 Germaniahügel.

Der Auftakt erhält einen dunklen Bild-/Textraum, das Grab einen eigenen rostroten Filmabschnitt, die Barbe eine grüne Filmfläche. Grosszügigere Serifentypografie, bewusst wechselnde Flächen und Bildgrössen lösen den bisherigen gleichförmigen Kartenrhythmus ab. Die Lernfunktionen bleiben erhalten. Der Exporttest prüft statt des früheren Videoverbots vier explizit steuerbare, beschriftete Filme ohne Autoplay.

## Eigenständige Lerneinheiten und Menü

Die Plattform ist in 15 eigenständige Ansichten aufgeteilt. Das Menü gruppiert sie unter Einstieg, Textwerkstatt, Geschichte, Vertiefung und Forschung. Grab, Lebensumstände, Fischforschung, Filmbeiträge, Textautopsie, Originalhandschrift und Montageprobe liegen jeweils auf einer eigenen Ansicht. Nur die gewählte Einheit wird angezeigt. Jede Einheit nennt ihren Untersuchungsfokus und bietet Zurück/Weiter. Auf kleinen Bildschirmen ist das Menü aufklappbar und schliesst nach der Wahl. URLs, Browsernavigation und Direktlinks zu Unterbereichen funktionieren weiter. Beim Wechsel werden Videos in verlassenen Einheiten pausiert. Eingaben und gespeicherte Fassungen bleiben erhalten. Die Handschrift-Fokussierung bezieht sich jetzt auf ihre eigene Ansicht.

Der Exporttest sichert elf gleichrangige Ansichten, ein vollständiges Menü, den Lernweg und die anfängliche Sichtbarkeit ab.

## Historischer Woyzeck und Erbsendiät (27. November 2026)

Die Einheiten `historischer-fall` und `erbsendiaet` vertiefen den historischen Fall und die Erbsendiät. Beide enthalten eine eigene Untersuchung mit Textbelegen. `historicalCaseObservation` und `peasObservation` nutzen das bestehende Denkprotokoll, dessen Speicherung, Text-Export und JSON-Sicherung. Alte Sicherungen bleiben kompatibel; fehlende Felder werden leer initialisiert.

Direkt geprüfte Quellen: MBA 7.2, Prozesschronik S. 350, 353–354 (`ccl1=50`); Einführung zum Clarus-Gutachten S. 257 (`ccl1=96`); H4,8, S. 26–27 (`ccl1=57`); Erläuterungen zu H4,8, S. 509–510 (`ccl1=66`). Der 2. Juni 1821 ist das in der Editionschronik angegebene Tatdatum. Die Getötete Johanna Christiane Woost wird mit Namen genannt. Historische Person, gerichtsärztliches Urteil und literarische Figur bleiben unterschieden. Die Erbsendiät wird im Kontext zeitgenössischer Nahrungsersatzversuche nach dem MBA-Kommentar erläutert, ohne sie dem historischen Woyzeck zuzuschreiben oder daraus eine eindeutige medizinische Ursache der Wahrnehmungsstörungen abzuleiten.

Das vom Nutzer gewünschte Büchnerportal wurde verlinkt, war bei der Prüfung jedoch technisch nicht erreichbar (Zertifikats-/Abruffehler). Die inhaltlichen Belege wurden deshalb direkt in der Marburger Ausgabe gelesen.

## Biografische Bildquellen (30. November 2026)

Der Auftakt ergänzt eine Hausansicht der Spiegelgasse 12 (rechts mit Erker, aus Peter Brunners «Danke den Wörtlichnehmern») und die Gedenktafel (Foto Clarissa Höschel, Xlibris). In «Exil & Zürich» stehen das Porträt Wilhelmine Jaeglés direkt aus dem Büchnerportal (Bleistiftzeichnung um 1830, nach Paul Wiegler, 1930), ein knapper Hinweis zu Goddelau/Darmstadt und der historische Steckbrief vom 13. Juni 1835 (Georgi, gemeinfrei, Wikimedia Commons). Alle vier neuen Bilder liegen unverändert lokal, mit Bildbeschreibung, sichtbarem Quellenlink und einer Vergrösserung über den Bildlink. Einordnung des Steckbriefs nach Patrick Fischers «Georg B.» auf Zurichstories; Kindheit und Schulzeit nach der Zeittafel des Büchnerportals. Das Portal war direkt per HTTP erreichbar.

## Erbsendiät und Planted (30. November 2026)

Ein Gegenwartsvergleich in der Erbsendiät-Einheit stellt Woyzecks einseitige Versuchskost dem Lebensmittel planted.chicken Nature (CH: planted.geschnetzeltes Nature) gegenüber. Die Tabelle unterscheidet Nahrung, Forschungsgegenstand und Entscheidungsmacht; die Diskussionsfrage führt zum Dramentext zurück. Zutaten und Extrusion sind anhand der aktuellen Herstellerseiten https://eatplanted.com/products/planted-chicken-natur und https://eatplanted.com/pages/production-science belegt. Die Übertragung ist als Deutungsangebot ausgewiesen und vermeidet eine Gleichsetzung der Versuchskost mit Fleischersatz.

Der Planted-Vergleich enthält ein lokales Produktfoto als Serviervorschlag mit Quellenangabe «Planted Foods AG», Bildbeschreibung und Vergrösserungslink. Original: https://eatplanted.com/cdn/shop/files/chicken-nature-close-up.jpg?v=1747135663, von der offiziellen Produktseite abgerufen am 30. November 2026; lokal unter `public/woyzeck/assets/planted-chicken-nature.jpg`.

## Handschriften, Montage und Editionskontroverse (1. Dezember 2026)

Einheit 8 heisst nun «Handschriften & Montage». Die bisherige Autopsie-Metapher entfällt. Im Haupttext stehen die vier Handschriftengruppen H1–H4, überlappende Arbeitsstände, das Fehlen einer endgültigen Gesamtfassung und die Schritte Entziffern/Auswählen/Anordnen. Auswahl und Szenenfolge werden ausdrücklich als Interpretation erklärt und an zwei möglichen Reihenfolgen der Doktor- und Feldszene erprobt; die Reihenfolge beweist keine Ursache. Alte URLs mit `#autopsie` bleiben gültig.

Die Darstellung beruht auf direkt gelesenen Stellen der Marburger Ausgabe 7.2: S. 86 (Tintenvergleiche), 109 (editorische Ordnung), 128–129 (Datierung und Integration von H3,1; Poschmanns Ergänzungsentwurf und Professorenfigur), 133 und 136 (Verzicht auf kombinierte Lese-/Bühnenfassung; Grade der Fertigstellung). Die Kontroverse wird anhand der Professorenszene erläutert. Die MBA erwägt selbst eine späte Datierung, lässt jedoch deren Einordnung offen und diskutiert die unklare Figuren-/Sprecherzuweisung. Sie wird daher nicht als pauschale Gegenposition «H3 immer früher» dargestellt. Poschmanns kombinierte Werkfassung samt separat abgedruckten Entstehungsstufen wird zusätzlich anhand der offiziellen Suhrkamp-Produktseite und Leseprobe belegt. Alle Quellennachweise stehen beim betreffenden Text.

## Bildvergleich H1–H4 (1. Dezember 2026)

Vier unverändert reproduzierte Originalseiten aus der Marburger Ausgabe stehen direkt bei der Einführung zu den Handschriftengruppen: H1 p. 1 (MBA 7.1, Faksimile S. 5), H2 p. 10 (S. 22), H3 p. 21 (S. 45), H4 p. 23 (S. 49). Die Zuordnung folgt den Seitenmetadaten und den Grafikverweisen in `mba_dif71`. Für H1 wird die vorhandene Abbildung wiederverwendet. H2–H4 wurden aus den offiziellen Deep-Zoom-Kacheln auf Stufe 11 ohne Retusche zusammengesetzt (Überlappung 1 px entfernt, keine Bildinhalte beschnitten): `WoyzeckH-p.010`, `.021`, `.023`. Die Originalseiten bleiben vollständig sichtbar und per Bildlink vergrösserbar. Jede Abbildung hat einen sichtbaren Quellennachweis und einen Hinweis auf konkret sichtbare Merkmale. Die Darstellung erklärt, dass die Vorschauen nicht massstabgetreu sind und einzelne Beispielseiten keine sichere Datierung allein aus dem Schriftbild erlauben.

## Vergrösserbarer Handschriftenvergleich (1. Dezember 2026)

Unter der Galerie öffnet eine grosse modale Vergleichsansicht. Beide Seiten erlauben unabhängig H1–H4 und Zoomstufen 100–600 %. 100 % passt jeweils die vollständige Originalseite ins Fenster ein. Beim Zoomen bleibt der betrachtete Mittelpunkt erhalten; beim Handschriftenwechsel beginnt die neue Seite in der Übersicht. Scrollleisten, Pfeiltasten und Ziehen mit der Maus erschliessen die Ausschnitte. Die zwei Ansichten bleiben auch mobil nebeneinander. Quellenlinks aktualisieren sich mit der Wahl. Escape und Schliessen beenden den Dialog; die Browserfokussierung bleibt durch das native Dialogelement zugänglich. Der Vergleich verändert keine gespeicherten Lernantworten.

## Vollständige Szenentexte in der Werkstatt (1. Dezember 2026)

Jede der 27 Karten und jeder Eintrag der eigenen Fassung öffnet über «Originaltext lesen» eine grosse Leseansicht mit zugeordnetem Quellentext, Handschriftensigle und direkten MBA-Quellenlinks. Vorige/Nächste folgt im Material den aktiven Filtern, in der Fassung deren eigener Reihenfolge. Die Szene kann aus der Leseansicht hinzugefügt werden; die Materiallesereihenfolge bleibt dabei erhalten. Die allgemeinen Kartennummern werden nicht als editorische Szenenzählung ausgegeben.

Grundlage ist der gemeinfreie Dramentext aus dem emendierten Text der Marburger Ausgabe 7.2 (`mba_emd72`, CCL 57). `scripts/build-scene-texts.py` erzeugt aus den öffentlich bereitgestellten Seiten-JSONs die lokale Datei `scene-texts.js`. Die Leseansicht blendet Druckzeilen, historische Blattzählungen und Kommentarverweise aus, bewahrt aber Text, Schreibung, Sprecherangaben, Verse, unsichere Lesungen und Editionszeichen. Seitengrenzen bleiben bezeichnet. Bei H1 bleiben die frühen Namen Louis/Margreth unverändert und werden erklärt. Die Zuordnung folgt H4,1–17; der unausgeführte Jahrmarkt H4,3 wird durch getrennt wählbare Textgruppen H2,3–5 bzw. H1,1–2 erschlossen. Karte 9 bietet H2,7 und den unvollständigen Arbeitsstand H4,9 getrennt. Weitere Zuordnungen: Karte 18 H3,1; 19 H1,14; 20 H1,15; 21 H1,16; 22 H1,17; 23 H1,19; 24 H1,20; 25 H1,18; 26 H1,21; 27 H3,2. Die Jahrmarktsgruppe enthält als einzige Auswahl mehrere ausdrücklich getrennt bezeichnete Quellszenen.

`tests/scene-texts.test.mjs` prüft die vollständige Zuordnung, die seitenübergreifende Doktorszene, erhaltene Namen und Editionszeichen sowie getrennte Arbeitsstände. Die öffentliche Zusammenfassung von Karte 21 wurde an den Quellentext angepasst: Zwei Personen hören einen Schrei und gehen ihm nach.

Szenenbelege: Die Leseansicht speichert ausgewählte Textstellen mit Ankern im jeweiligen Quellentext und hebt sie gelb hervor. «Als Beleg übernehmen» fügt das Zitat mit Karte, Handschrift, Druckseite und MBA-Link in «Textbelege und Begründung» oder «Meine Deutung» der aktuellen Szenenfolge ein; bestehender Text bleibt erhalten. Die Markierungen werden unabhängig von der Reihenfolge lokal gespeichert und in JSON-Sicherungen sowie den Notizenexport aufgenommen. Beim Einlesen werden Quelle, Arbeitsstand, Textposition und Zitat geprüft. Entfernen einer Markierung verändert bereits übernommene Zitate nicht.

«Material vergrössern» öffnet die vorhandene Szenenbibliothek in einem grossen Dialog mit Suche, Filtern und Auswahl. Es wird derselbe Materialbereich verwendet, sodass Auswahl und Filter beim Öffnen und Schliessen erhalten bleiben. Der Originaltext lässt sich darüber als eigener Dialog öffnen.

Filmrahmen: Die eigene Startseite «Woyzeck to go – Büchner in 9 Minuten» bietet ein direkt abspielbares Dropbox-Video mit manuellem Start und separatem Link. Nach der letzten Forschungseinheit führt «Woyzeck-Film ansehen» zum bereitgestellten SharePoint-Film in einem neuen Tab; der Zugriff richtet sich nach dem Schulkonto.

Begleitete Lektüre (`#lekture`): Einheit 2 nach dem Trailer und vor «Original entziffern»; insgesamt 15 Einheiten. Acht Stationen decken alle 27 Szenen der bereitgestellten PDF-Lesefassung ab. Jede bietet zwei Leitfragen, eine Gegenprobe, methodische Hilfen und drei eigene Antwortfelder. Der zugängliche Lesetext wurde nach PDF-Szenen und Druckseiten extrahiert; die unveränderte PDF liegt zusätzlich zum Download bereit. Die abweichenden PDF- und Kartennummern werden ausdrücklich erläutert. Beobachtung, Beleg, Interpretation und Gegenprobe bleiben getrennt; es gibt keine automatisch als richtig bewerteten Deutungen. Alle 24 Stationsantworten und die eigene Montagefrage nutzen das vorhandene Journal und dessen Sicherung, Wiederherstellung und Text-/Druckexport. Die Montagefrage kann ausdrücklich als Ausgangsfrage übernommen werden.

Extraktion mit dem gebündelten Python und `pdfplumber`: `python scripts/build-guided-reading.py /path/to/Woyzeck_Lesefassung.pdf`. Das Skript entfernt Kopf-/Fusszeilen und Randnummern aus der Web-Lesedarstellung und hält die PDF-Seitenbezüge fest; genaue Zeilennachweise erfolgen anhand der PDF. Die Reihenfolge der PDF wurde nicht an die Montagekarten angepasst.

Hörbuch zur Lektüre: Alle 27 PDF-Szenen haben einen eigenen MP4-Ausschnitt unter `assets/audio/`, einen Player und einen Downloadlink. Die ursprüngliche Stimme und das vorhandene Titelbild bleiben erhalten (AAC-Mono 96 kbit/s, H.264 960×540, 10 Bilder/s, Faststart). Die geprüften Schnittpunkte liegen in Sprechpausen vor den Szenenansagen; Vorbemerkung und Kanal-Abspann sind ausgespart. Die 27 Dateien umfassen zusammen rund 43 MiB. In der begleiteten Lektüre sind Absätze anhand eines lokalen Whisper-Abgleichs mit Zeitmarken versehen: ▶ springt zur Textstelle, die aktuelle Passage wird markiert, «Text automatisch mitführen» kann abgeschaltet werden. Tempo: 0,75×–1,5×. Beim Szenen-/Einheitenwechsel oder beim Schliessen des Szenenlesers stoppt die Aufnahme, und es spielt jeweils nur ein Medium.

Die Hörfassung nennt in ihrer Ansage eine Reclam-Ausgabe. Ihre Formulierungen und Figurennamen können von der PDF oder den Handschriften abweichen; der Quellentext wird nicht an die Aufnahme angepasst. Editorische Hinweise und nicht zuverlässig zugeordnete Absätze erhalten keine Zeitmarke. Die Audiozuordnung in der Montage erfolgt über die PDF-Szene, z. B. PDF 10 → Karte 18, PDF 23 → Karte 25. In der Handschriften-Leseansicht weist der Player auf die abweichende Textgrundlage hin; die mitlaufende Markierung gehört zur PDF-Lektüre.

Reproduktion: `python scripts/cut-scene-audio.py /path/to/audiobook.mp4` schneidet anhand von `scripts/woyzeck-audio-cuts.json`. `python scripts/align-scene-audio.py /path/to/whisper-full.json` baut die Absatz-Zeitmarken aus einem lokalen whisper.cpp-JSON mit Token-Zeitmarken (geprüfter Lauf: multilingual large-v3-turbo-q5_0, Sprache Deutsch, ohne Kontextübernahme, Beam/Best-of 5). Rohaufnahme, Sprachmodelle und maschinelles Transkript werden nicht im Repository gespeichert. Die Testdatei `scene-audio.test.mjs` prüft alle 27 MP4-Container, Faststart, die Szenen-/Kartenzuordnung und die Grenzen der Absatz-Zeitmarken.

Höransicht: Die Lektüre verwendet eine gemeinsame Steuerleiste oberhalb des scrollbaren Lesetexts. Leiste und Text haben getrennte Layoutbereiche; die Steuerung kann keinen Absatz überdecken. Die Szenenauswahl enthält die Szenen der aktuellen Station, im Text gibt es weiterhin Einstiegstasten und einzelne MP4-Downloads. Tempo, Mitführen und Hinweise liegen in einem aufklappbaren Optionsbereich. Die automatische Nachführung berücksichtigt nur die tatsächlichen Grenzen des Textfensters. Die gemeinsame Lese-/Audioansicht wechselt vollständig ins Popup und zurück; Wiedergabezeit, Tempo und Pausenstatus bleiben dabei erhalten.

Lösungsvorschläge und Sofortfeedback: Jede der acht Lektürestationen hat einen manuell aufklappbaren Lösungsweg mit Beobachtung, Deutungen zu beiden Leitfragen, Gegenprobe und nachgewiesenen PDF-Zitaten samt Szenen-/Seitenlinks. Die eigene Antwort wird dabei nicht verändert. Unter den drei Eingabefeldern erscheint nach kurzer Schreibpause eine lokale Rückmeldung. Der Quellencheck sucht direkt markierte Zitate im gesamten PDF-Text, unterstützt gekennzeichnete Auslassungen und prüft vorhandene Szenen-/Seitenangaben gegen die Fundstellen. Gross-/Kleinschreibung, Satzzeichen und editorische Klammern werden normalisiert; Zeilenangaben werden nicht automatisch geprüft. Eine eigene genaue Textbeobachtung bleibt als Beleg möglich.

Die Rückmeldung zur Deutung und Gegenprobe gibt stationsbezogene Prüfaufträge und Hinweise zu sprachlichen Begründungen. Sie bewertet keine freie literarische Interpretation als automatisch richtig oder falsch. Zwei konkrete, textlich überprüfbare Verkürzungen erhalten zusätzliche Hinweise: Andres als völlig angstfrei und Woyzecks Tod im Teich als ausdrücklich erzähltes Ereignis. «Alle drei Felder prüfen» ruft die Hinweise auch für leere Felder auf. Beispiele und Prüfhinweise werden nicht in die Lernantworten oder deren Portfolioexport übernommen. Beim Neuladen und nach Einlesen einer Sicherung sind Lösungsvorschläge geschlossen; gespeicherte eigene Antworten erhalten wieder ihr aktuelles Feedback. Alle Prüfungen laufen im Browser ohne Übertragung der Antworten.

Lernweg (15 Einheiten): Der Einstieg «Woyzeck to go» ist eine eigene Startseite. Danach folgen unmittelbar «Begleitete Lektüre», «Original entziffern», «Erste Montageprobe», «Fassung bauen» und «Der historische Woyzeck». Es schliessen die weiteren Biografie- und Vertiefungseinheiten an. Der gesamte Forschungsbereich mit Präparaten, Forschungsfilmen und Erbsendiät steht am Ende; dort bleibt auch der abschliessende SharePoint-Film. Menü, Nummerierung, Dokumentreihenfolge und Zurück-/Weiter-Links verwenden dieselbe Reihenfolge. Bestehende Kapitelanker und gespeicherte Antworten bleiben gültig; ohne Kapitelangabe öffnet die Plattform den Trailer.
