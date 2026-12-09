# Finanzplaner – eigene App mit OneDrive-Abgleich

Mit dieser Version läuft der Finanzplaner unabhängig von Claude als eigene Web-App, die du auf Handy und Desktop wie eine normale App installieren kannst. Deine Daten werden in einer **verschlüsselten Datei in deinem OneDrive** abgelegt (Ordner `Apps/Finanzplaner`) und automatisch zwischen deinen Geräten abgeglichen.

**So funktioniert es:**

```
Handy  ─┐                                   ┌─ Desktop
        │  verschlüsselt mit deinem Passwort│
        └──►  OneDrive/Apps/Finanzplaner  ◄─┘
              finanzplaner-daten.json
```

- **Die App-Dateien** liegen kostenlos bei GitHub Pages. Sie enthalten keine Daten.
- **Deine Daten** werden auf dem Gerät mit AES-256 verschlüsselt, bevor sie in dein OneDrive gelangen. Weder Microsoft noch GitHub können sie lesen.
- Einen eigenen Server brauchst du nicht. Die App spricht direkt mit Microsoft.

Plane etwa 30 Minuten für die Einrichtung ein. Du machst sie nur einmal.

---

## Schritt 1: App auf GitHub Pages veröffentlichen (ca. 10 Min.)

1. Lege ein kostenloses Konto auf <https://github.com> an, falls du noch keins hast.
2. Klicke oben rechts auf **+ → New repository**.
   - Repository name: `finanzplaner`
   - Wähle **Public**. Für kostenloses GitHub Pages ist das nötig. Öffentlich ist nur der Programmcode, nicht deine Daten.
   - Klicke auf **Create repository**.
3. Klicke auf **uploading an existing file**. Ziehe **alle Dateien und den Ordner `icons`** aus diesem Paket hinein und klicke auf **Commit changes**.
4. Öffne im Repository **Settings → Pages**.
   - Unter *Branch* wählst du `main` und `/ (root)` und klickst auf **Save**.
5. Nach 1–2 Minuten erscheint dort deine Adresse, zum Beispiel
   `https://DEIN-NAME.github.io/finanzplaner/`
   **Notiere sie genau, mit dem Schrägstrich am Ende.** Du brauchst sie in Schritt 2.

## Schritt 2: App bei Microsoft registrieren (ca. 15 Min.)

Die Registrierung erlaubt der App, in deinem OneDrive **nur ihren eigenen Ordner** zu nutzen. Auf deine anderen Dateien hat sie keinen Zugriff.

> **Hinweis:** Microsoft erlaubt seit 2024 keine neuen App-Registrierungen mehr, die nur an ein privates Konto gebunden sind. Du brauchst deshalb ein kostenloses **Azure-Konto**. Es legt automatisch ein „Verzeichnis“ an, in dem die App-Registrierung liegt. Die Registrierung selbst kostet nichts. Microsoft kann beim Anlegen des Azure-Kontos eine Kreditkarte oder Telefonnummer zur Identitätsprüfung verlangen.
>
> Nutze dafür dein **privates** Microsoft-Konto, also dasselbe wie für dein privates OneDrive. Nimm nicht dein Arbeitskonto.

1. Öffne <https://portal.azure.com> und melde dich mit deinem privaten Microsoft-Konto an. Falls du noch kein Azure-Konto hast, folge dem Angebot **„Kostenlos starten“**.
2. Suche oben nach **„App-Registrierungen“** und öffne sie. Klicke auf **+ Neue Registrierung**.
   - **Name:** `Finanzplaner`
   - **Unterstützte Kontotypen:** *Konten in einem beliebigen Organisationsverzeichnis und persönliche Microsoft-Konten*. Wird *Nur persönliche Microsoft-Konten* angeboten, geht das ebenfalls.
   - **Umleitungs-URI:** Wähle als Plattform **Single-Page-Webanwendung (SPA)** und trage deine Adresse aus Schritt 1 ein, zum Beispiel `https://DEIN-NAME.github.io/finanzplaner/`
   - Klicke auf **Registrieren**.
3. Auf der Übersichtsseite steht die **Anwendungs-ID (Client-ID)**, zum Beispiel `1a2b3c4d-…`. Kopiere sie.
4. Optional, aber empfohlen: Gehe auf **API-Berechtigungen → Berechtigung hinzufügen → Microsoft Graph → Delegierte Berechtigungen** und setze Häkchen bei `Files.ReadWrite.AppFolder` und `offline_access`. Klicke dann auf **Berechtigungen hinzufügen**.

## Schritt 3: Client-ID eintragen (1 Min.)

1. Öffne im GitHub-Repository die Datei **`config.js`** und klicke auf das **Stift-Symbol** (Edit).
2. Trage die Client-ID zwischen die Anführungszeichen ein:
   ```js
   clientId: '1a2b3c4d-....',
   ```
