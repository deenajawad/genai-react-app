import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import AIChatBasic from './components/AIChatBasic';
import AIChatStreaming from './components/AIChatStreaming';
import AIContentGenerator from './components/AIContentGenerator';
import AIImageAnalyzer from './components/AIImageAnalyzer';
import AICodeReviewer from './components/AICodeReviewer';
import './App.css';

function Home() {
  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <h1>🤖 AI-Powered React Applications</h1>
      <p style={{ fontSize: '18px', lineHeight: '1.6' }}>
        Welcome to your AI-powered React application suite! This project demonstrates
        various ways to integrate Generative AI into React applications.
      </p>

      <div style={{ marginTop: '40px' }}>
        <h2>Features:</h2>
        <ul style={{ fontSize: '16px', lineHeight: '1.8' }}>
          <li><strong>💬 Basic Chat:</strong> Simple AI chatbot with OpenAI API integration</li>
          <li><strong>⚡ Streaming Chat:</strong> Real-time streaming responses for better UX</li>
          <li><strong>✍️ Content Generator:</strong> Create blog posts, emails, social media content</li>
          <li><strong>🖼️ Image Analyzer:</strong> AI-powered image analysis with GPT-4 Vision</li>
          <li><strong>🔍 Code Reviewer:</strong> Get AI feedback on your code</li>
        </ul>
      </div>

      <div style={{ 
        marginTop: '40px', 
        padding: '20px', 
        backgroundColor: '#f0f8ff',
        borderRadius: '10px',
        border: '2px solid #007bff'
      }}>
        <h3>📝 Setup Instructions:</h3>
        <ol style={{ lineHeight: '1.8' }}>
          <li>Make sure you've added your OpenAI API key to the <code>.env</code> file</li>
          <li>Navigate through the menu above to try different AI features</li>
          <li>Experiment and have fun! 🎉</li>
        </ol>
      </div>

      <div style={{ marginTop: '40px' }}>
        <h3>🛠️ Tech Stack:</h3>
        <p>React • Vite • OpenAI API • React Router • JavaScript</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat-basic" element={<AIChatBasic />} />
          <Route path="/chat-streaming" element={<AIChatStreaming />} />
          <Route path="/content-generator" element={<AIContentGenerator />} />
          <Route path="/image-analyzer" element={<AIImageAnalyzer />} />
          <Route path="/code-reviewer" element={<AICodeReviewer />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;