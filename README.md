# VWL Trainer

Ein webbasiertes Lernprojekt fuer den VWL-Unterricht mit interaktiven Trainern, Quizfragen und einer spaeteren Klausurgenerator-Funktion.

## Ziel

Das Projekt soll Schuelerinnen und Schueler beim Ueben zentraler VWL-Grundlagen unterstuetzen. Die vorhandenen Module decken bereits Begriffe, Marktmodell-Rechnungen, Preis-Mengen-Diagramme und Kurvenverschiebungen ab. Perspektivisch sollen daraus auch Klausuren mit Aufgaben, Loesungen und Erwartungshorizont erzeugt werden.

## Vorhandene Module

- `wiso-lern-app`: Leittexte, Karteikarten, Quiz und Mini-Uebungen zu Grundbegriffen wie Beduerfnis, Bedarf, Nachfrage, Markt, Gueterarten, vollkommenem Markt, Minimal-/Maximalprinzip und Produktionsfaktoren.
- `marktmodell-trainer`: Rechentrainer fuer lineare Angebots- und Nachfragefunktionen mit Gleichgewicht, Renten, Wohlfahrt, Saettigungsmenge und Ueberschuessen.
- `preis-mengen-quiz-app`: Multiple-Choice-Quiz zum Preis-Mengen-Diagramm mit Begriffen, Rechenfragen, Pruefungsmodus und visueller Diagrammhilfe.
- `vwl-kurventrainer`: Interaktiver Trainer fuer Angebots- und Nachfrageverschiebungen mit Drag-Steuerung und Erklaerungen.

## Lokal starten

Die meisten Module laufen direkt im Browser:

1. `index.html` im Wurzelordner oeffnen.
2. Ein Modul auswaehlen.

Alternativ koennen die einzelnen `index.html`-Dateien in den Modulordnern direkt geoeffnet werden.

## GitHub Pages

Dieses Projekt ist als statische Website vorbereitet. Fuer GitHub Pages reicht grundsaetzlich:

1. Repository auf GitHub erstellen.
2. Dateien hochladen oder per Git pushen.
3. In den Repository-Einstellungen GitHub Pages fuer den Hauptbranch aktivieren.
4. Als Startdatei wird die `index.html` im Wurzelordner verwendet.

## Naechste Entwicklungsschritte

- Zeichensatz/Umlaute in allen Dateien bereinigen.
- Gemeinsame Datenstruktur fuer Themen, Fragen, Aufgaben und Loesungen anlegen.
- Module in eine einheitliche Trainer-Oberflaeche zusammenfuehren.
- Klausurgenerator fuer Aufgabentypen, Punkte, Loesungen und Erwartungshorizonte entwickeln.
- Exportfunktionen fuer PDF oder druckbare HTML-Klausuren ergaenzen.
