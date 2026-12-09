// API base URL - Works on both localhost and Vercel
const API_BASE = typeof window !== 'undefined' && window.location.hostname === 'localhost' 
  ? 'http://localhost:3000/api' 
  : `${window.location.protocol}//${window.location.host}/api`;

// DOM Elements
const youtubeUrlInput = document.getElementById('youtubeUrl');
const loadBtn = document.getElementById('loadBtn');
const videoInfoSection = document.getElementById('videoInfo');
const playerSection = document.getElementById('playerSection');
const errorSection = document.getElementById('errorSection');
const loadingSpinner = document.getElementById('loadingSpinner');

const videoPlayer = document.getElementById('videoPlayer');
const thumbnail = document.getElementById('thumbnail');
const videoTitle = document.getElementById('videoTitle');
const videoAuthor = document.getElementById('videoAuthor');
const qualitySelect = document.getElementById('qualitySelect');
const downloadBtn = document.getElementById('downloadBtn');
const newVideoBtn = document.getElementById('newVideoBtn');
const closeErrorBtn = document.getElementById('closeErrorBtn');
const errorText = document.getElementById('errorText');

// Global state
let currentVideoId = null;

// Event Listeners
loadBtn.addEventListener('click', loadVideo);
youtubeUrlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') loadVideo();
});
qualitySelect.addEventListener('change', playVideo);
downloadBtn.addEventListener('click', downloadVideo);
newVideoBtn.addEventListener('click', resetForm);
closeErrorBtn.addEventListener('click', hideError);

// Load video from URL
async function loadVideo() {
    const url = youtubeUrlInput.value.trim();
    
    if (!url) {
        showError('Please enter a YouTube URL');
        return;
    }

    showLoading();
    hideError();

    try {
        const response = await fetch(`${API_BASE}/video-info`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url }),
            credentials: 'omit' // Explicitly omit credentials to prevent cookies
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to load video');
        }

        const data = await response.json();
        currentVideoId = data.videoId;

        // Update video info
        thumbnail.src = data.thumbnail;
        videoTitle.textContent = data.title;
        videoAuthor.textContent = `By: ${data.author_name || 'Unknown'}`;

        hideLoading();
        videoInfoSection.classList.remove('hidden');
        playVideo();
        scrollToPlayer();

    } catch (error) {
        hideLoading();
        showError(`Error: ${error.message}`);
        console.error('Load video error:', error);
    }
}

// Play video with selected quality
function playVideo() {
    if (!currentVideoId) return;

    const quality = qualitySelect.value;
    
    // Using youtube-nocookie embed to prevent tracking cookies
    const embedUrl = `https://www.youtube-nocookie.com/embed/${currentVideoId}?autoplay=1`;
    
    videoPlayer.src = embedUrl;
    playerSection.classList.remove('hidden');
}

// Download video
function downloadVideo() {
    if (!currentVideoId) return;

    // Open in new tab with a note about privacy
    const downloadUrl = `https://www.youtube.com/watch?v=${currentVideoId}`;
    
    // Note: Actual download requires backend service
    // For now, we show instruction
    showError('💡 To download, use a privacy-respecting tool like yt-dlp or visit: https://www.4kdownload.com/');
    
    // Alternative: Open video in new tab
    window.open(downloadUrl, '_blank');
}

// Reset form
function resetForm() {
    youtubeUrlInput.value = '';
    currentVideoId = null;
    videoPlayer.src = '';
    videoInfoSection.classList.add('hidden');
    playerSection.classList.add('hidden');
    hideError();
    youtubeUrlInput.focus();
}

// Show error
function showError(message) {
    errorText.textContent = message;
    errorSection.classList.remove('hidden');
}

// Hide error
function hideError() {
    errorSection.classList.add('hidden');
}

// Show loading
function showLoading() {
    loadingSpinner.classList.remove('hidden');
}

// Hide loading
function hideLoading() {
    loadingSpinner.classList.add('hidden');
}

// Scroll to player
function scrollToPlayer() {
    playerSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Prevent cookies from being stored
// Disable localStorage and sessionStorage if needed
function preventCookieStorage() {
    if (typeof Storage !== 'undefined') {
        // Don't use localStorage/sessionStorage to maintain privacy
        window.localStorage.clear?.();
        window.sessionStorage.clear?.();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    preventCookieStorage();
    youtubeUrlInput.focus();
    
    // Clear any existing cookies (privacy measure)
    document.cookie.split(";").forEach((c) => {
        document.cookie = c.replace(/^ +/, "")
            .replace(/=.*/, `=;expires=${new Date().toUTCString()};path=/`);
    });
});

// Privacy: Prevent tracking scripts from loading
window.addEventListener('beforeunload', () => {
    // Clear data on page exit if needed
    preventCookieStorage();
});
