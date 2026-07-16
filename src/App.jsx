import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ChatProvider, useChat } from './context/ChatContext.jsx';
import { useApp } from './context/AppContext.jsx';
import BottomNav from './components/BottomNav.jsx';
import Home from './pages/Home.jsx';
import Profile from './pages/Profile.jsx';
import Matches, { MatchList } from './pages/Matches.jsx';
import ChatList from './pages/ChatList.jsx';
import ChatWindow from './pages/ChatWindow.jsx';
import Me from './pages/Me.jsx';

function Shell() {
  const location = useLocation();
  const { toast } = useApp();
  const { totalUnread } = useChat();

  // Hide the tab bar inside a conversation and on profile pages (immersive views)
  const hideNav =
    /^\/chat\/[^/]+$/.test(location.pathname) || /^\/girl\//.test(location.pathname);

  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/girl/:id" element={<Profile />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/matches/:category" element={<MatchList />} />
        <Route path="/chat" element={<ChatList />} />
        <Route path="/chat/:id" element={<ChatWindow />} />
        <Route path="/me" element={<Me />} />
      </Routes>
      {!hideNav && <BottomNav unreadCount={totalUnread} />}
      {toast && <div className="toast">{toast.text}</div>}
    </div>
  );
}

export default function App() {
  return (
    <ChatProvider>
      <Shell />
    </ChatProvider>
  );
}
