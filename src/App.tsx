import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CollectorPortal from './pages/CollectorPortal';
import LabPortal from './pages/LabPortal';
import B2BDashboard from './pages/B2BDashboard';
import ConsumerPortal from './pages/ConsumerPortal';
import TrustScoreDashboard from './pages/TrustScoreDashboard';
import AuctionMarketplace from './pages/AuctionMarketplace';
import MicrofinancePortal from './pages/MicrofinancePortal';
import BadgesGamification from './pages/BadgesGamification';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collector" element={<CollectorPortal />} />
          <Route path="/lab" element={<LabPortal />} />
          <Route path="/b2b" element={<B2BDashboard />} />
          <Route path="/consumer" element={<ConsumerPortal />} />
          <Route path="/trust-scores" element={<TrustScoreDashboard />} />
          <Route path="/marketplace" element={<AuctionMarketplace />} />
          <Route path="/microfinance" element={<MicrofinancePortal />} />
          <Route path="/badges" element={<BadgesGamification />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;