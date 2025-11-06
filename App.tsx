
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import OverviewPage from './pages/OverviewPage';
import ArchitecturePage from './pages/ArchitecturePage';
import CustomizationPage from './pages/CustomizationPage';
import FilesPage from './pages/FilesPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <Header />
        <Navigation />
        <main id="content">
          <Routes>
            <Route path="/" element={<Navigate to="/overview" />} />
            <Route path="/overview" element={<OverviewPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/customization" element={<CustomizationPage />} />
            <Route path="/files" element={<FilesPage />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
