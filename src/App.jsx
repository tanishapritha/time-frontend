import { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import ChatPage from './components/ChatPage';
import Background from './components/Background';

function App() {
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="app-container">
      <Background />
      <Sidebar
        setSelectedFriend={setSelectedFriend}
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
      />
      <ChatPage friend={selectedFriend} toggleSidebar={toggleSidebar} />
    </div>
  );
}

export default App;
