import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import LandingDashboard from './pages/LandingDashboard.jsx';
import ChatPage from './pages/ChatPage.jsx';
import TasksPage from './pages/TasksPage.jsx';
import SchedulePage from './pages/SchedulePage.jsx';
import HistoryPage from './pages/HistoryPage.jsx';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingDashboard />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </Layout>
  );
}
