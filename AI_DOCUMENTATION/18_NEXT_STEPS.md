# 18 — Next Steps & Technical Roadmap

## 📌 Future Enhancement Recommendations

This document outlines recommended future enhancements, architectural scale targets, and feature additions for **PrepAI** post-hackathon.

---

## 🚀 Post-Hackathon Engineering Roadmap

### Phase 1: Real-Time Audio & Multi-Modal Enhancements
1. **WebRTC Direct Gemini Multimodal Live API**: Transition from HTTP audio Blob turn submissions to low-latency WebRTC audio streaming using the Gemini 2.0 Flash Multimodal Live API for real-time natural voice conversation.
2. **Interactive Audio Waveform Visualizer**: Integrate Canvas / Web Audio API visualizers (e.g. `wavesurfer.js`) into `Liveinterview.jsx` during candidate speech recording.
3. **AI Code Editor Integration**: Embed a Monaco Code Editor into `Liveinterview.jsx` to allow candidates to write live code for Data Structures and Algorithms questions.

### Phase 2: Analytics & Document Generation
1. **PDF Performance Report Export**: Add a "Download PDF Feedback Report" button on `History.jsx` and `Dashboard.jsx` using `jspdf` or `html2pdf.js`.
2. **Peer Benchmark Comparisons**: Benchmark candidate performance scores against global domain averages (e.g. percentile ranking among Senior Backend candidates).
3. **Automated Resume Tailoring Suggestions**: Provide inline bullet point rewriting suggestions based on candidate interview responses.

### Phase 3: Platform Integration & Scaling
1. **LeetCode & GitHub Automated Data Scraper**: Query public APIs or scrapers to auto-fill candidate solved problem counts and top repositories directly into `Profile.jsx`.
2. **Multi-Tenant MongoDB Atlas Integration**: Deploy a dedicated MongoDB Atlas cluster and Redis session cache for enterprise multi-tenancy.
3. **Automated CI/CD Pipeline**: Setup GitHub Actions workflow (`.github/workflows/deploy.yml`) to automatically run `npm run build` and deploy to Vercel/Render on every pull request.
