import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Connections from './pages/Connections';
import Chat from './pages/Chat';
import { useDatabase } from './context/DatabaseContext';

function App() {
  const { sessionId } = useDatabase();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/connections" element={<Connections />} />
      <Route path="/chat" element={sessionId ? <Chat /> : <Navigate to="/connections" replace />} />
    </Routes>
  );
}

export default App;
