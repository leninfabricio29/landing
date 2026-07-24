import express from 'express';
import path from 'path';
import fs from 'fs';

const app = express();
const PORT = process.env.PORT || 6010;

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'src/views'));

// Serve static files from 'public' directory
app.use(express.static(path.join(process.cwd(), 'public')));

// Root route
app.get('/', (req, res) => {
  const dataTablesPath = path.join(process.cwd(), 'src/data/data-tables.json');
  let dataTables = { integrantes: [] };
  try {
    const rawData = fs.readFileSync(dataTablesPath, 'utf-8');
    dataTables = JSON.parse(rawData);
  } catch (err) {
    console.error('Error reading data-tables.json:', err);
  }

  res.render('index', {
    title: 'Menos Trámites, Mayor Cuantía | Registro Mercantil de Loja (2024-2025)',
    metaDescription: 'Reportaje de investigación periodística de datos sobre la recaudación, demanda registral y comportamiento financiero del Registro Mercantil de Loja entre 2024 y 2025.',
    integrantes: dataTables.integrantes || []
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 Server running in production mode!`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`📅 Started at: ${new Date().toLocaleString()}`);
  console.log(`=========================================`);
});
