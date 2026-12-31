# 0001 Browserspiel mit three.js und TypeScript

- Datum: 2026-12-31
- Status: gültig
- Entschieden von: architekt

## Kontext

Das Spiel läuft nur auf dem Handy (E-002) und soll dort ohne Rechner angespielt werden (E-001).
Gebaut wird es von Agenten auf einem Arbeitsplatz ohne Bildschirm, erreichbar sind nur npm, pip und GitHub.
Der Schwerpunkt liegt auf detaillierter Voxel-Grafik mit Spiegelungen und Glow.

## Entscheidung

Cozy Sushi ist eine Webseite im Hochformat. Sprache ist TypeScript, die 3D-Grafik zeichnet three.js (0.188.0) mit dem `WebGLRenderer` über WebGL 2.
Menüs und Anzeigen sind HTML und CSS über dem 3D-Bild. Alle Pakete werden mitgeliefert, zur Laufzeit gibt es keine fremden Server.

## Alternativen

- **Godot 4:** Hat eigene Textformate für Szenen und einen Export für Android und iOS. Für das Web bietet der Export laut Dokumentation nur
  den Compatibility-Renderer und nennt Schwächen in Safari. Eine App auf ein iPhone zu bringen, verlangt zusätzlich ein Entwicklerkonto.
  Das Programm selbst ist hier nicht über npm oder pip zu bekommen; ob es über GitHub geht, wurde nicht probiert.
- **three.js mit `WebGPURenderer`:** Die Zukunft von three.js, laut Handbuch aber noch experimentell. `Reflector`, `EffectComposer` und
  eigene GLSL-Shader laufen dort nicht. Ein Nutzer hat mit vielen Einzelobjekten etwa doppelte CPU-Last gemessen.
- **Babylon.js:** Fachlich gleichwertig und mit mehr Fertigteilen. three.js gewinnt, weil es kleiner ist und Agenten es besser kennen (Einschätzung, nicht gemessen).
- **Native App (Swift, Kotlin, Unity):** Kein Bauen und Testen auf diesem Arbeitsplatz, Verteilung nur über Stores oder Testprogramme.

## Folgen

- Einfacher: Jeder Build ist ein Link. Testen und Rendern laufen in Chrome ohne Bildschirm (Beleg: `belege/0001-start-hochformat.png`).
- Schwieriger: Eine Webseite holt weniger aus dem Handy heraus als eine native App. Vibration und Drehsperre hängen vom Browser ab.
- Der `WebGLRenderer` bekommt laut Handbuch keine größeren neuen Funktionen mehr. Ein Wechsel träfe nur `game/src/grafik/`.
- Überholt wäre die Entscheidung, wenn die Nahansicht auf dem Handy des Stakeholders trotz der Sparmaßnahmen aus 0002 ruckelt
  oder das Spiel in einen App-Store soll. Für den Store wäre zuerst eine Hülle um die Webseite zu prüfen.

## Quellen

- https://threejs.org/manual/pages/webgpurenderer
- https://discourse.threejs.org/t/webgpurenderer-2x-slower-cpu-and-5-10x-slower-first-frame-than-webglrenderer-on-many-mesh-scenes-r183-same-on-both-backends/91904
- https://docs.godotengine.org/fr/4.5/_sources/tutorials/export/exporting_for_web.rst.txt
