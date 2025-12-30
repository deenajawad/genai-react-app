import { Link } from 'react-router-dom';

function Navigation() {
  return (
    <nav style={{
      backgroundColor: '#282c34',
      padding: '1rem',
      marginBottom: '2rem'
    }}>
      <ul style={{
        listStyle: 'none',
        display: 'flex',
        gap: '2rem',
        margin: 0,
        padding: 0,
        flexWrap: 'wrap'
      }}>
        <li>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
            🏠 Home
          </Link>
        </li>
        <li>
          <Link to="/chat-basic" style={{ color: 'white', textDecoration: 'none' }}>
            💬 Basic Chat
          </Link>
        </li>
        <li>
          <Link to="/chat-streaming" style={{ color: 'white', textDecoration: 'none' }}>
            ⚡ Streaming Chat
          </Link>
        </li>
        <li>
          <Link to="/content-generator" style={{ color: 'white', textDecoration: 'none' }}>
            ✍️ Content Generator
          </Link>
        </li>
        <li>
          <Link to="/image-analyzer" style={{ color: 'white', textDecoration: 'none' }}>
            🖼️ Image Analyzer
          </Link>
        </li>
        <li>
          <Link to="/code-reviewer" style={{ color: 'white', textDecoration: 'none' }}>
            🔍 Code Reviewer
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;