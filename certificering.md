
1. **Abel123 ICS-CERT Associate (Beginner)**
   * **Focus:** Fundamentele kennis van industriële netwerken en basisbeveiliging.
   * **Vereiste modules:** Module 01 & Module 02.
2. **Abel123 ICS-CERT Specialist (Gevorderd)**
   * **Focus:** Protocollen en proactieve monitoring van OT-omgevingen.
   * **Vereiste modules:** Module 03 & Module 04.
3. **Abel123 ICS-CERT Professional (Expert)**
   * **Focus:** Incident response, risicoanalyse en compliance (IEC 62443 / NIS2).
   * **Vereiste modules:** Module 05 & Module 06.

---

## 📖 Module-Inhoud & Leerdoelen

### Module 01: ICS Architectuur 🏭
* **Niveau:** Beginner (`Associate`)
* **Kernpunten:**
  * Begrip van de lagen binnen Industriële Controlesystemen (ICS).
  * Verschil tussen IT (Information Technology) en OT (Operational Technology).
  * Mapping van sensoren, actuatoren en PLC's binnen het veldniveau.

### Module 02: Network Segmentatie 🌐
* **Niveau:** Beginner (`Associate`)
* **Kernpunten:**
  * Implementatie en architectuur van het **Purdue-model**.
  * Configureren van industriële firewalls en demilitarized zones (DMZ).
  * Scheiden van enterprise netwerken van kritieke procesomgevingen.

### Module 03: ICS Protocollen 🔌
* **Niveau:** Gevorderd (`Specialist`)
* **Kernpunten:**
  * Diepgaande analyse van legacy- en moderne protocollen: **Modbus, DNP3, en IEC 61850**.
  * Identificeren van inherente kwetsbaarheden (gebrek aan encryptie/authenticatie).
  * Pakketanalyse (Deep Packet Inspection) op industrieel netwerkverkeer.

### Module 04: Anomalie Detectie 🔍
* **Niveau:** Gevorderd (`Specialist`)
* **Kernpunten:**
  * Herkennen van afwijkend gedrag en malicieuze commando's in OT-netwerken.
  * Werking van passieve netwerkmonitoring om procesverstoring te voorkomen.
  * Baseline-bepaling van legitiem industrieel verkeer.

### Module 05: Incident Response 🚨
* **Niveau:** Expert (`Professional`)
* **Kernpunten:**
  * Direct actieplan bij cyberincidenten in een SCADA/OT-omgeving.
  * Isolatietechnieken voor geïnfecteerde systemen zonder de continuïteit te breken.
  * Forensische dataverzameling en formele rapportage volgens vitale sector-richtlijnen.

### Module 06: Risk Assessment 📊
* **Niveau:** Expert (`Professional`)
* **Kernpunten:**
  * Kwantificeren van risico's op basis van de **IEC 62443** normering en het **NIST CSF**.
  * Threat modeling specifiek voor transformatorstations en distributienetwerken.
  * Compliance-checks ten aanzien van de **NIS2-wetgeving**.

---

## 📱 Validatie via de Mobiele App

De certificering is direct gekoppeld aan de voortgang in de **Abel123 ICS-CERT Mobiele App**:

* **Interactieve Kennistoets (Quiz):** Na elke module dient de student een dynamische toets van 10 praktijkvragen te voltooien. Een score van **≥ 80%** is vereist voor module-validatie.
* **Real-time Alerts & Advisories:** Studenten worden uitgedaagd om actuele security-advisories (zoals heap-overflows in SCADA-historians of zero-days) te analyseren en te mappen aan de geleerde theorie.

---

## 🚀 Implementatie binnen GitHub Repository

Voeg dit bestand toe aan de root van je repository om studenten en organisaties direct inzicht te geven in de structuur:

```bash
git add certification.md
git commit -m "Feat: Officiële ICS-CERT certificeringsstructuur toegevoegd"
git push origin main