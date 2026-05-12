// ── Navigation ──────────────────────────────────────────────
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  event.target.classList.add('active');
}

// ── Module Data ──────────────────────────────────────────────
const modules = [
  {
    title: "ICS Architectuur",
    icon: "🏭",
    content: `
      <h2>MODULE 01 — ICS ARCHITECTUUR</h2>
      <p>Industriële Controlesystemen (ICS) bestaan uit meerdere lagen die samen fysieke processen beheren. Het Purdue Model (ISA-95) is de standaard referentiearchitectuur.</p>
      <h3>Niveau 0 — Veld-niveau</h3>
      <p>Fysieke sensoren en actuatoren: temperatuursensoren, drukmeters, kleppen, pompen. Dit is het laagste niveau en direct verbonden met het industriële proces.</p>
      <h3>Niveau 1 — Basisautomatisering</h3>
      <p>Programmable Logic Controllers (PLC) en Remote Terminal Units (RTU) lezen sensoren uit en sturen actuatoren aan op basis van geprogrammeerde logica.</p>
      <h3>Niveau 2 — Procescontrole</h3>
      <p>SCADA-systemen (Supervisory Control and Data Acquisition) en HMI's (Human Machine Interface) geven operators inzicht en controle over het proces.</p>
      <h3>Niveau 3 — Productiemanagement</h3>
      <p>Historian servers, MES-systemen (Manufacturing Execution System), planning en optimalisatie van productieprocessen.</p>
      <h3>Niveau 4/5 — Enterprise IT</h3>
      <p>Standaard IT-systemen: ERP, email, internet. Hier geldt: sterke scheiding van OT-lagen is essentieel voor beveiliging.</p>
      <h3>Beveiligingsprincipes</h3>
      <ul>
        <li>Strikte netwerksegmentatie tussen niveaus</li>
        <li>Data-diodes voor eenrichtingsverkeer naar IT</li>
        <li>Geen directe internettoegang vanuit OT-lagen</li>
        <li>Alle externe toegang via jump servers met MFA</li>
      </ul>`
  },
  {
    title: "Network Segmentatie",
    icon: "🔒",
    content: `
      <h2>MODULE 02 — NETWORK SEGMENTATIE</h2>
      <p>Netwerksegmentatie is de belangrijkste technische maatregel om de verspreiding van incidenten te beperken in ICS-omgevingen.</p>
      <h3>DMZ-architectuur</h3>
      <p>Een Industrial DMZ scheidt de OT-zone van de IT-zone. Alle datadoorvoer gaat via servers in de DMZ — nooit directe verbindingen tussen IT en OT.</p>
      <h3>Firewallregels</h3>
      <ul>
        <li>Whitelist-aanpak: alleen expliciet toegestaan verkeer door</li>
        <li>Blokkeer alle onbekende protocollen standaard</li>
        <li>Separate firewall-regels per Purdue-niveau</li>
        <li>Log alle verbindingspogingen voor analyse</li>
      </ul>
      <h3>VLAN-segmentatie</h3>
      <p>Gebruik aparte VLAN's per functiegebied: engineering workstations, HMI's, historische servers en veldapparatuur staan elk in een eigen VLAN.</p>
      <h3>Remote Access</h3>
      <p>Vendor remote access is een hoog risico. Gebruik altijd: tijdelijke accounts, MFA, sessie-opname, en beperk toegang tot het minimale noodzakelijke systeem.</p>
      <h3>Monitoring</h3>
      <p>Passieve netwerk-tap (SPAN port) op de OT-backbone voor verkeersanalyse — zonder het operationele netwerk te belasten.</p>`
  },
  {
    title: "ICS Protocollen",
    icon: "📡",
    content: `
      <h2>MODULE 03 — ICS PROTOCOLLEN</h2>
      <p>Industriële protocollen zijn ontworpen voor betrouwbaarheid en real-time communicatie, niet voor beveiliging. Dit maakt begrip ervan essentieel voor defensie.</p>
      <h3>Modbus (1979)</h3>
      <p>Eenvoudig master-slave protocol. Geen authenticatie, geen encryptie. Iedere node op het netwerk kan commando's sturen. Gebruik network-layer controls als compenserende maatregel.</p>
      <h3>DNP3</h3>
      <p>Gebruikt in energie en waterbeheer. DNP3 Secure Authentication (SA) voegt HMAC-gebaseerde authenticatie toe — activeer dit altijd als ondersteund.</p>
      <h3>IEC 61850</h3>
      <p>Modern substation-protocol met GOOSE en Sampled Values. Ondersteunt digitale certificaten. Gebruik VLAN-isolatie voor GOOSE-berichten vanwege multicast-aard.</p>
      <h3>OPC-UA</h3>
      <p>Moderne M2M-standaard met ingebouwde beveiliging: TLS-encryptie, certificaat-authenticatie, role-based access control. Aanbevolen voor nieuwe implementaties.</p>
      <h3>Defensieve maatregelen</h3>
      <ul>
        <li>Protocol-aware firewall (Deep Packet Inspection)</li>
        <li>Whitelisting van toegestane functiecodes</li>
        <li>Alerting op abnormale schrijfcommando's</li>
        <li>Passieve monitoring via IDS (bijv. Claroty, Dragos)</li>
      </ul>`
  },
  {
    title: "Anomalie Detectie",
    icon: "🛡️",
    content: `
      <h2>MODULE 04 — ANOMALIE DETECTIE</h2>
      <p>OT-netwerken zijn zeer voorspelbaar: dezelfde apparaten communiceren op vaste tijden met vaste protocollen. Dit maakt anomalie-detectie effectief.</p>
      <h3>Baseline vastleggen</h3>
      <p>Documenteer gedurende 2-4 weken: welke apparaten communiceren, met wie, op welke tijden, met welke protocollen en welke functiecodes.</p>
      <h3>Signalen van afwijking</h3>
      <ul>
        <li>Nieuw IP-adres of MAC-adres in het netwerk</li>
        <li>Ongebruikelijke tijdstippen van communicatie</li>
        <li>Schrijfcommando's vanuit onbekende bronnen</li>
        <li>Grote hoeveelheden scan-verkeer (ARP, ICMP)</li>
        <li>Verbindingen van OT naar internet</li>
      </ul>
      <h3>Passieve monitoring tools</h3>
      <p>Gebruik uitsluitend passieve (read-only) monitoring om het operationele proces niet te verstoren. Tools als Claroty, Dragos Platform, Nozomi Networks, of open-source alternatieven zoals Zeek.</p>
      <h3>Alert-triage</h3>
      <p>Niet elke alert is een incident. Stel een triage-proces in: eerst contextbeoordeling, dan escalatie naar ICS-gecertificeerde analisten, dan pas respons.</p>`
  },
  {
    title: "Incident Response",
    icon: "📋",
    content: `
      <h2>MODULE 05 — INCIDENT RESPONSE</h2>
      <p>ICS incident response verschilt fundamenteel van IT: veiligheid en continuïteit van het proces gaan voor boven cybersecurity-maatregelen.</p>
      <h3>Fase 1 — Voorbereiding</h3>
      <ul>
        <li>ICS-specifiek incident response plan opstellen</li>
        <li>Out-of-band communicatiekanaal (geen OT-netwerk)</li>
        <li>Contact met CISA/NCSC vooraf vastleggen</li>
        <li>Regelmatige tabletop-oefeningen</li>
      </ul>
      <h3>Fase 2 — Detectie & Analyse</h3>
      <p>Gebruik uitsluitend passieve forensische methoden in OT. Netwerk-PCAP's, historian-logs en firewall-logs zijn eerste bronnen. Verstoor het proces niet.</p>
      <h3>Fase 3 — Containment</h3>
      <p>Isoleer gecompromitteerde systemen op netwerkniveau (VLAN, firewall) zonder ze uit te zetten. Operationele veiligheid heeft prioriteit — coördineer met proceseigenaren.</p>
      <h3>Fase 4 — Herstel</h3>
      <p>Herstel vanuit bekende goede configuratie-backups. Verifieer integriteit van alle firmware en configuraties vóór herstart. Documenteer alle wijzigingen.</p>
      <h3>Fase 5 — Rapportage</h3>
      <p>Kritieke infrastructuur: meldplicht bij nationaal CSIRT. Documenteer tijdlijn, impact, oorzaak en genomen maatregelen voor verbetering.</p>`
  },
  {
    title: "Risk Assessment",
    icon: "📊",
    content: `
      <h2>MODULE 06 — RISK ASSESSMENT</h2>
      <p>Gestructureerde risicoanalyse helpt prioriteiten te stellen voor beveiligingsinvesteringen in ICS-omgevingen.</p>
      <h3>IEC 62443</h3>
      <p>De internationale standaard voor ICS-beveiliging. Definieert Security Levels (SL 1-4) en vereisten per niveau voor systemen, componenten en organisaties.</p>
      <h3>NIST Cybersecurity Framework</h3>
      <p>Vijf functies: Identify, Protect, Detect, Respond, Recover. Pas toe op OT-context: niet alle IT-controls zijn toepasbaar zonder procesimpact te overwegen.</p>
      <h3>Asset Inventaris</h3>
      <ul>
        <li>Passieve netwerkscan voor automatische ontdekking</li>
        <li>Documenteer: merk, model, firmware, EOL-datum</li>
        <li>Categoriseer op kritikaliteit voor het proces</li>
        <li>Bijhouden van bekende kwetsbaarheden (CVE-tracking)</li>
      </ul>
      <h3>Risicomatrix</h3>
      <p>Beoordeel elk asset op: kans van exploitatie × impact op veiligheid/beschikbaarheid. Prioriteer hoog-kritieke assets met directe procesimpact.</p>
      <h3>Compenserende maatregelen</h3>
      <p>Veel OT-assets kunnen niet gepatcht worden. Compenseer met: netwerksegmentatie, applicatie-whitelisting, toegangscontrole en intensieve monitoring.</p>`
  }
];

