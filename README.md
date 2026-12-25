# Fabs Winterisland

Mehrseitige Website zur Fortnite-Party-Royale-Insel Fabs Winterisland.

## Lokal ansehen

Die Dateien können direkt mit `index.html` geöffnet werden. Für den optionalen Express-Endpunkt aus `server.js` kannst du `npm install` und anschließend `npm start` ausführen.

## Veröffentlichung mit IONOS Deploy Now

Die Website selbst ist statisch: Startseite, Insel, Galerie, Community, Schneeeffekt und Discord-Link laufen im Browser. IONOS Deploy Now kann daher als statisches Projekt verwendet werden. Der optionale Node-Server wird von Deploy Now nicht ausgeführt und wird von den Seiten nicht benötigt.

1. Dieses Projekt in ein GitHub-Repository hochladen.
2. In IONOS Deploy Now ein statisches Projekt anlegen und das GitHub-Repository verbinden.
3. Als Projekt- bzw. Veröffentlichungsordner den Repository-Stamm verwenden, in dem `index.html` liegt. Es ist kein Build-Schritt nötig.
4. Im Deploy-Now-Projekt die IONOS-Domain als Produktionsdomain auswählen. Deploy Now richtet HTTPS/SSL automatisch ein.

IONOS-Anleitungen:
- [Deploy Now: statische Projekte](https://docs.ionos.space/docs/deploy-static-sites/)
- [Domain und SSL in Deploy Now](https://docs.ionos.space/docs/domain-tls/)
