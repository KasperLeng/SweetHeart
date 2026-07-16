import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { HomeIcon, ChatIcon, UserIcon, HeartNavIcon } from './Icons.jsx';

export default function BottomNav({ unreadCount = 0 }) {
  const { t } = useApp();
  return (
    <nav className="bottom-nav">
      <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        {({ isActive }) => (
          <>
            <HomeIcon active={isActive} />
            {t('navHome')}
          </>
        )}
      </NavLink>
      <NavLink to="/matches" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        {({ isActive }) => (
          <>
            <HeartNavIcon active={isActive} />
            {t('navMatches')}
          </>
        )}
      </NavLink>
      <NavLink to="/chat" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        {({ isActive }) => (
          <>
            <ChatIcon active={isActive} />
            {t('navChat')}
            {unreadCount > 0 && <span className="nav-badge">{unreadCount}</span>}
          </>
        )}
      </NavLink>
      <NavLink to="/me" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
        {({ isActive }) => (
          <>
            <UserIcon active={isActive} />
            {t('navMe')}
          </>
        )}
      </NavLink>
    </nav>
  );
}
