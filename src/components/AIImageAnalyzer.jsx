import { useState, useRef } from 'react';

function AIImageAnalyzer() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!preview) return;

    setLoading(true);
    setAnalysis('');

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'text',
                  text: 'Analyze this image in detail. Describe what you see, identify objects, colors, mood, and any text present.'
                },
                {
                  type: 'image_url',
                  image_url: {
                    url: preview
                  }
                }
              ]
            }
          ],
          max_tokens: 500
        })
      });

      const data = await response.json();
      
      if (data.error) {
        setAnalysis(`Error: ${data.error.message}`);
      } else {
        setAnalysis(data.choices[0].message.content);
      }
    } catch (error) {
      console.error('Error:', error);
      setAnalysis('Error analyzing image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>AI Image Analyzer</h1>
      
      <p style={{ marginBottom: '20px', color: '#666' }}>
        Upload an image and let AI describe what it sees!
      </p>

      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageUpload}
          accept="image/*"
          style={{ display: 'none' }}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          style={{
            padding: '15px 30px',
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          📤 Upload Image
        </button>
      </div>

      {preview && (
        <div>
          <img 
            src={preview} 
            alt="Uploaded" 
            style={{ 
              maxWidth: '100%', 
              maxHeight: '400px',
              display: 'block',
              margin: '0 auto 20px',
              borderRadius: '10px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }} 
          />

          <button
            onClick={analyzeImage}
            disabled={loading}
            style={{
              width: '100%',
              padding: '15px',
              fontSize: '18px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: loading ? 'not-allowed' : 'pointer',
              marginBottom: '20px'
            }}
          >
            {loading ? '🔍 Analyzing...' : '🔍 Analyze Image'}
          </button>
        </div>
      )}

      {analysis && (
        <div style={{
          backgroundColor: '#f9f9f9',
          padding: '20px',
          borderRadius: '10px',
          border: '1px solid #ddd'
        }}>
          <h3>Analysis Result:</h3>
          <p style={{ lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>{analysis}</p>
        </div>
      )}

      {!preview && !analysis && (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          backgroundColor: '#f9f9f9',
          borderRadius: '10px',
          border: '2px dashed #ccc'
        }}>
          <p style={{ fontSize: '18px', color: '#999' }}>
            No image uploaded yet. Click the button above to get started!
          </p>
        </div>
      )}
    </div>
  );
}

export default AIImageAnalyzer;