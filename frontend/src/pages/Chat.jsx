import { useState, useRef, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import SQLPreview from '../components/SQLPreview';
import ResultTable from '../components/ResultTable';
import Loader from '../components/Loader';
import ConfirmDialog from '../components/ConfirmDialog';
import { Send, StopCircle } from 'lucide-react';
import { useDatabase } from '../context/DatabaseContext';
import { streamChat } from '../services/chatStream';

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusText, setStatusText] = useState('');

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [dangerousSql, setDangerousSql] = useState('');

  const { sessionId } = useDatabase();
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isGenerating) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsGenerating(true);
    setStatusText('Thinking...');

    let currentAssistantMsg = { role: 'assistant', content: '', component: null };
    setMessages(prev => [...prev, currentAssistantMsg]);

    const updateLastMessage = (updates) => {
      setMessages(prev => {
        const newArr = [...prev];
        newArr[newArr.length - 1] = { ...newArr[newArr.length - 1], ...updates };
        return newArr;
      });
    };

    streamChat(
      sessionId,
      userMsg.content,
      (data) => {
        if (data.status) setStatusText(data.status);

        if (data.error && data.error === 'Dangerous SQL detected') {
          setDangerousSql(data.sql);
          setConfirmOpen(true);
          setIsGenerating(false);
          updateLastMessage({ content: `Blocked dangerous query: \n${data.sql}` });
        }

        if (data.status === 'Done') {
          const { summary, sql, rows } = data.result;
          updateLastMessage({
            content: summary,
            component: (
              <>
                <SQLPreview sql={sql} />
                <ResultTable data={rows} />
              </>
            )
          });
          setIsGenerating(false);
        }
      },
      (err) => {
        updateLastMessage({ content: `Error: ${err}` });
        setIsGenerating(false);
      },
      () => {
        setIsGenerating(false);
      }
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="app-container animate-fade-in">
      <Sidebar />
      <main className="main-content">
        <header style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', background: 'rgba(30, 35, 48, 0.4)', backdropFilter: 'blur(8px)' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Chat</h2>
        </header>

        <ChatWindow messages={messages} />

        <div style={{ padding: '24px', borderTop: '1px solid var(--border)', background: 'rgba(30, 35, 48, 0.4)' }}>
          <div className="glass" style={{ display: 'flex', alignItems: 'flex-end', padding: '12px', borderRadius: '0', gap: '12px' }}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question about your data... (e.g. 'Show me the top 5 customers')"
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                color: 'var(--text-main)',
                fontSize: '1rem',
                resize: 'none',
                outline: 'none',
                minHeight: '24px',
                maxHeight: '150px',
                padding: '8px',
                fontFamily: 'inherit'
              }}
              rows={1}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() && !isGenerating}
              style={{
                background: isGenerating ? 'var(--surface-hover)' : 'var(--primary)',
                color: 'white',
                border: 'none',
                borderRadius: '0',
                padding: '12px',
                cursor: (!input.trim() && !isGenerating) ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {isGenerating ? <Loader text={statusText} /> : <Send size={20} />}
            </button>
          </div>
        </div>
      </main>

      <ConfirmDialog
        isOpen={confirmOpen}
        message={`The AI generated a modifying query: ${dangerousSql}. This is blocked in safe mode. Are you sure you want to execute it anyway? (Not implemented in backend demo)`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          alert('Manual override not supported in read-only mode.');
        }}
      />
    </div>
  );
}
