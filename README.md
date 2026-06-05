# ZanoniApp — Ordine Materiali

Semplice web app per selezionare materiali, specificare quantità, urgenza e nome cantiere e inviarne il riepilogo via email.

Modalità di invio:
- Invio interno tramite server SMTP: l'app invia direttamente l'email usando l'endpoint `POST /send` (richiede Node.js e configurazione SMTP). Il pulsante principale "Invia" utilizza questo metodo.

Nota: il comportamento che apriva il client di posta (`mailto:`) è stato rimosso per garantire l'invio interno all'app.

Avvio server (opzionale):

1. Installa dipendenze:

```bash
npm install
```

2. Imposta variabili d'ambiente per SMTP e avvia:

```bash
set SMTP_HOST=smtp.example.com
set SMTP_PORT=587
set SMTP_USER=utente@example.com
set SMTP_PASS=segreta
set FROM="Nome" <utente@example.com>
npm start
```

Il server serve i file statici (index.html, main.js, styles.css) e un endpoint `POST /send` che accetta JSON:

```json
{ "to": "destinatario@example.com", "subject": "...", "body": "..." }
```

Note:
- Per un deploy reale, proteggi le credenziali SMTP e usa HTTPS.
- Puoi personalizzare il catalogo materiali modificando `main.js`.
