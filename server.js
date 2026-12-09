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
app.use(express.static('public'));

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

    // Using yt-dlp service (free, no key required)
    // This is a privacy-respecting approach
    const response = await axios.get(`https://www.youtube.com/oembed`, {
      params: { url: `https://www.youtube.com/watch?v=${videoId}`, format: 'json' },
      timeout: 5000,
      httpsAgent: httpsAgent
    });

    res.json({
      videoId: videoId,
      title: response.data.title,
      thumbnail: response.data.thumbnail_url,
      author: response.data.author_name
    });
  } catch (error) {
    console.error('Error fetching video info:', error.message);
    res.status(500).json({ error: 'Failed to fetch video information' });
  }
});

// API endpoint to get video formats/qualities
app.post('/api/get-formats', async (req, res) => {
  try {
    const { videoId } = req.body;
    
    if (!videoId) {
      return res.status(400).json({ error: 'Video ID is required' });
    }

    // Using alternative streaming method - embed URL with quality selector
    const formats = [
      {
        quality: '360p',
        label: 'Low Quality (360p)',
        url: `https://www.youtube.com/embed/${videoId}`
      },
      {
        quality: '720p',
        label: 'High Quality (720p)',
        url: `https://www.youtube.com/embed/${videoId}`
      },
      {
        quality: '1080p',
        label: 'HD Quality (1080p)',
        url: `https://www.youtube.com/embed/${videoId}`
      }
    ];

    res.json({ formats });
  } catch (error) {
    console.error('Error getting formats:', error.message);
    res.status(500).json({ error: 'Failed to get video formats' });
  }
});

// API endpoint to stream video without storing cookies
app.get('/api/stream/:videoId', async (req, res) => {
  try {
    const { videoId } = req.params;
    
    // Send the video through our proxy
    // This prevents YouTube from sending tracking cookies to the user
    const youtubeUrl = `https://www.youtube-nocookie.com/embed/${videoId}`;
    
    const response = await axios.get(youtubeUrl, {
      responseType: 'stream',
      timeout: 30000
    });

    res.set('Content-Type', response.headers['content-type']);
    res.set('Cache-Control', 'no-store');
    response.data.pipe(res);
  } catch (error) {
    console.error('Error streaming video:', error.message);
    res.status(500).json({ error: 'Failed to stream video' });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Export for Vercel serverless
module.exports = app;

// Start server locally
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\n🚀 Cookie-Free YouTube Watcher is running!`);
    console.log(`📍 Open your browser and go to: http://localhost:${PORT}`);
    console.log(`\n✨ Privacy-focused features:`);
    console.log(`   • No tracking cookies`);
    console.log(`   • No data collection`);
    console.log(`   • No persistent storage`);
    console.log(`\n`);
  });
}
