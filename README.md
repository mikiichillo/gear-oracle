# ⚙️ Gear Oracle — Smart Bike Maintenance & Setup MVP

> **Manutenzione predittiva e gestione setup 1-tap per ciclisti MTB ed Enduro.**  
> Progetto sviluppato per il corso *Innovation and Business in ICT* (Università di Trento, A.A. 2026/2027).
> ⚠️ **Nota importante:** Questo repository contiene un **prototipo interattivo (MVP)** a scopo di validazione, non il prodotto finale. L'applicazione non è ancora collegata alle API reali di Strava/Garmin e non ha un database cloud: tutte le uscite, i calcoli di usura e le impostazioni sono simulati localmente nel browser.


---

## 📖 Cos'è Gear Oracle?

I ciclisti regolari (in particolare nelle discipline **MTB, Enduro, Trail e Downhill**) affrontano costi ricorrenti e guasti evitabili perché l'usura dei componenti non dipende solo dai chilometri percorsi, ma da **dislivello negativo, fango, meteo e stile di guida**. Oggi queste informazioni sono frammentate tra memoria, note sparse sul telefono, chat private e fogli Excel.

**Gear Oracle** risolve questo problema sincronizzando automaticamente le attività da **Strava / Garmin Connect** e offrendo due strumenti chiave a zero attrito:
1. **Usura Componenti Pesata:** stima lo stato reale di forcelle, ammortizzatori, trasmissione e pastiglie freno incrociando ore effettive, dislivello e condizioni meteo.
2. **Cruscotto Setup 1-Tap:** permette di salvare e richiamare con un tocco pressioni tubeless e click delle sospensioni in base al terreno (*Asciutto / Bike Park* vs *Bagnato / Fango*).

---

## 🎯 Obiettivo dell'MVP (Validation Experiment)

Questo prototipo non è il prodotto finale, ma un **Minimum Viable Product interattivo** costruito per validare due ipotesi critiche emerse durante la fase di *Customer Discovery*:
* **Usabilità e zero attrito (Friction Test):** verificare che i rider riescano a registrare una manutenzione o cambiare assetto in pochi secondi, superando il limite delle app esistenti che vengono abbandonate perché troppo macchinose.
* **Segnale reale di impegno (Time & Willingness to Pay):** misurare quanti ciclisti, dopo aver provato l'interfaccia, lasciano il proprio contatto/profilo Strava per attivare il monitoraggio reale della propria bici e manifestano interesse per il piano Pro.

---

## ✨ Funzionalità del Prototipo

* **⚡ Simula Uscita Strava:** *simula* l'importazione di una nuova uscita (Paganella, Monte Bondone, Val di Sole) con condizioni diverse di fango e terreno, aggiornando dinamicamente le barre di usura dei componenti (senza connessione reale ad account Strava).
* **🔧 Usura Smart & 1-Tap Reset:** mostra la percentuale di usura di ogni componente, i fattori che l'hanno causata (es. fango/discesa) e permette di azzerare il contatore con un click dopo la manutenzione.
* **🎛️ Setup 1-Tap:** tre preset (*Asciutto/Park*, *Bagnato/Fango*, *Gara Enduro*) con pressione gomme e click di sospensioni modificabili al volo.
* **📋 Attiva Bici & Log Segnali:** form finale per raccogliere le pre-iscrizioni dei tester, con un pannello "Modalità Team UniTN" in fondo alla pagina per copiare i dati raccolti.

---

## 🛠️ Stack

React 19 · Vite · Tailwind CSS 4 · lucide-react

---

## 🚀 Come avviare il prototipo

### Opzione 1 — Demo online (nessuna installazione)
👉 **https://INSERISCI-QUI-IL-LINK.vercel.app**
Funziona da smartphone e da desktop.

### Opzione 2 — In locale
Serve [Node.js](https://nodejs.org) (versione LTS).

```bash
git clone https://github.com/TUO-USERNAME/gear-oracle.git
cd gear-oracle
npm install
npm run dev
```

Apri poi **http://localhost:5173**.
*(Consigliato)* Da desktop, apri gli strumenti per sviluppatori (`F12`) e attiva la vista **Mobile** per testarlo come su smartphone.

> ℹ️ I dati inseriti nel form restano solo nel browser e si azzerano ricaricando la pagina.