// ── Glossary Data ────────────────────────────────────────────
const glossaryData = [
  { term: "ICS", def: "Industrial Control System — overkoepelende term voor systemen die industriële processen beheren, inclusief SCADA, DCS en PLC-systemen." },
  { term: "SCADA", def: "Supervisory Control and Data Acquisition — systeem voor bewaking en aansturing van geografisch verspreide industriële installaties." },
  { term: "PLC", def: "Programmable Logic Controller — robuuste industriële computer die sensoren leest en actuatoren aanstuurt op basis van geprogrammeerde logica." },
  { term: "RTU", def: "Remote Terminal Unit — veldapparaat dat data verzamelt van sensoren en doorgeeft aan een centrale SCADA-server." },
  { term: "HMI", def: "Human Machine Interface — grafische interface waarmee operators het industriële proces kunnen monitoren en bedienen." },
  { term: "DMZ", def: "Demilitarized Zone — netwerksegment tussen IT en OT dat als buffer dient en directe verbindingen tussen beide omgevingen voorkomt." },
  { term: "OT", def: "Operational Technology — hardware en software die fysieke apparaten, processen en infrastructuur monitort en beheert." },
  { term: "Purdue Model", def: "Referentiearchitectuur (ISA-95) die ICS-omgevingen indeelt in niveaus 0-5 voor nettwerksegmentatie en beveiligingszonering." },
  { term: "DCS", def: "Distributed Control System — gedistribueerd controlesysteem voor complexe continue processen zoals raffinaderijen en chemische fabrieken." },
  { term: "Historian", def: "Server die realtime procesdata opslaat voor trendanalyse, rapportage en optimalisatie. Vormt vaak een brug tussen OT en IT." },
  { term: "OPC-UA", def: "Open Platform Communications Unified Architecture — moderne M2M-communicatiestandaard met ingebouwde beveiliging voor ICS-omgevingen." },
  { term: "IEC 62443", def: "Internationale standaard voor cybersecurity van industriële automatiserings- en controlesystemen (IACS)." },
  { term: "CVE", def: "Common Vulnerabilities and Exposures — gestandaardiseerde identificatie voor bekende kwetsbaarheden in software en hardware." },
  { term: "CISA", def: "Cybersecurity and Infrastructure Security Agency — Amerikaanse overheidsinstantie die ICS-CERT-advisories uitgeeft voor kritieke infrastructuur." },
  { term: "Modbus", def: "Serieel communicatieprotocol (1979) voor PLC-communicatie. Geen ingebouwde authenticatie of encryptie; vereist compenserende netwerkmaatregelen." },
  { term: "DNP3", def: "Distributed Network Protocol 3 — protocol voor energie en waterbeheer met optionele Secure Authentication (HMAC-gebaseerd)." },
  { term: "Air Gap", def: "Fysieke scheiding van netwerken zonder enige elektronische verbinding. Biedt sterke isolatie maar maakt beheer complexer." },
  { term: "Data Diode", def: "Hardware-apparaat dat eenrichtings-dataverkeer afdwingt — data kan in één richting stromen, nooit terug." },
  { term: "Whitelisting", def: "Beveiligingsaanpak waarbij alleen expliciet goedgekeurde software, verbindingen of functiecodes zijn toegestaan; al het overige wordt geblokkeerd." },
  { term: "PCAP", def: "Packet Capture — opname van ruwe netwerkpakketten voor forensisch onderzoek en verkeersanalyse zonder het netwerk te verstoren." }
];

