import { useState } from 'react';

function AIContentGenerator() {
  const [contentType, setContentType] = useState('blog');
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('professional');
  const [length, setLength] = useState('medium');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const templates = {
    blog: 'Write a blog post about {topic} in a {tone} tone. Length: {length}',
    email: 'Write a {tone} email about {topic}. Keep it {length}',
    social: 'Create a {tone} social media post about {topic}. Length: {length}',
    product: 'Write a {tone} product description for {topic}. Make it {length}'
  };

  const lengthGuidelines = {
    short: '100-150 words',
    medium: '250-300 words',
    long: '500-600 words'
  };

  const generateContent = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    setResult('');

    const prompt = templates[contentType]
      .replace('{topic}', topic)
      .replace('{tone}', tone)
      .replace('{length}', lengthGuidelines[length]);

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
            { role: 'system', content: 'You are a professional content writer.' },
            { role: 'user', content: prompt }
          ],
          temperature: 0.7,
          max_tokens: 1000
        })
      });

      const data = await response.json();
      setResult(data.choices[0].message.content);
    } catch (error) {
      console.error('Error:', error);
      setResult('Error generating content. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    alert('Content copied to clipboard!');
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <h1>AI Content Generator</h1>

      <div style={{ 
        backgroundColor: '#f5f5f5', 
        padding: '20px', 
        borderRadius: '10px',
        marginBottom: '20px'
      }}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Content Type:
          </label>
          <select 
            value={contentType}
            onChange={(e) => setContentType(e.target.value)}
            style={{ width: '100%', padding: '10px', fontSize: '16px', borderRadius: '5px' }}
          >
            <option value="blog">Blog Post</option>
            <option value="email">Email</option>
            <option value="social">Social Media</option>
            <option value="product">Product Description</option>
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Topic:
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter your topic..."
            style={{ 
              width: '100%', 
              padding: '10px', 
              fontSize: '16px',
              borderRadius: '5px',
              border: '1px solid #ccc'
            }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Tone:
            </label>
            <select 
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              style={{ width: '100%', padding: '10px', fontSize: '16px', borderRadius: '5px' }}
            >
              <option value="professional">Professional</option>
              <option value="casual">Casual</option>
              <option value="friendly">Friendly</option>
              <option value="formal">Formal</option>
              <option value="humorous">Humorous</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Length:
            </label>
            <select 
              value={length}
              onChange={(e) => setLength(e.target.value)}
              style={{ width: '100%', padding: '10px', fontSize: '16px', borderRadius: '5px' }}
            >
              <option value="short">Short</option>
              <option value="medium">Medium</option>
              <option value="long">Long</option>
            </select>
          </div>
        </div>

        <button
          onClick={generateContent}
          disabled={loading || !topic.trim()}
          style={{
            width: '100%',
            marginTop: '20px',
            padding: '15px',
            fontSize: '18px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: 'bold'
          }}
        >
          {loading ? 'Generating...' : 'Generate Content'}
        </button>
      </div>

      {result && (
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '10px',
          border: '1px solid #ddd',
          position: 'relative'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '15px'
          }}>
            <h3>Generated Content:</h3>
            <button
              onClick={copyToClipboard}
              style={{
                padding: '8px 16px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Copy to Clipboard
            </button>
          </div>
          <div style={{ 
            whiteSpace: 'pre-wrap',
            lineHeight: '1.6',
            fontSize: '16px'
          }}>
            {result}
          </div>
        </div>
      )}
    </div>
  );
}

export default AIContentGenerator;