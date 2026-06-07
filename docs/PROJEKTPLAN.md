# Projektplan: VWL Trainer und Klausurgenerator

## 1. Projektziel

Aus den vorhandenen Einzeltrainern soll ein gemeinsames VWL-Lernprojekt entstehen. Das Projekt soll zuerst als Trainer auf GitHub Pages nutzbar sein und spaeter Klausuren erzeugen koennen.

## 2. Bestand

| Modul | Inhalt | Staerke |
| --- | --- | --- |
| `wiso-lern-app` | Grundbegriffe, Leittexte, Karteikarten, Quiz, Uebungen | Breite fachliche Basis |
| `marktmodell-trainer` | Lineare Marktmodelle, Gleichgewicht, Renten, Wohlfahrt | Rechenaufgaben mit Musterwegen |
| `preis-mengen-quiz-app` | Diagrammbegriffe, Multiple Choice, Pruefungsmodus | Viele Fragen mit Feedback |
| `vwl-kurventrainer` | Nachfrage-/Angebotsverschiebungen | Interaktive Transferaufgaben |

## 3. Erste GitHub-Version

Die erste Version sollte als statische Website funktionieren:

- Startseite im Wurzelordner
- Links zu allen vier Modulen
- README fuer GitHub
- Projektplan in `docs/`
- keine externen Abhaengigkeiten

## 4. Konsolidierung

Als naechster Entwicklungsschritt sollten die Daten aus den einzelnen Apps herausgeloest werden:

- `data/topics.js` fuer Lerntexte und Begriffe
- `data/quiz.js` fuer Multiple-Choice-Fragen
- `data/marketTasks.js` fuer Rechenaufgaben
- `data/curveTasks.js` fuer Kurvenverschiebungen

Dadurch koennen Trainer und Klausurgenerator auf dieselben Inhalte zugreifen.

## 5. Klausurgenerator

Der Klausurgenerator sollte Aufgaben nach Kriterien zusammenstellen:

- Thema
- Aufgabentyp
- Schwierigkeit
- Punkte
- Bearbeitungszeit
- mit oder ohne Hilfen

Moegliche Aufgabentypen:

- Begriffsdefinition
- Multiple Choice
- Zuordnung
- Rechenaufgabe zum Marktgleichgewicht
- Diagramm beschriften
- Kurvenverschiebung begruenden
- Transferaufgabe mit kurzer Stellungnahme

## 6. Ausgabeformate

Fuer den Unterricht sind diese Formate sinnvoll:

- Schuelerfassung ohne Loesungen
- Lehrerfassung mit Loesungen
- Erwartungshorizont mit Punkten
- Druckansicht als HTML
- spaeter PDF-Export

## 7. Qualitaetssicherung

Vor einer oeffentlichen Version sollten folgende Punkte geprueft werden:

- Umlaute und Zeichensatz in allen Dateien
- fachliche Begriffe einheitlich
- Loesungen rechnerisch korrekt
- mobile Darstellung
- Bedienbarkeit mit Tastatur
- klare Trennung von Daten, Logik und Darstellung

