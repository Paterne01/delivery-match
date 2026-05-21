const express = require('express');
const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({status: 'ok'}));

app.get('/api/deliverers', (req, res) => {
  // Filtrer livreurs par ville/province et critères
  res.json([]);
});

app.post('/api/order', (req, res) => {
  // Calculer prix, créer commande, retourner session de paiement
  res.json({price: 0, sessionId: 'mock'});
});

app.listen(process.env.PORT || 3000);