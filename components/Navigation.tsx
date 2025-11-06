
import React from 'react';
import { NavLink } from 'react-router-dom';
import { TabId } from '../types';

interface NavItem {
    id: TabId;
    label: string;
    path: string;
}

const navItems: NavItem[] = [
    { id: 'overview', label: 'Overview', path: '/overview' },
    { id: 'architecture', label: 'Architecture Explorer', path: '/architecture' },
    { id: 'customization', label: 'Customization Guide', path: '/customization' },
    { id: 'files', label: 'File Browser', path: '/files' },
];

const Navigation: React.FC = () => {
  const activeClass = "tab-active border-sky-500 text-sky-500 bg-sky-50";
  const inactiveClass = "tab-inactive border-transparent text-slate-600";
  
  return (
    <nav className="flex justify-center border-b border-slate-200 mb-8 space-x-2 sm:space-x-4">
      {navItems.map(item => (
        <NavLink
          key={item.id}
          to={item.path}
          className={({ isActive }) => 
            `text-sm sm:text-base font-medium py-3 px-3 sm:px-6 border-b-2 transition-colors duration-200 ${isActive ? activeClass : inactiveClass}`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
};

export default Navigation;
