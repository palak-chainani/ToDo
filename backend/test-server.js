import express from 'express';

const app = express();
const PORT = 3001;

app.get('/test', (req, res) => {
  res.json({ message: 'Test server is running!' });
});

app.listen(PORT, () => {
  console.log(`✅ Test server running on port ${PORT}`);
  console.log(`🌐 Test URL: http://localhost:${PORT}/test`);
}).on('error', (err) => {
  console.error(`❌ Error starting server on port ${PORT}:`, err.message);
  console.log('💡 Try a different port or kill the process using this port');
}); 