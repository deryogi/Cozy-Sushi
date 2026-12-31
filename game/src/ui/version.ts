/** Kleine Versionsangabe, damit beim Anspielen klar ist, welcher Build läuft. */
export function zeigeVersion(ziel: HTMLElement, version: string): void {
  const angabe = document.createElement('div');
  angabe.className = 'version';
  angabe.textContent = `v${version}`;
  ziel.append(angabe);
}
