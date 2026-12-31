# 0005 Builds kommen über GitHub Pages aufs Handy

- Datum: 2026-12-31
- Status: gültig, vom Stakeholder freigegeben (E-005). **Der Build liegt bereit, GitHub Pages muss der Stakeholder noch einschalten.**
- Entschieden von: architekt

## Stand am 2026-12-31

- Erledigt: Version 0.0.0 liegt auf dem Zweig `gh-pages`. Der erste Push ging ohne Ausweichlösung durch.
- Offen: Schritt 2 und 3 unten. Das kann nur der Stakeholder, die GitHub-Schnittstelle für diese Einstellung ist von diesem Arbeitsplatz aus gesperrt (HTTP 403).
- Die Seite hat das Team noch nicht gesehen, auch nicht auf einem Handy.
- Git-Tags lassen sich von hier nicht übertragen (HTTP 403). Maßgeblich ist die Commit-Kennung in `CHANGELOG.md`.

## Kontext

Der Stakeholder will jeden Build am Handy anspielen, ohne Rechner. Das Repo ist öffentlich.
Manche Sitzungen dürfen keine Dateien unter `.github/workflows/` pushen, und die Ergebnisse von GitHub Actions sind von diesem Arbeitsplatz aus nicht abrufbar.

## Entscheidung

Der fertige Build liegt auf dem eigenen Zweig `gh-pages`, GitHub Pages zeigt ihn unter einer festen Adresse.
Voraussichtlich ist das `https://deryogi.github.io/Cozy-Sushi/`. Maßgeblich ist die Adresse, die GitHub unter „Pages" anzeigt.
Der Zweig enthält nur Build-Dateien und wird nie mit `main` zusammengeführt. Eine Workflow-Datei ist nicht nötig.

### Was der Stakeholder einmalig tut

1. Zustimmen, dass das Spiel unter einer öffentlichen Adresse steht. Wer sie kennt, kann mitspielen. **Erledigt (E-005).**
2. Im Handy-Browser das Repo auf github.com öffnen: **Settings → Pages → „Deploy from a branch"**, Zweig **gh-pages**, Ordner **/ (root)**, **Save**.
3. Die Adresse öffnen und über das Teilen-Menü oder das Browser-Menü **zum Home-Bildschirm** hinzufügen. Danach immer über dieses Symbol starten.

Schritt 3 ist auf dem iPhone wichtig: Safari löscht gespeicherte Daten von Webseiten, die sieben Tage lang nicht benutzt wurden.
Seiten auf dem Home-Bildschirm nimmt WebKit davon aus. Der Spielstand im Browser und der unter dem Symbol sind getrennt.

### Was build-release bei jeder Version tut

Im Wurzelordner des Repos, nachdem die Version in `game/package.json` und `game/package-lock.json` hochgezählt ist:

```
npm --prefix game ci
npm --prefix game run pruefen
SEITE="$(mktemp -d)/seite"

git fetch origin gh-pages
git worktree add -B gh-pages "$SEITE" FETCH_HEAD
git -C "$SEITE" rm -rqf .

cp -r game/dist/. "$SEITE"
git -C "$SEITE" add -A
git -C "$SEITE" commit -m "Version <Version>"
git -C "$SEITE" push origin gh-pages
git worktree remove "$SEITE"
```

`FETCH_HEAD` statt `origin/gh-pages` ist Absicht: Klone, die nur `main` holen, kennen `origin/gh-pages` nicht, und der Befehl bricht ab.
Der Zweig wurde einmalig mit `git worktree add --orphan -b gh-pages` angelegt. Das ist nicht noch einmal nötig.

Schlägt `pruefen` fehl, wird nicht veröffentlicht. Zurück zu einer alten Version geht es mit `git revert` auf dem Zweig `gh-pages`.
Im Spiel steht unten rechts die Version. Zeigt das Handy noch die alte, einige Minuten warten und neu öffnen.

### Ausweichlösungen

1. **Der Zweig `gh-pages` darf nicht gepusht werden:** Eine Workflow-Datei `.github/workflows/veroeffentlichen.yml` baut bei jedem Push auf `main`.
   Schritte: `actions/checkout`, Node 22, `npm --prefix game ci`, `npm --prefix game run pruefen`, `actions/configure-pages`,
   `actions/upload-pages-artifact` mit `path: game/dist`, dann in einem zweiten Job mit `needs` und Umgebung `github-pages` `actions/deploy-pages`.
   Rechte des zweiten Jobs: `pages: write` und `id-token: write`. Der Stakeholder wählt unter Settings → Pages dann „GitHub Actions".
   Darf die Sitzung auch das nicht pushen, legt der Stakeholder die Datei einmal am Handy an: im Repo „Add file → Create new file", Inhalt einfügen, „Commit".
2. **Der Stakeholder will keine öffentliche Adresse:** Dann braucht es einen anderen Anbieter mit Zugangsschutz oder eine private Seite. Das wäre eine neue Entscheidung.

## Alternativen

- **GitHub Actions als Hauptweg:** Vergisst nie einen Build. Agenten hier könnten aber nicht sehen, ob er gelungen ist, und die Datei ist womöglich gesperrt.
- **Build im Ordner `/docs` auf `main`:** Kollidiert mit den Projektdokumenten und legt Build-Ergebnisse in den Hauptzweig.
- **Eine Datei im Chat:** Funktioniert je nach Handy nicht zuverlässig, und der Spielstand ginge bei jeder Version verloren.
- **TestFlight oder APK:** Braucht Entwicklerkonto, native Hülle und mehr Schritte je Build.

## Folgen

- Eine feste Adresse, ein Symbol auf dem Handy, immer die neueste Version.
- Alle Pages-Seiten des Kontos `deryogi` teilen sich einen Browserspeicher. Jeder Eintrag beginnt deshalb mit `cozy-sushi/`.
- Im Build dürfen keine Geheimnisse stehen.
- Geprüft: das erste Hochladen zu GitHub. Das Holen über `FETCH_HEAD` nur gegen ein örtliches Test-Repo, die zweite Version bei GitHub steht noch aus.
  Nicht geprüft: die Pages-Einstellung und die Seite auf einem Handy.

## Quellen

- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- https://webkit.org/tracking-prevention/
