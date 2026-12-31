const LAENGSTER_SCHRITT = 0.1;

/**
 * Ruft `schritt` vor jedem Bild mit den vergangenen Sekunden auf. Gibt eine Funktion zum Anhalten zurück.
 * Nach einer Unterbrechung ist der Schritt gedeckelt, damit in der Abwesenheit keine Spielzeit vergeht.
 */
export function starteBildschleife(schritt: (sekunden: number) => void): () => void {
  let zuletzt = performance.now();
  let anfrage = requestAnimationFrame(function bild(jetzt) {
    const sekunden = Math.min(Math.max((jetzt - zuletzt) / 1000, 0), LAENGSTER_SCHRITT);
    zuletzt = jetzt;
    schritt(sekunden);
    anfrage = requestAnimationFrame(bild);
  });
  return () => cancelAnimationFrame(anfrage);
}