3. Klicke auf **Commit changes**. Nach 1–2 Minuten ist die Änderung online.

## Schritt 4: Deine bisherigen Daten mitnehmen

Falls du die App schon in Claude benutzt hast:

1. Öffne die Claude-Version, gehe auf **Mehr → Backup exportieren** und speichere die Datei, zum Beispiel in OneDrive.
2. Öffne die neue App am **Desktop** unter deiner GitHub-Adresse.
3. Klicke auf **„Mit OneDrive verbinden“** und melde dich mit deinem privaten Microsoft-Konto an. Beim ersten Mal fragt Microsoft, ob „Finanzplaner“ auf seinen App-Ordner zugreifen darf. Bestätige mit **Ja**.
4. Lege ein Passwort fest, wähle **„Backup wiederherstellen“** und dann die Backup-Datei. Gib das Passwort ein, mit dem das Backup erstellt wurde.

Ohne Backup wählst du **„Neu starten“** und stellst deine Kategorien zusammen, oder du nimmst **„Aus Excel übernehmen“**.

## Schritt 5: App auf Handy und Desktop installieren

- **iPhone:** Öffne die Adresse in **Safari**, tippe auf **Teilen → „Zum Home-Bildschirm“**. Öffne die App und tippe auf **„Mit OneDrive verbinden“**. Danach fragt die App nach deinem Passwort und lädt deine Daten.
- **Android:** Öffne die Adresse in Chrome und wähle im Menü **„App installieren“**.
- **Desktop (Chrome/Edge):** Klicke in der Adressleiste auf das **Installieren-Symbol**.

Ab dann gleicht die App automatisch ab: nach jeder Änderung, beim Öffnen und alle 45 Sekunden, solange sie offen ist. Über **Mehr → OneDrive → Abgleichen** stößt du den Abgleich von Hand an.

---

## Sicherheit auf einen Blick

| Was | Wo | Wer kann es lesen |
|---|---|---|
| Programmcode | GitHub (öffentlich) | alle, enthält aber keine Daten |
| Deine Finanzdaten | OneDrive/Apps/Finanzplaner, **verschlüsselt** | nur du, mit deinem Passwort |
| Arbeitskopie | im Browser deines Geräts, **verschlüsselt** | nur du, mit deinem Passwort |
| OneDrive-Anmeldung | im Browser deines Geräts | gilt nur für den App-Ordner |

- **Verschlüsselung:** AES-256-GCM. Der Schlüssel wird mit PBKDF2 (600.000 Runden) aus deinem Passwort abgeleitet und verlässt nie dein Gerät.
- **Passwort vergessen = Daten weg.** Das ist der Preis dafür, dass niemand sonst sie lesen kann. Notiere das Passwort sicher, zum Beispiel in einem Passwort-Manager.
- Die App sperrt sich nach Inaktivität (einstellbar unter **Mehr**).
- Der **CSV-Export** ist als einziger Export unverschlüsselt. Lege die CSV-Datei nicht in geteilten Ordnern ab.

## Häufige Probleme

- **Fehler `AADSTS50011` (redirect URI mismatch):** Die Umleitungs-URI in Azure stimmt nicht genau mit der Adresse überein. Achte auf `https`, Groß- und Kleinschreibung und den **Schrägstrich am Ende**. Die Plattform muss **SPA** sein, nicht „Web“.
- **Fehler `unauthorized_client` oder „Konto wird nicht unterstützt“:** Unter *Authentifizierung → Unterstützte Kontotypen* müssen persönliche Microsoft-Konten erlaubt sein.
- **Microsoft-Anmeldeseite blitzt kurz auf:** Microsoft erlaubt Browser-Apps eine Anmeldung von höchstens 24 Stunden. Danach erneuert die App sie automatisch beim Öffnen. Meist musst du dafür nichts tun.
- **Handy zeigt „Neu einrichten“, obwohl der Desktop schon Daten hat:** Tippe zuerst auf **„Mit OneDrive verbinden“**, erst dann auf „Weiter“. Hast du schon getrennt eingerichtet, erscheint oben in der App der Knopf **„Daten laden“**.
- **Änderungen am Code:** Lade die geänderte `index.html` wieder ins Repository hoch. Die App holt sich die neue Version beim nächsten Öffnen.

## Dateien in diesem Paket

| Datei | Zweck |
|---|---|
| `index.html` | die komplette App |
| `config.js` | deine Client-ID (Schritt 3) |
| `manifest.webmanifest` | macht die App installierbar |
| `sw.js` | Offline-Cache für die App-Dateien, nicht für deine Daten |
| `icons/` | App-Symbole |