// ── Quiz Data ────────────────────────────────────────────────
const quizData = [
  { q: "Welk niveau in het Purdue Model bevat SCADA-systemen en HMI's?", opts: ["Niveau 0", "Niveau 1", "Niveau 2", "Niveau 4"], ans: 2 },
  { q: "Wat is het primaire beveiligingsprobleem met het Modbus-protocol?", opts: ["Te traag voor real-time gebruik", "Geen authenticatie of encryptie", "Alleen werkt op seriële verbindingen", "Niet compatibel met TCP/IP"], ans: 1 },
  { q: "Wat is een 'data-diode' in ICS-beveiliging?", opts: ["Software firewall voor OT-netwerken", "Hardware voor eenrichtings-dataverkeer", "VPN-concentrator voor remote access", "Intrusion Detection System"], ans: 1 },
  { q: "Welke standaard definieert Security Levels voor industriële automatiseringssystemen?", opts: ["NIST SP 800-82", "IEC 62443", "ISO 27001", "NERC CIP"], ans: 1 },
  { q: "Waarom gebruikt men passieve monitoring in OT-netwerken?", opts: ["Goedkoper dan actieve monitoring", "Om het operationele proces niet te verstoren", "Vereist door wetgeving", "Actieve monitoring werkt niet met OT-protocollen"], ans: 1 },
  { q: "Wat staat DMZ voor in de context van ICS-netwerken?", opts: ["Distributed Management Zone", "Demilitarized Zone", "Data Management Zone", "Device Monitoring Zone"], ans: 1 },
  { q: "Welk OPC-protocol wordt aanbevolen voor nieuwe ICS-implementaties vanwege ingebouwde beveiliging?", opts: ["OPC-DA", "OPC-HDA", "OPC-UA", "OPC-AE"], ans: 2 },
  { q: "In het Purdue Model, op welk niveau bevinden PLC's en RTU's zich?", opts: ["Niveau 0", "Niveau 1", "Niveau 2", "Niveau 3"], ans: 1 },
  { q: "Welke organisatie geeft ICS-CERT advisories uit voor kritieke infrastructuur in de VS?", opts: ["NSA", "FBI", "CISA", "DHS-FEMA"], ans: 2 },
  { q: "Bij ICS incident response, wat heeft prioriteit boven cybersecurity-maatregelen?", opts: ["Bewijsbehoud", "Veiligheid en continuïteit van het proces", "Melding aan autoriteiten", "Systemen uitschakelen"], ans: 1 }
];

