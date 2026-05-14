/**
 * Soubor pro testování aplikace
 * Obsahuje příklady dat, která lze importovat
 */

// Příklad ankety
const exampleSurvey = {
  id: "test-survey-1",
  title: "Spokojenost se zbožím",
  description: "Prosím odpovězte na otázky týkající se vaší spokojenosti s naším zbožím a služby",
  questions: [
    {
      id: "q_0",
      title: "Jak jste spokojen/a se kvalitou zboží?",
      type: "closed",
      options: ["Velmi spokojen", "Spokojen", "Ani tak ani tak", "Nespokojen", "Velmi nespokojen"]
    },
    {
      id: "q_1",
      title: "Jak byste ohodnotil/a dostupnost naší služby?",
      type: "closed",
      options: ["Výborné", "Dobré", "Průměrné", "Slabé", "Příliš špatné"]
    },
    {
      id: "q_2",
      title: "Jakou máte zkušenost s naším zákaznickým servisem?",
      type: "open"
    },
    {
      id: "q_3",
      title: "Co by se vám líbilo vylepšit?",
      type: "open"
    }
  ],
  createdAt: new Date().toISOString()
};

// Příklad odpovědí
const exampleResponses = [
  {
    id: "response-1",
    surveyId: "test-survey-1",
    answers: {
      "q_0": "Velmi spokojen",
      "q_1": "Výborné",
      "q_2": "Zákaznický servis byl velmi profesionální a vstřícný.",
      "q_3": "Mohli byste nabídnout více variant balení."
    },
    submittedAt: new Date().toISOString()
  },
  {
    id: "response-2",
    surveyId: "test-survey-1",
    answers: {
      "q_0": "Spokojen",
      "q_1": "Dobré",
      "q_2": "Obsluha byla milá a rychlá.",
      "q_3": "Přibylo by více voleb barev."
    },
    submittedAt: new Date().toISOString()
  },
  {
    id: "response-3",
    surveyId: "test-survey-1",
    answers: {
      "q_0": "Velmi spokojen",
      "q_1": "Výborné",
      "q_2": "Všechno proběhlo bez problémů.",
      "q_3": "Nic, vše je v pořádku!"
    },
    submittedAt: new Date().toISOString()
  }
];

// Export pro Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { exampleSurvey, exampleResponses };
}

console.log('Test data připravena:', { exampleSurvey, exampleResponses });
