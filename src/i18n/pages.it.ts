import { demosIt } from "./demos.it";
import type { pagesEn } from "./pages.en";

export const pagesIt: typeof pagesEn = {
  items: {
    automation: {
      meta: {
        title: "Automazione dei processi aziendali — Alessandro Palazzesi",
        description:
          "Automazioni che collegano i software che la tua azienda usa già: documenti, fatture, CRM, ERP, preventivi e report. Progettate e realizzate da un ingegnere senior.",
      },
      kicker: "Automazione dei processi",
      title: ["Meno lavoro", "manuale"],
      body: "Analizzo i processi della tua azienda e realizzo automazioni che collegano i software che già utilizzi, riducendo operazioni manuali, errori e tempi di gestione.",
      cta: "Scopri cosa puoi automatizzare",
      signals: {
        title: ["Fa per te se"],
        items: [
          "Ogni giorno qualcuno copia dati da un programma all'altro.",
          "Preventivi, report o solleciti partono in ritardo perché si fanno a mano.",
          "CRM, ERP ed e-commerce raccontano ognuno una storia diversa.",
        ],
      },
      offer: {
        title: ["Cosa posso", "automatizzare"],
        items: [
          { name: "Documenti e fatture", desc: "Vengono letti, controllati e archiviati al posto giusto. Le anomalie passano a una persona." },
          { name: "CRM, ERP ed e-commerce", desc: "I sistemi si scambiano i dati da soli, senza esportazioni e reimportazioni." },
          { name: "Email, preventivi e report", desc: "Preparati dai tuoi dati e dai tuoi modelli, pronti da inviare o da approvare." },
          { name: "Dati sincronizzati", desc: "Una modifica aggiorna tutte le applicazioni che ne hanno bisogno, e ogni passaggio resta tracciato." },
        ],
      },
    },
    agents: {
      meta: {
        title: "Agenti AI aziendali — Alessandro Palazzesi",
        description:
          "Agenti AI che conoscono i documenti della tua azienda, usano i tuoi strumenti e seguono le regole che definiamo insieme. Clienti, vendite, documenti e conoscenza interna.",
      },
      kicker: "Agenti AI aziendali",
      title: ["Il tuo team", "digitale"],
      body: "Agenti AI che conoscono i documenti della tua azienda, utilizzano i tuoi strumenti ed eseguono attività operative secondo le regole che definiamo insieme. Affiancano le persone: le decisioni restano a te.",
      cta: "Parliamo del tuo agente",
      signals: {
        title: ["Fa per te se"],
        items: [
          "Il tuo team risponde sempre alle stesse domande.",
          "Le richieste arrivano fuori orario e aspettano il giorno dopo.",
          "La risposta è in un documento, ma nessuno ricorda quale.",
        ],
      },
      offer: {
        title: ["Come costruisco", "un agente"],
        items: [
          { name: "Conosce i tuoi documenti", desc: "Risponde a partire dalle tue fonti e mostra da dove arriva la risposta." },
          { name: "Usa i tuoi strumenti", desc: "CRM, calendario, email, gestionale: lavora dove lavora già il tuo team." },
          { name: "Segue le tue regole", desc: "Decidiamo insieme cosa fa da solo e cosa richiede l'approvazione di una persona." },
          { name: "Si può misurare", desc: "Risposte e azioni sono tracciate, così la qualità si controlla e migliora nel tempo." },
        ],
      },
    },
    platforms: {
      meta: {
        title: "Sviluppo piattaforme web su misura — Alessandro Palazzesi",
        description:
          "Gestionali, piattaforme SaaS, portali clienti e dashboard costruiti intorno ai tuoi processi, dalla prima idea alla produzione e oltre.",
      },
      kicker: "Piattaforme web su misura",
      title: ["Il software", "che si adatta", "all'azienda"],
      body: "Progetto e sviluppo piattaforme digitali costruite intorno ai tuoi processi, dalla prima idea fino al rilascio in produzione e alla successiva evoluzione.",
      cta: "Raccontami la tua piattaforma",
      signals: {
        title: ["Fa per te se"],
        items: [
          "L'azienda gira su fogli Excel che capisce una persona sola.",
          "Il software che usi ti obbliga a lavorare a modo suo.",
          "Hai un'idea di prodotto e ti serve chi la porti in produzione.",
        ],
      },
      offer: {
        title: ["Cosa posso", "costruire"],
        items: [
          { name: "Gestionali personalizzati", desc: "Ordini, commesse, persone, magazzino: un posto solo, con i passaggi che la tua azienda segue davvero." },
          { name: "Piattaforme SaaS", desc: "Il tuo prodotto online, con account, ruoli e un'architettura che può crescere." },
          { name: "Portali clienti", desc: "Aree riservate dove i clienti trovano da soli documenti, richieste e avanzamento." },
          { name: "Dashboard e business intelligence", desc: "I numeri che servono per decidere, aggiornati e leggibili a colpo d'occhio." },
        ],
      },
    },
    immersive: {
      meta: {
        title: "Siti web immersivi — Alessandro Palazzesi",
        description:
          "Siti di fascia alta con 3D, animazioni e interazioni per brand e aziende che vogliono distinguersi. Design e sviluppo avanzato in una sola persona.",
      },
      kicker: "Esperienze web immersive",
      title: ["Un sito che", "lascia il segno"],
      body: "Creo esperienze web ad alto impatto visivo per brand e aziende che vogliono distinguersi, combinando design, animazioni, interazioni e sviluppo avanzato. Questo sito è un esempio: le particelle dietro al testo le disegna il tuo browser, dal vivo.",
      cta: "Immaginiamo il tuo sito",
      signals: {
        title: ["Fa per te se"],
        items: [
          "Il tuo sito assomiglia a quello dei concorrenti.",
          "Il tuo prodotto è difficile da spiegare con foto e testo.",
          "Stai lanciando qualcosa e vuoi che se ne parli.",
        ],
      },
      offer: {
        title: ["Cosa posso", "creare"],
        items: [
          { name: "Siti corporate di fascia alta", desc: "La qualità della tua azienda, visibile dal primo secondo." },
          { name: "Esperienze interattive e 3D", desc: "Prodotti da girare, esplorare e configurare, direttamente nel browser." },
          { name: "Landing page di prodotto", desc: "Un prodotto, una storia, un'azione chiara da compiere." },
          { name: "Animazioni e storytelling", desc: "Movimento che guida la lettura, leggero sul telefono e accessibile a tutti." },
        ],
      },
    },
    consulting: {
      meta: {
        title: "Consulenza tecnologica — Alessandro Palazzesi",
        description:
          "Consulente senior indipendente per team e aziende: technical leadership, architettura software, strategia AI e affiancamento del team.",
      },
      kicker: "Consulenza tecnologica",
      title: ["Competenza", "senior, quando", "serve"],
      body: "Hai un team o un progetto che richiede competenze senior. Affianco CTO, aziende e società di consulenza nelle decisioni tecnologiche e nel codice, come consulente indipendente o technical lead.",
      cta: "Richiedi una consulenza",
      signals: {
        title: ["Fa per te se"],
        items: [
          "Devi fare una scelta tecnologica che ti accompagnerà per anni.",
          "Il team è valido, ma gli serve una guida tecnica.",
          "Vuoi usare l'AI e devi capire dove conviene davvero.",
        ],
      },
      offer: {
        title: ["Come posso", "aiutarti"],
        items: [
          { name: "Technical leadership", desc: "Stime, priorità, code review e confronto diretto con il cliente, fino al rilascio." },
          { name: "Architettura software", desc: "Progetto sistemi nuovi e rivedo quelli esistenti, mettendo per iscritto pro e contro." },
          { name: "Strategia AI", desc: "Dove l'AI crea valore misurabile nella tua azienda, e dove no." },
          { name: "Affiancamento del team", desc: "Lavoro con i tuoi sviluppatori sul progetto reale, così le competenze restano in azienda." },
        ],
      },
    },
  },
  demos: demosIt,
  related: "Altre soluzioni",
  flow: {
    start: "Inizio",
    end: "Arrivo",
    steps: [
      { name: "Arriva una fattura", desc: "Via email, in PDF, come ogni giorno." },
      { name: "I dati vengono letti", desc: "Fornitore, importi e scadenze vengono estratti." },
      { name: "Partono i controlli", desc: "Se qualcosa non torna, si chiede a una persona." },
      { name: "È nel gestionale", desc: "Registrata e archiviata, senza ricopiare nulla." },
    ],
  },
  calculator: {
    kicker: "Calcolatore",
    title: ["Quanto ti costa", "il lavoro manuale?"],
    body: "Sposta i valori sulla tua azienda. La stima si aggiorna mentre lo fai.",
    people: "Persone coinvolte",
    hours: "Ore settimanali per persona",
    cost: "Costo aziendale orario",
    weeks: "Settimane lavorative all'anno",
    share: "Quota automatizzabile stimata",
    yearly: "Costo annuale delle attività",
    saved: "Ore recuperabili in un anno",
    value: "Valore annuale del tempo recuperabile",
    note: "Stima indicativa, prima dei costi di implementazione e gestione. Il tempo recuperato non equivale necessariamente a un risparmio di cassa.",
    cta: "Valutiamo insieme la fattibilità",
  },
  catalog: {
    kicker: "Il catalogo",
    title: ["Sei ruoli", "da cui partire"],
    body: "Esempi di agenti che posso configurare sui tuoi processi. Ognuno parte da qui e prende forma intorno alla tua azienda.",
    tools: "Lavora con",
    approval: "Chiede a una persona per",
    items: [
      { name: "AI Receptionist", desc: "Risponde alle richieste e gestisce gli appuntamenti.", tools: "Telefono, email, calendario", approval: "Eccezioni all'agenda" },
      { name: "AI Sales Assistant", desc: "Qualifica i lead e aggiorna il CRM.", tools: "CRM, email, calendario", approval: "Prezzi e sconti" },
      { name: "AI Customer Care", desc: "Risponde ai clienti utilizzando la documentazione aziendale.", tools: "Chat, ticket, knowledge base", approval: "Rimborsi e reclami" },
      { name: "AI Document Specialist", desc: "Legge, classifica ed estrae informazioni dai documenti.", tools: "Email, archivio, gestionale", approval: "Dati che non tornano" },
      { name: "AI Knowledge Assistant", desc: "Aiuta i dipendenti a trovare informazioni interne.", tools: "Intranet, manuali, procedure", approval: "Accesso a documenti riservati" },
      { name: "AI Operations Assistant", desc: "Coordina attività operative e aggiornamenti tra software.", tools: "Gestionale, project tool, report", approval: "Azioni che non si possono annullare" },
    ],
  },
  expertise: {
    kicker: "Competenze",
    title: ["Cosa porto", "nel team"],
    items: [
      {
        name: "Sistemi AI e agenti",
        desc: "Sistemi AI interoperabili: pipeline RAG per un recupero delle informazioni sicuro ed efficiente e chatbot su basi documentali.",
        tech: "RAG · pipeline di retrieval · chatbot AI",
      },
      {
        name: "Architetture Frontend",
        desc: "Piattaforme ad alto traffico in React 18+, Next.js e TypeScript: state management, data visualization, pagine guidate da CMS.",
        tech: "React · Next.js · TypeScript · Redux · Tailwind CSS",
      },
      {
        name: "Backend e API",
        desc: "API, microservizi e job schedulati in .NET 8 e Node.js. SOLID, dependency injection, repository pattern, elaborazione di dati complessi.",
        tech: ".NET 8 · C# · NestJS · EF Core · SQL Server · MongoDB",
      },
      {
        name: "Leadership tecnica",
        desc: "Team fino a 6 ingegneri: stime e ticket in Agile, confronto diretto con il cliente, CI/CD e rilasci su scadenze critiche.",
        tech: "Agile · Jira · GitHub Actions · Azure DevOps",
      },
    ],
  },
  tech: {
    label: "Stack",
    groups: [
      { label: "AI", items: ["RAG", "Pipeline di retrieval", "Chatbot AI", "Python"] },
      { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Angular", "React Native"] },
      { label: "Backend", items: [".NET 8", "C#", "Node.js", "NestJS", "SQL Server", "MongoDB"] },
      { label: "Consegna", items: ["GitHub Actions", "Azure DevOps", "Git", "Agile"] },
    ],
  },
  principles: {
    kicker: "Principi",
    title: ["L'ingegneria", "non è più solo", "costruire"],
    items: [
      {
        name: "La produzione è il vero banco di prova.",
        desc: "Un prototipo dimostra che si può fare. La produzione dimostra l'ingegneria.",
      },
      {
        name: "La complessità è un costo, non un traguardo.",
        desc: "L'architettura migliore è quella che risolve il problema senza crearne di nuovi inutilmente.",
      },
      {
        name: "L'AI è una capacità, non un'architettura.",
        desc: "Si parte dal problema. L'intelligenza va introdotta dove crea valore misurabile.",
      },
      {
        name: "La leadership tecnica è una questione di leva.",
        desc: "Un bravo technical lead rende migliore tutto il team, non solo il codice.",
      },
    ],
  },
};
