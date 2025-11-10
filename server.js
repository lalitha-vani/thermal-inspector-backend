
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import fs from 'fs';

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.json({ limit: '25mb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));

// Image analysis endpoint: replace with MATLAB/Python call
app.post('/api/analyze/image', upload.single('file'), async (req, res) => {
  try {
    // TODO: call MATLAB/Python here using req.file.path
    const mock = {
      maxTempC: 112.4,
      avgTempC: 78.9,
      hotspots: [
        { x: 0.42, y: 0.37, tempC: 112.4, severity: 'critical' },
        { x: 0.71, y: 0.62, tempC: 89.1, severity: 'warning' }
      ],
      message: 'Critical hotspot detected in uploaded image.'
    };
    res.json(mock);
  } catch (e) {
    res.status(500).json({ error: 'analysis_failed', message: String(e) });
  } finally {
    if (req.file) try { fs.unlinkSync(req.file.path); } catch {}
  }
});

// Batch analysis: multiple files
app.post('/api/analyze/batch', upload.array('file'), async (req, res) => {
  const items = (req.files || []).map((f, i) => ({
    name: f.originalname,
    maxTempC: 90 + i,
    severity: i % 2 === 0 ? 'warning' : 'normal'
  }));
  res.json({ items, message: 'Batch analyzed (mock).' });
  // Cleanup uploaded files
  for (const f of (req.files || [])) { try { fs.unlinkSync(f.path); } catch {} }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API listening on :${PORT}`));
