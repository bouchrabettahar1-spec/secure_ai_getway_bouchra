import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import PasserellePage from './pages/passerelle/PasserellePage';
import ReglesPage from './pages/regles/ReglesPage';
import JournauxPage from './pages/journaux/JournauxPage';
import SystemePage from './pages/systeme/SystemePage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/passerelle" replace />} />
        <Route path="/passerelle" element={<PasserellePage />} />
        <Route path="/regles" element={<ReglesPage />} />
        <Route path="/journaux/*" element={<JournauxPage />} />
        <Route path="/systeme" element={<SystemePage />} />
        <Route path="*" element={<Navigate to="/passerelle" replace />} />
      </Route>
    </Routes>
  );
}
