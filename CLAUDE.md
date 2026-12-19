# Homeboard

Dashboard für zu Hause: Wetter, ÖPNV, Fußball, Aufgaben, stündliches Briefing.
Spring Boot 4 / Java 21 im `backend/`, React 18 + Vite + TypeScript im
`frontend/`. Im Produktionsbetrieb liefert das Backend das gebaute Frontend aus
`resources/static` selbst aus — ein Prozess, ein Port.

Deployment-Ziel ist die Crostini-Linux-VM eines Chromebooks auf `aarch64`.
Images entstehen in GitHub Actions und liegen unter
`ghcr.io/timurbanczyk/homeboard`.

## Arbeitsweise

**Verständnisfragen sind keine Arbeitsaufträge.** Wenn ich frage, wie etwas
funktioniert, warum etwas so gelöst ist oder was ein Begriff bedeutet, dann
antworte — ändere keinen Code. Erst umsetzen, wenn ich es ausdrücklich sage.

**Kein Code auf Verdacht.** Keine Dateien anlegen, keine Abhängigkeiten
hinzufügen und keine Befehle ausführen, die über das Gefragte hinausgehen.

## Code

**Keine Kommentare.** Weder erklärende Zeilenkommentare noch Javadoc noch
Abschnittsüberschriften. Der Code soll für sich sprechen; was Erklärung braucht,
gehört in einen besseren Namen oder eine kleinere Methode.

**Konfiguration über `@ConfigurationProperties`**, nicht über `@Value`.
Pfade und Einstellungen liegen in `HomeboardProperties`.

**Keine Laufzeitdaten in `src/main/resources`.** Das Verzeichnis landet im Jar
und ist dort schreibgeschützt. Alles, was die Anwendung schreibt, gehört unter
`homeboard.data-dir`.

## Commits

Conventional Commits: `type(scope): beschreibung`.
Verwendete Typen: `feat`, `fix`, `refactor`, `build`, `chore`, `docs`, `test`.

**Keine `Co-Authored-By`-Zeile und kein Hinweis auf Claude** — weder in Commits
noch in Pull-Request-Beschreibungen.

Nur committen, wenn ich darum bitte. Nicht auf `master` committen, ohne dass ich
es sage.

## Befehle

```bash
cd backend && ./mvnw spring-boot:run      # Backend, Port 8080
cd frontend && npm run dev                # Frontend, Port 5173
cd backend && mvn -B test                 # Tests

docker build -t homeboard:dev .
docker run -p 8080:8080 -e TZ=Europe/Berlin -v "$PWD/data:/data" homeboard:dev
```

## Fallstricke

**Zeitzone.** Container laufen in UTC. `BriefingService` baut Dateinamen aus der
lokalen Stunde, findet die Dateien also nur, wenn `TZ` zur Zeitzone des
Erzeugers passt.

**Briefing-Dateien erzeugt diese Anwendung nicht.** Sie liest sie nur und löscht
stündlich die der Vorstunde.

**`TodoTaskService.getAllTodos` verschluckt Lesefehler** und gibt eine leere
Liste zurück. Ein Dateiproblem sieht dadurch aus wie „keine Aufgaben".