// ── Module Modal ─────────────────────────────────────────────
function openModule(idx) {
  const m = modules[idx];
  document.getElementById('modal-content').innerHTML = m.content;
  document.getElementById('modal-overlay').classList.add('open');
}
function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

// ── Glossary ─────────────────────────────────────────────────
function renderGlossary(filter = '') {
  const list = document.getElementById('glossary-list');
  const filtered = glossaryData.filter(g =>
    g.term.toLowerCase().includes(filter.toLowerCase()) ||
    g.def.toLowerCase().includes(filter.toLowerCase())
  );
  list.innerHTML = filtered.map(g => `
    <div class="glossary-item">
      <div class="glossary-term">${g.term}</div>
      <div class="glossary-def">${g.def}</div>
    </div>`).join('');
}
function filterGlossary() {
  renderGlossary(document.getElementById('glossary-search').value);
}

// ── Quiz ─────────────────────────────────────────────────────
let quizIndex = 0, quizScore = 0, quizAnswered = false;

function startQuiz() {
  quizIndex = 0; quizScore = 0;
  document.getElementById('quiz-start').style.display = 'none';
  document.getElementById('quiz-result').style.display = 'none';
  renderQuestion();
}

function renderQuestion() {
  const qDiv = document.getElementById('quiz-question');
  const q = quizData[quizIndex];
  qDiv.style.display = 'block';
  qDiv.innerHTML = `
    <div class="quiz-card">
      <div class="quiz-progress">VRAAG ${quizIndex + 1} / ${quizData.length} &nbsp;|&nbsp; SCORE: ${quizScore}</div>
      <div class="quiz-q">${q.q}</div>
      <div class="quiz-options">
        ${q.opts.map((o, i) => `<button class="quiz-option" onclick="answerQuiz(${i})">${o}</button>`).join('')}
      </div>
    </div>`;
  quizAnswered = false;
}

