// Free ai — minimal backend starter.
// Node.js 18+. Real generation requires a video provider API integration.
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;
const uploadDir = path.join(__dirname, 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });
const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (/^image\/(jpeg|png|webp)$/.test(file.mimetype)) cb(null, true);
    else cb(new Error('Only JPG, PNG and WEBP images are allowed.'));
  }
});
app.use(express.static(path.join(__dirname, 'public')));
app.post('/api/generate', upload.single('image'), async (req, res) => {
  const { mode, prompt, duration, ratio, voice, music, subtitles, language } = req.body;
  if (!prompt || !prompt.trim()) return res.status(400).json({ error: 'Prompt is required.' });
  if (mode === 'image' && !req.file) return res.status(400).json({ error: 'Please upload an image.' });

  // TODO: Connect a real provider here:
  // 1) Read provider API key from process.env (never put secrets in public HTML).
  // 2) Upload req.file to provider storage for image-to-video.
  // 3) Submit prompt + duration + ratio + audio options to the provider.
  // 4) Poll provider job status, then return { videoUrl: 'https://...' }.
  // Keep API keys in .env on the server. Never commit .env to Git.
  console.log({ mode, prompt, duration, ratio, voice, music, subtitles, language,
    image: req.file ? req.file.originalname : null });

  return res.status(501).json({
    error: 'AI video provider is not connected yet. Add a provider API integration on the server to generate real videos.'
  });
});
app.use((err, _req, res, _next) => res.status(400).json({ error: err.message || 'Upload error.' }));
app.listen(PORT, () => console.log(`Free ai running at http://localhost:${PORT}`));
