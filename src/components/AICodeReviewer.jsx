import { useState } from 'react';

function AICodeReviewer() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(false);

  const reviewCode = async () => {
    if (!code.trim()) return;

    setLoading(true);
    setReview(null);

    const prompt = `Review the following ${language} code and provide:
1. Overall assessment (Good/Needs Improvement)
2. Security issues (if any)
3. Performance suggestions
4. Best practices recommendations
5. Bug detection
6. Code quality score (1-10)

Code:
\`\`\`${language}
${code}
\`\`\`

Format your response with clear sections.`;

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: 'You are an expert code reviewer with deep knowledge of software engineering best practices.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.3,
          max_tokens: 1500
        })
      });

      const data = await response.json();
      
      if (data.error) {
        setReview(`Error: ${data.error.message}`);
      } else {
        setReview(data.choices[0].message.content);
      }
    } catch (error) {
      console.error('Error:', error);
      setReview('Error reviewing code. Please try again or check your API key.');
    } finally {
      setLoading(false);
    }
  };

  const loadSampleCode = () => {
    const samples = {
      javascript: `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}`,
      typescript: `interface User {
  id: number;
  name: string;
}

function getUser(id: number): User {
  // TODO: implement
  return null;
}`,
      python: `def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)`,
      react: `function UserProfile({ user }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    console.log('User changed');
  });
  
  return <div>{user.name} - {count}</div>;
}`
    };
    setCode(samples[language] || samples.javascript);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1>AI Code Reviewer</h1>
      
      <p style={{ marginBottom: '20px', color: '#666' }}>
        Paste your code below and get AI-powered feedback on quality, security, and best practices.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Left Panel - Code Input */}
        <div>
          <div style={{ marginBottom: '10px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <label style={{ fontWeight: 'bold' }}>Language:</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={{ padding: '8px', fontSize: '14px', borderRadius: '5px', flex: 1 }}
            >
              <option value="javascript">JavaScript</option>
              <option value="typescript">TypeScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="react">React</option>
            </select>
            <button
              onClick={loadSampleCode}
              style={{
                padding: '8px 16px',
                fontSize: '14px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Load Sample
            </button>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste your code here..."
            style={{
              width: '100%',
              height: '400px',
              padding: '15px',
              fontSize: '14px',
              fontFamily: 'monospace',
              border: '1px solid #ccc',
              borderRadius: '8px',
              resize: 'vertical'
            }}
          />

          <button
            onClick={reviewCode}
            disabled={loading || !code.trim()}
            style={{
              width: '100%',
              marginTop: '10px',
              padding: '15px',
              fontSize: '16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: 'bold'
            }}
          >
            {loading ? '🔍 Reviewing...' : '🔍 Review Code'}
          </button>
        </div>

        {/* Right Panel - Review Results */}
        <div>
          <h3>Code Review:</h3>
          {loading && (
            <div style={{ 
              textAlign: 'center', 
              padding: '50px',
              backgroundColor: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #ddd'
            }}>
              <p>🤖 AI is analyzing your code...</p>
              <p style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>
                This may take a few seconds
              </p>
            </div>
          )}

          {review && (
            <div style={{
              backgroundColor: '#f9f9f9',
              padding: '20px',
              borderRadius: '8px',
              border: '1px solid #ddd',
              height: '450px',
              overflowY: 'auto'
            }}>
              <pre style={{ 
                whiteSpace: 'pre-wrap',
                fontFamily: 'system-ui',
                fontSize: '14px',
                lineHeight: '1.6',
                margin: 0
              }}>
                {review}
              </pre>
            </div>
          )}

          {!review && !loading && (
            <div style={{
              backgroundColor: '#f9f9f9',
              padding: '50px',
              borderRadius: '8px',
              border: '1px dashed #ccc',
              textAlign: 'center',
              color: '#999',
              height: '450px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <p style={{ fontSize: '18px', marginBottom: '10px' }}>
                Your code review will appear here
              </p>
              <p style={{ fontSize: '14px' }}>
                Paste code on the left and click "Review Code"
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AICodeReviewer;