function answerQuiz(chosen) {
  if (quizAnswered) return;
  quizAnswered = true;
  const q = quizData[quizIndex];
  const btns = document.querySelectorAll('.quiz-option');
  btns[q.ans].classList.add('correct');
  if (chosen !== q.ans) btns[chosen].classList.add('wrong');
  else quizScore++;
  setTimeout(() => {
    quizIndex++;
    if (quizIndex < quizData.length) renderQuestion();
    else showResult();
  }, 1200);
}

function showResult() {
  document.getElementById('quiz-question').style.display = 'none';
  const pct = Math.round((quizScore / quizData.length) * 100);
  const label = pct >= 80 ? "Uitstekend — ICS Security Expert" : pct >= 60 ? "Goed — Verdere studie aanbevolen" : "Meer training nodig";
  document.getElementById('quiz-result').style.display = 'block';
  document.getElementById('quiz-result').innerHTML = `
    <div class="quiz-result-card">
      <div class="result-score">${quizScore}/${quizData.length}</div>
      <div class="result-label">${label}</div>
      <button class="btn-primary" onclick="startQuiz()">Opnieuw</button>
    </div>`;
}

// ── Alerts ───────────────────────────────────────────────────
const alertsData = [
  { sev: "high", title: "ICS Advisory: Kritieke kwetsbaarheid in SCADA historian", desc: "Een heap-overflow in een veelgebruikte historian-server maakt remote code execution mogelijk via het OPC-DA protocol. Geen authenticatie vereist.", id: "ICSA-26-042-01", date: "2026-02-11" },
  { sev: "high", title: "Waarschuwing: Phishing-campagne gericht op ICS-engineers", desc: "Gerichte spearphishing-mails die engineering workstation-credentials proberen te stelen. Betroffen sectoren: energie, water, chemie.", id: "ICSA-26-038-02", date: "2026-02-07" },
  { sev: "medium", title: "PLC firmware-kwetsbaarheid: ongeauthenticeerde schrijftoegang", desc: "Specifiek PLC-model staat ongeauthenticeerde schrijfoperaties toe via Modbus/TCP poort 502 bij bepaalde firmwareversies. Patch beschikbaar.", id: "ICSA-26-031-03", date: "2026-01-31" },
  { sev: "medium", title: "DNP3 protocol-implementatie: onjuiste authenticatievalidatie", desc: "Meerdere RTU-fabrikanten implementeren DNP3 Secure Authentication onjuist, waardoor replay-aanvallen mogelijk zijn.", id: "ICSA-26-025-01", date: "2026-01-25" },
  { sev: "low", title: "Aanbeveling: Verouderde Remote Access oplossingen vervangen", desc: "Diverse populaire VPN-oplossingen voor OT-omgevingen worden niet meer ondersteund. Migratie naar moderne alternatieven met MFA aanbevolen.", id: "ICSA-26-018-04", date: "2026-01-18" },
  { sev: "low", title: "Best Practice Update: Netwerksegmentatie richtlijnen herzien", desc: "CISA heeft herziene richtlijnen gepubliceerd voor OT/IT netwerksegmentatie, inclusief nieuwe aanbevelingen voor cloud-connectiviteit.", id: "ICSA-26-010-02", date: "2026-01-10" }
];

function renderAlerts() {
  document.getElementById('alerts-list').innerHTML = alertsData.map(a => `
    <div class="alert-item ${a.sev}">
      <div><span class="alert-severity">${a.sev}</span></div>
      <div>
        <div class="alert-title">${a.title}</div>
        <div class="alert-desc">${a.desc}</div>
        <div class="alert-meta">${a.id} &nbsp;|&nbsp; ${a.date}</div>
      </div>
    </div>`).join('');
}

// ── Init ─────────────────────────────────────────────────────
renderGlossary();
renderAlerts();
