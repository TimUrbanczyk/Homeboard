# Homeboard

Ein Dashboard für zu Hause: Wetter, ÖPNV-Abfahrten, Fußballergebnisse, Aufgaben
und ein stündliches Briefing auf einer Seite.

| Verzeichnis | Inhalt |
|---|---|
| `backend/` | Spring Boot 4 (Maven, Java 21) |
| `frontend/` | React 18 + Vite + TypeScript |

Im Produktionsbetrieb liefert das Backend das gebaute Frontend selbst aus — ein
Prozess, ein Port, kein Reverse Proxy.

## Entwicklung

```bash
# Backend, Port 8080
cd backend && ./mvnw spring-boot:run

# Frontend, Port 5173 (proxyt /api, /todo, /stop, /soccermatch, /briefing nach :8080)
cd frontend && npm install && npm run dev
```

Das Dashboard läuft dann auf <http://localhost:5173>.

## API

| Methode | Pfad | Beschreibung |
|---|---|---|
| `GET` | `/api/weather` | Vorhersage über Open-Meteo |
| `GET` | `/stop` | Nächste Abfahrten über die VRR-EFA-Schnittstelle |
| `GET` | `/soccermatch/{name}/last` | Letztes Spiel einer Mannschaft (OpenLigaDB) |
| `GET` | `/soccermatch/{name}/overview` | Saisonübersicht einer Mannschaft |
| `GET` | `/briefing` | Briefing der aktuellen Stunde |
| `GET` | `/todo` | Alle Aufgaben |
| `POST` | `/todo` | Aufgabe anlegen, ID vergibt der Server |
| `DELETE` | `/todo/{id}` | Aufgabe löschen |

Swagger UI unter `/swagger-ui.html`, OpenAPI-Dokument unter `/v3/api-docs`.

Externe Dienste: [Open-Meteo](https://open-meteo.com),
[OpenLigaDB](https://www.openligadb.de), [VRR EFA](https://efa.vrr.de). Alle drei
ohne Schlüssel, das Projekt braucht keine Zugangsdaten.

## Laufzeitdaten

Aufgaben und Briefings liegen außerhalb des Artefakts in einem
Datenverzeichnis. Es wird beim Start angelegt, falls es fehlt.

```
homeboard.data-dir=./data     # application.properties, Default
HOMEBOARD_DATA_DIR=/data      # überschreibt den Default, z. B. im Container
```

```
<data-dir>/
├── TodoTasks.json
└── Briefing/
    └── Briefing-<JJJJ-MM-TT>-<Stunde>.json
```

Briefing-Dateien werden nicht von dieser Anwendung erzeugt, sondern nur gelesen
und stündlich aufgeräumt. Der Dateiname richtet sich nach der lokalen Zeit des
Prozesses — läuft die Anwendung in einem Container, muss dessen Zeitzone zur
Zeitzone des Erzeugers passen (`TZ=Europe/Berlin`).

## Container

```bash
docker build -t homeboard:dev .
docker run -p 8080:8080 -e TZ=Europe/Berlin -v "$PWD/data:/data" homeboard:dev
```

Der Build läuft in drei Stufen: npm baut das Frontend, Maven packt es als
statische Ressourcen ins Jar, das Laufzeit-Image enthält nur noch JRE und Jar.
Es läuft als uid 1000, damit ein Bind-Mount auf `/data` ohne `chown`
beschreibbar ist.

Fertige Images: `ghcr.io/timurbanczyk/homeboard`.

## Deployment

Ziel ist die Linux-VM (Crostini) eines Chromebooks auf `aarch64`. GitHub Actions
baut bei jedem Push auf `master` das Image auf einem nativen ARM-Runner und
pusht es nach GHCR; in der VM holt ein Skript die neue Version.

Zwei Eigenheiten der Plattform: Die VM wird angehalten, sobald das Gerät
schläft, taugt also nicht als Dauerserver. Und Ports sind zunächst nur unter
`localhost` erreichbar — für Zugriff aus dem WLAN muss der Port unter
*Einstellungen → Erweitert → Entwickler → Linux-Entwicklungsumgebung →
Portweiterleitung* freigegeben werden.
