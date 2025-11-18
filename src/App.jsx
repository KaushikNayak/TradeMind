import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import AIHub from './pages/AIHub';
import ArticleView from './pages/ArticleView';
import Watchlists from './pages/Watchlists';
import Portfolio from './pages/Portfolio';
import Alerts from './pages/Alerts';
import Dashboard from './pages/Dashboard';
import './index.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<AIHub />} />
          <Route path="/ai-hub" element={<AIHub />} />
          <Route path="/article/:id" element={<ArticleView />} />
          <Route path="/watchlists" element={<Watchlists />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

