const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');
const https = require('https');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Disable SSL certificate validation for axios (for development)
const httpsAgent = new https.Agent({
  rejectUnauthorized: false
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Disable caching to prevent cookie storage
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
});

// Extract YouTube video ID from various URL formats
function extractVideoId(url) {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /^([a-zA-Z0-9_-]{11})$/
  ];
  
  for (let pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }
  return null;
}

// API endpoint to get video info
app.post('/api/video-info', async (req, res) => {
  try {
    const { url } = req.body;
    
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const videoId = extractVideoId(url);
    if (!videoId) {
      return res.status(400).json({ error: 'Invalid YouTube URL' });
    }

    // Fetch video metadata from YouTube oEmbed API
    const oembedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;
    
    const response = await axios.get(oembedUrl, {
      httpsAgent,
      timeout: 10000
    });

    return res.json({
      videoId: videoId,
      title: response.data.title,
      author: response.data.author_name,
      thumbnail: response.data.thumbnail_url
    });
  } catch (error) {
    console.error('Error fetching video info:', error.message);
    return res.status(500).json({ error: 'Failed to fetch video information' });
  }
});

// API endpoint to get video formats
app.post('/api/get-formats', async (req, res) => {
  try {
    const { videoId } = req.body;
    
    if (!videoId) {
      return res.status(400).json({ error: 'Video ID is required' });
    }

    // Return available formats (qualities)
    const formats = [
      { quality: '360p', label: '360p - Low Quality (Fastest)' },
      { quality: '720p', label: '720p - HD Quality' },
      { quality: '1080p', label: '1080p - Full HD Quality' }
    ];

    return res.json({ formats: formats });
  } catch (error) {
    console.error('Error getting formats:', error.message);
    return res.status(500).json({ error: 'Failed to get video formats' });
  }
});

// API endpoint to stream video
app.get('/api/stream/:videoId', async (req, res) => {
  try {
    const { videoId } = req.params;
    const { quality = '720p' } = req.query;

    if (!videoId) {
      return res.status(400).json({ error: 'Video ID is required' });
    }

    // Construct the privacy-focused YouTube embed URL
    const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;

    return res.json({
      embedUrl: embedUrl,
      videoId: videoId,
      quality: quality
    });
  } catch (error) {
    console.error('Error streaming video:', error.message);
    return res.status(500).json({ error: 'Failed to stream video' });
  }
});

// Serve index.html for all non-API routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

module.exports = app;
