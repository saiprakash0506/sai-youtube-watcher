# Cookie-Free YouTube Watcher

A privacy-focused YouTube video watcher website where you can paste a video link and watch without any cookies or tracking.

## 🎯 Features

- **🔒 Cookie-Free**: No cookies stored on your device
- **🚫 No Ads**: Ad-free viewing experience
- **📊 No Data Collection**: Your privacy is completely protected
- **📱 Responsive Design**: Works on all devices
- **🎬 Quality Selector**: Choose your preferred video quality (360p, 720p, 1080p)
- **⚡ Fast Loading**: Quick and seamless playback
- **📥 Download Support**: Easy video download capability

## 🛡️ Privacy Features

- No tracking cookies
- No user analytics
- Videos streamed through privacy-focused proxy
- Watch history not saved
- No ads or sponsored content
- No personal data collection

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. **Navigate to the project directory**
   ```bash
   cd YouTube_Watcher
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📖 How to Use

1. **Paste YouTube Link**: Enter any YouTube URL in the input field
   - Full URL: `https://www.youtube.com/watch?v=...`
   - Short URL: `https://youtu.be/...`
   - Video ID: `dQw4w9WgXcQ`

2. **Load Video**: Click the "Load Video" button or press Enter

3. **Select Quality**: Choose your preferred video quality from the dropdown

4. **Watch**: Enjoy your video without any tracking or ads

5. **Download (Optional)**: Use the download button to save the video

## 🏗️ Project Structure

```
YouTube_Watcher/
├── server.js              # Express server
├── package.json           # Dependencies
├── .env                   # Environment variables
└── public/
    ├── index.html         # Main HTML file
    ├── style.css          # Styling
    └── script.js          # Frontend JavaScript
```

## 🔧 Configuration

Edit `.env` file to customize:
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment mode
- Privacy settings

## 📡 API Endpoints

### POST `/api/video-info`
Get video information
```json
{
  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
}
```

**Response:**
```json
{
  "videoId": "dQw4w9WgXcQ",
  "title": "Video Title",
  "thumbnail": "https://...",
  "author": "Author Name"
}
```

### POST `/api/get-formats`
Get available video formats/qualities
```json
{
  "videoId": "dQw4w9WgXcQ"
}
```

## 🌍 Deployment

### Local Server
```bash
npm start
```

### Production Server
```bash
NODE_ENV=production npm start
```

### Docker Deployment
```bash
docker build -t youtube-watcher .
docker run -p 3000:3000 youtube-watcher
```

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements!

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## ⚠️ Legal Disclaimer

This tool is for personal use only. Ensure you comply with YouTube's Terms of Service and local copyright laws when using this application.

## 🆘 Troubleshooting

### "Video not loading"
- Check if the YouTube URL is valid
- Ensure your internet connection is working
- Try refreshing the page

### "Server not responding"
- Make sure Node.js is running
- Check if port 3000 is available
- Try a different port: `PORT=3001 npm start`

### "No audio/video"
- Check your internet speed
- Try a lower quality setting
- Clear browser cache and try again

## 🎥 Supported Video Sources

- YouTube.com videos
- YouTube Shorts (youtu.be)
- Unlisted videos
- Public videos

## 🔐 Security

- No sensitive data stored
- HTTPS ready for deployment
- No external tracking
- Safe video proxy service

## 📞 Support

For issues or questions, please create an issue in the repository or contact the developers.

---

**Made with ❤️ for privacy and freedom** 🎬
