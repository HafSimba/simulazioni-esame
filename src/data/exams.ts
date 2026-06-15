import type { Exam } from '../types/exam'

export const EXAMS = [
  {
    "heading": "Prova 1 - Simulazione Test A",
    "title": "Simulazione Test A",
    "date": "15 settembre 2025",
    "questions": [
      {
        "number": 1,
        "text": "HTTP è un protocollo:",
        "options": [
          {
            "letter": "A",
            "text": "Statefull, cioè mantiene sempre traccia tra una richiesta e quella successiva"
          },
          {
            "letter": "B",
            "text": "Stateless, cioè non mantiene traccia tra una richiesta e quella successiva a meno di utilizzare il meccanismo dei cookie"
          },
          {
            "letter": "C",
            "text": "Stateless, cioè non mantiene mai traccia tra una richiesta e quella successiva"
          }
        ],
        "correct": "B",
        "rationale": "Stateless, salvo meccanismi come i cookie",
        "explanation": "HTTP tratta ogni richiesta come indipendente: cookie e sessioni aggiungono continuità applicativa, ma non rendono il protocollo di base stateful."
      },
      {
        "number": 2,
        "text": "Which of these must be avoided in Technical Writing?",
        "options": [
          {
            "letter": "A",
            "text": "personal feelings"
          },
          {
            "letter": "B",
            "text": "grammar"
          },
          {
            "letter": "C",
            "text": "punctuation"
          }
        ],
        "correct": "A",
        "rationale": "personal feelings",
        "explanation": "La scrittura tecnica deve essere oggettiva e verificabile; impressioni e sentimenti personali introducono soggettività, mentre grammatica e punteggiatura sono necessarie alla chiarezza."
      },
      {
        "number": 3,
        "text": "Which of these words is used in technical writing?",
        "options": [
          {
            "letter": "A",
            "text": "bottom"
          },
          {
            "letter": "B",
            "text": "slanting"
          },
          {
            "letter": "C",
            "text": "apex"
          }
        ],
        "correct": "C",
        "rationale": "apex",
        "explanation": "Apex è un termine preciso che indica il vertice o punto più alto di una struttura; bottom e slanting sono parole più generiche e meno terminologiche."
      },
      {
        "number": 4,
        "text": "Which of these factors need not to be considered while preparing speech for the audience?",
        "options": [
          {
            "letter": "A",
            "text": "age of the audience"
          },
          {
            "letter": "B",
            "text": "appearance of audience"
          },
          {
            "letter": "C",
            "text": "nature or purpose"
          }
        ],
        "correct": "B",
        "rationale": "appearance of audience",
        "explanation": "Età, competenze e scopo dell'incontro influenzano linguaggio e contenuti; l'aspetto fisico del pubblico non è invece un criterio utile per progettare il discorso."
      },
      {
        "number": 5,
        "text": "A definition usually consists of ___ statement(s)",
        "options": [
          {
            "letter": "A",
            "text": "five"
          },
          {
            "letter": "B",
            "text": "three"
          },
          {
            "letter": "C",
            "text": "one"
          }
        ],
        "correct": "C",
        "rationale": "one",
        "explanation": "Una definizione esprime normalmente in un solo enunciato la categoria del termine e le caratteristiche che lo distinguono, senza dividerne inutilmente il significato."
      },
      {
        "number": 6,
        "text": "Which of these must be avoided in a group discussion?",
        "options": [
          {
            "letter": "A",
            "text": "speaking fast"
          },
          {
            "letter": "B",
            "text": "speaking facts"
          },
          {
            "letter": "C",
            "text": "asking questions"
          }
        ],
        "correct": "A",
        "rationale": "speaking fast",
        "explanation": "Parlare troppo velocemente riduce comprensione e possibilità di intervento; presentare fatti e fare domande, invece, sostiene un confronto produttivo."
      },
      {
        "number": 7,
        "text": "Quali sono le sei categorie di minacce identificate dalla metodologia STRIDE?",
        "options": [
          {
            "letter": "A",
            "text": "Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege"
          },
          {
            "letter": "B",
            "text": "Scanning, Tracking, Reconnaissance, Infiltration, Damage, Exploitation"
          },
          {
            "letter": "C",
            "text": "Stealing, Trojan, Ransomware, Infection, Disruption, Espionage"
          }
        ],
        "correct": "A",
        "rationale": "Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege",
        "explanation": "STRIDE è l'acronimo delle sei minacce: spoofing, tampering, repudiation, information disclosure, denial of service ed elevation of privilege."
      },
      {
        "number": 8,
        "text": "Considera due matrici A∈Mat(R, m, n) e B∈Mat(R, m, n) con m diverso da n; indica quale delle seguenti affermazioni è corretta:",
        "options": [
          {
            "letter": "A",
            "text": "Possiamo effettuare il prodotto fra le due matrici A e B"
          },
          {
            "letter": "B",
            "text": "Possiamo effettuare il prodotto fra le due matrici A e B trasposta"
          },
          {
            "letter": "C",
            "text": "La matrice prodotto C=AB ha dimensione m×n"
          }
        ],
        "correct": "B",
        "rationale": "prodotto tra A e la trasposta di B",
        "explanation": "A ha dimensione m×n e B trasposta ha dimensione n×m: le dimensioni interne coincidono, quindi A·Bᵀ è definito e produce una matrice m×m."
      },
      {
        "number": 9,
        "text": "Ricordando che D(sinx)=cosx, indica quali delle seguenti è l'equazione della retta tangente a y=sinx in x=0",
        "options": [
          {
            "letter": "A",
            "text": "y=x"
          },
          {
            "letter": "B",
            "text": "y=-x"
          },
          {
            "letter": "C",
            "text": "y=1"
          }
        ],
        "correct": "A",
        "rationale": "y=x",
        "explanation": "La tangente in x=0 ha pendenza cos(0)=1 e passa per il punto (0, sin(0))=(0,0); la sua equazione è quindi y=x."
      },
      {
        "number": 10,
        "text": "Il decreto legislativo, che riunisce insieme tutta la legislazione in tema di salute e sicurezza nei luoghi di lavoro, è:",
        "options": [
          {
            "letter": "A",
            "text": "Il D.lgs. 626/94"
          },
          {
            "letter": "B",
            "text": "Il D.lgs. 532/99"
          },
          {
            "letter": "C",
            "text": "Il D.lgs. 81/08"
          }
        ],
        "correct": "C",
        "rationale": "D.lgs. 81/08",
        "explanation": "Il D.Lgs. 81/2008 è il Testo unico vigente che coordina le norme fondamentali sulla tutela della salute e sicurezza nei luoghi di lavoro."
      },
      {
        "number": 11,
        "text": "Quale comando salva le modifiche locali senza fare un commit?",
        "options": [
          {
            "letter": "A",
            "text": "git save"
          },
          {
            "letter": "B",
            "text": "git stash"
          },
          {
            "letter": "C",
            "text": "git hold"
          }
        ],
        "correct": "B",
        "rationale": "git stash",
        "explanation": "Git stash salva temporaneamente le modifiche non committate e ripulisce la working tree, così possono essere recuperate in seguito senza creare un commit."
      },
      {
        "number": 12,
        "text": "Cosa fa il comando git clone?",
        "options": [
          {
            "letter": "A",
            "text": "Unisce due repository"
          },
          {
            "letter": "B",
            "text": "Crea un nuovo commit nel repository"
          },
          {
            "letter": "C",
            "text": "Copia un repository esistente in locale"
          }
        ],
        "correct": "C",
        "rationale": "copia un repository esistente in locale",
        "explanation": "Git clone crea una copia locale completa di un repository esistente, includendo file, cronologia e configurazione del remote origin."
      },
      {
        "number": 13,
        "text": "Qual è lo scopo principale dell'interfaccia utente (UI)?",
        "options": [
          {
            "letter": "A",
            "text": "Fornire un'interfaccia intuitiva per interagire con il sistema"
          },
          {
            "letter": "B",
            "text": "Ridurre il tempo di compilazione del codice"
          },
          {
            "letter": "C",
            "text": "Proteggere l'applicazione dagli attacchi"
          }
        ],
        "correct": "A",
        "rationale": "fornire un'interfaccia intuitiva per interagire con il sistema",
        "explanation": "La UI è il punto di contatto tra persona e sistema: deve rendere comprensibili comandi, informazioni e feedback, non occuparsi di compilazione o sicurezza applicativa."
      },
      {
        "number": 14,
        "text": "Cosa caratterizza l'approccio waterfall?",
        "options": [
          {
            "letter": "A",
            "text": "Una accentuata attenzione alla pianificazione"
          },
          {
            "letter": "B",
            "text": "Un frequente ricorso ai meeting con il cliente durante tutto il ciclo di vita del progetto"
          },
          {
            "letter": "C",
            "text": "Una bassa attenzione alla gestione dei rischi"
          }
        ],
        "correct": "A",
        "rationale": "accentuata attenzione alla pianificazione",
        "explanation": "Il waterfall organizza il lavoro in fasi sequenziali pianificate in anticipo; il passaggio alla fase successiva avviene normalmente dopo il completamento della precedente."
      },
      {
        "number": 15,
        "text": "Quale tra questi è un linguaggio di programmazione compilato?",
        "options": [
          {
            "letter": "A",
            "text": "C"
          },
          {
            "letter": "B",
            "text": "Python"
          },
          {
            "letter": "C",
            "text": "JavaScript"
          }
        ],
        "correct": "A",
        "rationale": "C",
        "explanation": "Il codice C viene tradotto da un compilatore in codice oggetto o macchina prima dell'esecuzione; Python e JavaScript sono normalmente eseguiti tramite interpreti o runtime."
      },
      {
        "number": 16,
        "text": "Chi è considerato il padre dell'informatica teorica?",
        "options": [
          {
            "letter": "A",
            "text": "Bill Gates"
          },
          {
            "letter": "B",
            "text": "Steve Jobs"
          },
          {
            "letter": "C",
            "text": "Alan Turing"
          }
        ],
        "correct": "C",
        "rationale": "Alan Turing",
        "explanation": "Alan Turing formalizzò il concetto di calcolo con la macchina di Turing, fornendo una delle basi matematiche dell'informatica teorica."
      },
      {
        "number": 17,
        "text": "La prestazione di un impianto di elaborazione può essere predetta con tecniche analitiche:",
        "options": [
          {
            "letter": "A",
            "text": "sempre"
          },
          {
            "letter": "B",
            "text": "solo se l'impianto è aperto"
          },
          {
            "letter": "C",
            "text": "solo se l'impianto opera in regime stazionario"
          }
        ],
        "correct": "C",
        "rationale": "solo in regime stazionario",
        "explanation": "Le formule analitiche di prestazione richiedono grandezze stabili nel tempo; in regime transitorio arrivi, code e utilizzi cambiano e il modello stazionario non è applicabile."
      },
      {
        "number": 18,
        "text": "Nel linguaggio Java, l'ereditarietà multipla:",
        "options": [
          {
            "letter": "A",
            "text": "non è supportata in alcun modo"
          },
          {
            "letter": "B",
            "text": "è supportata parzialmente tramite le interfacce"
          },
          {
            "letter": "C",
            "text": "è pienamente supportata"
          }
        ],
        "correct": "B",
        "rationale": "supportata parzialmente tramite le interfacce",
        "explanation": "Java non consente a una classe di estendere più classi, ma permette di implementare più interfacce, ottenendo più contratti di tipo senza ambiguità sullo stato ereditato."
      },
      {
        "number": 19,
        "text": "Nel mondo di JavaEE, Servlet, JSP, JPA ecc sono:",
        "options": [
          {
            "letter": "A",
            "text": "delle JSR"
          },
          {
            "letter": "B",
            "text": "formati di file"
          },
          {
            "letter": "C",
            "text": "soluzioni proprietarie di specifici vendor"
          }
        ],
        "correct": "A",
        "rationale": "delle JSR",
        "explanation": "Servlet, JSP e JPA sono tecnologie definite tramite Java Specification Request: specifiche standard implementabili da vendor diversi, non semplici formati di file."
      },
      {
        "number": 20,
        "text": "Facendo un parallelo tra JavaEE e SPRING MVC possiamo definire le seguenti corrispondenze funzionali",
        "options": [
          {
            "letter": "A",
            "text": "SERVLET sta a JSP come CONTROLLER sta a VIEW"
          },
          {
            "letter": "B",
            "text": "CSS sta VIEW come ENTITY sta a REPOSITORY"
          },
          {
            "letter": "C",
            "text": "nessuna delle precedenti"
          }
        ],
        "correct": "A",
        "rationale": "Servlet/JSP e Controller/View",
        "explanation": "Nel classico MVC web la servlet gestisce richiesta e controllo, mentre la JSP rende la vista; in Spring MVC gli equivalenti funzionali sono Controller e View."
      },
      {
        "number": 21,
        "text": "Qual è una caratteristica chiave dei servizi di AI offerti in modalità cloud (es. Google AI, Azure AI, AWS AI)?",
        "options": [
          {
            "letter": "A",
            "text": "Richiedono l'installazione locale su server dedicati."
          },
          {
            "letter": "B",
            "text": "Possono essere utilizzati solo da grandi aziende con budget elevati."
          },
          {
            "letter": "C",
            "text": "Sono accessibili tramite API e possono essere integrati in applicazioni esistenti."
          }
        ],
        "correct": "C",
        "rationale": "accessibili tramite API e integrabili in applicazioni esistenti",
        "explanation": "I servizi AI cloud espongono funzionalità tramite API gestite: un'applicazione può inviarvi dati e ricevere risultati senza installare localmente l'intera infrastruttura del modello."
      },
      {
        "number": 22,
        "text": "Quale tra i seguenti è un esempio di applicazione “smart” basata su AI in cloud?",
        "options": [
          {
            "letter": "A",
            "text": "Un foglio Excel con formule precompilate"
          },
          {
            "letter": "B",
            "text": "Una chatbot che risponde ai clienti utilizzando un modello linguistico via API"
          },
          {
            "letter": "C",
            "text": "Un sito web statico con contenuti HTML"
          }
        ],
        "correct": "B",
        "rationale": "chatbot basata su modello linguistico via API",
        "explanation": "La chatbot usa realmente un servizio AI quando invia il testo a un modello linguistico e genera risposte; formule fisse e pagine statiche non svolgono inferenza."
      },
      {
        "number": 23,
        "text": "Quale tra questi è un vantaggio principale dei database relazionali?",
        "options": [
          {
            "letter": "A",
            "text": "Scalabilità orizzontale illimitata"
          },
          {
            "letter": "B",
            "text": "Integrità referenziale dei dati"
          },
          {
            "letter": "C",
            "text": "Nessuna struttura fissa dei dati"
          }
        ],
        "correct": "B",
        "rationale": "integrità referenziale dei dati",
        "explanation": "I database relazionali applicano vincoli tra tabelle, permettendo di preservare coerenza e integrità referenziale; non promettono scalabilità illimitata né schemi assenti."
      },
      {
        "number": 24,
        "text": "Quale tra le seguenti affermazioni descrive meglio il concetto di integrità referenziale in un database relazionale?",
        "options": [
          {
            "letter": "A",
            "text": "Garantisce che i dati siano sempre unici in una tabella"
          },
          {
            "letter": "B",
            "text": "Assicura che i valori delle chiavi esterne corrispondano a valori esistenti nelle tabelle collegate"
          },
          {
            "letter": "C",
            "text": "Impedisce la cancellazione di qualsiasi record"
          }
        ],
        "correct": "B",
        "rationale": "corrispondenza delle chiavi esterne con valori esistenti",
        "explanation": "Una foreign key deve riferirsi a una chiave esistente nella tabella collegata, oppure essere nulla se consentito: così non si creano riferimenti orfani."
      },
      {
        "number": 25,
        "text": "Quale dei seguenti è il modo corretto per creare un componente funzionale in React?",
        "options": [
          {
            "letter": "A",
            "text": "class MyComponent extends React.Component {}"
          },
          {
            "letter": "B",
            "text": "function MyComponent() { return <div />; }"
          },
          {
            "letter": "C",
            "text": "const MyComponent = <div />;"
          }
        ],
        "correct": "B",
        "rationale": "function MyComponent() { return <div />; }",
        "explanation": "Un componente funzionale React è una funzione che restituisce elementi React; una classe è un componente classico e un semplice elemento assegnato a una costante non è una funzione componente."
      },
      {
        "number": 26,
        "text": "Quale hook viene utilizzato per gestire lo stato locale in un componente funzionale?",
        "options": [
          {
            "letter": "A",
            "text": "useEffect"
          },
          {
            "letter": "B",
            "text": "useState"
          },
          {
            "letter": "C",
            "text": "useContext"
          }
        ],
        "correct": "B",
        "rationale": "useState",
        "explanation": "useState crea una variabile di stato locale e una funzione per aggiornarla, provocando un nuovo rendering quando il valore cambia."
      },
      {
        "number": 27,
        "text": "Cosa fa la funzione beforeEach in Jest?",
        "options": [
          {
            "letter": "A",
            "text": "Esegue codice dopo ogni test"
          },
          {
            "letter": "B",
            "text": "Esegue codice prima di ogni test"
          },
          {
            "letter": "C",
            "text": "Esegue codice solo una volta"
          }
        ],
        "correct": "B",
        "rationale": "esegue codice prima di ogni test",
        "explanation": "beforeEach registra una funzione eseguita prima di ciascun test del blocco, utile per ricreare ogni volta condizioni iniziali indipendenti."
      },
      {
        "number": 28,
        "text": "Cosa restituisce una funzione async per impostazione predefinita?",
        "options": [
          {
            "letter": "A",
            "text": "Una funzione setTimeout"
          },
          {
            "letter": "B",
            "text": "Una Promise"
          },
          {
            "letter": "C",
            "text": "Un oggetto Observable"
          }
        ],
        "correct": "B",
        "rationale": "una Promise",
        "explanation": "Una funzione dichiarata async restituisce sempre una Promise: anche un valore normale viene automaticamente racchiuso in una Promise risolta."
      },
      {
        "number": 29,
        "text": "Qual è la sintassi corretta per creare una funzione arrow?",
        "options": [
          {
            "letter": "A",
            "text": "function => nome() { }"
          },
          {
            "letter": "B",
            "text": "const nome = () => {}"
          },
          {
            "letter": "C",
            "text": "const nome() => { }"
          }
        ],
        "correct": "B",
        "rationale": "const nome = () => {}",
        "explanation": "Una arrow function associa i parametri seguiti da => al corpo della funzione; la forma const nome = () => {} rispetta questa sintassi."
      },
      {
        "number": 30,
        "text": "Quale tag HTML è usato per creare un link ipertestuale?",
        "options": [
          {
            "letter": "A",
            "text": "<link>"
          },
          {
            "letter": "B",
            "text": "<a>"
          },
          {
            "letter": "C",
            "text": "<url>"
          }
        ],
        "correct": "B",
        "rationale": "<a>",
        "explanation": "L'elemento a rappresenta un'ancora e, tramite l'attributo href, crea un collegamento; link serve soprattutto a collegare risorse esterne nel documento."
      }
    ],
    "id": "prova-1",
    "number": 1,
    "passScore": 18
  },
  {
    "heading": "Prova 2 - Simulazione Test B",
    "title": "Simulazione Test B",
    "date": "15 settembre 2025",
    "questions": [
      {
        "number": 1,
        "text": "La sicurezza informatica deve sempre garantire le proprietà di:",
        "options": [
          {
            "letter": "A",
            "text": "Solo Integrità e disponibilità"
          },
          {
            "letter": "B",
            "text": "Solo Integrità e confidenzialità"
          },
          {
            "letter": "C",
            "text": "Integrità, confidenzialità e disponibilità"
          }
        ],
        "correct": "C",
        "rationale": "integrità, confidenzialità e disponibilità",
        "explanation": "La triade CIA comprende confidenzialità, integrità e disponibilità: protegge rispettivamente accesso ai dati, correttezza delle informazioni e possibilità di usare i servizi."
      },
      {
        "number": 2,
        "text": "Should be avoided in a conversation:",
        "options": [
          {
            "letter": "A",
            "text": "standard words"
          },
          {
            "letter": "B",
            "text": "name of the other person"
          },
          {
            "letter": "C",
            "text": "slang"
          }
        ],
        "correct": "C",
        "rationale": "slang",
        "explanation": "Lo slang può essere locale, generazionale o ambiguo e quindi ostacola una comprensione condivisa; parole standard e il nome dell'interlocutore favoriscono chiarezza."
      },
      {
        "number": 3,
        "text": "Which of these must be avoided in an instruction?",
        "options": [
          {
            "letter": "A",
            "text": "precision"
          },
          {
            "letter": "B",
            "text": "less words"
          },
          {
            "letter": "C",
            "text": "ambiguity"
          }
        ],
        "correct": "C",
        "rationale": "ambiguity",
        "explanation": "Un'istruzione deve indicare senza equivoci cosa fare e in quale ordine; l'ambiguità permette interpretazioni diverse e può produrre esecuzioni errate."
      },
      {
        "number": 4,
        "text": "Which of these types of listening is followed by skilled listeners?",
        "options": [
          {
            "letter": "A",
            "text": "evaluative listening"
          },
          {
            "letter": "B",
            "text": "focused listening"
          },
          {
            "letter": "C",
            "text": "empathetic listening"
          }
        ],
        "correct": "A",
        "rationale": "evaluative listening",
        "explanation": "L'ascolto valutativo non si limita a udire: esamina attendibilità, logica e rilevanza del messaggio prima di formulare un giudizio."
      },
      {
        "number": 5,
        "text": "Which of these problems is the actual message lost in the abundance of transmitted information?",
        "options": [
          {
            "letter": "A",
            "text": "filtering"
          },
          {
            "letter": "B",
            "text": "over communication"
          },
          {
            "letter": "C",
            "text": "selecting perception"
          }
        ],
        "correct": "B",
        "rationale": "over communication",
        "explanation": "Nell'overcommunication il volume eccessivo di informazioni nasconde il contenuto essenziale, aumentando il rumore e il carico cognitivo del destinatario."
      },
      {
        "number": 6,
        "text": "Which of these is not a step in the technical description of an object?",
        "options": [
          {
            "letter": "A",
            "text": "age of writer"
          },
          {
            "letter": "B",
            "text": "description of components of objects"
          },
          {
            "letter": "C",
            "text": "general description of object"
          }
        ],
        "correct": "A",
        "rationale": "age of writer",
        "explanation": "Una descrizione tecnica riguarda funzione, struttura e componenti dell'oggetto; l'età di chi scrive non descrive l'oggetto e non fa parte del procedimento."
      },
      {
        "number": 7,
        "text": "Quale fase del Secure Software Development Lifecycle (SDLC) prevede l'implementazione di tecniche di threat modeling?",
        "options": [
          {
            "letter": "A",
            "text": "Testing"
          },
          {
            "letter": "B",
            "text": "Design"
          },
          {
            "letter": "C",
            "text": "Maintenance"
          }
        ],
        "correct": "B",
        "rationale": "Design",
        "explanation": "Il threat modeling si svolge in progettazione perché identifica minacce, confini di fiducia e contromisure prima che l'architettura venga trasformata in codice."
      },
      {
        "number": 8,
        "text": "Ricordando che la primitiva di cos(x) è sin(x) calcola il valore del seguente integrale definito, A=integrale da 0 a 3/2 pigreco di cos(x) in dx; e individua fra le seguenti la risposta corretta:",
        "options": [
          {
            "letter": "A",
            "text": "A=1"
          },
          {
            "letter": "B",
            "text": "a=0"
          },
          {
            "letter": "C",
            "text": "A=-1"
          }
        ],
        "correct": "C",
        "rationale": "A=-1",
        "explanation": "L'integrale vale sin(3π/2)-sin(0)=-1-0=-1, perché sin(x) è una primitiva di cos(x)."
      },
      {
        "number": 9,
        "text": "Quale delle seguenti affermazioni relative all'analisi di regressione è falsa?",
        "options": [
          {
            "letter": "A",
            "text": "viene effettuata utilizzando i metodi dei minimi quadrati"
          },
          {
            "letter": "B",
            "text": "può essere effettuata con qualunque tipo di funzione y=f(x)"
          },
          {
            "letter": "C",
            "text": "può essere effettuata solo con funzione lineare y=mx+q"
          }
        ],
        "correct": "C",
        "rationale": "la regressione non è limitata alle sole funzioni lineari",
        "explanation": "La regressione può usare modelli lineari o non lineari; affermare che sia possibile soltanto la retta y=mx+q esclude molte forme di regressione reali."
      },
      {
        "number": 10,
        "text": "I lavoratori:",
        "options": [
          {
            "letter": "A",
            "text": "devono seguire le istruzioni impartite dal datore di lavoro, quando i lavoratori riescono a partecipare alle riunioni sindacali;"
          },
          {
            "letter": "B",
            "text": "possono gestire in autonomia la sicurezza sul lavoro;"
          },
          {
            "letter": "C",
            "text": "sono obbligati a svolgere la propria attività lavorativa nel rispetto degli obblighi impartiti nell'art. 20 del Testo Unico sulla sicurezza e ss. Agg.;"
          }
        ],
        "correct": "C",
        "rationale": "rispetto degli obblighi dell'art. 20 del Testo Unico",
        "explanation": "L'articolo 20 del D.Lgs. 81/2008 impone ai lavoratori di rispettare istruzioni e misure di sicurezza e di contribuire alla tutela propria e altrui."
      },
      {
        "number": 11,
        "text": "Cosa serve per proporre modifiche su un progetto GitHub?",
        "options": [
          {
            "letter": "A",
            "text": "Una merge automatic"
          },
          {
            "letter": "B",
            "text": "Una pull request"
          },
          {
            "letter": "C",
            "text": "Un fork request"
          }
        ],
        "correct": "B",
        "rationale": "pull request",
        "explanation": "Una pull request propone l'integrazione di commit da un branch o fork e offre uno spazio per revisione, discussione e controlli prima del merge."
      },
      {
        "number": 12,
        "text": "Cosa permette di fare la sezione \"Issues\" di un repository GitHub?",
        "options": [
          {
            "letter": "A",
            "text": "Caricare file binari nel progetto"
          },
          {
            "letter": "B",
            "text": "Scrivere documentazione per la repository"
          },
          {
            "letter": "C",
            "text": "Segnalare bug o proporre nuove funzionalità"
          }
        ],
        "correct": "C",
        "rationale": "segnalare bug o proporre nuove funzionalità",
        "explanation": "Le GitHub Issues servono a registrare e seguire bug, richieste di funzionalità e attività; possono avere responsabili, etichette, commenti e milestone."
      },
      {
        "number": 13,
        "text": "Quale tra questi strumenti è comunemente usato per progettare UI/UX prima dello sviluppo front-end?",
        "options": [
          {
            "letter": "A",
            "text": "Postman"
          },
          {
            "letter": "B",
            "text": "Git"
          },
          {
            "letter": "C",
            "text": "Figma"
          }
        ],
        "correct": "C",
        "rationale": "Figma",
        "explanation": "Figma è uno strumento di progettazione collaborativa per wireframe, prototipi e interfacce; Git gestisce versioni del codice e Postman prova API."
      },
      {
        "number": 14,
        "text": "Cosa si intende per Gantt?",
        "options": [
          {
            "letter": "A",
            "text": "È un acronimo che sta per Goal Adaptive Next Time Table"
          },
          {
            "letter": "B",
            "text": "È uno strumento di visualizzazione delle attività di un progetto in relazione alla durata del progetto"
          },
          {
            "letter": "C",
            "text": "Nessuna delle due risposte precedenti"
          }
        ],
        "correct": "B",
        "rationale": "visualizzazione delle attività rispetto alla durata del progetto",
        "explanation": "Il diagramma di Gantt dispone le attività lungo una scala temporale, mostrando durata, sovrapposizioni, dipendenze e avanzamento del progetto."
      },
      {
        "number": 15,
        "text": "Quanti bit sono necessari per rappresentare il numero naturale 15 in binario?",
        "options": [
          {
            "letter": "A",
            "text": "2"
          },
          {
            "letter": "B",
            "text": "4"
          },
          {
            "letter": "C",
            "text": "8"
          }
        ],
        "correct": "B",
        "rationale": "4 bit",
        "explanation": "Il numero 15 in binario è 1111: servono quattro posizioni, mentre con tre bit si rappresentano al massimo i valori da 0 a 7."
      },
      {
        "number": 16,
        "text": "Qual è la complessità temporale asintoticamente stretta (Θ) dell'algoritmo di ricerca binaria su un array ordinato di dimensione n?",
        "options": [
          {
            "letter": "A",
            "text": "Θ(n)"
          },
          {
            "letter": "B",
            "text": "Θ(log n)"
          },
          {
            "letter": "C",
            "text": "Θ(n²)"
          }
        ],
        "correct": "B",
        "rationale": "Θ(log n)",
        "explanation": "La ricerca binaria dimezza l'intervallo a ogni confronto; dopo k passi restano circa n/2^k elementi, quindi i passi crescono come log n."
      },
      {
        "number": 17,
        "text": "All'aumentare del carico di lavoro a cui viene sottoposto un impianto di elaborazione il nodo di bottleneck:",
        "options": [
          {
            "letter": "A",
            "text": "può cambiare"
          },
          {
            "letter": "B",
            "text": "è sempre quello con demand massima"
          },
          {
            "letter": "C",
            "text": "è sempre quello con tempo di servizio massimo"
          }
        ],
        "correct": "A",
        "rationale": "può cambiare",
        "explanation": "Il collo di bottiglia dipende dall'utilizzo effettivo delle risorse: cambiando intensità e composizione del carico, una risorsa diversa può saturarsi per prima."
      },
      {
        "number": 18,
        "text": "In un linguaggio di programmazione orientato agli oggetti, il criterio di incapsulamento prevede di ...",
        "options": [
          {
            "letter": "A",
            "text": "usare inner class per strutturare l'informazione"
          },
          {
            "letter": "B",
            "text": "di usare solo metodi e proprietà statiche"
          },
          {
            "letter": "C",
            "text": "accedere allo stato dell'oggetto solo tramite metodi"
          }
        ],
        "correct": "C",
        "rationale": "accesso allo stato dell'oggetto tramite metodi",
        "explanation": "L'incapsulamento protegge lo stato interno e ne controlla l'accesso attraverso metodi, così l'oggetto può far rispettare invarianti e regole di validazione."
      },
      {
        "number": 19,
        "text": "In una soluzione JavaEE, il file persistence.xml definisce:",
        "options": [
          {
            "letter": "A",
            "text": "le rotte di instradamento"
          },
          {
            "letter": "B",
            "text": "la risoluzione delle view tramite template engine"
          },
          {
            "letter": "C",
            "text": "le configurazioni di connessione tramite JPA"
          }
        ],
        "correct": "C",
        "rationale": "configurazioni di connessione tramite JPA",
        "explanation": "persistence.xml definisce una o più persistence unit JPA, indicando provider, datasource o parametri di connessione e proprietà della persistenza."
      },
      {
        "number": 20,
        "text": "La differenza principale tra SAX e JDOM è che",
        "options": [
          {
            "letter": "A",
            "text": "SAX è un standard, mentre JDOM è una soluzione proprietaria"
          },
          {
            "letter": "B",
            "text": "SAX segue l'approccio ad eventi, mentre JDOM segue l'approccio basato sul modello"
          },
          {
            "letter": "C",
            "text": "SAX richiede un elevato dispendio di memoria, mentre JDOM è più efficiente"
          }
        ],
        "correct": "B",
        "rationale": "SAX è a eventi, JDOM è basato su un modello",
        "explanation": "SAX legge XML come flusso di eventi senza costruire l'intero albero; JDOM crea invece un modello a oggetti navigabile del documento in memoria."
      },
      {
        "number": 21,
        "text": "Qual è uno svantaggio potenziale nell'utilizzo di servizi AI in cloud?",
        "options": [
          {
            "letter": "A",
            "text": "Richiedono sempre una connessione ad internet stabile"
          },
          {
            "letter": "B",
            "text": "Sono gratuiti e quindi non affidabili"
          },
          {
            "letter": "C",
            "text": "Possono funzionare anche offline in ambienti isolati"
          }
        ],
        "correct": "A",
        "rationale": "necessità di una connessione Internet stabile",
        "explanation": "Un servizio AI cloud viene normalmente invocato attraverso la rete; senza connettività stabile l'applicazione non può raggiungere API e risultati remoti."
      },
      {
        "number": 22,
        "text": "Quale vantaggio principale offre l'utilizzo di un modello AI pre-addestrato disponibile in cloud?",
        "options": [
          {
            "letter": "A",
            "text": "Non richiede conoscenze di machine learning per essere utilizzato"
          },
          {
            "letter": "B",
            "text": "Funziona solo su hardware specifico e costoso"
          },
          {
            "letter": "C",
            "text": "Può essere eseguito esclusivamente in locale senza internet"
          }
        ],
        "correct": "A",
        "rationale": "non richiede di sviluppare un modello da zero",
        "explanation": "Un modello pre-addestrato ha già appreso parametri da grandi dataset e può essere usato o adattato senza sostenere da zero dati, calcolo e addestramento."
      },
      {
        "number": 23,
        "text": "Quale tra le seguenti query SQL restituisce tutti i nomi degli studenti iscritti al corso 'Database' ordinati in ordine alfabetico?",
        "options": [
          {
            "letter": "A",
            "text": "SELECT nome FROM studenti WHERE corso = 'Database' ORDER BY nome ASC;"
          },
          {
            "letter": "B",
            "text": "SELECT * FROM studenti WHERE nome = 'Database' ORDER BY corso DESC;"
          },
          {
            "letter": "C",
            "text": "SELECT nome FROM studenti GROUP BY corso = 'Database';"
          }
        ],
        "correct": "A",
        "rationale": "SELECT nome FROM studenti WHERE corso = 'Database' ORDER BY nome ASC;",
        "explanation": "La query corretta seleziona la colonna nome, filtra con WHERE corso='Database' e ordina alfabeticamente con ORDER BY nome ASC."
      },
      {
        "number": 24,
        "text": "In un modello ER, quale ruolo svolge una relazione molti-a-molti e come viene generalmente implementata in un database relazionale?",
        "options": [
          {
            "letter": "A",
            "text": "Collega due entità tramite una tabella di giunzione contenente le chiavi primarie di entrambe"
          },
          {
            "letter": "B",
            "text": "Collega due entità tramite una chiave primaria condivisa"
          },
          {
            "letter": "C",
            "text": "Collega due entità senza bisogno di tabelle aggiuntive"
          }
        ],
        "correct": "A",
        "rationale": "tabella di giunzione con le chiavi delle due entità",
        "explanation": "Una relazione molti-a-molti diventa una tabella di giunzione: ogni riga contiene le chiavi delle due entità e rappresenta una loro associazione."
      },
      {
        "number": 25,
        "text": "Come si passa una prop chiamata \"title\" con valore \"Hello\" a un componente MyComponent?",
        "options": [
          {
            "letter": "A",
            "text": "<MyComponent title=\"Hello\" />"
          },
          {
            "letter": "B",
            "text": "<MyComponent: title=\"Hello\" />"
          },
          {
            "letter": "C",
            "text": "<MyComponent>title=\"Hello\"</MyComponent>"
          }
        ],
        "correct": "A",
        "rationale": "<MyComponent title=\"Hello\" />",
        "explanation": "In JSX le props si passano come attributi del componente; title=\"Hello\" rende il valore disponibile al componente nella proprietà title."
      },
      {
        "number": 26,
        "text": "Quale hook viene utilizzato per eseguire effetti collaterali (side effects) in un componente?",
        "options": [
          {
            "letter": "A",
            "text": "useState"
          },
          {
            "letter": "B",
            "text": "useEffect"
          },
          {
            "letter": "C",
            "text": "useReducer"
          }
        ],
        "correct": "B",
        "rationale": "useEffect",
        "explanation": "useEffect esegue effetti successivi al rendering, come richieste di rete, sottoscrizioni o sincronizzazioni con sistemi esterni al componente."
      },
      {
        "number": 27,
        "text": "Cos'è un test di usabilità (UX testing)?",
        "options": [
          {
            "letter": "A",
            "text": "Un test per verificare la sicurezza del sistema"
          },
          {
            "letter": "B",
            "text": "Un test automatico per il codice front-end"
          },
          {
            "letter": "C",
            "text": "Un test per valutare quanto facilmente un utente riesce a usare un prodotto"
          }
        ],
        "correct": "C",
        "rationale": "valuta quanto facilmente un utente usa un prodotto",
        "explanation": "Un test di usabilità osserva persone rappresentative mentre svolgono compiti, per individuare difficoltà di comprensione, navigazione ed efficienza."
      },
      {
        "number": 28,
        "text": "Quale delle seguenti opzioni destruttura correttamente un oggetto?",
        "options": [
          {
            "letter": "A",
            "text": "const {nome} = persona;"
          },
          {
            "letter": "B",
            "text": "const nome = {persona};"
          },
          {
            "letter": "C",
            "text": "const nome = persona[nome];"
          }
        ],
        "correct": "A",
        "rationale": "const {nome} = persona;",
        "explanation": "Il destructuring estrae proprietà o elementi in variabili con una sintassi dichiarativa, ad esempio const {name} = user, senza modificare l'oggetto originale."
      },
      {
        "number": 29,
        "text": "Qual è lo scopo di await?",
        "options": [
          {
            "letter": "A",
            "text": "Ritardare l'esecuzione di una funzione finché una Promise non è risolta"
          },
          {
            "letter": "B",
            "text": "Creare una nuova Promise"
          },
          {
            "letter": "C",
            "text": "Verificare se una funzione è asincrona"
          }
        ],
        "correct": "A",
        "rationale": "sospende la funzione finché la Promise è risolta",
        "explanation": "await sospende quella funzione async finché la Promise si conclude e restituisce il valore risolto; non blocca l'intero thread JavaScript."
      },
      {
        "number": 30,
        "text": "Quale attributo serve per visualizzare un testo alternativo in un'immagine?",
        "options": [
          {
            "letter": "A",
            "text": "title"
          },
          {
            "letter": "B",
            "text": "alt"
          },
          {
            "letter": "C",
            "text": "src"
          }
        ],
        "correct": "B",
        "rationale": "alt",
        "explanation": "L'attributo alt fornisce un'alternativa testuale all'immagine, letta dalle tecnologie assistive e mostrata quando la risorsa non è disponibile."
      }
    ],
    "id": "prova-2",
    "number": 2,
    "passScore": 18
  },
  {
    "heading": "Prova 3 - Test C per simulazioni",
    "title": "Test C per simulazioni",
    "date": "15 settembre 2025",
    "questions": [
      {
        "number": 1,
        "text": "Gli elementi essenziali di un moderno sistema Web sono:",
        "options": [
          {
            "letter": "A",
            "text": "Il web server, lo script engine, il firewall e il DBMS server"
          },
          {
            "letter": "B",
            "text": "Il web server, lo script engine, l'application server e il DBMS server"
          },
          {
            "letter": "C",
            "text": "Il web server, il partition server, l'application server e il DBMS server"
          }
        ],
        "correct": "B",
        "rationale": "web server, script engine, application server e DBMS server",
        "explanation": "Un sistema web moderno separa normalmente il servizio HTTP, l'esecuzione della logica applicativa e la persistenza: web server, motore di script o application server e DBMS collaborano per produrre la risposta."
      },
      {
        "number": 2,
        "text": "A technical instruction must begin with ____",
        "options": [
          {
            "letter": "A",
            "text": "a figure"
          },
          {
            "letter": "B",
            "text": "a warning"
          },
          {
            "letter": "C",
            "text": "an introduction"
          }
        ],
        "correct": "C",
        "rationale": "an introduction",
        "explanation": "L'introduzione chiarisce scopo, prerequisiti e risultato atteso dell'istruzione, dando al lettore il contesto necessario prima dei singoli passaggi."
      },
      {
        "number": 3,
        "text": "Which of these is a set of instructions?",
        "options": [
          {
            "letter": "A",
            "text": "operating manual"
          },
          {
            "letter": "B",
            "text": "notice"
          },
          {
            "letter": "C",
            "text": "report"
          }
        ],
        "correct": "A",
        "rationale": "operating manual",
        "explanation": "Un manuale operativo è precisamente una raccolta organizzata di istruzioni per installare, usare o mantenere un prodotto o un sistema."
      },
      {
        "number": 4,
        "text": "Which of these can be used for better understanding of an instruction?",
        "options": [
          {
            "letter": "A",
            "text": "figures"
          },
          {
            "letter": "B",
            "text": "complex words"
          },
          {
            "letter": "C",
            "text": "longer sentences"
          }
        ],
        "correct": "A",
        "rationale": "figures",
        "explanation": "Figure e diagrammi rendono visibili forma, posizione e sequenza delle operazioni, riducendo lo sforzo necessario per interpretare una descrizione solo verbale."
      },
      {
        "number": 5,
        "text": "The words underneath pictures, diagrams, or graphs are known as",
        "options": [
          {
            "letter": "A",
            "text": "Titles"
          },
          {
            "letter": "B",
            "text": "Captions"
          },
          {
            "letter": "C",
            "text": "Subheadings"
          }
        ],
        "correct": "B",
        "rationale": "Captions",
        "explanation": "Il testo posto sotto una figura, un grafico o un diagramma è la didascalia, o caption: identifica l'immagine e ne chiarisce significato o fonte."
      },
      {
        "number": 6,
        "text": "One way to avoid highlighting too much information is to",
        "options": [
          {
            "letter": "A",
            "text": "Highlight 4-6 words and phrases in each paragraph"
          },
          {
            "letter": "B",
            "text": "Highlight words or phrases in a descriptive section of text that might give clues about author's attitude"
          },
          {
            "letter": "C",
            "text": "Jot down questions you have while reading a difficult part of the text"
          }
        ],
        "correct": "A",
        "rationale": "evidenziare 4-6 parole o frasi per paragrafo",
        "explanation": "Limitare l'evidenziazione a poche parole chiave mantiene una gerarchia visiva; se quasi tutto è marcato, nulla risalta davvero."
      },
      {
        "number": 7,
        "text": "Quale modello di sicurezza assume che non ci sia fiducia intrinseca e richiede verifica in tutte le fasi?",
        "options": [
          {
            "letter": "A",
            "text": "Zero-Trust Architecture"
          },
          {
            "letter": "B",
            "text": "Defense-in-Depth"
          },
          {
            "letter": "C",
            "text": "Shift-Left Security"
          }
        ],
        "correct": "A",
        "rationale": "Zero-Trust Architecture",
        "explanation": "Zero Trust parte dal principio never trust, always verify: identità, dispositivo e richiesta vengono controllati continuamente, anche se provengono dalla rete interna."
      },
      {
        "number": 8,
        "text": "Individuare, fra le seguenti, l'affermazione corretta sulle catene di Markov",
        "options": [
          {
            "letter": "A",
            "text": "Lo stato futuro del sistema dipende dagli stati precedenti allo stato attuale"
          },
          {
            "letter": "B",
            "text": "Il numero di stati del sistema deve essere finito"
          },
          {
            "letter": "C",
            "text": "La probabilità di transizione in un passo da uno stato all'altro può non essere costante nel tempo"
          }
        ],
        "correct": "C",
        "rationale": "la probabilità di transizione può non essere costante nel tempo",
        "explanation": "Una catena di Markov può essere non omogenea: resta markoviana se il futuro dipende dallo stato corrente, anche quando le probabilità di transizione cambiano nel tempo."
      },
      {
        "number": 9,
        "text": "La forma proposizionale ¬ A è conseguenza logica della forma proposizionale (A→B) ∧ (A→¬B)",
        "options": [
          {
            "letter": "A",
            "text": "Si"
          },
          {
            "letter": "B",
            "text": "No"
          },
          {
            "letter": "C",
            "text": "Non si può verificare"
          }
        ],
        "correct": "A",
        "rationale": "Sì",
        "explanation": "Se A fosse vera, dalle due implicazioni seguirebbero contemporaneamente B e non B, una contraddizione; quindi ogni modello della premessa deve rendere A falsa."
      },
      {
        "number": 10,
        "text": "Un lavoratore che utilizza in qualità di videoterminalista le strumentazioni aziendali per più di 20 ore aziendali:",
        "options": [
          {
            "letter": "A",
            "text": "Deve essere sottoposti a visita medica periodica ogni tre mesi;"
          },
          {
            "letter": "B",
            "text": "E' obbligato ad usare occhiali di protezione (DPI);"
          },
          {
            "letter": "C",
            "text": "Fa una pausa di 15 minuti ogni 2 ore."
          }
        ],
        "correct": "C",
        "rationale": "pausa di 15 minuti ogni 2 ore",
        "explanation": "Per il videoterminalista il D.Lgs. 81/2008 prevede un'interruzione di quindici minuti ogni centoventi minuti di applicazione continuativa, salvo condizioni più favorevoli."
      },
      {
        "number": 11,
        "text": "Per cosa viene usato Nx nei progetti monorepo?",
        "options": [
          {
            "letter": "A",
            "text": "Per creare script bash personalizzati"
          },
          {
            "letter": "B",
            "text": "Per organizzare più progetti in un'unica codebase"
          },
          {
            "letter": "C",
            "text": "Per gestire i permessi dei file .gitignore"
          }
        ],
        "correct": "B",
        "rationale": "organizzare più progetti in un'unica codebase",
        "explanation": "Nx gestisce applicazioni e librerie nello stesso workspace, conoscendone le dipendenze per coordinare build, test e cache in un monorepo."
      },
      {
        "number": 12,
        "text": "A cosa servono le GitHub Actions?",
        "options": [
          {
            "letter": "A",
            "text": "Per eseguire automaticamente operazioni come test o deploy"
          },
          {
            "letter": "B",
            "text": "Per aggiornare automaticamente le dipendenze"
          },
          {
            "letter": "C",
            "text": "Per creare branch multipli da riga di comando"
          }
        ],
        "correct": "A",
        "rationale": "eseguire automaticamente operazioni come test o deploy",
        "explanation": "GitHub Actions esegue workflow in risposta a eventi del repository, automatizzando attività come build, test, controlli e distribuzioni."
      },
      {
        "number": 13,
        "text": "Quale tra i seguenti fattori migliora maggiormente l'esperienza utente (UX) in un sito web?",
        "options": [
          {
            "letter": "A",
            "text": "Animazioni in ogni sezione"
          },
          {
            "letter": "B",
            "text": "Uso di molti font diversi per distinguere le sezioni"
          },
          {
            "letter": "C",
            "text": "Navigazione chiara e tempi di caricamento rapidi"
          }
        ],
        "correct": "C",
        "rationale": "navigazione chiara e caricamento rapido",
        "explanation": "Una navigazione prevedibile riduce gli errori di orientamento e tempi di caricamento brevi riducono attesa e abbandono: entrambi incidono direttamente sull'esperienza d'uso."
      },
      {
        "number": 14,
        "text": "Cosa si intende per Matrice RACI?",
        "options": [
          {
            "letter": "A",
            "text": "È una matrice che mostra le criticità di un progetto"
          },
          {
            "letter": "B",
            "text": "È una matrice che viene utilizzata in modo specifico per svolgere l'analisi quanti-qualitativa dei rischi di un progetto"
          },
          {
            "letter": "C",
            "text": "È una matrice che mostra l'assegnazione delle diverse responsabilità delle risorse coinvolte sulle attività di un progetto"
          }
        ],
        "correct": "C",
        "rationale": "matrice di assegnazione delle responsabilità",
        "explanation": "RACI assegna per ogni attività chi è Responsible, Accountable, Consulted e Informed, rendendo espliciti responsabilità e canali di coinvolgimento."
      },
      {
        "number": 15,
        "text": "Un algoritmo ricorsivo tende ad aumentare l'utilizzo di memoria rispetto ad una soluzione iterativa ...",
        "options": [
          {
            "letter": "A",
            "text": "a causa dell'allocazione dei record di attivazione"
          },
          {
            "letter": "B",
            "text": "solo quando l'algoritmo coinvolge degli array"
          },
          {
            "letter": "C",
            "text": "perché il comportamento della ricorsione non è deterministico"
          }
        ],
        "correct": "A",
        "rationale": "allocazione dei record di attivazione",
        "explanation": "Ogni chiamata ricorsiva crea un record di attivazione nello stack con parametri, variabili e indirizzo di ritorno; molte chiamate annidate aumentano quindi la memoria usata."
      },
      {
        "number": 16,
        "text": "Nel linguaggio C un puntatore ad intero int *p;",
        "options": [
          {
            "letter": "A",
            "text": "occupa la stessa memoria di un puntatore a float"
          },
          {
            "letter": "B",
            "text": "occupa meno memoria di un puntatore a float"
          },
          {
            "letter": "C",
            "text": "occupa più memoria di un puntatore a float"
          }
        ],
        "correct": "A",
        "rationale": "stessa memoria di un puntatore a float",
        "explanation": "La dimensione di un puntatore dipende dall'architettura e non dal tipo puntato: int* e float* occupano normalmente lo stesso spazio nello stesso programma."
      },
      {
        "number": 17,
        "text": "Uno storage composto da 4 dischi configurati in RAID5 può funzionare correttamente anche quando sono funzionanti:",
        "options": [
          {
            "letter": "A",
            "text": "3 dischi"
          },
          {
            "letter": "B",
            "text": "2 dischi"
          },
          {
            "letter": "C",
            "text": "un solo disco"
          }
        ],
        "correct": "A",
        "rationale": "3 dischi",
        "explanation": "RAID 5 distribuisce dati e parità e tollera il guasto di un solo disco; con quattro dischi l'array resta operativo quando ne funzionano tre."
      },
      {
        "number": 18,
        "text": "Nel linguaggio Java, la compilazione di un sorgente tramite JAVAC produce ...",
        "options": [
          {
            "letter": "A",
            "text": "un altro sorgente JAVA"
          },
          {
            "letter": "B",
            "text": "un programma eseguibile nativo per la specifica architettura"
          },
          {
            "letter": "C",
            "text": "un modulo in bytecode"
          }
        ],
        "correct": "C",
        "rationale": "un modulo in bytecode",
        "explanation": "javac traduce il sorgente Java in bytecode nei file .class, un formato intermedio che la JVM interpreta o compila durante l'esecuzione."
      },
      {
        "number": 19,
        "text": "In una applicazione Spring BOOT, un componente può essere iniettato in un altro componente che necessiti delle sue funzionalità tramite l'annotazione:",
        "options": [
          {
            "letter": "A",
            "text": "@Inject"
          },
          {
            "letter": "B",
            "text": "@Bind"
          },
          {
            "letter": "C",
            "text": "@Autowired"
          }
        ],
        "correct": "C",
        "rationale": "@Autowired",
        "explanation": "@Autowired chiede al contenitore Spring di risolvere e fornire una dipendenza gestita; evita che il componente la costruisca direttamente con new."
      },
      {
        "number": 20,
        "text": "Una web application SPRING Boot può essere rilasciata come file JAR anche quando prevede l'uso di un application server. Questo è possibile perché:",
        "options": [
          {
            "letter": "A",
            "text": "Tomcat può installare file JAR come se fossero WAR"
          },
          {
            "letter": "B",
            "text": "SPRING Boot incorpora un application server embedded nel JAR"
          },
          {
            "letter": "C",
            "text": "Viene usato un application server remoto"
          }
        ],
        "correct": "B",
        "rationale": "Spring Boot incorpora un application server nel JAR",
        "explanation": "Il JAR eseguibile di Spring Boot include un server embedded e le dipendenze, quindi l'applicazione può avviarsi con java -jar senza un application server esterno."
      },
      {
        "number": 21,
        "text": "In che modo le API di AI in cloud semplificano lo sviluppo di applicazioni?",
        "options": [
          {
            "letter": "A",
            "text": "Permettono di integrare funzionalità di AI senza dover sviluppare e addestrare modelli da zero"
          },
          {
            "letter": "B",
            "text": "Richiedono sempre la riscrittura completa del codice esistente"
          },
          {
            "letter": "C",
            "text": "Sono utilizzabili solo per applicazioni di e-commerce"
          }
        ],
        "correct": "A",
        "rationale": "integrazione di funzioni AI senza creare modelli da zero",
        "explanation": "Le API cloud espongono modelli già addestrati dietro interfacce pronte, permettendo di aggiungere traduzione, visione o generazione senza progettare l'intero modello."
      },
      {
        "number": 22,
        "text": "Quale delle seguenti è una best practice quando si integrano servizi AI cloud in un'applicazione?",
        "options": [
          {
            "letter": "A",
            "text": "Gestire correttamente i costi e monitorare il consumo delle API"
          },
          {
            "letter": "B",
            "text": "Evitare ogni forma di documentazione per ridurre i tempi di sviluppo"
          },
          {
            "letter": "C",
            "text": "Utilizzare sempre un solo provider, senza possibilità di confronto"
          }
        ],
        "correct": "A",
        "rationale": "monitorare costi e consumo delle API",
        "explanation": "Le API AI sono spesso tariffate per richieste o token: misurare consumo, limiti ed errori evita costi inattesi e rende il servizio governabile."
      },
      {
        "number": 23,
        "text": "Quale tra le seguenti opzioni rappresenta una differenza fondamentale tra database relazionali e NoSQL?",
        "options": [
          {
            "letter": "A",
            "text": "I database relazionali non supportano transazioni, mentre i NoSQL sì"
          },
          {
            "letter": "B",
            "text": "I database NoSQL sono progettati per gestire dati non strutturati e scalabilità orizzontale"
          },
          {
            "letter": "C",
            "text": "I database relazionali non permettono la definizione di indici"
          }
        ],
        "correct": "B",
        "rationale": "NoSQL per dati non strutturati e scalabilità orizzontale",
        "explanation": "I database relazionali privilegiano schemi e relazioni vincolate; molte soluzioni NoSQL accettano strutture più flessibili e distribuzione orizzontale, con compromessi diversi."
      },
      {
        "number": 24,
        "text": "Quale comando SQL permette di aggiornare il valore di un attributo solo se una determinata condizione è soddisfatta?",
        "options": [
          {
            "letter": "A",
            "text": "UPDATE ... SET ... WHERE ..."
          },
          {
            "letter": "B",
            "text": "ALTER TABLE ... MODIFY ..."
          },
          {
            "letter": "C",
            "text": "INSERT INTO ... VALUES ..."
          }
        ],
        "correct": "A",
        "rationale": "UPDATE ... SET ... WHERE ...",
        "explanation": "UPDATE modifica righe esistenti, SET assegna il nuovo valore e WHERE limita l'operazione alle sole righe che soddisfano la condizione."
      },
      {
        "number": 25,
        "text": "Come si definisce una route che mostra il componente Home quando il percorso è \"/\" usando React Router?",
        "options": [
          {
            "letter": "A",
            "text": "<Route path=\"/\" component={Home} />"
          },
          {
            "letter": "B",
            "text": "<Route exact path=\"/\" element={<Home />} />"
          },
          {
            "letter": "C",
            "text": "<Route route=\"/\" render={Home} />"
          }
        ],
        "correct": "A",
        "rationale": "<Route path=\"/\" component={Home} />",
        "explanation": "Nella sintassi di React Router v5, Route associa path='/' al componente Home tramite la prop component; le altre forme proposte non definiscono correttamente la rotta."
      },
      {
        "number": 26,
        "text": "Come si accede ai parametri dell'URL in un componente con React Router?",
        "options": [
          {
            "letter": "A",
            "text": "useParams()"
          },
          {
            "letter": "B",
            "text": "useHistory()"
          },
          {
            "letter": "C",
            "text": "useRouteMatch()"
          }
        ],
        "correct": "A",
        "rationale": "useParams()",
        "explanation": "useParams legge i parametri dinamici riconosciuti dalla rotta corrente e li restituisce al componente come oggetto chiave-valore."
      },
      {
        "number": 27,
        "text": "Durante un test di usabilità, cosa si osserva principalmente?",
        "options": [
          {
            "letter": "A",
            "text": "Il tempo di compilazione del codice"
          },
          {
            "letter": "B",
            "text": "La quantità di richieste HTTP inviate"
          },
          {
            "letter": "C",
            "text": "Il comportamento e le difficoltà degli utenti mentre usano l'interfaccia"
          }
        ],
        "correct": "C",
        "rationale": "comportamento e difficoltà degli utenti",
        "explanation": "Nel test di usabilità si osservano azioni, esitazioni, errori e strategie degli utenti: questi comportamenti rivelano problemi che una semplice opinione può non mostrare."
      },
      {
        "number": 28,
        "text": "Cosa succede se chiami let x = 5; let x = 10; nello stesso blocco?",
        "options": [
          {
            "letter": "A",
            "text": "Viene sovrascritto il valore senza errori"
          },
          {
            "letter": "B",
            "text": "Viene ignorato il secondo valore"
          },
          {
            "letter": "C",
            "text": "Si genera un errore di sintassi"
          }
        ],
        "correct": "C",
        "rationale": "errore di sintassi",
        "explanation": "let ha scope di blocco e non può essere dichiarato due volte nello stesso scope; il parser segnala quindi un SyntaxError prima dell'esecuzione."
      },
      {
        "number": 29,
        "text": "Come si definisce un valore predefinito per un parametro di funzione in ES6?",
        "options": [
          {
            "letter": "A",
            "text": "function saluta(nome = 'ospite')"
          },
          {
            "letter": "B",
            "text": "function saluta(default nome = 'ospite')"
          },
          {
            "letter": "C",
            "text": "function saluta(?nome = 'ospite')"
          }
        ],
        "correct": "A",
        "rationale": "function saluta(nome = 'ospite')",
        "explanation": "In ES6 il valore dopo = nella lista dei parametri viene usato quando l'argomento è assente o undefined, come nome='ospite'."
      },
      {
        "number": 30,
        "text": "Quale proprietà CSS cambia il colore del testo?",
        "options": [
          {
            "letter": "A",
            "text": "text-style"
          },
          {
            "letter": "B",
            "text": "font-color"
          },
          {
            "letter": "C",
            "text": "color"
          }
        ],
        "correct": "C",
        "rationale": "color",
        "explanation": "La proprietà CSS color imposta il colore del contenuto testuale; background-color modifica invece lo sfondo dell'elemento."
      }
    ],
    "id": "prova-3",
    "number": 3,
    "passScore": 18
  },
  {
    "heading": "Prova 4 - Prova di allenamento alternativa, Test A",
    "title": "Prova di allenamento alternativa, Test A",
    "date": "8 giugno 2026",
    "questions": [
      {
        "number": 1,
        "text": "Per la funzione g(x)=x^2+6, quale affermazione è vera?",
        "options": [
          {
            "letter": "A",
            "text": "g(x) può assumere valori negativi"
          },
          {
            "letter": "B",
            "text": "g(x) ha un minimo in x=0"
          },
          {
            "letter": "C",
            "text": "g(x) ha un massimo in x=0"
          }
        ],
        "correct": "B",
        "rationale": "g(x) ha un minimo in x=0",
        "explanation": "g(x)=x²+6 è una parabola rivolta verso l'alto; x² è minimo e vale zero in x=0, quindi il minimo della funzione è 6 nello stesso punto."
      },
      {
        "number": 2,
        "text": "Which sentence correctly uses two gerunds as the subject?",
        "options": [
          {
            "letter": "A",
            "text": "Designing and testing interfaces takes time."
          },
          {
            "letter": "B",
            "text": "Design and testing interfaces takes time."
          },
          {
            "letter": "C",
            "text": "To design and testing interfaces take time."
          }
        ],
        "correct": "A",
        "rationale": "Designing and testing interfaces takes time",
        "explanation": "Designing e testing sono gerundi coordinati che formano un'unica attività composta; per questo il gruppo può reggere il verbo singolare takes."
      },
      {
        "number": 3,
        "text": "In technical instructions, how can a decision-tree step be written clearly?",
        "options": [
          {
            "letter": "A",
            "text": "Use if/then conditions with numbered branches"
          },
          {
            "letter": "B",
            "text": "Use one long paragraph with no labels"
          },
          {
            "letter": "C",
            "text": "Use unrelated bullet lists only"
          }
        ],
        "correct": "A",
        "rationale": "usare condizioni if/then con rami numerati",
        "explanation": "La forma if/then rende esplicita la condizione e numera i rami alternativi, permettendo al lettore di seguire senza ambiguità il percorso applicabile."
      },
      {
        "number": 4,
        "text": "Sara and Marco _____ to attach the requested file, so the tutor has asked them to resend the message.",
        "options": [
          {
            "letter": "A",
            "text": "is always forgetting"
          },
          {
            "letter": "B",
            "text": "are always forgetting"
          },
          {
            "letter": "C",
            "text": "always forgets"
          }
        ],
        "correct": "B",
        "rationale": "are always forgetting",
        "explanation": "Il present continuous con always esprime qui un comportamento ripetuto e irritante: Sara and Marco è plurale, quindi richiede are always forgetting."
      },
      {
        "number": 5,
        "text": "A teacher writes an email asking students to use a clear subject, one request per message and a deadline. What is the purpose?",
        "options": [
          {
            "letter": "A",
            "text": "To explain professional email conventions"
          },
          {
            "letter": "B",
            "text": "To publish exam grades"
          },
          {
            "letter": "C",
            "text": "To cancel the course"
          }
        ],
        "correct": "A",
        "rationale": "spiegare le convenzioni delle email professionali",
        "explanation": "Oggetto chiaro, una richiesta per messaggio e scadenza sono convenzioni che rendono una email professionale identificabile, azionabile e facile da archiviare."
      },
      {
        "number": 6,
        "text": "In a risk register, consequences are clearer when they are:",
        "options": [
          {
            "letter": "A",
            "text": "linked to defined impact levels"
          },
          {
            "letter": "B",
            "text": "listed as random stories"
          },
          {
            "letter": "C",
            "text": "sorted by the alphabet"
          }
        ],
        "correct": "A",
        "rationale": "conseguenze collegate a livelli di impatto definiti",
        "explanation": "Collegare le conseguenze a livelli di impatto definiti rende confrontabili i rischi e consente di assegnare priorità con criteri osservabili."
      },
      {
        "number": 7,
        "text": "Nel lavoro Agile, perché si raccolgono feedback frequenti?",
        "options": [
          {
            "letter": "A",
            "text": "Per adattare il prodotto al valore reale atteso"
          },
          {
            "letter": "B",
            "text": "Per evitare qualsiasi pianificazione"
          },
          {
            "letter": "C",
            "text": "Per eliminare il ruolo del team"
          }
        ],
        "correct": "A",
        "rationale": "adattare il prodotto al valore reale atteso",
        "explanation": "Il feedback frequente verifica se l'incremento produce davvero valore e permette di correggere prodotto e priorità prima di accumulare lavoro non utile."
      },
      {
        "number": 8,
        "text": "Qual è il riferimento normativo principale per salute e sicurezza sul lavoro in Italia?",
        "options": [
          {
            "letter": "A",
            "text": "D.Lgs. 81/2008"
          },
          {
            "letter": "B",
            "text": "Codice Civile art. 2043"
          },
          {
            "letter": "C",
            "text": "D.Lgs. 196/2003"
          }
        ],
        "correct": "A",
        "rationale": "D.Lgs. 81/2008",
        "explanation": "Il D.Lgs. 81/2008 è il Testo unico di riferimento che disciplina obblighi, responsabilità e misure di prevenzione per la sicurezza sul lavoro in Italia."
      },
      {
        "number": 9,
        "text": "Quanti valori distinti si rappresentano con 4 bit?",
        "options": [
          {
            "letter": "A",
            "text": "4"
          },
          {
            "letter": "B",
            "text": "8"
          },
          {
            "letter": "C",
            "text": "16"
          }
        ],
        "correct": "C",
        "rationale": "16",
        "explanation": "Ogni bit ha due stati; quattro bit producono 2^4=16 combinazioni, che possono rappresentare i valori senza segno da 0 a 15."
      },
      {
        "number": 10,
        "text": "Cosa avviene prima dell'esecuzione di un programma scritto in un linguaggio compilato?",
        "options": [
          {
            "letter": "A",
            "text": "Il codice sorgente viene tradotto in codice eseguibile"
          },
          {
            "letter": "B",
            "text": "Ogni riga viene interpretata dal browser"
          },
          {
            "letter": "C",
            "text": "Il processore legge direttamente il testo del programma"
          }
        ],
        "correct": "A",
        "rationale": "il sorgente viene tradotto in codice eseguibile",
        "explanation": "Un compilatore traduce il programma sorgente in codice oggetto, macchina o intermedio prima che il programma venga eseguito dal sistema."
      },
      {
        "number": 11,
        "text": "Quale istruzione SQL aggiunge una riga a una tabella?",
        "options": [
          {
            "letter": "A",
            "text": "INSERT INTO"
          },
          {
            "letter": "B",
            "text": "ORDER BY"
          },
          {
            "letter": "C",
            "text": "DROP TABLE"
          }
        ],
        "correct": "A",
        "rationale": "INSERT INTO",
        "explanation": "INSERT INTO aggiunge nuove righe indicando tabella, eventuali colonne e valori; UPDATE modifica righe già presenti e SELECT le legge."
      },
      {
        "number": 12,
        "text": "Quale clausola ordina i risultati in senso crescente o decrescente?",
        "options": [
          {
            "letter": "A",
            "text": "ORDER BY"
          },
          {
            "letter": "B",
            "text": "WHERE"
          },
          {
            "letter": "C",
            "text": "HAVING"
          }
        ],
        "correct": "A",
        "rationale": "ORDER BY",
        "explanation": "ORDER BY ordina il risultato secondo una o più colonne; ASC indica ordine crescente e DESC ordine decrescente."
      },
      {
        "number": 13,
        "text": "Quando è ragionevole applicare un modello analitico alle prestazioni di un sistema?",
        "options": [
          {
            "letter": "A",
            "text": "Quando il sistema è in condizioni stabili"
          },
          {
            "letter": "B",
            "text": "Quando i dati cambiano in modo imprevedibile"
          },
          {
            "letter": "C",
            "text": "Solo quando non esistono utenti"
          }
        ],
        "correct": "A",
        "rationale": "quando il sistema è in condizioni stabili",
        "explanation": "Un modello analitico stazionario presuppone tassi e distribuzioni stabili, così medie di code, tempi e utilizzi rappresentano il comportamento di lungo periodo."
      },
      {
        "number": 14,
        "text": "Quale combinazione descrive meglio lo sviluppo Front-End web?",
        "options": [
          {
            "letter": "A",
            "text": "HTML per struttura, CSS per stile, JavaScript per interazione"
          },
          {
            "letter": "B",
            "text": "SQL per stile, Java per markup, Git per layout"
          },
          {
            "letter": "C",
            "text": "Docker per testi, HTML per database, CSS per server"
          }
        ],
        "correct": "A",
        "rationale": "HTML, CSS e JavaScript",
        "explanation": "HTML struttura e descrive i contenuti, CSS ne controlla presentazione e layout, JavaScript gestisce comportamento e interazioni nel browser."
      },
      {
        "number": 15,
        "text": "Un layout responsive:",
        "options": [
          {
            "letter": "A",
            "text": "si adatta a schermi e dispositivi diversi"
          },
          {
            "letter": "B",
            "text": "funziona solo su desktop"
          },
          {
            "letter": "C",
            "text": "cambia il codice backend a ogni richiesta"
          }
        ],
        "correct": "A",
        "rationale": "si adatta a schermi e dispositivi diversi",
        "explanation": "Un layout responsive usa griglie fluide, media query e contenuti adattabili per restare leggibile e utilizzabile su viewport differenti."
      },
      {
        "number": 16,
        "text": "Quale tecnologia permette di reagire a click, input e altri eventi nel browser?",
        "options": [
          {
            "letter": "A",
            "text": "JavaScript"
          },
          {
            "letter": "B",
            "text": "SQL"
          },
          {
            "letter": "C",
            "text": "XML Schema"
          }
        ],
        "correct": "A",
        "rationale": "JavaScript",
        "explanation": "JavaScript registra gestori per eventi del browser come click, input e submit, aggiornando interfaccia e logica quando tali eventi avvengono."
      },
      {
        "number": 17,
        "text": "Un sistema operativo multitasking consente:",
        "options": [
          {
            "letter": "A",
            "text": "a più processi di avanzare condividendo la CPU"
          },
          {
            "letter": "B",
            "text": "a un solo programma di usare tutta la memoria"
          },
          {
            "letter": "C",
            "text": "solo l'accesso di più utenti remoti"
          }
        ],
        "correct": "A",
        "rationale": "più processi avanzano condividendo la CPU",
        "explanation": "Nel multitasking il sistema operativo alterna o distribuisce l'uso della CPU tra processi, dando l'impressione che più attività avanzino insieme."
      },
      {
        "number": 18,
        "text": "Perché Java viene spesso definito ibrido?",
        "options": [
          {
            "letter": "A",
            "text": "Perché compila in bytecode poi eseguito dalla JVM"
          },
          {
            "letter": "B",
            "text": "Perché non usa classi"
          },
          {
            "letter": "C",
            "text": "Perché funziona solo come script HTML"
          }
        ],
        "correct": "A",
        "rationale": "compila in bytecode eseguito dalla JVM",
        "explanation": "Java è considerato ibrido perché javac compila in bytecode portabile e la JVM lo interpreta o lo ricompila just-in-time sul sistema ospite."
      },
      {
        "number": 19,
        "text": "Una scansione SCA serve soprattutto a:",
        "options": [
          {
            "letter": "A",
            "text": "individuare vulnerabilità note nelle librerie usate dal progetto"
          },
          {
            "letter": "B",
            "text": "disegnare l'interfaccia utente"
          },
          {
            "letter": "C",
            "text": "configurare il DNS pubblico"
          }
        ],
        "correct": "A",
        "rationale": "individua vulnerabilità note nelle librerie",
        "explanation": "La Software Composition Analysis inventaria dipendenze e versioni e le confronta con vulnerabilità note, licenze e componenti obsoleti."
      },
      {
        "number": 20,
        "text": "In React, JSX permette di:",
        "options": [
          {
            "letter": "A",
            "text": "scrivere markup dentro il codice JavaScript"
          },
          {
            "letter": "B",
            "text": "creare tabelle SQL"
          },
          {
            "letter": "C",
            "text": "sostituire completamente CSS"
          }
        ],
        "correct": "A",
        "rationale": "markup dentro il codice JavaScript",
        "explanation": "JSX consente di descrivere la struttura dell'interfaccia con una sintassi simile a markup dentro JavaScript, poi trasformata in elementi React."
      },
      {
        "number": 21,
        "text": "Le props in React sono usate per:",
        "options": [
          {
            "letter": "A",
            "text": "passare informazioni dal componente padre al figlio"
          },
          {
            "letter": "B",
            "text": "salvare password nel browser"
          },
          {
            "letter": "C",
            "text": "modificare direttamente il DOM senza React"
          }
        ],
        "correct": "A",
        "rationale": "passare informazioni dal padre al figlio",
        "explanation": "Le props sono input forniti dal componente padre al figlio; il figlio le legge per configurarsi ma non dovrebbe modificarle direttamente."
      },
      {
        "number": 22,
        "text": "In una web app Java, una servlet può svolgere il ruolo di:",
        "options": [
          {
            "letter": "A",
            "text": "controller"
          },
          {
            "letter": "B",
            "text": "database fisico"
          },
          {
            "letter": "C",
            "text": "foglio di stile"
          }
        ],
        "correct": "A",
        "rationale": "controller",
        "explanation": "Una servlet riceve richieste HTTP, coordina la logica e sceglie la risposta o vista: queste sono responsabilità tipiche del controller MVC."
      },
      {
        "number": 23,
        "text": "Quale tecnologia Java è legata alla persistenza dei dati?",
        "options": [
          {
            "letter": "A",
            "text": "JPA"
          },
          {
            "letter": "B",
            "text": "CSS"
          },
          {
            "letter": "C",
            "text": "SMTP"
          }
        ],
        "correct": "A",
        "rationale": "JPA",
        "explanation": "JPA definisce il mapping tra classi Java e dati persistenti e le operazioni per gestire entità, relazioni e query."
      },
      {
        "number": 24,
        "text": "La dependency injection in Spring aiuta a:",
        "options": [
          {
            "letter": "A",
            "text": "fornire automaticamente le dipendenze agli oggetti"
          },
          {
            "letter": "B",
            "text": "convertire HTML in SQL"
          },
          {
            "letter": "C",
            "text": "eseguire backup del browser"
          }
        ],
        "correct": "A",
        "rationale": "fornire automaticamente le dipendenze",
        "explanation": "La dependency injection fa fornire dal contenitore gli oggetti necessari a un componente, riducendo accoppiamento e costruzione manuale delle dipendenze."
      },
      {
        "number": 25,
        "text": "Un test UI controlla principalmente:",
        "options": [
          {
            "letter": "A",
            "text": "comportamento di pulsanti, form e flussi visibili"
          },
          {
            "letter": "B",
            "text": "solo indici del database"
          },
          {
            "letter": "C",
            "text": "solo commenti del codice"
          }
        ],
        "correct": "A",
        "rationale": "comportamento di pulsanti, form e flussi visibili",
        "explanation": "Un test UI esercita controlli e percorsi visibili, verificando che pulsanti, form, messaggi e navigazione reagiscano come previsto."
      },
      {
        "number": 26,
        "text": "Uno unit test dovrebbe verificare:",
        "options": [
          {
            "letter": "A",
            "text": "una piccola unità di codice in modo isolato"
          },
          {
            "letter": "B",
            "text": "tutte le integrazioni esterne insieme"
          },
          {
            "letter": "C",
            "text": "la rete aziendale"
          }
        ],
        "correct": "A",
        "rationale": "una piccola unità di codice isolata",
        "explanation": "Uno unit test isola una piccola unità, come una funzione o classe, così un eventuale errore è rapido da localizzare e il test resta deterministico."
      },
      {
        "number": 27,
        "text": "La UX valuta soprattutto:",
        "options": [
          {
            "letter": "A",
            "text": "la qualità complessiva dell'esperienza d'uso"
          },
          {
            "letter": "B",
            "text": "solo il colore del logo"
          },
          {
            "letter": "C",
            "text": "solo il linguaggio di programmazione"
          }
        ],
        "correct": "A",
        "rationale": "qualità complessiva dell'esperienza d'uso",
        "explanation": "La UX considera l'esperienza complessiva: efficacia, efficienza, comprensibilità, accessibilità e soddisfazione durante l'uso del prodotto."
      },
      {
        "number": 28,
        "text": "Quale fattore ha contribuito alla crescita recente dell'AI?",
        "options": [
          {
            "letter": "A",
            "text": "Disponibilità di grandi quantità di dati"
          },
          {
            "letter": "B",
            "text": "Riduzione totale della memoria RAM"
          },
          {
            "letter": "C",
            "text": "Eliminazione delle GPU"
          }
        ],
        "correct": "A",
        "rationale": "disponibilità di grandi quantità di dati",
        "explanation": "Grandi dataset digitali hanno fornito agli algoritmi molti esempi da cui apprendere, migliorando addestramento e capacità di generalizzazione dei modelli."
      },
      {
        "number": 29,
        "text": "Quale relazione è corretta?",
        "options": [
          {
            "letter": "A",
            "text": "Deep Learning dentro Machine Learning dentro AI"
          },
          {
            "letter": "B",
            "text": "AI dentro Deep Learning dentro Machine Learning"
          },
          {
            "letter": "C",
            "text": "Machine Learning e AI sono solo sinonimi"
          }
        ],
        "correct": "A",
        "rationale": "Deep Learning ⊂ Machine Learning ⊂ AI",
        "explanation": "Il Deep Learning è una famiglia di tecniche del Machine Learning, che a sua volta è uno degli approcci usati nel campo più ampio dell'AI."
      },
      {
        "number": 30,
        "text": "Una pipeline CI/CD serve a:",
        "options": [
          {
            "letter": "A",
            "text": "automatizzare build, test e rilascio"
          },
          {
            "letter": "B",
            "text": "disegnare icone manualmente"
          },
          {
            "letter": "C",
            "text": "scrivere contratti legali"
          }
        ],
        "correct": "A",
        "rationale": "automatizzare build, test e rilascio",
        "explanation": "Una pipeline CI/CD rende ripetibili build, test e distribuzione, fornendo feedback rapido e riducendo gli errori delle procedure manuali."
      },
      {
        "number": 31,
        "text": "GitHub Actions permette di:",
        "options": [
          {
            "letter": "A",
            "text": "eseguire workflow automatici collegati al repository"
          },
          {
            "letter": "B",
            "text": "sostituire il database relazionale"
          },
          {
            "letter": "C",
            "text": "modificare la CPU del server"
          }
        ],
        "correct": "A",
        "rationale": "eseguire workflow automatici collegati al repository",
        "explanation": "GitHub Actions collega workflow YAML agli eventi del repository e li esegue su runner per automatizzare test, build, analisi e deploy."
      }
    ],
    "id": "prova-4",
    "number": 4,
    "passScore": 18
  },
  {
    "heading": "Prova 5 - Simulazione A",
    "title": "Simulazione A",
    "date": "non indicata",
    "questions": [
      {
        "number": 1,
        "text": "Per la funzione f(x)=x^2-6x+10, quale affermazione è corretta?",
        "options": [
          {
            "letter": "A",
            "text": "ha un punto di minimo in x=3"
          },
          {
            "letter": "B",
            "text": "ha un punto di massimo locale in x=3"
          },
          {
            "letter": "C",
            "text": "ha un punto di minimo in x=-3"
          }
        ],
        "correct": "A",
        "rationale": "minimo in x=3",
        "explanation": "Nella forma canonica a(x-h)²+k il vertice ha ascissa h; per la funzione proposta il quadrato si annulla in x=3, dove si trova il minimo."
      },
      {
        "number": 2,
        "text": "Which sentence correctly uses two gerunds as the subject?",
        "options": [
          {
            "letter": "A",
            "text": "Testing and documenting the release requires attention."
          },
          {
            "letter": "B",
            "text": "Testing the release and documentation require attention."
          },
          {
            "letter": "C",
            "text": "Testing and to document the release requires attention."
          }
        ],
        "correct": "A",
        "rationale": "Testing and documenting the release requires attention",
        "explanation": "Due gerundi coordinati possono descrivere un'attività composta considerata nel suo insieme; la costruzione corretta mantiene accordo e parallelismo tra i due termini."
      },
      {
        "number": 3,
        "text": "In a professional email, what makes a call-to-action effective?",
        "options": [
          {
            "letter": "A",
            "text": "It explains the background but leaves the next step to infer."
          },
          {
            "letter": "B",
            "text": "It asks for availability without specifying the required deliverable."
          },
          {
            "letter": "C",
            "text": "It states the requested action and the deadline clearly."
          }
        ],
        "correct": "C",
        "rationale": "indica chiaramente azione richiesta e scadenza",
        "explanation": "Una call to action indica in modo esplicito il passo successivo richiesto al lettore, trasformando il messaggio in un'azione concreta e verificabile."
      },
      {
        "number": 4,
        "text": "A customer calls while Ms Green is unavailable. Which reply is most appropriate?",
        "options": [
          {
            "letter": "A",
            "text": "Ms Green is not at her desk; please try later today."
          },
          {
            "letter": "B",
            "text": "I can transfer you only if the matter is urgent."
          },
          {
            "letter": "C",
            "text": "I am afraid Ms Green is unavailable; may I take a message?"
          }
        ],
        "correct": "C",
        "rationale": "comunica l'indisponibilità e propone di prendere un messaggio",
        "explanation": "Una risposta telefonica professionale identifica interlocutore o organizzazione, usa un tono cortese e raccoglie con precisione il motivo della chiamata."
      },
      {
        "number": 5,
        "text": "In technical documentation, why are reusable modules useful?",
        "options": [
          {
            "letter": "A",
            "text": "They make each document independent even when the same content is repeated."
          },
          {
            "letter": "B",
            "text": "They let teams update shared topics consistently across documents."
          },
          {
            "letter": "C",
            "text": "They require duplicated sections to be reviewed separately in each document."
          }
        ],
        "correct": "B",
        "rationale": "aggiornare contenuti condivisi coerentemente",
        "explanation": "Suddividere il software in moduli con responsabilità definite permette di riusarli, provarli e sostituirli senza duplicare la stessa logica in più punti."
      },
      {
        "number": 6,
        "text": "In a risk matrix, consequence descriptions should usually be:",
        "options": [
          {
            "letter": "A",
            "text": "based mainly on who reported the risk and when it was logged"
          },
          {
            "letter": "B",
            "text": "kept generic so the same wording fits every severity level"
          },
          {
            "letter": "C",
            "text": "linked to shared severity levels and observable effects"
          }
        ],
        "correct": "C",
        "rationale": "conseguenze collegate a livelli di severità ed effetti osservabili",
        "explanation": "Una matrice dei rischi combina probabilità e impatto per confrontare gli eventi e stabilire quali richiedono trattamento prioritario."
      },
      {
        "number": 7,
        "text": "Qual è lo scopo principale di una Sprint Review?",
        "options": [
          {
            "letter": "A",
            "text": "raccogliere feedback sull'incremento prodotto"
          },
          {
            "letter": "B",
            "text": "analizzare soprattutto il processo di lavoro interno al team"
          },
          {
            "letter": "C",
            "text": "stimare in dettaglio tutte le attività dello sprint successivo"
          }
        ],
        "correct": "A",
        "rationale": "raccogliere feedback sull'incremento prodotto",
        "explanation": "La Sprint Review ispeziona l'incremento con gli stakeholder e raccoglie feedback utile ad adattare Product Backlog e prossimi obiettivi."
      },
      {
        "number": 8,
        "text": "Secondo il D.Lgs. 81/2008, il lavoratore deve:",
        "options": [
          {
            "letter": "A",
            "text": "applicare le procedure solo quando riceve un incarico scritto specifico"
          },
          {
            "letter": "B",
            "text": "segnalare i rischi solo se riguardano direttamente la propria mansione"
          },
          {
            "letter": "C",
            "text": "prendersi cura della propria sicurezza e di quella delle altre persone presenti"
          }
        ],
        "correct": "C",
        "rationale": "tutelare la propria sicurezza e quella degli altri",
        "explanation": "L'articolo 20 richiede al lavoratore di prendersi cura della sicurezza propria e delle altre persone coinvolte dalle sue azioni o omissioni."
      },
      {
        "number": 9,
        "text": "Quanti valori diversi sono rappresentabili con 5 bit?",
        "options": [
          {
            "letter": "A",
            "text": "16"
          },
          {
            "letter": "B",
            "text": "32"
          },
          {
            "letter": "C",
            "text": "31"
          }
        ],
        "correct": "B",
        "rationale": "32",
        "explanation": "Cinque bit generano 2^5=32 configurazioni distinte; il valore 31 è soltanto il massimo rappresentabile senza segno contando da zero."
      },
      {
        "number": 10,
        "text": "Quale struttura dati segue la logica FIFO?",
        "options": [
          {
            "letter": "A",
            "text": "pila"
          },
          {
            "letter": "B",
            "text": "array ordinato per valore"
          },
          {
            "letter": "C",
            "text": "coda"
          }
        ],
        "correct": "C",
        "rationale": "coda",
        "explanation": "FIFO significa first in, first out: nella coda l'elemento inserito per primo è anche il primo a essere rimosso."
      },
      {
        "number": 11,
        "text": "Quale clausola SQL filtra i gruppi dopo un GROUP BY?",
        "options": [
          {
            "letter": "A",
            "text": "WHERE"
          },
          {
            "letter": "B",
            "text": "HAVING"
          },
          {
            "letter": "C",
            "text": "ORDER BY"
          }
        ],
        "correct": "B",
        "rationale": "HAVING",
        "explanation": "WHERE filtra le righe prima del raggruppamento; HAVING filtra invece i gruppi già prodotti da GROUP BY, anche usando funzioni aggregate."
      },
      {
        "number": 12,
        "text": "Quale istruzione SQL modifica righe già presenti in una tabella?",
        "options": [
          {
            "letter": "A",
            "text": "INSERT"
          },
          {
            "letter": "B",
            "text": "ALTER TABLE"
          },
          {
            "letter": "C",
            "text": "UPDATE"
          }
        ],
        "correct": "C",
        "rationale": "UPDATE",
        "explanation": "UPDATE cambia i valori di righe esistenti tramite SET ed eventualmente WHERE; INSERT crea nuove righe e ALTER modifica la struttura della tabella."
      },
      {
        "number": 13,
        "text": "La disponibilità di un servizio misura soprattutto:",
        "options": [
          {
            "letter": "A",
            "text": "il tempo medio necessario a completare una singola richiesta"
          },
          {
            "letter": "B",
            "text": "la capacità massima di elaborare richieste per unità di tempo"
          },
          {
            "letter": "C",
            "text": "la probabilità che il servizio sia operativo quando richiesto"
          }
        ],
        "correct": "C",
        "rationale": "probabilità che il servizio sia operativo quando richiesto",
        "explanation": "La disponibilità esprime la probabilità o percentuale di tempo in cui il servizio è funzionante e accessibile quando l'utente ne ha bisogno."
      },
      {
        "number": 14,
        "text": "Quale affermazione descrive correttamente il ruolo di CSS?",
        "options": [
          {
            "letter": "A",
            "text": "definisce la struttura semantica principale dei contenuti"
          },
          {
            "letter": "B",
            "text": "definisce presentazione e layout degli elementi HTML"
          },
          {
            "letter": "C",
            "text": "aggiunge logica applicativa persistente lato browser"
          }
        ],
        "correct": "B",
        "rationale": "presentazione e layout degli elementi HTML",
        "explanation": "CSS controlla aspetto e disposizione degli elementi HTML, inclusi colori, spaziature, tipografia e layout; non definisce la semantica primaria del documento."
      },
      {
        "number": 15,
        "text": "Un layout responsive dovrebbe:",
        "options": [
          {
            "letter": "A",
            "text": "adattarsi a dimensioni e orientamenti diversi dello schermo"
          },
          {
            "letter": "B",
            "text": "ridurre solo la dimensione del testo mantenendo invariata la griglia"
          },
          {
            "letter": "C",
            "text": "servire fogli di stile separati senza modificare il layout"
          }
        ],
        "correct": "A",
        "rationale": "adattarsi a dimensioni e orientamenti differenti",
        "explanation": "Il responsive design riorganizza dimensioni e disposizione in base allo spazio disponibile, non si limita a rimpicciolire il testo."
      },
      {
        "number": 16,
        "text": "HTTP/1.1 utilizza tipicamente quale protocollo di trasporto?",
        "options": [
          {
            "letter": "A",
            "text": "TCP"
          },
          {
            "letter": "B",
            "text": "UDP"
          },
          {
            "letter": "C",
            "text": "QUIC"
          }
        ],
        "correct": "A",
        "rationale": "TCP",
        "explanation": "HTTP/1.1 usa normalmente TCP, che fornisce un flusso affidabile e ordinato; QUIC è alla base di HTTP/3, mentre UDP da solo non offre tali garanzie."
      },
      {
        "number": 17,
        "text": "In Java, una classe può:",
        "options": [
          {
            "letter": "A",
            "text": "estendere più classi concrete contemporaneamente"
          },
          {
            "letter": "B",
            "text": "implementare più interfacce"
          },
          {
            "letter": "C",
            "text": "implementare una sola interfaccia se estende già una classe"
          }
        ],
        "correct": "B",
        "rationale": "implementare più interfacce",
        "explanation": "Una classe Java può estendere una sola classe ma implementare più interfacce, combinando così diversi contratti di comportamento."
      },
      {
        "number": 18,
        "text": "Per memorizzare password in modo sicuro si dovrebbe usare:",
        "options": [
          {
            "letter": "A",
            "text": "hashing veloce senza salt per semplificare il confronto"
          },
          {
            "letter": "B",
            "text": "cifratura reversibile con chiave condivisa dall'applicazione"
          },
          {
            "letter": "C",
            "text": "hashing robusto con salt"
          }
        ],
        "correct": "C",
        "rationale": "hashing robusto con salt",
        "explanation": "Le password vanno trasformate con funzioni lente e robuste e un salt unico: il salt ostacola tabelle precalcolate e l'alto costo rallenta i tentativi massivi."
      },
      {
        "number": 19,
        "text": "In React, a cosa servono le props?",
        "options": [
          {
            "letter": "A",
            "text": "a passare dati da un componente padre a un componente figlio"
          },
          {
            "letter": "B",
            "text": "a conservare valori interni modificabili dal componente figlio"
          },
          {
            "letter": "C",
            "text": "a sincronizzare automaticamente lo stato globale dell'applicazione"
          }
        ],
        "correct": "A",
        "rationale": "passare dati dal componente padre al figlio",
        "explanation": "Le props trasportano dati dal padre al figlio e sono input in sola lettura; lo stato interno modificabile viene invece gestito dal componente."
      },
      {
        "number": 20,
        "text": "Quale regola sugli Hooks è corretta?",
        "options": [
          {
            "letter": "A",
            "text": "possono essere chiamati condizionatamente se il ramo è sempre prevedibile"
          },
          {
            "letter": "B",
            "text": "vanno chiamati al livello più alto del componente"
          },
          {
            "letter": "C",
            "text": "devono essere dichiarati dentro funzioni annidate per isolare lo stato"
          }
        ],
        "correct": "B",
        "rationale": "chiamare gli Hooks al livello più alto",
        "explanation": "Gli Hooks devono essere chiamati sempre nello stesso ordine al livello superiore del componente o di un custom Hook, non dentro condizioni o cicli."
      },
      {
        "number": 21,
        "text": "Nel modello MVC Java web, una servlet può svolgere il ruolo di:",
        "options": [
          {
            "letter": "A",
            "text": "view responsabile della sola presentazione HTML"
          },
          {
            "letter": "B",
            "text": "controller"
          },
          {
            "letter": "C",
            "text": "entità persistente mappata sul database"
          }
        ],
        "correct": "B",
        "rationale": "controller",
        "explanation": "Nel pattern MVC la servlet interpreta la richiesta e coordina modello e vista, svolgendo quindi il ruolo di controller."
      },
      {
        "number": 22,
        "text": "JPA è usato principalmente per:",
        "options": [
          {
            "letter": "A",
            "text": "eseguire chiamate HTTP dal browser verso il server"
          },
          {
            "letter": "B",
            "text": "definire endpoint REST tramite componenti di vista"
          },
          {
            "letter": "C",
            "text": "mappare entità Java su dati persistenti"
          }
        ],
        "correct": "C",
        "rationale": "mappare entità Java su dati persistenti",
        "explanation": "JPA associa entità e relazioni Java a tabelle e colonne e offre un'API standard per persistere, leggere e aggiornare quei dati."
      },
      {
        "number": 23,
        "text": "La dependency injection in Spring permette di:",
        "options": [
          {
            "letter": "A",
            "text": "creare sempre le dipendenze nel costruttore usando direttamente new"
          },
          {
            "letter": "B",
            "text": "fornire dipendenze ai componenti senza crearle manualmente nel codice chiamante"
          },
          {
            "letter": "C",
            "text": "ridurre l'accoppiamento eliminando però la configurazione dei bean"
          }
        ],
        "correct": "B",
        "rationale": "fornire dipendenze senza crearle manualmente",
        "explanation": "Con la dependency injection è il contenitore a costruire e collegare i componenti; il codice dipende da contratti senza istanziare direttamente le implementazioni."
      },
      {
        "number": 24,
        "text": "Un test di integrazione verifica soprattutto:",
        "options": [
          {
            "letter": "A",
            "text": "la collaborazione tra più componenti"
          },
          {
            "letter": "B",
            "text": "il comportamento di una singola unità sostituendo tutte le dipendenze"
          },
          {
            "letter": "C",
            "text": "l'aderenza del codice a regole di formattazione statica"
          }
        ],
        "correct": "A",
        "rationale": "collaborazione tra più componenti",
        "explanation": "Un test di integrazione controlla che componenti reali collaborino correttamente attraverso i loro confini, per esempio servizio, repository e database."
      },
      {
        "number": 25,
        "text": "Un test end-to-end dell'interfaccia controlla:",
        "options": [
          {
            "letter": "A",
            "text": "la logica di una singola funzione senza avviare il browser"
          },
          {
            "letter": "B",
            "text": "flussi utente e interazioni visibili"
          },
          {
            "letter": "C",
            "text": "la coerenza dello schema dati senza simulare azioni utente"
          }
        ],
        "correct": "B",
        "rationale": "flussi utente e interazioni visibili",
        "explanation": "Un test end-to-end riproduce un flusso utente dall'interfaccia fino ai sistemi coinvolti, verificando il comportamento osservabile dell'applicazione completa."
      },
      {
        "number": 26,
        "text": "Rendere accessibile un'interfaccia significa:",
        "options": [
          {
            "letter": "A",
            "text": "permettere l'uso anche a utenti con disabilità o bisogni diversi"
          },
          {
            "letter": "B",
            "text": "ottimizzare l'interfaccia principalmente per schermi ad alta densità"
          },
          {
            "letter": "C",
            "text": "ridurre il numero di controlli visibili anche se mancano alternative"
          }
        ],
        "correct": "A",
        "rationale": "consentire l'uso anche a persone con disabilità o bisogni diversi",
        "explanation": "L'accessibilità offre percezione, navigazione e controllo anche con disabilità visive, motorie, uditive o cognitive e con tecnologie assistive."
      },
      {
        "number": 27,
        "text": "Quale fattore ha favorito lo sviluppo recente dell'AI?",
        "options": [
          {
            "letter": "A",
            "text": "la possibilità di addestrare modelli senza esempi o dati storici"
          },
          {
            "letter": "B",
            "text": "la disponibilità di grandi quantità di dati"
          },
          {
            "letter": "C",
            "text": "la sostituzione degli algoritmi statistici con sole regole manuali"
          }
        ],
        "correct": "B",
        "rationale": "disponibilità di grandi quantità di dati",
        "explanation": "La disponibilità di molti dati digitali ha reso possibile addestrare modelli più grandi e accurati, insieme ai progressi di algoritmi e capacità di calcolo."
      },
      {
        "number": 28,
        "text": "Qual è la relazione corretta tra AI, Machine Learning e Deep Learning?",
        "options": [
          {
            "letter": "A",
            "text": "l'AI è una tecnica interna al Deep Learning"
          },
          {
            "letter": "B",
            "text": "Machine Learning e Deep Learning sono sinonimi esatti"
          },
          {
            "letter": "C",
            "text": "il Deep Learning è un sottoinsieme del Machine Learning, che è un sottoinsieme dell'AI"
          }
        ],
        "correct": "C",
        "rationale": "Deep Learning ⊂ Machine Learning ⊂ AI",
        "explanation": "L'AI è il campo generale; il Machine Learning ne è un sottoinsieme basato sull'apprendimento dai dati e il Deep Learning è una sua famiglia di reti profonde."
      },
      {
        "number": 29,
        "text": "Un workflow GitHub Actions è normalmente descritto in file:",
        "options": [
          {
            "letter": "A",
            "text": "YAML"
          },
          {
            "letter": "B",
            "text": "JSON dichiarativo nella cartella .github/workflows"
          },
          {
            "letter": "C",
            "text": "TOML usato come manifesto del repository"
          }
        ],
        "correct": "A",
        "rationale": "YAML",
        "explanation": "I workflow GitHub Actions sono file YAML nella cartella .github/workflows, dove eventi, job e step vengono dichiarati in forma strutturata."
      },
      {
        "number": 30,
        "text": "Un monorepo contiene tipicamente:",
        "options": [
          {
            "letter": "A",
            "text": "più progetti o librerie nello stesso repository"
          },
          {
            "letter": "B",
            "text": "più repository separati collegati solo da dipendenze pubblicate"
          },
          {
            "letter": "C",
            "text": "un repository dedicato esclusivamente a una singola build artifact"
          }
        ],
        "correct": "A",
        "rationale": "più progetti o librerie nello stesso repository",
        "explanation": "Un monorepo conserva più applicazioni o librerie nello stesso repository, facilitando modifiche coordinate e condivisione di strumenti e dipendenze interne."
      }
    ],
    "id": "prova-5",
    "number": 5,
    "passScore": 18
  },
  {
    "heading": "Prova 6 - Simulazione B",
    "title": "Simulazione B",
    "date": "non indicata",
    "questions": [
      {
        "number": 1,
        "text": "Which phrase is most suitable in a formal support email?",
        "options": [
          {
            "letter": "A",
            "text": "Please provide the log file when you have time."
          },
          {
            "letter": "B",
            "text": "Could you please provide the log file by Friday?"
          },
          {
            "letter": "C",
            "text": "We still need the log file you did not attach."
          }
        ],
        "correct": "B",
        "rationale": "richiesta cortese con scadenza precisa",
        "explanation": "Could you please rende la richiesta cortese e by Friday stabilisce una scadenza precisa; le altre frasi sono vaga oppure accusatoria."
      },
      {
        "number": 2,
        "text": "Quale comando SQL rimuove righe selezionate da una tabella?",
        "options": [
          {
            "letter": "A",
            "text": "DELETE con una condizione WHERE"
          },
          {
            "letter": "B",
            "text": "TRUNCATE con una condizione WHERE"
          },
          {
            "letter": "C",
            "text": "DROP TABLE mantenendo solo le righe non selezionate"
          }
        ],
        "correct": "A",
        "rationale": "DELETE con WHERE",
        "explanation": "DELETE elimina le righe che soddisfano WHERE; TRUNCATE svuota l'intera tabella e DROP TABLE rimuove anche la struttura."
      },
      {
        "number": 3,
        "text": "In React, quale Hook è usato per gestire stato locale in un componente funzionale?",
        "options": [
          {
            "letter": "A",
            "text": "useEffect"
          },
          {
            "letter": "B",
            "text": "useState"
          },
          {
            "letter": "C",
            "text": "useContext"
          }
        ],
        "correct": "B",
        "rationale": "useState",
        "explanation": "useState restituisce il valore dello stato locale e la funzione che lo aggiorna, permettendo a un componente funzionale di conservare dati tra i rendering."
      },
      {
        "number": 4,
        "text": "Per la funzione g(x)=(x-2)^2+1, quale affermazione è corretta?",
        "options": [
          {
            "letter": "A",
            "text": "ha massimo locale in x=2"
          },
          {
            "letter": "B",
            "text": "ha minimo in x=-2"
          },
          {
            "letter": "C",
            "text": "ha minimo in x=2"
          }
        ],
        "correct": "C",
        "rationale": "minimo in x=2",
        "explanation": "g(x)=(x-2)²+1 è una parabola rivolta verso l'alto: il quadrato è minimo e vale zero quando x=2, quindi lì la funzione vale 1."
      },
      {
        "number": 5,
        "text": "In Spring Boot, un Fat JAR indica che:",
        "options": [
          {
            "letter": "A",
            "text": "l'artefatto contiene solo le classi compilate dell'applicazione"
          },
          {
            "letter": "B",
            "text": "le dipendenze sono scaricate sempre a runtime dal server web"
          },
          {
            "letter": "C",
            "text": "applicazione e dipendenze sono impacchettate in un unico artefatto eseguibile"
          }
        ],
        "correct": "C",
        "rationale": "applicazione e dipendenze in un artefatto eseguibile",
        "explanation": "Un fat JAR contiene classi dell'applicazione, dipendenze e meccanismo di avvio, così Spring Boot può essere eseguito come singolo artefatto."
      },
      {
        "number": 6,
        "text": "When converting dense instructions into a list, what should be extracted first?",
        "options": [
          {
            "letter": "A",
            "text": "supporting context before identifying the required actions"
          },
          {
            "letter": "B",
            "text": "actions, conditions and outcomes"
          },
          {
            "letter": "C",
            "text": "examples and notes before extracting the decision points"
          }
        ],
        "correct": "B",
        "rationale": "actions, conditions and outcomes",
        "explanation": "Estrarre prima azioni, condizioni ed esiti rivela la struttura decisionale dell'istruzione; esempi e contesto possono poi essere collegati ai passaggi pertinenti."
      },
      {
        "number": 7,
        "text": "La formazione sulla sicurezza serve principalmente a:",
        "options": [
          {
            "letter": "A",
            "text": "rendere i lavoratori consapevoli di rischi, procedure e comportamenti corretti"
          },
          {
            "letter": "B",
            "text": "concentrarsi sugli adempimenti documentali lasciando le procedure alla pratica sul campo"
          },
          {
            "letter": "C",
            "text": "valutare l'idoneità tecnica del singolo lavoratore a svolgere ogni mansione"
          }
        ],
        "correct": "A",
        "rationale": "consapevolezza di rischi, procedure e comportamenti corretti",
        "explanation": "La formazione deve far conoscere rischi, misure e comportamenti sicuri affinché il lavoratore sappia prevenire incidenti e reagire correttamente."
      },
      {
        "number": 8,
        "text": "Una vulnerabilità di Insecure Design riguarda soprattutto:",
        "options": [
          {
            "letter": "A",
            "text": "un errore di implementazione isolato in una riga già validata dal design"
          },
          {
            "letter": "B",
            "text": "un problema risolvibile solo aggiungendo logging applicativo"
          },
          {
            "letter": "C",
            "text": "mancanza di controlli progettati fin dall'inizio"
          }
        ],
        "correct": "C",
        "rationale": "mancanza di controlli progettati fin dall'inizio",
        "explanation": "Insecure Design indica controlli di sicurezza mancanti o inadeguati nel progetto; correggere una sola riga non compensa un requisito o un'architettura privi di difese."
      },
      {
        "number": 9,
        "text": "Quale notazione indica una crescita lineare rispetto alla dimensione dell'input?",
        "options": [
          {
            "letter": "A",
            "text": "O(1)"
          },
          {
            "letter": "B",
            "text": "O(n)"
          },
          {
            "letter": "C",
            "text": "O(n^2)"
          }
        ],
        "correct": "B",
        "rationale": "O(n)",
        "explanation": "O(n) indica che il lavoro cresce proporzionalmente alla dimensione dell'input; O(1) resta costante e O(n²) cresce quadraticamente."
      },
      {
        "number": 10,
        "text": "Un MVP è utile perché consente di:",
        "options": [
          {
            "letter": "A",
            "text": "completare in anticipo l'intero backlog di prodotto"
          },
          {
            "letter": "B",
            "text": "validare rapidamente un'ipotesi di valore"
          },
          {
            "letter": "C",
            "text": "ridurre il feedback a una verifica tecnica interna"
          }
        ],
        "correct": "B",
        "rationale": "validare rapidamente un'ipotesi di valore",
        "explanation": "Un MVP contiene il minimo necessario per verificare con utenti reali un'ipotesi di valore, raccogliendo evidenze prima di investire nell'intero prodotto."
      },
      {
        "number": 11,
        "text": "Quale combinazione descrive meglio una pagina web client-side?",
        "options": [
          {
            "letter": "A",
            "text": "HTML per struttura, CSS per stile, JavaScript per comportamento"
          },
          {
            "letter": "B",
            "text": "HTML per comportamento, CSS per dati, JavaScript per persistenza"
          },
          {
            "letter": "C",
            "text": "XML per struttura, CSS per logica, JavaScript per schema dati"
          }
        ],
        "correct": "A",
        "rationale": "HTML, CSS e JavaScript",
        "explanation": "Nel browser HTML dà struttura e semantica, CSS controlla la presentazione e JavaScript implementa logica e interazioni lato client."
      },
      {
        "number": 12,
        "text": "Uno unit test efficace dovrebbe essere:",
        "options": [
          {
            "letter": "A",
            "text": "basato su più componenti reali per aumentare la copertura del flusso"
          },
          {
            "letter": "B",
            "text": "rapido, isolato e ripetibile"
          },
          {
            "letter": "C",
            "text": "dipendente da dati condivisi per riprodurre scenari più realistici"
          }
        ],
        "correct": "B",
        "rationale": "rapido, isolato e ripetibile",
        "explanation": "Uno unit test deve essere rapido, isolato e ripetibile per dare feedback preciso; dipendenze reali condivise lo renderebbero più lento e instabile."
      },
      {
        "number": 13,
        "text": "In un sistema chiuso, il numero di utenti o richieste è di norma:",
        "options": [
          {
            "letter": "A",
            "text": "variabile senza vincoli e generato dall'esterno del sistema"
          },
          {
            "letter": "B",
            "text": "determinato solo dalla velocità media del servizio"
          },
          {
            "letter": "C",
            "text": "limitato e interno al modello"
          }
        ],
        "correct": "C",
        "rationale": "limitato e interno al modello",
        "explanation": "In un modello chiuso circola una popolazione finita di utenti o richieste: dopo il servizio, ciascun cliente resta nel sistema invece di arrivare da un flusso esterno illimitato."
      },
      {
        "number": 14,
        "text": "Which option best describes a documentation timeline buffer?",
        "options": [
          {
            "letter": "A",
            "text": "reserved time for unexpected issues or review rework"
          },
          {
            "letter": "B",
            "text": "time assigned only after the final approval is complete"
          },
          {
            "letter": "C",
            "text": "time used to replace review steps with informal checks"
          }
        ],
        "correct": "A",
        "rationale": "tempo riservato a imprevisti o rilavorazioni",
        "explanation": "Un buffer di pianificazione è tempo riservato prima della scadenza per assorbire imprevisti, revisioni e rilavorazioni senza saltare i controlli di qualità."
      },
      {
        "number": 15,
        "text": "In Java, un metodo statico può essere invocato:",
        "options": [
          {
            "letter": "A",
            "text": "solo tramite un'istanza creata con un costruttore pubblico"
          },
          {
            "letter": "B",
            "text": "solo se accede direttamente ai campi di istanza della classe"
          },
          {
            "letter": "C",
            "text": "tramite la classe, senza creare necessariamente un oggetto"
          }
        ],
        "correct": "C",
        "rationale": "tramite la classe senza creare un oggetto",
        "explanation": "Un metodo statico appartiene alla classe e può essere chiamato con NomeClasse.metodo(); non richiede un'istanza e non accede direttamente allo stato di istanza."
      },
      {
        "number": 16,
        "text": "Una buona gerarchia visiva aiuta l'utente a:",
        "options": [
          {
            "letter": "A",
            "text": "capire priorità e percorso dell'interfaccia"
          },
          {
            "letter": "B",
            "text": "dare lo stesso peso visivo a tutti gli elementi per neutralità"
          },
          {
            "letter": "C",
            "text": "seguire il flusso solo attraverso colori decorativi"
          }
        ],
        "correct": "A",
        "rationale": "capire priorità e percorso dell'interfaccia",
        "explanation": "La gerarchia visiva usa dimensione, posizione, contrasto e spaziatura per segnalare priorità e guidare lo sguardo lungo il percorso previsto."
      },
      {
        "number": 17,
        "text": "HTTPS protegge la comunicazione usando tipicamente:",
        "options": [
          {
            "letter": "A",
            "text": "SSH"
          },
          {
            "letter": "B",
            "text": "IPsec obbligatorio a livello applicativo"
          },
          {
            "letter": "C",
            "text": "TLS"
          }
        ],
        "correct": "C",
        "rationale": "TLS",
        "explanation": "HTTPS è HTTP protetto da TLS, che autentica il server e cifra e verifica l'integrità dei dati trasmessi tra client e server."
      },
      {
        "number": 18,
        "text": "Quale clausola SQL raggruppa le righe per valori comuni?",
        "options": [
          {
            "letter": "A",
            "text": "ORDER BY"
          },
          {
            "letter": "B",
            "text": "GROUP BY"
          },
          {
            "letter": "C",
            "text": "HAVING"
          }
        ],
        "correct": "B",
        "rationale": "GROUP BY",
        "explanation": "GROUP BY raccoglie in uno stesso gruppo le righe con valori comuni, consentendo calcoli aggregati come COUNT, SUM e AVG per gruppo."
      },
      {
        "number": 19,
        "text": "Perché alcuni modelli Deep Learning sono detti black box?",
        "options": [
          {
            "letter": "A",
            "text": "perché è difficile spiegare in modo semplice il contributo interno dei parametri alla decisione"
          },
          {
            "letter": "B",
            "text": "perché producono sempre regole esplicite leggibili dopo l'addestramento"
          },
          {
            "letter": "C",
            "text": "perché non conservano pesi o parametri dopo la fase di training"
          }
        ],
        "correct": "A",
        "rationale": "è difficile spiegare il contributo interno dei parametri",
        "explanation": "Le reti profonde distribuiscono la decisione tra molti pesi e trasformazioni non lineari; ricostruire una spiegazione semplice del contributo di ciascuno è spesso difficile."
      },
      {
        "number": 20,
        "text": "In React, JSX permette di:",
        "options": [
          {
            "letter": "A",
            "text": "eseguire template HTML nel browser senza trasformazione"
          },
          {
            "letter": "B",
            "text": "definire componenti solo tramite stringhe HTML statiche"
          },
          {
            "letter": "C",
            "text": "descrivere la UI con sintassi simile a HTML dentro JavaScript"
          }
        ],
        "correct": "C",
        "rationale": "sintassi simile a HTML dentro JavaScript",
        "explanation": "JSX combina espressioni JavaScript e sintassi simile a HTML per descrivere la UI; uno strumento di build lo trasforma in chiamate che creano elementi React."
      },
      {
        "number": 21,
        "text": "Un repository Spring Data è spesso definito come:",
        "options": [
          {
            "letter": "A",
            "text": "classe concreta obbligatoria con tutte le query implementate"
          },
          {
            "letter": "B",
            "text": "servlet responsabile della risposta HTTP"
          },
          {
            "letter": "C",
            "text": "interfaccia"
          }
        ],
        "correct": "C",
        "rationale": "interfaccia",
        "explanation": "Spring Data permette di dichiarare un repository come interfaccia; il framework genera a runtime l'implementazione delle operazioni standard e delle query riconoscibili."
      },
      {
        "number": 22,
        "text": "Which sentence uses the present perfect correctly?",
        "options": [
          {
            "letter": "A",
            "text": "The team has updated the deployment guide."
          },
          {
            "letter": "B",
            "text": "The team have update the deployment guide."
          },
          {
            "letter": "C",
            "text": "The team updated already the guide since yesterday."
          }
        ],
        "correct": "A",
        "rationale": "The team has updated the deployment guide",
        "explanation": "The team è trattato qui come soggetto singolare: has più il participio updated forma correttamente il present perfect."
      },
      {
        "number": 23,
        "text": "Quale test è più adatto a verificare un flusso completo di login nel browser?",
        "options": [
          {
            "letter": "A",
            "text": "unit test del metodo di validazione isolato"
          },
          {
            "letter": "B",
            "text": "test end-to-end"
          },
          {
            "letter": "C",
            "text": "test di integrazione del solo repository utenti"
          }
        ],
        "correct": "B",
        "rationale": "test end-to-end",
        "explanation": "Un test end-to-end apre il browser e attraversa interfaccia, autenticazione e servizi come farebbe l'utente, quindi verifica l'intero flusso di login."
      },
      {
        "number": 24,
        "text": "CI/CD aiuta soprattutto a:",
        "options": [
          {
            "letter": "A",
            "text": "automatizzare build, test e rilascio"
          },
          {
            "letter": "B",
            "text": "centralizzare le attività senza eseguirle automaticamente"
          },
          {
            "letter": "C",
            "text": "sostituire i test con checklist manuali di rilascio"
          }
        ],
        "correct": "A",
        "rationale": "automatizzare build, test e rilascio",
        "explanation": "CI/CD automatizza integrazione, build, test e distribuzione, rendendo frequenti e ripetibili i rilasci e individuando presto le regressioni."
      },
      {
        "number": 25,
        "text": "L'ANI descrive sistemi che:",
        "options": [
          {
            "letter": "A",
            "text": "generalizzano autonomamente a qualsiasi dominio umano"
          },
          {
            "letter": "B",
            "text": "sono specializzati in compiti specifici"
          },
          {
            "letter": "C",
            "text": "ragionano senza limiti di contesto o addestramento"
          }
        ],
        "correct": "B",
        "rationale": "sistemi specializzati in compiti specifici",
        "explanation": "ANI significa Artificial Narrow Intelligence: descrive sistemi efficaci in compiti o domini specifici, non un'intelligenza generale equivalente a quella umana."
      },
      {
        "number": 26,
        "text": "Quale operatore in C confronta l'uguaglianza tra due valori?",
        "options": [
          {
            "letter": "A",
            "text": "="
          },
          {
            "letter": "B",
            "text": "==="
          },
          {
            "letter": "C",
            "text": "=="
          }
        ],
        "correct": "C",
        "rationale": "==",
        "explanation": "In C l'operatore == confronta due valori; = assegna un valore e === non fa parte degli operatori del linguaggio C."
      },
      {
        "number": 27,
        "text": "Un'interfaccia responsive deve mantenere qualità d'uso:",
        "options": [
          {
            "letter": "A",
            "text": "principalmente sulla larghezza desktop originale"
          },
          {
            "letter": "B",
            "text": "su schermi e dispositivi diversi"
          },
          {
            "letter": "C",
            "text": "solo quando il dispositivo supporta la stessa densità di pixel"
          }
        ],
        "correct": "B",
        "rationale": "su schermi e dispositivi diversi",
        "explanation": "Un'interfaccia responsive conserva leggibilità e operabilità su dimensioni, orientamenti e modalità di input differenti, non soltanto sul desktop originale."
      },
      {
        "number": 28,
        "text": "In Spring, un bean con scope session è associato:",
        "options": [
          {
            "letter": "A",
            "text": "alla sessione utente"
          },
          {
            "letter": "B",
            "text": "a una sola istanza condivisa tra tutte le sessioni"
          },
          {
            "letter": "C",
            "text": "a una nuova istanza per ogni dipendenza iniettata"
          }
        ],
        "correct": "A",
        "rationale": "alla sessione utente",
        "explanation": "Lo scope session crea e conserva un'istanza del bean per ciascuna sessione utente, distinta dalle istanze associate alle altre sessioni."
      },
      {
        "number": 29,
        "text": "Uno strumento SCA analizza soprattutto:",
        "options": [
          {
            "letter": "A",
            "text": "solo il codice scritto internamente riga per riga"
          },
          {
            "letter": "B",
            "text": "solo le chiamate HTTP osservate durante l'esecuzione"
          },
          {
            "letter": "C",
            "text": "dipendenze e librerie di terze parti"
          }
        ],
        "correct": "C",
        "rationale": "dipendenze e librerie di terze parti",
        "explanation": "La SCA analizza componenti open source e dipendenze di terze parti, identificandone versioni, vulnerabilità note e possibili problemi di licenza."
      },
      {
        "number": 30,
        "text": "Nx è spesso usato per gestire:",
        "options": [
          {
            "letter": "A",
            "text": "monorepo"
          },
          {
            "letter": "B",
            "text": "repository separati senza relazioni tra progetti"
          },
          {
            "letter": "C",
            "text": "database relazionali distribuiti"
          }
        ],
        "correct": "A",
        "rationale": "monorepo",
        "explanation": "Nx offre workspace, grafo delle dipendenze, task orchestration e cache per gestire in modo coordinato più progetti contenuti in un monorepo."
      }
    ],
    "id": "prova-6",
    "number": 6,
    "passScore": 18
  },
  {
    "heading": "Prova 7 - Test 7",
    "title": "Test 7",
    "date": "non indicata",
    "questions": [
      {
        "number": 1,
        "text": "Quale tipo di dato è spesso adatto a tecniche Deep Learning?",
        "options": [
          {
            "letter": "A",
            "text": "immagini e testo libero"
          },
          {
            "letter": "B",
            "text": "dataset tabellari molto piccoli con poche variabili già aggregate"
          },
          {
            "letter": "C",
            "text": "identificativi tecnici privi di contenuto informativo autonomo"
          }
        ],
        "correct": "A",
        "rationale": "immagini e testo libero",
        "explanation": "Immagini e testo libero contengono strutture complesse e molte caratteristiche implicite che reti neurali profonde possono apprendere automaticamente. Nei dataset tabellari molto piccoli, modelli più semplici sono spesso più appropriati."
      },
      {
        "number": 2,
        "text": "Un mock in un test serve a:",
        "options": [
          {
            "letter": "A",
            "text": "sostituire una dipendenza con un comportamento controllato"
          },
          {
            "letter": "B",
            "text": "eseguire la dipendenza reale per verificare l'ambiente completo"
          },
          {
            "letter": "C",
            "text": "salvare lo stato del test in un servizio esterno condiviso"
          }
        ],
        "correct": "A",
        "rationale": "sostituire una dipendenza con un comportamento controllato",
        "explanation": "Un mock sostituisce una dipendenza reale con un oggetto dal comportamento programmabile. In questo modo il test isola l'unità, controlla risposte ed errori e non dipende da rete, database o servizi esterni."
      },
      {
        "number": 3,
        "text": "Which sentence is most appropriate for requesting clarification?",
        "options": [
          {
            "letter": "A",
            "text": "Can you explain the issue again in a better way?"
          },
          {
            "letter": "B",
            "text": "Please send all details when you can."
          },
          {
            "letter": "C",
            "text": "Could you clarify which environment the issue affects?"
          }
        ],
        "correct": "C",
        "rationale": "Could you clarify which environment the issue affects?",
        "explanation": "La frase con 'Could you clarify' è cortese e chiede un'informazione precisa, cioè l'ambiente interessato. Le altre formulazioni sono rispettivamente critica verso l'interlocutore oppure troppo vaga."
      },
      {
        "number": 4,
        "text": "Quale tecnologia definisce la struttura semantica di una pagina web?",
        "options": [
          {
            "letter": "A",
            "text": "HTML"
          },
          {
            "letter": "B",
            "text": "CSS"
          },
          {
            "letter": "C",
            "text": "JavaScript"
          }
        ],
        "correct": "A",
        "rationale": "HTML",
        "explanation": "HTML descrive struttura e significato dei contenuti mediante elementi semantici come header, nav, main e article. CSS ne controlla l'aspetto, mentre JavaScript aggiunge comportamento."
      },
      {
        "number": 5,
        "text": "Quale funzione SQL calcola il valore medio di un campo numerico?",
        "options": [
          {
            "letter": "A",
            "text": "AVG"
          },
          {
            "letter": "B",
            "text": "SUM"
          },
          {
            "letter": "C",
            "text": "COUNT"
          }
        ],
        "correct": "A",
        "rationale": "AVG",
        "explanation": "AVG calcola la media aritmetica dei valori numerici non nulli di una colonna. SUM produce la somma complessiva e COUNT conta righe o valori."
      },
      {
        "number": 6,
        "text": "Nel monitoraggio Agile/Kanban, quale differenza descrive meglio Lead Time e Cycle Time?",
        "options": [
          {
            "letter": "A",
            "text": "Il Lead Time misura il tempo da inizio lavorazione a completamento, il Cycle Time dalla richiesta alla consegna"
          },
          {
            "letter": "B",
            "text": "Il Lead Time include anche l'attesa prima dell'inizio del lavoro, il Cycle Time misura il tempo di lavorazione effettiva"
          },
          {
            "letter": "C",
            "text": "Lead Time e Cycle Time coincidono quando le attività sono gestite nello stesso board Kanban"
          }
        ],
        "correct": "B",
        "rationale": "Il Lead Time include anche l'attesa prima dell'inizio del lavoro, il Cycle Time misura il tempo di lavorazione effettiva",
        "explanation": "Il Lead Time considera il tempo complessivo dalla richiesta o ingresso nel sistema fino alla consegna, includendo le attese. Il Cycle Time osserva invece il periodo in cui l'attività è effettivamente in lavorazione."
      },
      {
        "number": 7,
        "text": "Un hashing sicuro delle password dovrebbe includere:",
        "options": [
          {
            "letter": "A",
            "text": "un hash veloce e identico per password uguali"
          },
          {
            "letter": "B",
            "text": "un salt e un algoritmo adatto allo scopo"
          },
          {
            "letter": "C",
            "text": "una cifratura reversibile gestita dall'applicazione"
          }
        ],
        "correct": "B",
        "rationale": "un salt e un algoritmo adatto allo scopo",
        "explanation": "Le password devono essere elaborate con una funzione progettata per password, lenta e configurabile, insieme a un salt univoco. Il salt evita hash uguali per password uguali e ostacola le tabelle precalcolate."
      },
      {
        "number": 8,
        "text": "In JEE, una JSP è usata tipicamente per:",
        "options": [
          {
            "letter": "A",
            "text": "incapsulare la logica di accesso ai dati persistenti"
          },
          {
            "letter": "B",
            "text": "configurare il ciclo di vita dei bean Spring"
          },
          {
            "letter": "C",
            "text": "generare o rappresentare una vista"
          }
        ],
        "correct": "C",
        "rationale": "generare o rappresentare una vista",
        "explanation": "Una JSP appartiene al livello di presentazione di una tipica applicazione JEE e genera contenuto della vista, spesso HTML. Accesso ai dati e gestione dei bean hanno responsabilità differenti."
      },
      {
        "number": 9,
        "text": "Se A è una matrice m x n e B è una matrice m x n, quale prodotto è definito?",
        "options": [
          {
            "letter": "A",
            "text": "A per B trasposta, con risultato m x m"
          },
          {
            "letter": "B",
            "text": "A per B, con risultato m x n"
          },
          {
            "letter": "C",
            "text": "B per A, con risultato m x m sempre"
          }
        ],
        "correct": "A",
        "rationale": "A per B trasposta, con risultato m x m",
        "explanation": "A ha dimensione m×n e B trasposta ha dimensione n×m: le dimensioni interne coincidono, quindi A·Bᵀ è definito e il risultato ha dimensione m×m."
      },
      {
        "number": 10,
        "text": "A risk description is clearer when it includes:",
        "options": [
          {
            "letter": "A",
            "text": "owner, date and title without technical consequence"
          },
          {
            "letter": "B",
            "text": "impact, likelihood and affected area"
          },
          {
            "letter": "C",
            "text": "mitigation details without probability or affected scope"
          }
        ],
        "correct": "B",
        "rationale": "impact, likelihood and affected area",
        "explanation": "Una descrizione del rischio è utile quando specifica conseguenza o impatto, probabilità e area coinvolta. Proprietario e mitigazione sono importanti nel registro, ma non sostituiscono la descrizione del rischio stesso."
      },
      {
        "number": 11,
        "text": "Un'interfaccia accessibile dovrebbe supportare:",
        "options": [
          {
            "letter": "A",
            "text": "interazioni gestuali come canale principale senza alternative"
          },
          {
            "letter": "B",
            "text": "navigazione da tastiera e contenuti comprensibili"
          },
          {
            "letter": "C",
            "text": "contrasto visivo ridotto se il layout resta coerente"
          }
        ],
        "correct": "B",
        "rationale": "navigazione da tastiera e contenuti comprensibili",
        "explanation": "La navigazione da tastiera consente di usare l'interfaccia senza mouse e contenuti comprensibili aiutano utenti con esigenze cognitive o tecnologie assistive. Gesti senza alternative e basso contrasto creano barriere."
      },
      {
        "number": 12,
        "text": "Il throughput di un sistema indica:",
        "options": [
          {
            "letter": "A",
            "text": "il tempo medio richiesto da una singola operazione"
          },
          {
            "letter": "B",
            "text": "la percentuale di tempo in cui il servizio è disponibile"
          },
          {
            "letter": "C",
            "text": "quante operazioni o richieste vengono completate in un intervallo di tempo"
          }
        ],
        "correct": "C",
        "rationale": "quante operazioni o richieste vengono completate in un intervallo di tempo",
        "explanation": "Il throughput è la quantità di lavoro completato per unità di tempo, ad esempio richieste al secondo. Il tempo di una singola operazione è la latenza, mentre la percentuale di operatività è la disponibilità."
      },
      {
        "number": 13,
        "text": "Un processo è:",
        "options": [
          {
            "letter": "A",
            "text": "un thread privo di spazio di indirizzamento proprio ma sempre indipendente"
          },
          {
            "letter": "B",
            "text": "un programma in esecuzione con risorse associate"
          },
          {
            "letter": "C",
            "text": "un programma compilato che non è ancora stato caricato in memoria"
          }
        ],
        "correct": "B",
        "rationale": "un programma in esecuzione con risorse associate",
        "explanation": "Un processo è l'istanza attiva di un programma, con stato di esecuzione e risorse associate come memoria, file e descrittori. Un programma non ancora eseguito è soltanto codice passivo."
      },
      {
        "number": 14,
        "text": "Which option is a concise subject line for a technical email?",
        "options": [
          {
            "letter": "A",
            "text": "Staging environment issue requiring review soon"
          },
          {
            "letter": "B",
            "text": "Follow-up about the technical problem discussed yesterday"
          },
          {
            "letter": "C",
            "text": "FSD - API timeout on staging - request for review"
          }
        ],
        "correct": "C",
        "rationale": "FSD - API timeout on staging - request for review",
        "explanation": "Un buon oggetto email è breve ma specifico: identifica contesto, problema e azione richiesta. 'FSD - API timeout on staging - request for review' permette di capire subito priorità e argomento."
      },
      {
        "number": 15,
        "text": "In React, cosa succede se un componente figlio deve comunicare un cambiamento al componente padre?",
        "options": [
          {
            "letter": "A",
            "text": "Riceve dal padre una callback tramite props e la invoca con i dati necessari"
          },
          {
            "letter": "B",
            "text": "Modifica direttamente il valore della prop ricevuta"
          },
          {
            "letter": "C",
            "text": "Aggiorna automaticamente lo state del padre senza funzioni passate come props"
          }
        ],
        "correct": "A",
        "rationale": "Riceve dal padre una callback tramite props e la invoca con i dati necessari",
        "explanation": "In React i dati scendono dal padre al figlio tramite props. Per comunicare verso l'alto, il padre passa una callback e il figlio la invoca; modificare direttamente una prop viola il flusso unidirezionale."
      },
      {
        "number": 16,
        "text": "Il bytecode Java viene eseguito da:",
        "options": [
          {
            "letter": "A",
            "text": "compilatore javac durante la compilazione"
          },
          {
            "letter": "B",
            "text": "JVM"
          },
          {
            "letter": "C",
            "text": "runtime JavaScript del browser"
          }
        ],
        "correct": "B",
        "rationale": "JVM",
        "explanation": "javac traduce il sorgente in bytecode, ma è la Java Virtual Machine a caricare ed eseguire quel bytecode, interpretandolo o compilandolo just-in-time per la piattaforma corrente."
      },
      {
        "number": 17,
        "text": "Un rischio lavorativo deve essere gestito principalmente tramite:",
        "options": [
          {
            "letter": "A",
            "text": "segnalazioni verbali non registrate quando il rischio si presenta"
          },
          {
            "letter": "B",
            "text": "valutazione, misure preventive e procedure"
          },
          {
            "letter": "C",
            "text": "formazione generale senza misure organizzative specifiche"
          }
        ],
        "correct": "B",
        "rationale": "valutazione, misure preventive e procedure",
        "explanation": "La gestione del rischio parte dalla valutazione e prosegue con misure preventive, organizzative e procedure operative. Segnalazioni informali o sola formazione non eliminano né controllano adeguatamente il pericolo."
      },
      {
        "number": 18,
        "text": "Quale clausola SQL limita le righe prima del raggruppamento?",
        "options": [
          {
            "letter": "A",
            "text": "HAVING"
          },
          {
            "letter": "B",
            "text": "ORDER BY"
          },
          {
            "letter": "C",
            "text": "WHERE"
          }
        ],
        "correct": "C",
        "rationale": "WHERE",
        "explanation": "WHERE filtra le singole righe prima che GROUP BY costruisca i gruppi. HAVING applica invece condizioni ai gruppi già formati, spesso usando risultati aggregati."
      },
      {
        "number": 19,
        "text": "La dereferenziazione di un puntatore p in C si scrive:",
        "options": [
          {
            "letter": "A",
            "text": "*p"
          },
          {
            "letter": "B",
            "text": "&p"
          },
          {
            "letter": "C",
            "text": "p[]"
          }
        ],
        "correct": "A",
        "rationale": "*p",
        "explanation": "In C l'operatore unario * applicato a un puntatore accede al valore memorizzato all'indirizzo puntato. L'operatore & restituisce invece l'indirizzo di una variabile."
      },
      {
        "number": 20,
        "text": "L'IoC container di Spring si occupa di:",
        "options": [
          {
            "letter": "A",
            "text": "fornire implementazioni dei repository a partire dalle interfacce dichiarate"
          },
          {
            "letter": "B",
            "text": "gestire ciclo di vita e dipendenze dei bean"
          },
          {
            "letter": "C",
            "text": "coordinare le dipendenze Maven usate durante la fase di build"
          }
        ],
        "correct": "B",
        "rationale": "gestire ciclo di vita e dipendenze dei bean",
        "explanation": "L'IoC container crea e configura i bean, ne governa il ciclo di vita e risolve le dipendenze da iniettare. Maven gestisce dipendenze di build, mentre Spring Data è un servizio più specifico del framework."
      },
      {
        "number": 21,
        "text": "Il comando nx generate serve tipicamente a:",
        "options": [
          {
            "letter": "A",
            "text": "pubblicare automaticamente ogni progetto senza configurazione"
          },
          {
            "letter": "B",
            "text": "unire repository separati in un unico workspace"
          },
          {
            "letter": "C",
            "text": "creare struttura e file di componenti o librerie"
          }
        ],
        "correct": "C",
        "rationale": "creare struttura e file di componenti o librerie",
        "explanation": "nx generate esegue un generator che crea o modifica in modo coerente file e configurazioni, per esempio componenti, applicazioni o librerie. Non pubblica progetti e non fonde repository."
      },
      {
        "number": 22,
        "text": "Which sentence correctly uses the past perfect?",
        "options": [
          {
            "letter": "A",
            "text": "The server has failed before the backup started yesterday."
          },
          {
            "letter": "B",
            "text": "The server had fail before backup starts."
          },
          {
            "letter": "C",
            "text": "The server had failed before the backup started."
          }
        ],
        "correct": "C",
        "rationale": "The server had failed before the backup started.",
        "explanation": "Il past perfect usa had seguito dal participio passato: had failed indica l'evento avvenuto prima di started, espresso al simple past. Le altre frasi usano tempo o participio errati."
      },
      {
        "number": 23,
        "text": "Un test di regressione serve a verificare che:",
        "options": [
          {
            "letter": "A",
            "text": "modifiche recenti non abbiano rotto funzionalità esistenti"
          },
          {
            "letter": "B",
            "text": "la nuova funzionalità sia descritta solo nei requisiti"
          },
          {
            "letter": "C",
            "text": "l'ambiente venga ricreato senza controllare casi già coperti"
          }
        ],
        "correct": "A",
        "rationale": "modifiche recenti non abbiano rotto funzionalità esistenti",
        "explanation": "Il regression testing riesegue controlli già definiti dopo una modifica per scoprire effetti collaterali su funzionalità che prima funzionavano. Non si limita alla nuova funzionalità."
      },
      {
        "number": 24,
        "text": "Il Machine Learning supervisionato richiede in genere:",
        "options": [
          {
            "letter": "A",
            "text": "dati di training con esempi etichettati"
          },
          {
            "letter": "B",
            "text": "dati non etichettati usati senza alcun target atteso"
          },
          {
            "letter": "C",
            "text": "regole scritte manualmente senza fase di apprendimento"
          }
        ],
        "correct": "A",
        "rationale": "dati di training con esempi etichettati",
        "explanation": "Nell'apprendimento supervisionato ogni esempio di training è associato a un'etichetta o valore target. Il modello apprende la relazione tra input e risultato atteso per fare previsioni su nuovi dati."
      },
      {
        "number": 25,
        "text": "Il responsive design usa spesso:",
        "options": [
          {
            "letter": "A",
            "text": "layout fissi con zoom automatico del browser"
          },
          {
            "letter": "B",
            "text": "script lato server per cambiare i contenuti senza regole CSS"
          },
          {
            "letter": "C",
            "text": "layout flessibili e media query"
          }
        ],
        "correct": "C",
        "rationale": "layout flessibili e media query",
        "explanation": "Il responsive design combina dimensioni flessibili, griglie adattabili, immagini fluide e media query CSS per cambiare il layout in base alle caratteristiche dello schermo."
      },
      {
        "number": 26,
        "text": "useEffect in React è usato spesso per:",
        "options": [
          {
            "letter": "A",
            "text": "calcolare il markup iniziale prima del render senza dipendenze"
          },
          {
            "letter": "B",
            "text": "gestire effetti collaterali come chiamate API o sincronizzazioni"
          },
          {
            "letter": "C",
            "text": "sostituire useState nella gestione diretta dello stato locale"
          }
        ],
        "correct": "B",
        "rationale": "gestire effetti collaterali come chiamate API o sincronizzazioni",
        "explanation": "useEffect serve a sincronizzare un componente con sistemi esterni a React, per esempio rete, timer, eventi del browser o librerie. Le chiamate API sono un caso comune di effetto collaterale."
      },
      {
        "number": 27,
        "text": "Nel ciclo SDLC, un controllo di sicurezza anticipato aiuta a:",
        "options": [
          {
            "letter": "A",
            "text": "spostare tutti i controlli alla fase di deploy finale"
          },
          {
            "letter": "B",
            "text": "limitare la sicurezza alla scansione automatica dopo il rilascio"
          },
          {
            "letter": "C",
            "text": "ridurre difetti progettuali prima del rilascio"
          }
        ],
        "correct": "C",
        "rationale": "ridurre difetti progettuali prima del rilascio",
        "explanation": "Integrare la sicurezza nelle prime fasi dello SDLC permette di correggere requisiti e architetture prima che diventino codice distribuito. Intervenire presto riduce costo e portata delle correzioni."
      },
      {
        "number": 28,
        "text": "Un ambiente di continuous integration esegue di solito:",
        "options": [
          {
            "letter": "A",
            "text": "rilasci manuali programmati senza verifiche automatiche"
          },
          {
            "letter": "B",
            "text": "controlli locali non collegati al repository condiviso"
          },
          {
            "letter": "C",
            "text": "build e test automatici a ogni modifica rilevante"
          }
        ],
        "correct": "C",
        "rationale": "build e test automatici a ogni modifica rilevante",
        "explanation": "La continuous integration verifica frequentemente le modifiche condivise con build e test automatici. Il feedback rapido segnala incompatibilità e regressioni prima che si accumulino."
      },
      {
        "number": 29,
        "text": "Una pila usa quale politica di accesso?",
        "options": [
          {
            "letter": "A",
            "text": "LIFO"
          },
          {
            "letter": "B",
            "text": "FIFO"
          },
          {
            "letter": "C",
            "text": "Round Robin"
          }
        ],
        "correct": "A",
        "rationale": "LIFO",
        "explanation": "Una pila segue la politica LIFO, last in first out: l'ultimo elemento inserito è il primo a essere estratto. FIFO descrive invece una coda."
      },
      {
        "number": 30,
        "text": "JDBC permette a un'applicazione Java di:",
        "options": [
          {
            "letter": "A",
            "text": "mappare automaticamente entità senza scrivere query o driver"
          },
          {
            "letter": "B",
            "text": "interagire con un database relazionale"
          },
          {
            "letter": "C",
            "text": "gestire transazioni solo tramite annotazioni JPA"
          }
        ],
        "correct": "B",
        "rationale": "interagire con un database relazionale",
        "explanation": "JDBC è l'API standard con cui Java apre connessioni, invia istruzioni SQL e legge risultati da database relazionali tramite driver. Il mapping automatico delle entità appartiene a strumenti ORM come JPA."
      }
    ],
    "id": "prova-7",
    "number": 7,
    "passScore": 18
  },
  {
    "heading": "Prova 8 - Test logico, matematico e fullstack",
    "title": "Test logico-matematico",
    "date": "non indicata",
    "questions": [
      {
        "number": 1,
        "text": "Qual è il limite di f(x) = (x² − 4) / (x − 2) per x → 2?",
        "options": [
          {
            "letter": "A",
            "text": "0"
          },
          {
            "letter": "B",
            "text": "4, ottenuto scomponendo il numeratore come (x − 2)(x + 2) e semplificando con il denominatore"
          },
          {
            "letter": "C",
            "text": "Non esiste: poiché la funzione è in forma indeterminata 0/0 in x = 2, il limite non è calcolabile"
          }
        ],
        "correct": "B",
        "rationale": "4, ottenuto scomponendo il numeratore come (x − 2)(x + 2) e semplificando con il denominatore",
        "explanation": "Per x diverso da 2 il numeratore si fattorizza come (x−2)(x+2), quindi il rapporto si semplifica in x+2. Avvicinandosi a 2 il valore tende a 4, anche se la funzione originale non è definita esattamente in quel punto."
      },
      {
        "number": 2,
        "text": "Which of the following best describes the purpose of a \"pull request\" in a collaborative software project?",
        "options": [
          {
            "letter": "A",
            "text": "A request to download and install a new version of a software dependency."
          },
          {
            "letter": "B",
            "text": "A command used to retrieve the latest changes from a remote database server."
          },
          {
            "letter": "C",
            "text": "A proposal to merge code changes from one branch into another, allowing team members to review and discuss the changes before integration."
          }
        ],
        "correct": "C",
        "rationale": "A proposal to merge code changes from one branch into another, allowing team members to review and discuss the changes before integration.",
        "explanation": "Una pull request propone di integrare modifiche da un branch a un altro e crea uno spazio per revisione, discussione e controlli automatici. Non scarica dipendenze e non interroga un database remoto."
      },
      {
        "number": 3,
        "text": "Choose the sentence with the correct use of the present perfect:",
        "options": [
          {
            "letter": "A",
            "text": "I have already reviewed the pull request you submitted yesterday."
          },
          {
            "letter": "B",
            "text": "I already reviewed the pull request since yesterday."
          },
          {
            "letter": "C",
            "text": "I have already reviewed the pull request since I will finish it."
          }
        ],
        "correct": "A",
        "rationale": "I have already reviewed the pull request you submitted yesterday.",
        "explanation": "Have reviewed è present perfect: collega un'azione completata al presente. Yesterday appartiene alla relativa you submitted e descrive quando la pull request è stata inviata, senza rendere scorretto il tempo della principale."
      },
      {
        "number": 4,
        "text": "In technical writing, what is the main purpose of an \"executive summary\"?",
        "options": [
          {
            "letter": "A",
            "text": "A detailed appendix that lists all technical specifications and measurements used in the document."
          },
          {
            "letter": "B",
            "text": "A brief overview of a document's key findings, conclusions, and recommendations, aimed at readers who need to grasp the essentials quickly."
          },
          {
            "letter": "C",
            "text": "A glossary of technical terms included at the end of a report for non-expert readers."
          }
        ],
        "correct": "B",
        "rationale": "A brief overview of a document's key findings, conclusions, and recommendations, aimed at readers who need to grasp the essentials quickly.",
        "explanation": "Un executive summary condensa risultati, conclusioni e raccomandazioni per chi deve comprendere rapidamente il documento. Specifiche dettagliate e glossario sono sezioni di supporto con uno scopo diverso."
      },
      {
        "number": 5,
        "text": "Select the sentence that uses the correct modal verb to express a professional recommendation:",
        "options": [
          {
            "letter": "A",
            "text": "The system must probably update its dependencies more regularly."
          },
          {
            "letter": "B",
            "text": "You can to run a full security audit before the next deployment."
          },
          {
            "letter": "C",
            "text": "You should run a full security audit before the next deployment."
          }
        ],
        "correct": "C",
        "rationale": "You should run a full security audit before the next deployment.",
        "explanation": "Should seguito dalla forma base del verbo esprime una raccomandazione professionale. Can to è grammaticalmente errato, mentre must probably combina obbligo e incertezza in modo poco coerente."
      },
      {
        "number": 6,
        "text": "Read the following extract and answer the question below.\n\nAgile development has transformed the way software teams work. Unlike traditional waterfall methodologies, which require all requirements to be defined upfront before any coding begins, Agile embraces change and delivers software in short, iterative cycles called sprints. Each sprint typically lasts one to four weeks and results in a working, potentially shippable product increment. Regular feedback from stakeholders is built into the process through ceremonies such as sprint reviews, ensuring that the team continuously adapts to evolving needs.\n\nQUESTION:  \nWhat is the main contrast the passage draws between Agile and traditional waterfall methodologies?",
        "options": [
          {
            "letter": "A",
            "text": "Agile works in short iterative cycles with continuous stakeholder feedback, while waterfall requires all requirements to be fixed upfront before development begins."
          },
          {
            "letter": "B",
            "text": "Agile teams produce no documentation at all, while waterfall teams write extensive reports at each stage."
          },
          {
            "letter": "C",
            "text": "Waterfall is faster than Agile because it avoids the overhead of daily stand-up meetings and sprint reviews."
          }
        ],
        "correct": "A",
        "rationale": "Agile works in short iterative cycles with continuous stakeholder feedback, while waterfall requires all requirements to be fixed upfront before development begins.",
        "explanation": "Il brano contrappone requisiti fissati in anticipo nel waterfall a cicli brevi e adattivi nell'Agile, dove incrementi frequenti e feedback degli stakeholder permettono di correggere la direzione."
      },
      {
        "number": 7,
        "text": "Cos'è un \"Burndown Chart\" in Scrum?",
        "options": [
          {
            "letter": "A",
            "text": "Un grafico che mostra il numero di bug trovati durante ogni Sprint rispetto all'obiettivo di qualità."
          },
          {
            "letter": "B",
            "text": "Un documento che elenca tutte le funzionalità pianificate per l'intero progetto, ordinate per priorità decrescente."
          },
          {
            "letter": "C",
            "text": "Un grafico che mostra il lavoro rimanente (story points) rispetto al tempo, permettendo di monitorare l'avanzamento dello Sprint verso l'obiettivo."
          }
        ],
        "correct": "C",
        "rationale": "Un grafico che mostra il lavoro rimanente (story points) rispetto al tempo, permettendo di monitorare l'avanzamento dello Sprint verso l'obiettivo.",
        "explanation": "Il Burndown Chart rappresenta il lavoro ancora da completare rispetto al tempo dello Sprint. La discesa della curva consente di confrontare l'andamento reale con quello necessario per raggiungere l'obiettivo."
      },
      {
        "number": 8,
        "text": "Cosa si intende per \"DPI\" (Dispositivi di Protezione Individuale) secondo il D.Lgs. 81/2008?",
        "options": [
          {
            "letter": "A",
            "text": "Qualsiasi attrezzatura indossata o tenuta dal lavoratore per proteggersi dai rischi che minacciano la sua sicurezza o salute durante il lavoro (es. casco, guanti, occhiali protettivi)."
          },
          {
            "letter": "B",
            "text": "Il software installato sui computer aziendali per proteggere i dati personali dei dipendenti."
          },
          {
            "letter": "C",
            "text": "Un sistema di allarme antincendio obbligatorio in tutti i luoghi di lavoro con più di 15 dipendenti."
          }
        ],
        "correct": "A",
        "rationale": "Qualsiasi attrezzatura indossata o tenuta dal lavoratore per proteggersi dai rischi che minacciano la sua sicurezza o salute durante il lavoro (es. casco, guanti, occhiali protettivi).",
        "explanation": "Il D.Lgs. 81/2008 definisce DPI l'attrezzatura destinata a essere indossata o tenuta dal lavoratore per proteggerlo da uno o più rischi. Caschi, guanti e occhiali sono esempi; software e allarmi non sono dispositivi individuali."
      },
      {
        "number": 9,
        "text": "Cosa si intende per \"ricorsione\" in programmazione?",
        "options": [
          {
            "letter": "A",
            "text": "Una tecnica che usa cicli for e while annidati per risolvere problemi che richiedono ripetizioni multiple."
          },
          {
            "letter": "B",
            "text": "Una tecnica in cui una funzione richiama se stessa per risolvere un problema suddividendolo in sotto-problemi più semplici dello stesso tipo."
          },
          {
            "letter": "C",
            "text": "Un metodo per ottimizzare le query SQL attraverso la decomposizione del problema in sottoquery."
          }
        ],
        "correct": "B",
        "rationale": "Una tecnica in cui una funzione richiama se stessa per risolvere un problema suddividendolo in sotto-problemi più semplici dello stesso tipo.",
        "explanation": "Nella ricorsione una funzione risolve il problema richiamando se stessa su istanze più piccole dello stesso problema. È necessario un caso base che interrompa le chiamate ed eviti una ricorsione infinita."
      },
      {
        "number": 10,
        "text": "Cos'è un \"algoritmo di ordinamento stabile\"?",
        "options": [
          {
            "letter": "A",
            "text": "Un algoritmo che completa sempre l'ordinamento nel minor numero possibile di operazioni, indipendentemente dall'input."
          },
          {
            "letter": "B",
            "text": "Un algoritmo che funziona correttamente sia su array già ordinati sia su array completamente casuali."
          },
          {
            "letter": "C",
            "text": "Un algoritmo che, a parità di chiave, preserva l'ordine relativo originale degli elementi con lo stesso valore."
          }
        ],
        "correct": "C",
        "rationale": "Un algoritmo che, a parità di chiave, preserva l'ordine relativo originale degli elementi con lo stesso valore.",
        "explanation": "Un ordinamento stabile conserva l'ordine relativo degli elementi che hanno la stessa chiave. Questa proprietà è importante quando un secondo ordinamento deve rispettare un ordine precedente."
      },
      {
        "number": 11,
        "text": "In una base di dati relazionale, cosa garantiscono le proprietà \"ACID\" di una transazione?",
        "options": [
          {
            "letter": "A",
            "text": "Atomicità, Consistenza, Isolamento e Durabilità: garantiscono insieme che le transazioni siano elaborate in modo affidabile, anche in caso di errori o guasti."
          },
          {
            "letter": "B",
            "text": "Autenticazione, Cifratura, Integrità e Disponibilità: i quattro pilastri della sicurezza dei database aziendali."
          },
          {
            "letter": "C",
            "text": "Aggregazione, Cardinalità, Indicizzazione e Denormalizzazione: tecniche di ottimizzazione delle query SQL."
          }
        ],
        "correct": "A",
        "rationale": "Atomicità, Consistenza, Isolamento e Durabilità: garantiscono insieme che le transazioni siano elaborate in modo affidabile, anche in caso di errori o guasti.",
        "explanation": "ACID significa Atomicità, Consistenza, Isolamento e Durabilità. Insieme queste proprietà evitano transazioni parziali, preservano i vincoli, controllano la concorrenza e rendono persistenti i commit anche dopo un guasto."
      },
      {
        "number": 12,
        "text": "Cosa si intende per \"normalizzazione\" di una base di dati?",
        "options": [
          {
            "letter": "A",
            "text": "Il processo di cifratura dei dati sensibili presenti nelle tabelle per garantire la conformità al GDPR."
          },
          {
            "letter": "B",
            "text": "Un processo di organizzazione di tabelle e relazioni per ridurre la ridondanza dei dati e prevenire anomalie di inserimento, aggiornamento e cancellazione."
          },
          {
            "letter": "C",
            "text": "La conversione del database da un formato proprietario a uno standard aperto e interoperabile."
          }
        ],
        "correct": "B",
        "rationale": "Un processo di organizzazione di tabelle e relazioni per ridurre la ridondanza dei dati e prevenire anomalie di inserimento, aggiornamento e cancellazione.",
        "explanation": "La normalizzazione separa dati e dipendenze in tabelle ben strutturate, riducendo duplicazioni e anomalie di inserimento, modifica o cancellazione. Non è una tecnica di cifratura né di conversione del formato."
      },
      {
        "number": 13,
        "text": "Quali sono le tre categorie principali di servizi cloud definite dal modello NIST?",
        "options": [
          {
            "letter": "A",
            "text": "Public Cloud, Private Cloud e Hybrid Cloud."
          },
          {
            "letter": "B",
            "text": "Frontend Cloud, Backend Cloud e Database Cloud."
          },
          {
            "letter": "C",
            "text": "IaaS (Infrastructure as a Service), PaaS (Platform as a Service) e SaaS (Software as a Service)."
          }
        ],
        "correct": "C",
        "rationale": "IaaS (Infrastructure as a Service), PaaS (Platform as a Service) e SaaS (Software as a Service).",
        "explanation": "NIST distingue tre modelli di servizio: IaaS fornisce risorse infrastrutturali, PaaS una piattaforma di esecuzione e SaaS applicazioni pronte. Public, private e hybrid descrivono invece modelli di distribuzione."
      },
      {
        "number": 14,
        "text": "Cosa si intende per \"semantic HTML\"?",
        "options": [
          {
            "letter": "A",
            "text": "L'uso di tag HTML arbitrari per qualsiasi elemento purché il risultato visivo finale sia corretto."
          },
          {
            "letter": "B",
            "text": "L'utilizzo di tag che descrivono il significato del contenuto (es. <header>, <nav>, <article>, <footer>), migliorando accessibilità e SEO."
          },
          {
            "letter": "C",
            "text": "Una tecnica per incorporare codice JavaScript direttamente all'interno degli attributi HTML degli elementi."
          }
        ],
        "correct": "B",
        "rationale": "L'utilizzo di tag che descrivono il significato del contenuto (es. <header>, <nav>, <article>, <footer>), migliorando accessibilità e SEO.",
        "explanation": "Il semantic HTML usa elementi che descrivono il ruolo del contenuto, come nav, article e footer. Questa informazione aiuta tecnologie assistive, motori di ricerca e manutenzione del codice, indipendentemente dallo stile visivo."
      },
      {
        "number": 15,
        "text": "Quale metodo JavaScript permette di aggiungere una funzione di ascolto a un evento su un elemento del DOM?",
        "options": [
          {
            "letter": "A",
            "text": "element.addEventListener('click', handler)"
          },
          {
            "letter": "B",
            "text": "element.attachEvent('onclick', handler)"
          },
          {
            "letter": "C",
            "text": "element.onEvent('click', handler)"
          }
        ],
        "correct": "A",
        "rationale": "element.addEventListener('click', handler)",
        "explanation": "addEventListener è l'API standard del DOM per registrare gestori di eventi e permette anche più listener sullo stesso elemento. attachEvent era una vecchia API proprietaria di Internet Explorer; onEvent non esiste."
      },
      {
        "number": 16,
        "text": "Qual è la differenza principale tra un \"processo\" e un \"thread\" in un sistema operativo?",
        "options": [
          {
            "letter": "A",
            "text": "Un processo ha meno memoria di un thread e per questo è preferibile per operazioni intensive."
          },
          {
            "letter": "B",
            "text": "Un thread è un programma completo in esecuzione; un processo è una suddivisione interna di un thread."
          },
          {
            "letter": "C",
            "text": "Un processo è un programma in esecuzione con il proprio spazio di memoria; un thread è un'unità di esecuzione più leggera che condivide la memoria con altri thread dello stesso processo."
          }
        ],
        "correct": "C",
        "rationale": "Un processo è un programma in esecuzione con il proprio spazio di memoria; un thread è un'unità di esecuzione più leggera che condivide la memoria con altri thread dello stesso processo.",
        "explanation": "Un processo possiede risorse e uno spazio di indirizzamento isolato; i thread sono flussi di esecuzione interni più leggeri che condividono memoria e risorse del processo. Questa condivisione rende la comunicazione più rapida ma richiede sincronizzazione."
      },
      {
        "number": 17,
        "text": "In Java, come si gestisce un'eccezione controllata (checked exception)?",
        "options": [
          {
            "letter": "A",
            "text": "Le eccezioni controllate vengono ignorate automaticamente dalla JVM se non sono di tipo critico."
          },
          {
            "letter": "B",
            "text": "Devono essere gestite con un blocco try-catch oppure dichiarate nella firma del metodo tramite la parola chiave throws."
          },
          {
            "letter": "C",
            "text": "Le eccezioni controllate si gestiscono esclusivamente tramite l'annotazione @ExceptionHandler di Spring."
          }
        ],
        "correct": "B",
        "rationale": "Devono essere gestite con un blocco try-catch oppure dichiarate nella firma del metodo tramite la parola chiave throws.",
        "explanation": "Il compilatore Java obbliga a catturare una checked exception con try-catch oppure a dichiararla con throws, trasferendo la responsabilità al chiamante. Non viene ignorata automaticamente dalla JVM."
      },
      {
        "number": 18,
        "text": "Cosa si intende per \"Cross-Site Scripting\" (XSS) secondo OWASP?",
        "options": [
          {
            "letter": "A",
            "text": "Un attacco in cui script malevoli vengono iniettati in pagine web affidabili ed eseguiti nel browser di altri utenti, consentendo il furto di cookie, sessioni o dati personali."
          },
          {
            "letter": "B",
            "text": "Un attacco che intercetta il traffico di rete tra client e server per leggere o modificare i dati trasmessi (man-in-the-middle)."
          },
          {
            "letter": "C",
            "text": "Una vulnerabilità che consente a un utente non autenticato di accedere direttamente all'amministrazione del database."
          }
        ],
        "correct": "A",
        "rationale": "Un attacco in cui script malevoli vengono iniettati in pagine web affidabili ed eseguiti nel browser di altri utenti, consentendo il furto di cookie, sessioni o dati personali.",
        "explanation": "Nell'XSS dati non affidabili finiscono nell'output della pagina come codice eseguibile nel browser di un altro utente. La conseguenza può includere furto di sessione o azioni a nome della vittima; encoding e sanitizzazione aiutano a prevenirlo."
      },
      {
        "number": 19,
        "text": "In React, a cosa serve il hook useCallback?",
        "options": [
          {
            "letter": "A",
            "text": "Memorizza il risultato di un calcolo pesante e lo ricalcola solo quando cambiano le dipendenze specificate (useMemo)."
          },
          {
            "letter": "B",
            "text": "Permette di accedere al contesto globale dell'applicazione senza passare props attraverso ogni livello dell'albero."
          },
          {
            "letter": "C",
            "text": "Memorizza una funzione callback e la ricrea solo quando cambiano le dipendenze, evitando re-render inutili dei componenti figli che la ricevono come prop."
          }
        ],
        "correct": "C",
        "rationale": "Memorizza una funzione callback e la ricrea solo quando cambiano le dipendenze, evitando re-render inutili dei componenti figli che la ricevono come prop.",
        "explanation": "useCallback conserva la stessa identità di una funzione tra i rendering finché le dipendenze non cambiano. È utile quando la callback viene passata a componenti memoizzati, ma non memorizza il risultato di un calcolo come useMemo."
      },
      {
        "number": 20,
        "text": "Cosa fa il Context API di React?",
        "options": [
          {
            "letter": "A",
            "text": "Permette di condividere lo state tra componenti non correlati tramite chiamate HTTP al backend."
          },
          {
            "letter": "B",
            "text": "Fornisce un modo per passare dati attraverso l'albero dei componenti senza dover passare props manualmente a ogni livello (prop drilling)."
          },
          {
            "letter": "C",
            "text": "Sostituisce completamente Redux per la gestione dello state in qualsiasi applicazione React."
          }
        ],
        "correct": "B",
        "rationale": "Fornisce un modo per passare dati attraverso l'albero dei componenti senza dover passare props manualmente a ogni livello (prop drilling).",
        "explanation": "Context permette a un provider di rendere un valore disponibile ai discendenti senza inoltrarlo manualmente attraverso ogni livello. Non richiede chiamate HTTP e non sostituisce automaticamente ogni soluzione di gestione dello stato."
      },
      {
        "number": 21,
        "text": "In Spring, qual è il significato dell'annotazione @Service?",
        "options": [
          {
            "letter": "A",
            "text": "Marca una classe come componente di strato di servizio (business logic), rendendola un bean gestito dal container Spring tramite component scanning."
          },
          {
            "letter": "B",
            "text": "Configura automaticamente un endpoint SOAP per l'esposizione di web service legacy."
          },
          {
            "letter": "C",
            "text": "Definisce la classe come un batch job schedulato che viene eseguito a intervalli regolari."
          }
        ],
        "correct": "A",
        "rationale": "Marca una classe come componente di strato di servizio (business logic), rendendola un bean gestito dal container Spring tramite component scanning.",
        "explanation": "@Service è una specializzazione di @Component destinata allo strato di servizio. Il component scanning registra la classe come bean Spring, rendendola disponibile per dependency injection e per eventuali aspetti applicativi."
      },
      {
        "number": 22,
        "text": "Cos'è il pattern \"MVC\" (Model-View-Controller) e perché viene usato nel backend?",
        "options": [
          {
            "letter": "A",
            "text": "Un pattern che permette l'esecuzione parallela di richieste HTTP tramite thread pool gestiti dall'application server."
          },
          {
            "letter": "B",
            "text": "Un algoritmo di ottimizzazione delle query SQL che separa le operazioni di lettura da quelle di scrittura."
          },
          {
            "letter": "C",
            "text": "Un pattern architetturale che separa la logica di business (Model), la presentazione (View) e la gestione delle richieste (Controller), migliorando manutenibilità e testabilità."
          }
        ],
        "correct": "C",
        "rationale": "Un pattern architetturale che separa la logica di business (Model), la presentazione (View) e la gestione delle richieste (Controller), migliorando manutenibilità e testabilità.",
        "explanation": "MVC separa dati e logica del dominio nel Model, presentazione nella View e gestione delle richieste nel Controller. La separazione riduce l'accoppiamento e rende più semplice modificare e testare le parti in modo indipendente."
      },
      {
        "number": 23,
        "text": "In REST API design, quale codice di stato HTTP indica che una nuova risorsa è stata creata con successo?",
        "options": [
          {
            "letter": "A",
            "text": "200 OK"
          },
          {
            "letter": "B",
            "text": "201 Created"
          },
          {
            "letter": "C",
            "text": "204 No Content"
          }
        ],
        "correct": "B",
        "rationale": "201 Created",
        "explanation": "HTTP 201 Created comunica che la richiesta ha creato una nuova risorsa; spesso la risposta include anche l'URI nella intestazione Location. 200 è un successo generico e 204 indica successo senza corpo."
      },
      {
        "number": 24,
        "text": "Cos'è un \"test di accettazione\" (Acceptance Test / UAT)?",
        "options": [
          {
            "letter": "A",
            "text": "Un test automatico che verifica singole funzioni del codice in completo isolamento dalle dipendenze."
          },
          {
            "letter": "B",
            "text": "Un test che verifica l'integrazione corretta tra più moduli o servizi dell'applicazione."
          },
          {
            "letter": "C",
            "text": "Un test condotto per verificare che il sistema soddisfi i requisiti del cliente o dell'utente finale, solitamente eseguito prima del rilascio in produzione."
          }
        ],
        "correct": "C",
        "rationale": "Un test condotto per verificare che il sistema soddisfi i requisiti del cliente o dell'utente finale, solitamente eseguito prima del rilascio in produzione.",
        "explanation": "Un test di accettazione verifica il sistema rispetto ai requisiti e ai criteri dell'utente o del cliente prima del rilascio. Unit test e integration test hanno un ambito tecnico più ristretto."
      },
      {
        "number": 25,
        "text": "Cosa si intende per \"test end-to-end\" (E2E)?",
        "options": [
          {
            "letter": "A",
            "text": "Un test che simula il comportamento reale dell'utente interagendo con l'applicazione dall'interfaccia fino al database, verificando il flusso completo."
          },
          {
            "letter": "B",
            "text": "Un test che verifica solo il corretto funzionamento degli endpoint REST del backend in isolamento."
          },
          {
            "letter": "C",
            "text": "Un test che misura il tempo di risposta dell'applicazione sotto carichi di traffico elevati e simultanei."
          }
        ],
        "correct": "A",
        "rationale": "Un test che simula il comportamento reale dell'utente interagendo con l'applicazione dall'interfaccia fino al database, verificando il flusso completo.",
        "explanation": "Un test end-to-end attraversa il flusso completo come farebbe un utente, dall'interfaccia ai servizi e alla persistenza. Per questo individua problemi di integrazione che un test isolato di endpoint non può osservare."
      },
      {
        "number": 26,
        "text": "Cosa si intende per \"affordance\" in UX design?",
        "options": [
          {
            "letter": "A",
            "text": "La metrica che misura il tempo medio impiegato da un utente per completare un'operazione su un'interfaccia."
          },
          {
            "letter": "B",
            "text": "La qualità percettiva di un elemento dell'interfaccia che suggerisce intuitivamente all'utente come interagirvi (es. un pulsante che sembra cliccabile)."
          },
          {
            "letter": "C",
            "text": "Il numero massimo di opzioni visualizzabili contemporaneamente in un menu senza sovraccaricare l'utente."
          }
        ],
        "correct": "B",
        "rationale": "La qualità percettiva di un elemento dell'interfaccia che suggerisce intuitivamente all'utente come interagirvi (es. un pulsante che sembra cliccabile).",
        "explanation": "L'affordance è l'indizio percettivo che suggerisce come usare un controllo: forma, rilievo, etichetta o cursore possono far capire che un elemento è cliccabile. Non è una metrica temporale né un limite numerico del menu."
      },
      {
        "number": 27,
        "text": "Cosa si intende per \"reinforcement learning\" (apprendimento per rinforzo) nel Machine Learning?",
        "options": [
          {
            "letter": "A",
            "text": "Una tecnica in cui il modello impara da un dataset etichettato con coppie input/output predefinite da esperti umani."
          },
          {
            "letter": "B",
            "text": "Una tecnica che raggruppa i dati in cluster senza etichette, scoprendo strutture nascoste."
          },
          {
            "letter": "C",
            "text": "Una tecnica in cui un agente apprende a prendere decisioni interagendo con un ambiente, ricevendo ricompense per le azioni corrette e penalità per quelle sbagliate."
          }
        ],
        "correct": "C",
        "rationale": "Una tecnica in cui un agente apprende a prendere decisioni interagendo con un ambiente, ricevendo ricompense per le azioni corrette e penalità per quelle sbagliate.",
        "explanation": "Nel reinforcement learning un agente sceglie azioni, osserva lo stato dell'ambiente e riceve ricompense o penalità. L'obiettivo è apprendere una politica che massimizzi la ricompensa cumulativa, non imitare etichette predefinite."
      },
      {
        "number": 28,
        "text": "Cos'è un \"modello generativo\" in AI (es. GAN, Diffusion Model)?",
        "options": [
          {
            "letter": "A",
            "text": "Un modello in grado di generare nuovi contenuti (immagini, testo, audio) con le stesse caratteristiche statistiche dei dati su cui è stato addestrato."
          },
          {
            "letter": "B",
            "text": "Un modello che classifica i dati in input in categorie predefinite (es. spam/non spam), senza produrre nuovi contenuti."
          },
          {
            "letter": "C",
            "text": "Un modello che prevede il valore futuro di variabili continue, come prezzi di borsa o temperature."
          }
        ],
        "correct": "A",
        "rationale": "Un modello in grado di generare nuovi contenuti (immagini, testo, audio) con le stesse caratteristiche statistiche dei dati su cui è stato addestrato.",
        "explanation": "Un modello generativo apprende la distribuzione dei dati di addestramento per produrre nuovi esempi plausibili, come immagini, testo o audio. Classificazione e previsione numerica producono invece etichette o valori, non nuovi contenuti complessi."
      },
      {
        "number": 29,
        "text": "Cosa fa Kubernetes (K8s) nel contesto del deploy di applicazioni containerizzate?",
        "options": [
          {
            "letter": "A",
            "text": "È uno strumento per costruire immagini Docker a partire dal codice sorgente e un Dockerfile."
          },
          {
            "letter": "B",
            "text": "È una piattaforma di orchestrazione che automatizza il deploy, la scalabilità e la gestione di applicazioni containerizzate su cluster di macchine."
          },
          {
            "letter": "C",
            "text": "È un registro centralizzato per archiviare e distribuire immagini Docker, simile a un repository per container."
          }
        ],
        "correct": "B",
        "rationale": "È una piattaforma di orchestrazione che automatizza il deploy, la scalabilità e la gestione di applicazioni containerizzate su cluster di macchine.",
        "explanation": "Kubernetes orchestra container su un cluster: pianifica i workload, mantiene il numero desiderato di repliche, effettua rollout e gestisce rete e recupero dai guasti. La costruzione e l'archiviazione delle immagini spettano ad altri strumenti."
      },
      {
        "number": 30,
        "text": "In un pipeline CI/CD, cosa si intende per \"Continuous Integration\"?",
        "options": [
          {
            "letter": "A",
            "text": "La pratica di integrare frequentemente le modifiche di codice in un repository condiviso, dove build e test automatici vengono eseguiti ad ogni commit per rilevare errori rapidamente."
          },
          {
            "letter": "B",
            "text": "Il monitoraggio in tempo reale delle metriche di performance dell'applicazione dopo ogni rilascio."
          },
          {
            "letter": "C",
            "text": "Il processo di deploy automatico di ogni build approvata direttamente in ambiente di produzione."
          }
        ],
        "correct": "A",
        "rationale": "La pratica di integrare frequentemente le modifiche di codice in un repository condiviso, dove build e test automatici vengono eseguiti ad ogni commit per rilevare errori rapidamente.",
        "explanation": "La Continuous Integration integra frequentemente piccole modifiche in un repository condiviso e avvia build e test automatici. Il feedback rapido riduce conflitti e rende visibili le regressioni poco dopo il commit."
      }
    ],
    "id": "prova-8",
    "number": 8,
    "passScore": 18
  },
  {
    "heading": "Prova 9 - Simulazione D",
    "title": "Simulazione D",
    "date": "non indicata",
    "questions": [
      {
        "number": 1,
        "text": "Quale delle seguenti è la derivata di f(x) = ln(x) per x > 0?",
        "options": [
          {
            "letter": "A",
            "text": "eˣ"
          },
          {
            "letter": "B",
            "text": "1/x"
          },
          {
            "letter": "C",
            "text": "x · ln(x − 1)"
          }
        ],
        "correct": "B",
        "rationale": "1/x",
        "explanation": "La derivata di ln(x) è 1/x per x positivo. e^x è invece la derivata della funzione esponenziale e l'altra espressione non deriva dalla regola del logaritmo naturale."
      },
      {
        "number": 2,
        "text": "Which of the following sentences is written in the passive voice?",
        "options": [
          {
            "letter": "A",
            "text": "The API endpoint was tested successfully by the development team."
          },
          {
            "letter": "B",
            "text": "The development team tested the API endpoint successfully."
          },
          {
            "letter": "C",
            "text": "Testing the API endpoint is the development team's responsibility."
          }
        ],
        "correct": "A",
        "rationale": "The API endpoint was tested successfully by the development team.",
        "explanation": "Was tested è una costruzione passiva: il soggetto API endpoint riceve l'azione e l'agente è introdotto da by. Nella seconda frase il team compie direttamente l'azione, quindi la forma è attiva."
      },
      {
        "number": 3,
        "text": "A colleague asks you to email your professor to request a two-day extension on a project deadline. Which subject line best follows professional email conventions for the ITS programme?",
        "options": [
          {
            "letter": "A",
            "text": "\"Extension Request\""
          },
          {
            "letter": "B",
            "text": "\"Hi professor – quick question about the project deadline\""
          },
          {
            "letter": "C",
            "text": "\"ITS-FSD | Software Project – Request for deadline extension – [Your Name]\""
          }
        ],
        "correct": "C",
        "rationale": "\"ITS-FSD | Software Project – Request for deadline extension – [Your Name]\"",
        "explanation": "L'oggetto ITS-FSD | Software Project – Request for deadline extension – [Your Name] identifica programma, argomento, richiesta e mittente. È specifico e rintracciabile, a differenza di oggetti vaghi o informali."
      },
      {
        "number": 4,
        "text": "Choose the sentence that correctly uses the second conditional to express a hypothetical situation:",
        "options": [
          {
            "letter": "A",
            "text": "If I will study more, I would pass all the exams."
          },
          {
            "letter": "B",
            "text": "If I studied more, I would pass all the exams."
          },
          {
            "letter": "C",
            "text": "If I study more, I would have passed all the exams."
          }
        ],
        "correct": "B",
        "rationale": "If I studied more, I would pass all the exams.",
        "explanation": "Il second conditional usa if più simple past e would più forma base per situazioni ipotetiche nel presente o futuro: If I studied more, I would pass. Le altre frasi mescolano strutture incompatibili."
      },
      {
        "number": 5,
        "text": "In software documentation, what is the purpose of a \"changelog\"?",
        "options": [
          {
            "letter": "A",
            "text": "A chronological record of modifications, bug fixes, and new features added to each software version."
          },
          {
            "letter": "B",
            "text": "A list of planned features and improvements scheduled for future releases."
          },
          {
            "letter": "C",
            "text": "A summary of the user manual, rewritten for non-technical stakeholders."
          }
        ],
        "correct": "A",
        "rationale": "A chronological record of modifications, bug fixes, and new features added to each software version.",
        "explanation": "Un changelog registra in ordine cronologico ciò che è cambiato nelle versioni rilasciate, come funzionalità, correzioni e modifiche incompatibili. Una roadmap descrive invece lavoro futuro."
      },
      {
        "number": 6,
        "text": "Read the following extract and answer the question below.\n\n\"In today's digital workplace, professionals must communicate clearly across multiple platforms — from email to instant messaging, from video calls to shared documents. The ability to adapt your communication style to the medium and the audience is a key professional competency. For instance, an email to a client requires formal language and a clear structure, while a quick message to a colleague may be more informal. Regardless of the channel, accuracy, brevity, and clarity remain the core principles of effective professional communication.\"\n\nQUESTION:  \nWhat does this extract suggest about professional communication in the digital workplace?",
        "options": [
          {
            "letter": "A",
            "text": "Video calls are always more effective than written messages for professional communication."
          },
          {
            "letter": "B",
            "text": "Informal messages between colleagues should be entirely avoided in the digital workplace."
          },
          {
            "letter": "C",
            "text": "Communication style should adapt to the channel and the audience, while maintaining accuracy and clarity."
          }
        ],
        "correct": "C",
        "rationale": "Communication style should adapt to the channel and the audience, while maintaining accuracy and clarity.",
        "explanation": "Il testo afferma che il registro deve adattarsi a canale e destinatario: una email al cliente sarà più formale di un messaggio rapido a un collega. Accuratezza, brevità e chiarezza restano però requisiti comuni."
      },
      {
        "number": 7,
        "text": "In Scrum, qual è il ruolo principale del Product Owner?",
        "options": [
          {
            "letter": "A",
            "text": "Gestire il team tecnico, assegnare i task agli sviluppatori e monitorare le ore lavorate."
          },
          {
            "letter": "B",
            "text": "Definire e prioritizzare il Product Backlog per massimizzare il valore consegnato al cliente."
          },
          {
            "letter": "C",
            "text": "Facilitare le cerimonie Scrum come il Daily Standup, la Sprint Review e la Retrospettiva."
          }
        ],
        "correct": "B",
        "rationale": "Definire e prioritizzare il Product Backlog per massimizzare il valore consegnato al cliente.",
        "explanation": "Il Product Owner massimizza il valore del prodotto ordinando e rendendo trasparente il Product Backlog. Non assegna il lavoro agli sviluppatori e la facilitazione del processo appartiene principalmente allo Scrum Master."
      },
      {
        "number": 8,
        "text": "Secondo il D.Lgs. 81/2008, il Documento di Valutazione dei Rischi (DVR) deve essere redatto da:",
        "options": [
          {
            "letter": "A",
            "text": "Il Rappresentante dei Lavoratori per la Sicurezza (RLS), che lo aggiorna autonomamente ogni anno."
          },
          {
            "letter": "B",
            "text": "Il medico competente aziendale, che lo trasmette poi al datore di lavoro per la firma."
          },
          {
            "letter": "C",
            "text": "Il datore di lavoro, in collaborazione con il Responsabile del Servizio di Prevenzione e Protezione (RSPP) e il medico competente."
          }
        ],
        "correct": "C",
        "rationale": "Il datore di lavoro, in collaborazione con il Responsabile del Servizio di Prevenzione e Protezione (RSPP) e il medico competente.",
        "explanation": "La valutazione dei rischi è un obbligo non delegabile del datore di lavoro. Il DVR viene elaborato con il contributo tecnico di RSPP e medico competente, quando previsto, e previa consultazione del RLS."
      },
      {
        "number": 9,
        "text": "In termini di complessità computazionale, qual è il caso peggiore per una ricerca binaria (binary search) su un array ordinato di n elementi?",
        "options": [
          {
            "letter": "A",
            "text": "O(log n)"
          },
          {
            "letter": "B",
            "text": "O(n)"
          },
          {
            "letter": "C",
            "text": "O(n²)"
          }
        ],
        "correct": "A",
        "rationale": "O(log n)",
        "explanation": "La ricerca binaria dimezza a ogni passo l'intervallo ancora possibile. Dopo circa log2(n) confronti resta un solo elemento, quindi anche nel caso peggiore la complessità è O(log n)."
      },
      {
        "number": 10,
        "text": "Qual è la differenza principale tra una variabile locale e una variabile globale in un programma?",
        "options": [
          {
            "letter": "A",
            "text": "Le variabili locali sono accessibili da tutto il programma, mentre quelle globali sono visibili solo nella funzione che le ha dichiarate."
          },
          {
            "letter": "B",
            "text": "Non esiste differenza sostanziale: entrambe le tipologie hanno visibilità illimitata all'interno del programma."
          },
          {
            "letter": "C",
            "text": "Una variabile locale è accessibile solo all'interno del blocco o della funzione in cui è dichiarata; una globale è accessibile da qualsiasi punto del programma."
          }
        ],
        "correct": "C",
        "rationale": "Una variabile locale è accessibile solo all'interno del blocco o della funzione in cui è dichiarata; una globale è accessibile da qualsiasi punto del programma.",
        "explanation": "Una variabile locale è visibile nel blocco o nella funzione che la dichiara; una globale appartiene a uno scope più ampio e può essere raggiunta da più parti del programma. La visibilità concreta dipende comunque dalle regole del linguaggio."
      },
      {
        "number": 11,
        "text": "Quale istruzione SQL permette di modificare i valori già presenti nelle righe di una tabella?",
        "options": [
          {
            "letter": "A",
            "text": "ALTER TABLE"
          },
          {
            "letter": "B",
            "text": "UPDATE"
          },
          {
            "letter": "C",
            "text": "INSERT INTO"
          }
        ],
        "correct": "B",
        "rationale": "UPDATE",
        "explanation": "UPDATE modifica valori nelle righe esistenti, normalmente con SET e una condizione WHERE. INSERT aggiunge righe e ALTER TABLE cambia la struttura della tabella."
      },
      {
        "number": 12,
        "text": "Cosa fa la clausola JOIN in una query SQL?",
        "options": [
          {
            "letter": "A",
            "text": "Combina le righe di due o più tabelle sulla base di una colonna correlata tra di esse."
          },
          {
            "letter": "B",
            "text": "Filtra le righe di una tabella restituendo solo quelle che soddisfano una condizione."
          },
          {
            "letter": "C",
            "text": "Ordina il risultato della query in base ai valori di una o più colonne."
          }
        ],
        "correct": "A",
        "rationale": "Combina le righe di due o più tabelle sulla base di una colonna correlata tra di esse.",
        "explanation": "JOIN combina righe di tabelle diverse quando una condizione mette in relazione le rispettive colonne. WHERE filtra le righe e ORDER BY ordina il risultato, ma non crea la relazione tra tabelle."
      },
      {
        "number": 13,
        "text": "Cosa si intende per \"scalabilità orizzontale\" (scale out) in un'architettura cloud?",
        "options": [
          {
            "letter": "A",
            "text": "Aumentare le risorse hardware (CPU, RAM, storage) di una singola macchina già esistente."
          },
          {
            "letter": "B",
            "text": "Ridurre il numero di server attivi per ottimizzare i costi operativi dell'infrastruttura."
          },
          {
            "letter": "C",
            "text": "Aggiungere ulteriori macchine (nodi) al sistema per distribuire il carico di lavoro su più istanze."
          }
        ],
        "correct": "C",
        "rationale": "Aggiungere ulteriori macchine (nodi) al sistema per distribuire il carico di lavoro su più istanze.",
        "explanation": "La scalabilità orizzontale aggiunge istanze o nodi e distribuisce il carico tra essi. Aumentare CPU o RAM di una singola macchina è invece scalabilità verticale, detta scale up."
      },
      {
        "number": 14,
        "text": "Cosa rappresenta il DOM (Document Object Model) nel contesto di un browser web?",
        "options": [
          {
            "letter": "A",
            "text": "Una rappresentazione ad albero della struttura HTML di una pagina web, che JavaScript può leggere e manipolare dinamicamente."
          },
          {
            "letter": "B",
            "text": "Un protocollo di rete che regola la comunicazione tra browser (client) e server web."
          },
          {
            "letter": "C",
            "text": "Un linguaggio di programmazione dedicato alla definizione dello stile visivo delle pagine web."
          }
        ],
        "correct": "A",
        "rationale": "Una rappresentazione ad albero della struttura HTML di una pagina web, che JavaScript può leggere e manipolare dinamicamente.",
        "explanation": "Il DOM è il modello ad albero che il browser costruisce dal documento e che espone nodi, attributi e testo alle API JavaScript. Non è un protocollo di rete né un formato di memorizzazione del server."
      },
      {
        "number": 15,
        "text": "Quale tag HTML è indispensabile per controllare la scala di visualizzazione su dispositivi mobili e ottenere un layout responsive?",
        "options": [
          {
            "letter": "A",
            "text": "<meta charset=\"UTF-8\">"
          },
          {
            "letter": "B",
            "text": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
          },
          {
            "letter": "C",
            "text": "<link rel=\"stylesheet\" href=\"style.css\">"
          }
        ],
        "correct": "B",
        "rationale": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
        "explanation": "Il meta tag viewport comunica al browser mobile come impostare larghezza e scala iniziale della pagina. Senza una viewport corretta, i media query possono operare su una larghezza virtuale e il layout apparire rimpicciolito."
      },
      {
        "number": 16,
        "text": "Quale livello del modello ISO/OSI gestisce l'indirizzamento IP e il routing dei pacchetti tra reti diverse?",
        "options": [
          {
            "letter": "A",
            "text": "Livello di Trasporto (Layer 4), responsabile di TCP e UDP."
          },
          {
            "letter": "B",
            "text": "Livello di Collegamento Dati (Layer 2), responsabile degli indirizzi MAC ed Ethernet."
          },
          {
            "letter": "C",
            "text": "Livello di Rete (Layer 3), responsabile degli indirizzi IP e del routing."
          }
        ],
        "correct": "C",
        "rationale": "Livello di Rete (Layer 3), responsabile degli indirizzi IP e del routing.",
        "explanation": "Nel modello OSI il livello di rete gestisce indirizzi logici e instradamento tra reti; IP opera a questo livello. Il livello trasporto gestisce la comunicazione end-to-end, mentre il collegamento dati opera sulla rete locale."
      },
      {
        "number": 17,
        "text": "In Java, cosa si intende con il termine \"ereditarietà\" (inheritance)?",
        "options": [
          {
            "letter": "A",
            "text": "La capacità di una classe (sottoclasse) di acquisire attributi e metodi di un'altra classe (superclasse) tramite la parola chiave extends."
          },
          {
            "letter": "B",
            "text": "La capacità di un oggetto di assumere forme diverse a runtime in base al tipo dinamico (polimorfismo)."
          },
          {
            "letter": "C",
            "text": "Il principio che nasconde i dettagli implementativi di una classe esponendo solo un'interfaccia pubblica (incapsulamento)."
          }
        ],
        "correct": "A",
        "rationale": "La capacità di una classe (sottoclasse) di acquisire attributi e metodi di un'altra classe (superclasse) tramite la parola chiave extends.",
        "explanation": "Con extends una sottoclasse eredita membri accessibili e comportamento della superclasse e può specializzarli. Polimorfismo e incapsulamento sono principi collegati ma distinti dall'ereditarietà."
      },
      {
        "number": 18,
        "text": "Cos'è un attacco di tipo \"SQL Injection\" e come si previene?",
        "options": [
          {
            "letter": "A",
            "text": "Un attacco che satura il server con un numero elevato di richieste simultanee; si previene tramite rate limiting e CDN."
          },
          {
            "letter": "B",
            "text": "Un attacco in cui codice SQL malevolo viene inserito nei campi di input per manipolare il database; si previene usando prepared statements e query parametrizzate."
          },
          {
            "letter": "C",
            "text": "Un'intrusione che sfrutta certificati SSL scaduti o mal configurati; si previene rinnovando regolarmente i certificati TLS."
          }
        ],
        "correct": "B",
        "rationale": "Un attacco in cui codice SQL malevolo viene inserito nei campi di input per manipolare il database; si previene usando prepared statements e query parametrizzate.",
        "explanation": "La SQL Injection nasce quando input non affidabile viene concatenato nella query e ne altera la sintassi. Prepared statement e parametri separano codice SQL e dati, impedendo all'input di diventare comando."
      },
      {
        "number": 19,
        "text": "In React, quando viene eseguito il codice dentro useEffect(() => { ... }, []) (con array di dipendenze vuoto)?",
        "options": [
          {
            "letter": "A",
            "text": "Ad ogni re-render del componente, ogni volta che lo state o le props cambiano."
          },
          {
            "letter": "B",
            "text": "Soltanto quando una delle props del componente riceve un nuovo valore."
          },
          {
            "letter": "C",
            "text": "Una sola volta, subito dopo il primo render del componente (equivalente a componentDidMount nei class component)."
          }
        ],
        "correct": "C",
        "rationale": "Una sola volta, subito dopo il primo render del componente (equivalente a componentDidMount nei class component).",
        "explanation": "Con dipendenze vuote l'effetto non viene rieseguito per cambiamenti di props o state e si avvia dopo il mount. In sviluppo, Strict Mode può eseguire un ciclo aggiuntivo setup-cleanup per individuare effetti non correttamente reversibili."
      },
      {
        "number": 20,
        "text": "Cosa si intende per \"lifting state up\" in React?",
        "options": [
          {
            "letter": "A",
            "text": "Spostare lo state da un componente figlio a un antenato comune (componente padre), così da poterlo condividere tra più componenti fratelli."
          },
          {
            "letter": "B",
            "text": "Caricare lo state iniziale da un file JSON esterno tramite una chiamata fetch al montaggio del componente."
          },
          {
            "letter": "C",
            "text": "Incrementare il numero di props passate a un componente per renderlo più configurabile e riutilizzabile."
          }
        ],
        "correct": "A",
        "rationale": "Spostare lo state da un componente figlio a un antenato comune (componente padre), così da poterlo condividere tra più componenti fratelli.",
        "explanation": "Lifting state up significa spostare lo stato nel più vicino antenato comune, che passa valori e callback ai figli. Così più componenti condividono una sola fonte di verità sincronizzata."
      },
      {
        "number": 21,
        "text": "In Spring Boot, cosa fa l'annotazione @RestController?",
        "options": [
          {
            "letter": "A",
            "text": "Indica che la classe è un repository Spring Data per l'accesso ai dati tramite JPA."
          },
          {
            "letter": "B",
            "text": "Combina @Controller e @ResponseBody, rendendo il componente un controller REST che restituisce dati (es. JSON) direttamente nella risposta HTTP."
          },
          {
            "letter": "C",
            "text": "Configura automaticamente il datasource e il pool di connessioni al database."
          }
        ],
        "correct": "B",
        "rationale": "Combina @Controller e @ResponseBody, rendendo il componente un controller REST che restituisce dati (es. JSON) direttamente nella risposta HTTP.",
        "explanation": "@RestController combina il ruolo di controller con la serializzazione del valore restituito nel corpo HTTP, normalmente JSON. Non configura repository o datasource."
      },
      {
        "number": 22,
        "text": "Cosa caratterizza il modello di esecuzione \"serverless\" (es. AWS Lambda, Azure Functions)?",
        "options": [
          {
            "letter": "A",
            "text": "Le funzioni vengono eseguite su server fisici dedicati sempre accesi, gestiti interamente dal team di sviluppo."
          },
          {
            "letter": "B",
            "text": "Le funzioni elaborano i dati esclusivamente in locale, senza utilizzare connessioni di rete."
          },
          {
            "letter": "C",
            "text": "Le funzioni sono eseguite in risposta a eventi senza che lo sviluppatore gestisca l'infrastruttura; la fatturazione avviene solo per il tempo di esecuzione effettivo."
          }
        ],
        "correct": "C",
        "rationale": "Le funzioni sono eseguite in risposta a eventi senza che lo sviluppatore gestisca l'infrastruttura; la fatturazione avviene solo per il tempo di esecuzione effettivo.",
        "explanation": "Nel serverless il provider avvia e scala l'ambiente in risposta agli eventi e il team distribuisce funzioni senza amministrare server permanenti. La tariffazione è generalmente legata a invocazioni e tempo o risorse consumate."
      },
      {
        "number": 23,
        "text": "In JPA (Java Persistence API), cosa indica l'annotazione @Entity su una classe Java?",
        "options": [
          {
            "letter": "A",
            "text": "Che la classe è un'entità persistibile, ovvero mappata su una tabella del database relazionale."
          },
          {
            "letter": "B",
            "text": "Che la classe è un componente Spring gestito dal container IoC tramite dependency injection."
          },
          {
            "letter": "C",
            "text": "Che la classe espone un endpoint REST e può ricevere e gestire richieste HTTP."
          }
        ],
        "correct": "A",
        "rationale": "Che la classe è un'entità persistibile, ovvero mappata su una tabella del database relazionale.",
        "explanation": "@Entity dichiara che una classe rappresenta un'entità gestita da JPA e può essere mappata a una tabella. La classe necessita anche di un identificatore e segue le regole del provider di persistenza."
      },
      {
        "number": 24,
        "text": "Cosa si intende per \"Test-Driven Development\" (TDD)?",
        "options": [
          {
            "letter": "A",
            "text": "Una metodologia in cui i test vengono scritti solo al termine dello sviluppo, per validare il codice già prodotto."
          },
          {
            "letter": "B",
            "text": "Una metodologia in cui i test vengono scritti prima del codice di produzione, guidando il design e l'implementazione (ciclo red-green-refactor)."
          },
          {
            "letter": "C",
            "text": "Un processo in cui un team QA esterno e indipendente si occupa interamente di testare il software sviluppato."
          }
        ],
        "correct": "B",
        "rationale": "Una metodologia in cui i test vengono scritti prima del codice di produzione, guidando il design e l'implementazione (ciclo red-green-refactor).",
        "explanation": "TDD procede con un test che inizialmente fallisce, il minimo codice per farlo passare e infine il refactoring. Scrivere il test prima chiarisce il comportamento richiesto e influenza il design del codice."
      },
      {
        "number": 25,
        "text": "Qual è il ruolo principale di un framework di mocking come Mockito (Java) nei test unitari?",
        "options": [
          {
            "letter": "A",
            "text": "Misurare le performance dell'applicazione sotto carico elevato per identificare colli di bottiglia."
          },
          {
            "letter": "B",
            "text": "Generare automaticamente report visivi e dashboard sull'andamento dei test nel tempo."
          },
          {
            "letter": "C",
            "text": "Simulare il comportamento di dipendenze esterne (es. database, servizi REST) in modo controllato, permettendo di testare la logica in isolamento."
          }
        ],
        "correct": "C",
        "rationale": "Simulare il comportamento di dipendenze esterne (es. database, servizi REST) in modo controllato, permettendo di testare la logica in isolamento.",
        "explanation": "Mockito crea mock e stub delle dipendenze, permettendo di stabilire risposte e verificare interazioni. Il codice sotto test rimane isolato da database, rete e servizi reali, rendendo il test più rapido e deterministico."
      },
      {
        "number": 26,
        "text": "Cos'è un \"wireframe\" nel processo di progettazione UI/UX?",
        "options": [
          {
            "letter": "A",
            "text": "Una rappresentazione schematica a bassa fedeltà del layout di un'interfaccia, usata per pianificare struttura e flussi prima del design visivo definitivo."
          },
          {
            "letter": "B",
            "text": "Un prototipo interattivo ad alta fedeltà con colori finali, immagini reali e animazioni complete."
          },
          {
            "letter": "C",
            "text": "Un documento tecnico che specifica i contratti delle API tra frontend e backend (API spec / OpenAPI)."
          }
        ],
        "correct": "A",
        "rationale": "Una rappresentazione schematica a bassa fedeltà del layout di un'interfaccia, usata per pianificare struttura e flussi prima del design visivo definitivo.",
        "explanation": "Il wireframe rappresenta struttura, priorità e navigazione con bassa fedeltà prima di colori e dettagli grafici. Serve a discutere il flusso a basso costo, mentre il prototipo finale può essere interattivo e realistico."
      },
      {
        "number": 27,
        "text": "Cosa si intende per \"overfitting\" in un modello di Machine Learning?",
        "options": [
          {
            "letter": "A",
            "text": "Un modello eccessivamente semplice che non riesce a catturare la struttura sottostante dei dati (underfitting)."
          },
          {
            "letter": "B",
            "text": "Un modello che ottiene ottime prestazioni sui dati di training ma generalizza male su dati nuovi, avendo \"memorizzato\" i pattern specifici invece di apprendere regole generali."
          },
          {
            "letter": "C",
            "text": "Il processo di ottimizzazione degli iperparametri di un modello tramite tecniche come grid search o random search."
          }
        ],
        "correct": "B",
        "rationale": "Un modello che ottiene ottime prestazioni sui dati di training ma generalizza male su dati nuovi, avendo \"memorizzato\" i pattern specifici invece di apprendere regole generali.",
        "explanation": "Nell'overfitting il modello aderisce troppo ai dettagli e al rumore del training set: le metriche di addestramento sono ottime ma peggiorano su dati non visti. Validazione, regolarizzazione e più dati possono ridurlo."
      },
      {
        "number": 28,
        "text": "Cosa sono i \"Large Language Models\" (LLM) come GPT-4 o Claude?",
        "options": [
          {
            "letter": "A",
            "text": "Software di traduzione automatica basati su dizionari multilingue e regole grammaticali pre-definite."
          },
          {
            "letter": "B",
            "text": "Database distribuiti ottimizzati per la ricerca full-text su grandi volumi di documenti non strutturati."
          },
          {
            "letter": "C",
            "text": "Modelli di Deep Learning addestrati su enormi quantità di testo per comprendere e generare linguaggio naturale in modo contestualmente coerente."
          }
        ],
        "correct": "C",
        "rationale": "Modelli di Deep Learning addestrati su enormi quantità di testo per comprendere e generare linguaggio naturale in modo contestualmente coerente.",
        "explanation": "Gli LLM sono reti neurali profonde, spesso basate su Transformer, addestrate su grandi collezioni di testo a prevedere o generare sequenze. Da questo apprendimento emergono capacità di comprensione e produzione linguistica contestuale."
      },
      {
        "number": 29,
        "text": "In un pipeline CI/CD, cosa si intende per \"Continuous Deployment\"?",
        "options": [
          {
            "letter": "A",
            "text": "Il rilascio automatico in produzione di ogni modifica che supera con successo l'intera suite di test automatizzati."
          },
          {
            "letter": "B",
            "text": "Il monitoraggio continuo delle performance e della disponibilità dell'applicazione in produzione."
          },
          {
            "letter": "C",
            "text": "L'analisi automatica della qualità del codice (code review statica, SAST) ad ogni commit nel repository."
          }
        ],
        "correct": "A",
        "rationale": "Il rilascio automatico in produzione di ogni modifica che supera con successo l'intera suite di test automatizzati.",
        "explanation": "La Continuous Deployment porta automaticamente in produzione ogni modifica che supera la pipeline e le politiche previste. Nella Continuous Delivery, invece, il software è pronto al rilascio ma l'ultimo passaggio può richiedere approvazione."
      },
      {
        "number": 30,
        "text": "Cosa fa il comando git merge <nome-branch> nel controllo di versione distribuito?",
        "options": [
          {
            "letter": "A",
            "text": "Crea un nuovo branch a partire dal commit attuale del branch corrente."
          },
          {
            "letter": "B",
            "text": "Unisce le modifiche del branch specificato nel branch corrente, integrando la cronologia dei commit."
          },
          {
            "letter": "C",
            "text": "Elimina definitivamente il branch specificato sia in locale che nel repository remoto."
          }
        ],
        "correct": "B",
        "rationale": "Unisce le modifiche del branch specificato nel branch corrente, integrando la cronologia dei commit.",
        "explanation": "git merge incorpora nel branch corrente la storia raggiungibile dal branch indicato, creando un merge commit quando necessario o effettuando un fast-forward. Non crea né elimina il branch specificato."
      }
    ],
    "id": "prova-9",
    "number": 9,
    "passScore": 18
  },
  {
    "heading": "Prova 10 - Simulazione E",
    "title": "Simulazione E",
    "date": "non indicata",
    "questions": [
      {
        "number": 1,
        "text": "Quale delle seguenti esprime correttamente la proprietà del logaritmo del prodotto?",
        "options": [
          {
            "letter": "A",
            "text": "log(a · b) = log(a) · log(b)"
          },
          {
            "letter": "B",
            "text": "log(a · b) = log(a) − log(b)"
          },
          {
            "letter": "C",
            "text": "log(a · b) = log(a) + log(b)"
          }
        ],
        "correct": "C",
        "rationale": "log(a · b) = log(a) + log(b)",
        "explanation": "Per argomenti positivi, il logaritmo trasforma un prodotto in una somma: log(a·b)=log(a)+log(b). La sottrazione corrisponde invece al logaritmo di un quoziente."
      },
      {
        "number": 2,
        "text": "Which of the following is an example of a formal written apology in a professional email?",
        "options": [
          {
            "letter": "A",
            "text": "Sorry about that! My bad, I totally forgot."
          },
          {
            "letter": "B",
            "text": "I sincerely apologise for any inconvenience this may have caused."
          },
          {
            "letter": "C",
            "text": "Oops — I messed up the deadline. Won't happen again!"
          }
        ],
        "correct": "B",
        "rationale": "I sincerely apologise for any inconvenience this may have caused.",
        "explanation": "I sincerely apologise for any inconvenience usa un registro formale, assume responsabilità e riconosce l'impatto. My bad e Oops sono espressioni colloquiali inadatte a una comunicazione professionale formale."
      },
      {
        "number": 3,
        "text": "In technical writing, what does the acronym \"API\" stand for?",
        "options": [
          {
            "letter": "A",
            "text": "Application Programming Interface"
          },
          {
            "letter": "B",
            "text": "Automated Process Integration"
          },
          {
            "letter": "C",
            "text": "Advanced Protocol Implementation"
          }
        ],
        "correct": "A",
        "rationale": "Application Programming Interface",
        "explanation": "API significa Application Programming Interface: un insieme di contratti e operazioni con cui software diversi comunicano. Le altre espansioni non sono il significato standard dell'acronimo."
      },
      {
        "number": 4,
        "text": "Choose the correct verb forms to complete the sentence: \"By the time the server came back online, the team ______ the bug fix.\"",
        "options": [
          {
            "letter": "A",
            "text": "has already deployed"
          },
          {
            "letter": "B",
            "text": "already deployed"
          },
          {
            "letter": "C",
            "text": "had already deployed"
          }
        ],
        "correct": "C",
        "rationale": "had already deployed",
        "explanation": "By the time stabilisce due eventi passati e il past perfect had already deployed indica quello completato prima che il server came back online. Has deployed collegherebbe invece l'azione al presente."
      },
      {
        "number": 5,
        "text": "What does \"cloud computing\" primarily refer to in a technical context?",
        "options": [
          {
            "letter": "A",
            "text": "The delivery of computing services (servers, storage, databases, software) over the internet on a pay-as-you-go basis."
          },
          {
            "letter": "B",
            "text": "A technique for compressing data to reduce storage space on local hard drives."
          },
          {
            "letter": "C",
            "text": "A method of wireless communication between devices in a local area network."
          }
        ],
        "correct": "A",
        "rationale": "The delivery of computing services (servers, storage, databases, software) over the internet on a pay-as-you-go basis.",
        "explanation": "Il cloud computing offre via rete risorse configurabili come calcolo, storage, database e applicazioni, spesso misurate a consumo. Non è una tecnica di compressione né un protocollo radio locale."
      },
      {
        "number": 6,
        "text": "Read the following extract and answer the question below.\n\n\"Open-source software refers to programs whose source code is freely available for anyone to view, modify, and distribute. This model encourages collaboration among developers worldwide and has produced some of the most widely used technologies today, including the Linux operating system, the Apache web server, and the Python programming language. Companies often contribute to open-source projects not only to give back to the community but also because doing so can accelerate innovation, improve software quality, and attract talented developers.\"\n\nQUESTION:  \nAccording to the passage, why do companies contribute to open-source projects?",
        "options": [
          {
            "letter": "A",
            "text": "Because they are legally required to share all their proprietary code with the public."
          },
          {
            "letter": "B",
            "text": "To promote innovation, improve quality, and attract talent, as well as to give back to the community."
          },
          {
            "letter": "C",
            "text": "Exclusively to reduce the cost of hiring internal developers."
          }
        ],
        "correct": "B",
        "rationale": "To promote innovation, improve quality, and attract talent, as well as to give back to the community.",
        "explanation": "Il brano attribuisce alle aziende più motivazioni: contribuire alla comunità, accelerare l'innovazione, migliorare la qualità e attrarre sviluppatori. Non parla di obbligo legale né di una sola riduzione dei costi."
      },
      {
        "number": 7,
        "text": "In un progetto Agile, cosa rappresenta la \"velocity\" del team?",
        "options": [
          {
            "letter": "A",
            "text": "La quantità di lavoro (story points) completata in media dal team durante ogni Sprint."
          },
          {
            "letter": "B",
            "text": "La velocità di risposta del sistema software sviluppato in produzione."
          },
          {
            "letter": "C",
            "text": "Il numero di riunioni Scrum tenute nell'arco di un'iterazione."
          }
        ],
        "correct": "A",
        "rationale": "La quantità di lavoro (story points) completata in media dal team durante ogni Sprint.",
        "explanation": "La velocity è la quantità di lavoro completata dal team in uno Sprint, spesso espressa in story point. È una misura empirica utile alla previsione interna, non una misura delle prestazioni del software o del numero di riunioni."
      },
      {
        "number": 8,
        "text": "Secondo il D.Lgs. 81/2008, chi è il \"Preposto\" nella gerarchia della sicurezza sul lavoro?",
        "options": [
          {
            "letter": "A",
            "text": "Il lavoratore incaricato di gestire esclusivamente il primo soccorso e le emergenze in azienda."
          },
          {
            "letter": "B",
            "text": "La persona che, in ragione delle competenze professionali e nei limiti dei poteri gerarchici, sovrintende all'attività lavorativa e garantisce l'attuazione delle direttive ricevute."
          },
          {
            "letter": "C",
            "text": "Il responsabile esterno che certifica la conformità normativa dell'impianto produttivo."
          }
        ],
        "correct": "B",
        "rationale": "La persona che, in ragione delle competenze professionali e nei limiti dei poteri gerarchici, sovrintende all'attività lavorativa e garantisce l'attuazione delle direttive ricevute.",
        "explanation": "Il preposto sovrintende concretamente all'attività lavorativa, verifica l'attuazione delle direttive e interviene sui comportamenti non sicuri nei limiti dei propri poteri. Non coincide necessariamente con addetti alle emergenze o certificatori esterni."
      },
      {
        "number": 9,
        "text": "Cosa descrive l'algoritmo di Dijkstra?",
        "options": [
          {
            "letter": "A",
            "text": "Un algoritmo di ordinamento basato sul confronto degli elementi adiacenti (bubble sort)."
          },
          {
            "letter": "B",
            "text": "Un metodo per trovare il ciclo Hamiltoniano in un grafo non orientato."
          },
          {
            "letter": "C",
            "text": "Un algoritmo per trovare il percorso più breve tra un nodo sorgente e tutti gli altri nodi in un grafo con pesi non negativi."
          }
        ],
        "correct": "C",
        "rationale": "Un algoritmo per trovare il percorso più breve tra un nodo sorgente e tutti gli altri nodi in un grafo con pesi non negativi.",
        "explanation": "L'algoritmo di Dijkstra calcola le distanze minime da una sorgente scegliendo progressivamente il nodo con distanza provvisoria minore. La correttezza della forma classica richiede archi con pesi non negativi."
      },
      {
        "number": 10,
        "text": "Qual è la caratteristica principale di una struttura dati \"coda\" (queue)?",
        "options": [
          {
            "letter": "A",
            "text": "Segue la logica FIFO (First In, First Out): il primo elemento inserito è il primo ad essere estratto."
          },
          {
            "letter": "B",
            "text": "Segue la logica LIFO (Last In, First Out): l'ultimo elemento inserito è il primo ad essere estratto."
          },
          {
            "letter": "C",
            "text": "Permette l'accesso diretto a qualsiasi elemento tramite il suo indice numerico."
          }
        ],
        "correct": "A",
        "rationale": "Segue la logica FIFO (First In, First Out): il primo elemento inserito è il primo ad essere estratto.",
        "explanation": "Una coda applica FIFO: chi entra per primo esce per primo, come in una fila. LIFO caratterizza una pila, mentre l'accesso casuale per indice è tipico di strutture come gli array."
      },
      {
        "number": 11,
        "text": "Quale parola chiave SQL si utilizza per eliminare i valori duplicati dal risultato di una query SELECT?",
        "options": [
          {
            "letter": "A",
            "text": "UNIQUE"
          },
          {
            "letter": "B",
            "text": "DISTINCT"
          },
          {
            "letter": "C",
            "text": "FILTER"
          }
        ],
        "correct": "B",
        "rationale": "DISTINCT",
        "explanation": "SELECT DISTINCT elimina dal risultato le righe duplicate rispetto alle colonne selezionate. UNIQUE è normalmente un vincolo sui dati della tabella, non la parola chiave usata per deduplicare una SELECT."
      },
      {
        "number": 12,
        "text": "In una base di dati relazionale, cosa si intende per \"chiave primaria\" (primary key)?",
        "options": [
          {
            "letter": "A",
            "text": "Una colonna che può contenere valori duplicati e NULL, usata per velocizzare le ricerche."
          },
          {
            "letter": "B",
            "text": "Un vincolo che collega due tabelle diverse tramite un valore condiviso (chiave esterna)."
          },
          {
            "letter": "C",
            "text": "Un attributo (o insieme di attributi) che identifica univocamente ogni tupla di una tabella."
          }
        ],
        "correct": "C",
        "rationale": "Un attributo (o insieme di attributi) che identifica univocamente ogni tupla di una tabella.",
        "explanation": "La chiave primaria identifica in modo univoco ogni riga e non ammette valori nulli. Può essere composta da più colonne; una foreign key ha invece il compito di riferirsi a una chiave di un'altra tabella."
      },
      {
        "number": 13,
        "text": "Cosa si intende per \"SLA\" (Service Level Agreement) in un contesto cloud?",
        "options": [
          {
            "letter": "A",
            "text": "Un accordo contrattuale che definisce il livello minimo garantito di disponibilità, prestazioni e supporto di un servizio cloud."
          },
          {
            "letter": "B",
            "text": "Un protocollo di sicurezza per cifrare le comunicazioni tra client e server."
          },
          {
            "letter": "C",
            "text": "Un insieme di strumenti per automatizzare il deploy di applicazioni in container."
          }
        ],
        "correct": "A",
        "rationale": "Un accordo contrattuale che definisce il livello minimo garantito di disponibilità, prestazioni e supporto di un servizio cloud.",
        "explanation": "Uno SLA formalizza obiettivi misurabili del servizio, come disponibilità, tempi di risposta e supporto, oltre alle conseguenze del mancato rispetto. Non è un protocollo crittografico né uno strumento di deploy."
      },
      {
        "number": 14,
        "text": "In CSS, cosa fa la proprietà display: flex applicata a un elemento contenitore?",
        "options": [
          {
            "letter": "A",
            "text": "Nasconde l'elemento dalla pagina senza rimuoverlo dal DOM."
          },
          {
            "letter": "B",
            "text": "Applica un bordo visibile attorno all'elemento con uno stile predefinito."
          },
          {
            "letter": "C",
            "text": "Attiva il modello di layout Flexbox, rendendo i figli dell'elemento flessibili e facilmente allineabili."
          }
        ],
        "correct": "C",
        "rationale": "Attiva il modello di layout Flexbox, rendendo i figli dell'elemento flessibili e facilmente allineabili.",
        "explanation": "display:flex trasforma l'elemento in un flex container e dispone i figli secondo asse principale e trasversale. Proprietà come justify-content e align-items controllano poi distribuzione e allineamento."
      },
      {
        "number": 15,
        "text": "Qual è la differenza tra l'attributo id e l'attributo class in HTML/CSS?",
        "options": [
          {
            "letter": "A",
            "text": "Un id deve essere unico nella pagina e si seleziona con #; una class può essere riutilizzata su più elementi e si seleziona con il punto (.)."
          },
          {
            "letter": "B",
            "text": "Non c'è differenza funzionale: sia id che class possono essere usati indistintamente su qualsiasi elemento."
          },
          {
            "letter": "C",
            "text": "Un id si usa solo in JavaScript, mentre class si usa esclusivamente nei fogli di stile CSS."
          }
        ],
        "correct": "A",
        "rationale": "Un id deve essere unico nella pagina e si seleziona con #; una class può essere riutilizzata su più elementi e si seleziona con il punto (.).",
        "explanation": "Un id dovrebbe identificare un solo elemento nel documento ed è selezionato in CSS con #. Una class descrive un gruppo riutilizzabile di elementi ed è selezionata con il punto."
      },
      {
        "number": 16,
        "text": "Cosa si intende per \"deadlock\" in un sistema operativo?",
        "options": [
          {
            "letter": "A",
            "text": "Un errore di compilazione che impedisce l'avvio di uno o più processi."
          },
          {
            "letter": "B",
            "text": "Una situazione in cui due o più processi si bloccano a vicenda attendendo risorse che gli altri tengono occupate, rendendo impossibile il progresso."
          },
          {
            "letter": "C",
            "text": "Il riavvio automatico di un processo terminato in modo anomalo dal sistema operativo."
          }
        ],
        "correct": "B",
        "rationale": "Una situazione in cui due o più processi si bloccano a vicenda attendendo risorse che gli altri tengono occupate, rendendo impossibile il progresso.",
        "explanation": "Nel deadlock ogni processo attende una risorsa trattenuta da un altro membro del ciclo, quindi nessuno può avanzare. Non è un errore di compilazione né un meccanismo automatico di riavvio."
      },
      {
        "number": 17,
        "text": "In Java, cosa si intende per \"interfaccia\" (interface)?",
        "options": [
          {
            "letter": "A",
            "text": "Un metodo speciale della classe che viene eseguito automaticamente alla creazione di un oggetto (costruttore)."
          },
          {
            "letter": "B",
            "text": "Una classe concreta che fornisce implementazioni predefinite di tutti i propri metodi."
          },
          {
            "letter": "C",
            "text": "Un contratto che definisce un insieme di metodi astratti che le classi implementanti devono obbligatoriamente definire."
          }
        ],
        "correct": "C",
        "rationale": "Un contratto che definisce un insieme di metodi astratti che le classi implementanti devono obbligatoriamente definire.",
        "explanation": "Un'interfaccia Java definisce un contratto di metodi e tipi che le classi possono implementare. Può includere metodi default o statici, ma non è una classe concreta né un costruttore."
      },
      {
        "number": 18,
        "text": "Secondo la OWASP Top 10, cosa si intende per \"Broken Access Control\" (A01:2021)?",
        "options": [
          {
            "letter": "A",
            "text": "Una vulnerabilità in cui gli utenti possono agire al di fuori dei propri permessi, accedendo a dati o funzioni non autorizzate."
          },
          {
            "letter": "B",
            "text": "L'uso di algoritmi crittografici obsoleti o errati che espongono dati sensibili degli utenti."
          },
          {
            "letter": "C",
            "text": "L'iniezione di script malevoli in pagine web visualizzate da altri utenti (Cross-Site Scripting)."
          }
        ],
        "correct": "A",
        "rationale": "Una vulnerabilità in cui gli utenti possono agire al di fuori dei propri permessi, accedendo a dati o funzioni non autorizzate.",
        "explanation": "Broken Access Control si verifica quando i controlli non impediscono a un utente di leggere dati o eseguire azioni oltre i propri permessi. L'autorizzazione deve essere verificata sul server per ogni risorsa e operazione sensibile."
      },
      {
        "number": 19,
        "text": "In React, qual è la differenza tra state e props?",
        "options": [
          {
            "letter": "A",
            "text": "Lo state è immutabile e viene passato dal componente padre; le props sono mutabili e gestite internamente."
          },
          {
            "letter": "B",
            "text": "Lo state è gestito internamente dal componente e può cambiare nel tempo; le props sono passate dal componente padre e sono in sola lettura."
          },
          {
            "letter": "C",
            "text": "Non c'è differenza: state e props sono due nomi alternativi per lo stesso concetto."
          }
        ],
        "correct": "B",
        "rationale": "Lo state è gestito internamente dal componente e può cambiare nel tempo; le props sono passate dal componente padre e sono in sola lettura.",
        "explanation": "Lo state appartiene al componente e può cambiare tramite gli aggiornamenti previsti da React. Le props sono input ricevuti dal padre e vanno considerate in sola lettura, mantenendo il flusso dei dati prevedibile."
      },
      {
        "number": 20,
        "text": "Cosa fa il metodo Array.map() in JavaScript?",
        "options": [
          {
            "letter": "A",
            "text": "Cerca un elemento in un array e restituisce il suo indice; ritorna -1 se non trovato."
          },
          {
            "letter": "B",
            "text": "Filtra gli elementi di un array restituendo solo quelli che soddisfano una condizione."
          },
          {
            "letter": "C",
            "text": "Crea un nuovo array applicando una funzione trasformatrice a ogni elemento dell'array originale."
          }
        ],
        "correct": "C",
        "rationale": "Crea un nuovo array applicando una funzione trasformatrice a ogni elemento dell'array originale.",
        "explanation": "Array.map invoca una funzione su ogni elemento e raccoglie i valori restituiti in un nuovo array della stessa lunghezza. findIndex cerca un indice e filter conserva soltanto gli elementi che superano una condizione."
      },
      {
        "number": 21,
        "text": "In JEE, cosa fa un Servlet Filter (javax.servlet.Filter)?",
        "options": [
          {
            "letter": "A",
            "text": "Intercetta le richieste HTTP prima che arrivino alla servlet (o le risposte prima che raggiungano il client) per operazioni trasversali come autenticazione, logging o compressione."
          },
          {
            "letter": "B",
            "text": "Definisce il mapping tra URL e classi di business logic nell'application server."
          },
          {
            "letter": "C",
            "text": "Gestisce la persistenza dei dati verso il database tramite query SQL native."
          }
        ],
        "correct": "A",
        "rationale": "Intercetta le richieste HTTP prima che arrivino alla servlet (o le risposte prima che raggiungano il client) per operazioni trasversali come autenticazione, logging o compressione.",
        "explanation": "Un Servlet Filter avvolge la catena richiesta-risposta e può eseguire controlli prima o dopo la servlet. È adatto a funzioni trasversali come autenticazione, logging, CORS o compressione, non alla persistenza."
      },
      {
        "number": 22,
        "text": "In Spring, cosa fa l'annotazione @Autowired?",
        "options": [
          {
            "letter": "A",
            "text": "Definisce un nuovo endpoint REST nel controller e specifica il metodo HTTP accettato."
          },
          {
            "letter": "B",
            "text": "Indica al container Spring di iniettare automaticamente la dipendenza richiesta, cercando un bean compatibile nel contesto applicativo."
          },
          {
            "letter": "C",
            "text": "Marca una classe come configurazione Spring, sostituendo i file XML di configurazione."
          }
        ],
        "correct": "B",
        "rationale": "Indica al container Spring di iniettare automaticamente la dipendenza richiesta, cercando un bean compatibile nel contesto applicativo.",
        "explanation": "@Autowired chiede al container Spring di risolvere una dipendenza compatibile e iniettarla nel componente. L'iniezione tramite costruttore è generalmente preferibile perché rende le dipendenze esplicite e testabili."
      },
      {
        "number": 23,
        "text": "In Spring, a cosa serve l'annotazione @Transactional?",
        "options": [
          {
            "letter": "A",
            "text": "Indica che la classe è un controller REST che gestisce richieste HTTP in modo asincrono."
          },
          {
            "letter": "B",
            "text": "Definisce un bean con scope prototype, creando una nuova istanza per ogni richiesta."
          },
          {
            "letter": "C",
            "text": "Garantisce che il metodo (o la classe) venga eseguito all'interno di una transazione di database: in caso di eccezione, le operazioni vengono annullate (rollback)."
          }
        ],
        "correct": "C",
        "rationale": "Garantisce che il metodo (o la classe) venga eseguito all'interno di una transazione di database: in caso di eccezione, le operazioni vengono annullate (rollback).",
        "explanation": "@Transactional definisce un confine transazionale: le operazioni vengono confermate insieme oppure annullate secondo le regole di rollback. Per impostazione predefinita Spring effettua rollback sulle eccezioni runtime, configurabile anche per altri casi."
      },
      {
        "number": 24,
        "text": "Cosa si intende per \"test di regressione\"?",
        "options": [
          {
            "letter": "A",
            "text": "Un test eseguito prima del rilascio per verificare che il sistema soddisfi i requisiti del cliente."
          },
          {
            "letter": "B",
            "text": "Un test che verifica che le modifiche recenti al codice non abbiano introdotto nuovi bug in funzionalità precedentemente funzionanti."
          },
          {
            "letter": "C",
            "text": "Un test che misura le performance del sistema sotto condizioni di carico estremo (stress test)."
          }
        ],
        "correct": "B",
        "rationale": "Un test che verifica che le modifiche recenti al codice non abbiano introdotto nuovi bug in funzionalità precedentemente funzionanti.",
        "explanation": "I test di regressione rieseguono scenari esistenti dopo una modifica per assicurarsi che comportamenti prima corretti non siano stati compromessi. Acceptance test e stress test rispondono a obiettivi differenti."
      },
      {
        "number": 25,
        "text": "Cosa si intende per \"code coverage\" (copertura del codice) nel testing?",
        "options": [
          {
            "letter": "A",
            "text": "Una metrica che misura la percentuale di codice sorgente effettivamente eseguita durante i test automatizzati."
          },
          {
            "letter": "B",
            "text": "Il numero totale di righe di codice scritte all'interno di una singola funzione o metodo."
          },
          {
            "letter": "C",
            "text": "Il numero di test eseguiti per ogni sprint in una metodologia Agile."
          }
        ],
        "correct": "A",
        "rationale": "Una metrica che misura la percentuale di codice sorgente effettivamente eseguita durante i test automatizzati.",
        "explanation": "La code coverage misura quali istruzioni, rami o funzioni sono stati eseguiti dai test. Una percentuale elevata non dimostra da sola la qualità delle asserzioni, ma evidenzia parti mai esercitate."
      },
      {
        "number": 26,
        "text": "Cosa sono le \"10 euristiche di Nielsen\" nella progettazione UI/UX?",
        "options": [
          {
            "letter": "A",
            "text": "Dieci algoritmi fondamentali per ottimizzare le prestazioni di un'applicazione web."
          },
          {
            "letter": "B",
            "text": "Dieci standard di codifica HTML raccomandati dal W3C per la conformità dei siti web."
          },
          {
            "letter": "C",
            "text": "Dieci principi generali per la progettazione dell'interazione, usati come linee guida per valutare l'usabilità di un'interfaccia."
          }
        ],
        "correct": "C",
        "rationale": "Dieci principi generali per la progettazione dell'interazione, usati come linee guida per valutare l'usabilità di un'interfaccia.",
        "explanation": "Le euristiche di Nielsen sono dieci principi generali, come visibilità dello stato, coerenza, prevenzione degli errori e controllo dell'utente. Vengono usate nelle valutazioni euristiche per individuare problemi di usabilità."
      },
      {
        "number": 27,
        "text": "Cosa si intende per \"supervised learning\" (apprendimento supervisionato) nel Machine Learning?",
        "options": [
          {
            "letter": "A",
            "text": "Una tecnica in cui il modello viene addestrato su un dataset etichettato (input + output atteso), imparando a mappare gli input sugli output corretti."
          },
          {
            "letter": "B",
            "text": "Una tecnica in cui il modello esplora autonomamente i dati senza etichette, cercando pattern e strutture nascoste."
          },
          {
            "letter": "C",
            "text": "Una tecnica in cui il modello apprende attraverso un sistema di ricompense e penalità interagendo con un ambiente."
          }
        ],
        "correct": "A",
        "rationale": "Una tecnica in cui il modello viene addestrato su un dataset etichettato (input + output atteso), imparando a mappare gli input sugli output corretti.",
        "explanation": "Nel supervised learning il dataset associa ogni input a un'etichetta o valore atteso. Il modello apprende una funzione capace di prevedere quel target su nuovi esempi; dati senza etichette appartengono invece all'apprendimento non supervisionato."
      },
      {
        "number": 28,
        "text": "Cos'è un \"chatbot\" basato su NLP (Natural Language Processing)?",
        "options": [
          {
            "letter": "A",
            "text": "Un sistema che traduce automaticamente codice sorgente da un linguaggio di programmazione a un altro."
          },
          {
            "letter": "B",
            "text": "Un'applicazione software che simula conversazioni con gli utenti in linguaggio naturale, comprendendo e generando testo grazie a tecniche di elaborazione del linguaggio."
          },
          {
            "letter": "C",
            "text": "Uno strumento di test automatico che verifica la corretta visualizzazione di interfacce web su più browser."
          }
        ],
        "correct": "B",
        "rationale": "Un'applicazione software che simula conversazioni con gli utenti in linguaggio naturale, comprendendo e generando testo grazie a tecniche di elaborazione del linguaggio.",
        "explanation": "Un chatbot NLP interpreta messaggi in linguaggio naturale e produce risposte conversazionali tramite regole, modelli statistici o modelli linguistici. Non traduce codice e non è uno strumento di compatibilità tra browser."
      },
      {
        "number": 29,
        "text": "Cos'è Docker nel contesto dello sviluppo software moderno?",
        "options": [
          {
            "letter": "A",
            "text": "Uno strumento per gestire il controllo di versione del codice sorgente in team distribuiti."
          },
          {
            "letter": "B",
            "text": "Un framework per automatizzare i test di integrazione in un pipeline CI/CD."
          },
          {
            "letter": "C",
            "text": "Una piattaforma che permette di creare, distribuire ed eseguire applicazioni in container leggeri e portabili, garantendo coerenza tra ambienti di sviluppo, test e produzione."
          }
        ],
        "correct": "C",
        "rationale": "Una piattaforma che permette di creare, distribuire ed eseguire applicazioni in container leggeri e portabili, garantendo coerenza tra ambienti di sviluppo, test e produzione.",
        "explanation": "Docker crea immagini e avvia container che impacchettano applicazione e dipendenze in ambienti isolati e portabili. Questo riduce differenze tra sviluppo, test e produzione; non sostituisce Git o i framework di testing."
      },
      {
        "number": 30,
        "text": "Cosa si intende per \"Infrastructure as Code\" (IaC)?",
        "options": [
          {
            "letter": "A",
            "text": "La scrittura di codice applicativo direttamente nell'interfaccia web del cloud provider."
          },
          {
            "letter": "B",
            "text": "La pratica di gestire e fare provisioning dell'infrastruttura IT tramite file di configurazione leggibili da macchina, anziché con configurazioni manuali."
          },
          {
            "letter": "C",
            "text": "L'utilizzo di linguaggi di programmazione tradizionali per configurare i parametri di sicurezza dell'infrastruttura di rete."
          }
        ],
        "correct": "B",
        "rationale": "La pratica di gestire e fare provisioning dell'infrastruttura IT tramite file di configurazione leggibili da macchina, anziché con configurazioni manuali.",
        "explanation": "Infrastructure as Code descrive infrastruttura e configurazione in file versionabili e ripetibili, elaborati da strumenti automatici. In questo modo provisioning e modifiche sono revisionabili e meno dipendenti da operazioni manuali."
      }
    ],
    "id": "prova-10",
    "number": 10,
    "passScore": 18
  }
] as const satisfies readonly Exam[]
