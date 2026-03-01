import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Mail from './pages/Mail';
import Calendar from './pages/Calendar';
import Tasks from './pages/Tasks';
import Profile from './pages/Profile';

// Placeholder pages
const Settings = () => <div className="p-8"><h2 className="text-2xl font-bold">Settings</h2><p className="text-slate-500">Manage your UniDesk preferences.</p></div>;

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="mail" element={<Mail />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
