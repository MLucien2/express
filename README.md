# Ankety - Aplikace pro vytváření a analýzu anket

Moderní webová aplikace pro vytváření a vyplňování anket s analýzou výsledků, vytvořená s Node.js a Express.

## ✨ Vlastnosti

- **Vytvoření anket**: Jednoduché vytváření anket s otevřenými a uzavřenými otázkami
- **Vyplnění anket**: Uživatelské rozhraní pro vyplnění anket online
- **Analýza výsledků**: Zobrazení statistik s grafy a tabulkami
- **Ukládání dat**: Perzistentní ukládání dat do JSON souborů
- **Responzivní design**: Funguje na všech zařízeních (mobil, tablet, desktop)
- **Validace formulářů**: Klientská i serverová validace
- **Grafy**: Interaktivní grafy pro uzavřené otázky

## 🛠️ Technologický stack

- **Backend**: Node.js s Express.js
- **Frontend**: EJS šablony
- **Styling**: CSS3 s responzivním designem
- **Data**: JSON soubory (fs modul)
- **Middleware**: body-parser pro zpracování formulářů

## 📦 Instalace

### Požadavky
- Node.js (verze 12.0 nebo vyšší)
- npm

### Kroky instalace

```bash
# Klonování repozitáře
cd c:\Users\Spyťa\Desktop\met\express

# Instalace závislostí
npm install

# Spuštění aplikace
npm start

# Pro vývoj s automatickým restartováním
npm run dev
```

Aplikace bude dostupná na `http://localhost:3000`

## 📁 Struktura projektů

```
express/
├── app.js                  # Hlavní aplikační soubor
├── package.json            # Konfigurace projektu
├── public/                 # Veřejné soubory
│   ├── css/
│   │   └── style.css       # Hlavní styly aplikace
│   └── js/
│       └── main.js         # Frontend JavaScript
├── views/                  # EJS šablony
│   ├── layout.ejs          # Základní layout
│   ├── index.ejs           # Domovská stránka
│   ├── create-survey.ejs   # Formulář pro vytvoření ankety
│   ├── survey.ejs          # Formulář pro vyplnění ankety
│   ├── results.ejs         # Zobrazení výsledků
│   └── 404.ejs             # Chybová stránka
├── data/                   # Datové soubory
│   ├── surveys.json        # Uložené ankety
│   └── responses.json      # Uložené odpovědi
└── routes/                 # Budoucí modulární routes

```

## 🚀 Použití aplikace

### Vytvoření ankety
1. Klikněte na tlačítko **"+ Nová anketa"** v horním menu
2. Vyplňte název a popis ankety
3. Přidejte otázky (otevřené nebo uzavřené)
4. Klikněte **"Vytvořit anketu"**

### Vyplnění ankety
1. Na domovské stránce vyberte anketu
2. Klikněte **"Vyplnit anketu"**
3. Vyplňte všechny otázky
4. Klikněte **"Odeslat anketu"**

### Zobrazení výsledků
1. Klikněte na **"Zobrazit výsledky"** u libovolné ankety
2. Prohlédněte si grafy a statistiky
3. Zobrazte si seznamy odpovědí na otevřené otázky

## 📊 Statistiky a grafy

- **Uzavřené otázky**: Sloupcový graf s počty odpovědí a procenty
- **Otevřené otázky**: Seznamy všech odpovědí respondentů
- **Souhrnné statistiky**: Celkový počet odpovědí a otázek

## 🎨 Design a UX

- **Moderní design**: Gradientní pozadí, kulatá tlačítka, hladké přechody
- **Temný motiv**: Příjemný vzhled na oči
- **Interaktivní prvky**: Hover efekty, animace, feedbacky
- **Přístupnost**: Správné popisky, přehledná struktura
- **Responzivita**: Plně funkční na mobilních zařízeních

## 🔒 Bezpečnost

- Validace vstupních dat na klientské i serverové straně
- Ochrana před odesláním prázdných formulářů
- Potvrzování akcí (např. smazání ankety)

## 📝 API Endpoints

```
GET  /                     # Domovská stránka
GET  /create               # Formulář pro vytvoření ankety
POST /create               # Uložení nové ankety
GET  /survey/:id           # Vyplnění ankety
POST /survey/:id/submit    # Odesílání odpovědí
GET  /results/:id          # Zobrazení výsledků
GET  /api/results/:id      # JSON data s výsledky
POST /delete/:id           # Smazání ankety
```

## 🐛 Řešení problémů

### Port 3000 je již obsazen
Změňte port přes proměnnou prostředí:
```bash
$env:PORT=3001; npm start
```

### Soubory responses.json nebo surveys.json nejsou vytvořeny
Aplikace je automaticky vytvoří při prvním spuštění. Pokud se zobrazí chyba, ověřte práva k zápisu do složky `data/`.

### Styly se nenačítají správně
Vymažte cache prohlížeče (Ctrl+Shift+Delete) a obnovte stránku.

## 📚 Budoucí vylepšení

- [ ] Integraci databáze (MongoDB/PostgreSQL)
- [ ] Uživatelské účty a autentizaci
- [ ] Pokročilé grafy (pie chart, line chart)
- [ ] Export dat do PDF
- [ ] E-mailová notifikace
- [ ] Limit počtu odpovědí na anketu
- [ ] Sdílení ankety prostřednictvím QR kódu

## 📄 Licence

MIT

## 👨‍💻 Autor

Vytvořeno jako školský projekt v Node.js

---

**Verze**: 1.0.0  
**Poslední aktualizace**: Květen 2026
