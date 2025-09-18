const express = require('express');
const fs = require('fs').promises;
const fetch = require('node-fetch');
const path = require('path');
const app = express();
const PORT = 3000;

const DATA_DIR = path.join(__dirname, 'data');
fs.mkdir(DATA_DIR, { recursive: true }).catch(console.error);

// Servir les fichiers statiques (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Route racine -> index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// /fetch=:id -> récupère et sauvegarde un JSON
app.get('/fetch=:id', async (req, res) => {
  const id = req.params.id;
  try {
    const apiUrl = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
    
    // fetch intégré dans Node 22
    const response = await fetch(apiUrl);
    const data = await response.json();

    // sauvegarde dans /data
    const filePath = path.join(DATA_DIR, `${id}.json`);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');

    res.redirect(`/details.html?id=${id}`);
  } catch (err) {
    console.error("Erreur API:", err);
    res.status(500).json({ error: "Erreur lors de la récupération des données." });
  }
});


// /data/:id -> renvoie le JSON sauvegardé
app.get('/data/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const filePath = path.join(DATA_DIR, `${id}.json`);
    const content = await fs.readFile(filePath, 'utf8');
    res.json(JSON.parse(content));
  } catch (err) {
    console.error(err);
    res.status(404).send('Fichier JSON introuvable.');
  }
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
