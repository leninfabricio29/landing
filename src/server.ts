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
  const excelParsedPath = path.join(process.cwd(), 'src/data/excel-parsed.json');
  let dataTables = { integrantes: [] };
  let excelData = { comparativa_mensual: [], total_comparativa: {}, hallazgos: [], base_2024: [], base_2025: [] };

  try {
    if (fs.existsSync(dataTablesPath)) {
      dataTables = JSON.parse(fs.readFileSync(dataTablesPath, 'utf-8'));
    }
    if (fs.existsSync(excelParsedPath)) {
      excelData = JSON.parse(fs.readFileSync(excelParsedPath, 'utf-8'));
    }
  } catch (err) {
    console.error('Error reading JSON data files:', err);
  }

  res.render('index', {
    title: 'Menos Trámites, Mayor Cuantía | Registro Mercantil de Loja (2024-2025)',
    metaDescription: 'Reportaje de investigación periodística de datos sobre la recaudación, demanda registral y comportamiento financiero del Registro Mercantil de Loja entre 2024 y 2025.',
    integrantes: dataTables.integrantes || [],
    excelData: excelData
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
