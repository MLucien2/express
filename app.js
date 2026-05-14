const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

// Jednoduchý UUID generátor
const generateId = () => {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
};

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Nastavení EJS jako view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Cesty k datovým souborům
const surveysFile = path.join(__dirname, 'data', 'surveys.json');
const responsesFile = path.join(__dirname, 'data', 'responses.json');

// Inicializace datových souborů
const initializeDataFiles = () => {
  if (!fs.existsSync(surveysFile)) {
    fs.writeFileSync(surveysFile, JSON.stringify([], null, 2));
  }
  if (!fs.existsSync(responsesFile)) {
    fs.writeFileSync(responsesFile, JSON.stringify([], null, 2));
  }
};

// Pomocné funkce
const getSurveys = () => {
  try {
    const data = fs.readFileSync(surveysFile, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Chyba při čtení anket:', err);
    return [];
  }
};

const saveSurveys = (surveys) => {
  fs.writeFileSync(surveysFile, JSON.stringify(surveys, null, 2));
};

const getResponses = () => {
  try {
    const data = fs.readFileSync(responsesFile, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Chyba při čtení odpovědí:', err);
    return [];
  }
};

const saveResponses = (responses) => {
  fs.writeFileSync(responsesFile, JSON.stringify(responses, null, 2));
};

const getSurveyById = (id) => {
  const surveys = getSurveys();
  return surveys.find(s => s.id === id);
};

// Výpočet statistik
const calculateStats = (surveyId) => {
  const responses = getResponses();
  const survey = getSurveyById(surveyId);
  
  if (!survey) return null;

  const surveyResponses = responses.filter(r => r.surveyId === surveyId);
  const stats = {
    totalResponses: surveyResponses.length,
    questions: {}
  };

  survey.questions.forEach(question => {
    if (question.type === 'closed') {
      stats.questions[question.id] = {
        type: 'closed',
        title: question.title,
        options: {},
        total: 0
      };

      question.options.forEach(option => {
        stats.questions[question.id].options[option] = 0;
      });

      surveyResponses.forEach(response => {
        const answer = response.answers[question.id];
        if (answer && stats.questions[question.id].options.hasOwnProperty(answer)) {
          stats.questions[question.id].options[answer]++;
          stats.questions[question.id].total++;
        }
      });
    } else {
      stats.questions[question.id] = {
        type: 'open',
        title: question.title,
        answers: []
      };

      surveyResponses.forEach(response => {
        const answer = response.answers[question.id];
        if (answer) {
          stats.questions[question.id].answers.push(answer);
        }
      });
    }
  });

  return stats;
};

// ROUTES

// Domovská stránka - seznam anket
app.get('/', (req, res) => {
  const surveys = getSurveys();
  res.render('index', { surveys });
});

// Vytvoření nové ankety
app.get('/create', (req, res) => {
  res.render('create-survey');
});

// Uložení nové ankety
app.post('/create', (req, res) => {
  const { title, description, questions } = req.body;
  const surveys = getSurveys();

  const newSurvey = {
    id: generateId(),
    title,
    description,
    questions: [],
    createdAt: new Date().toISOString()
  };

  // Zpracování otázek
  if (questions && Array.isArray(questions)) {
    questions.forEach((q, index) => {
      const question = {
        id: `q_${index}`,
        title: q.title,
        type: q.type
      };

      if (q.type === 'closed' && q.options) {
        question.options = Array.isArray(q.options) ? q.options : q.options.split('\n').map(o => o.trim()).filter(o => o);
      }

      newSurvey.questions.push(question);
    });
  }

  surveys.push(newSurvey);
  saveSurveys(surveys);

  res.redirect(`/survey/${newSurvey.id}`);
});

// Zobrazení ankety
app.get('/survey/:id', (req, res) => {
  const survey = getSurveyById(req.params.id);
  if (!survey) {
    return res.status(404).render('404');
  }
  res.render('survey', { survey });
});

// Odesílání odpovědí na anketu
app.post('/survey/:id/submit', (req, res) => {
  const { id } = req.params;
  const survey = getSurveyById(id);

  if (!survey) {
    return res.status(404).json({ error: 'Anketa nebyla nalezena' });
  }

  const responses = getResponses();
  const answers = {};

  survey.questions.forEach(question => {
    answers[question.id] = req.body[question.id] || null;
  });

  const response = {
    id: generateId(),
    surveyId: id,
    answers,
    submittedAt: new Date().toISOString()
  };

  responses.push(response);
  saveResponses(responses);

  res.redirect(`/results/${id}`);
});

// Zobrazení výsledků ankety
app.get('/results/:id', (req, res) => {
  const survey = getSurveyById(req.params.id);
  if (!survey) {
    return res.status(404).render('404');
  }

  const stats = calculateStats(req.params.id);
  res.render('results', { survey, stats });
});

// API endpoint pro JSON data
app.get('/api/results/:id', (req, res) => {
  const stats = calculateStats(req.params.id);
  if (!stats) {
    return res.status(404).json({ error: 'Anketa nebyla nalezena' });
  }
  res.json(stats);
});

// Admin - smazání ankety
app.post('/delete/:id', (req, res) => {
  const surveys = getSurveys();
  const responses = getResponses();

  const surveyIndex = surveys.findIndex(s => s.id === req.params.id);
  if (surveyIndex === -1) {
    return res.status(404).json({ error: 'Anketa nebyla nalezena' });
  }

  surveys.splice(surveyIndex, 1);
  const filteredResponses = responses.filter(r => r.surveyId !== req.params.id);

  saveSurveys(surveys);
  saveResponses(filteredResponses);

  res.redirect('/');
});

// Error handling
app.use((req, res) => {
  res.status(404).render('404');
});

// Inicializace
initializeDataFiles();

// Start serveru
app.listen(PORT, () => {
  console.log(`Aplikace je spuštěna na http://localhost:${PORT}`);
});
