import { useState, useEffect, useRef } from 'react';

function AIChatStreaming() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, currentResponse]);

  const sendMessageStreaming = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setStreaming(true);
    setCurrentResponse('');

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [...messages, userMessage],
          stream: true // Enable streaming
        })
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullResponse = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n').filter(line => line.trim() !== '');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') continue;

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices[0]?.delta?.content;
              if (content) {
                fullResponse += content;
                setCurrentResponse(fullResponse);
              }
            } catch (e) {
              console.error('Parse error:', e);
            }
          }
        }
      }

      // Add completed response to messages
      setMessages(prev => [...prev, { role: 'assistant', content: fullResponse }]);
      setCurrentResponse('');
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      }]);
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>AI Chat with Streaming</h1>
      
      <div style={{ 
        height: '500px', 
        overflowY: 'auto', 
        border: '1px solid #ccc',
        padding: '15px',
        marginBottom: '15px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px'
      }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              marginBottom: '15px',
              padding: '12px',
              backgroundColor: msg.role === 'user' ? '#007bff' : '#ffffff',
              color: msg.role === 'user' ? 'white' : 'black',
              borderRadius: '10px',
              maxWidth: '75%',
              marginLeft: msg.role === 'user' ? 'auto' : '0',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <strong>{msg.role === 'user' ? 'You' : 'AI'}:</strong>
            <p style={{ margin: '5px 0 0 0', whiteSpace: 'pre-wrap' }}>{msg.content}</p>
          </div>
        ))}

        {/* Show streaming response */}
        {streaming && currentResponse && (
          <div style={{
            marginBottom: '15px',
            padding: '12px',
            backgroundColor: '#ffffff',
            borderRadius: '10px',
            maxWidth: '75%',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <strong>AI:</strong>
            <p style={{ margin: '5px 0 0 0', whiteSpace: 'pre-wrap' }}>
              {currentResponse}
              <span className="cursor-blink">▋</span>
            </p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !streaming && sendMessageStreaming()}
          placeholder="Type your message..."
          disabled={streaming}
          style={{ 
            flex: 1, 
            padding: '12px', 
            fontSize: '16px',
            borderRadius: '8px',
            border: '1px solid #ccc'
          }}
        />
        <button 
          onClick={sendMessageStreaming}
          disabled={streaming || !input.trim()}
          style={{ 
            padding: '12px 24px',
            fontSize: '16px',
            borderRadius: '8px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            cursor: streaming ? 'not-allowed' : 'pointer'
          }}
        >
          {streaming ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  );
}

export default AIChatStreaming;