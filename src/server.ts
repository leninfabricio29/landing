import express from 'express';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 6010;

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'src/views'));

// Serve static files from 'public' directory
app.use(express.static(path.join(process.cwd(), 'public')));

// Root route
app.get('/', (req, res) => {
  res.render('index', {
    title: 'AetherFlow AI | Next-Gen AI Workflow Automation',
    metaDescription: 'AetherFlow AI helps development and ops teams orchestrate complex pipelines automatically with natural language, intelligent routing, and absolute reliability.'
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
