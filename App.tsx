import React from 'react';
import { MemoryRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { DataProvider } from './context/DataProvider';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public Pages
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import DestinationDetail from './pages/DestinationDetail';
import Reviews from './pages/Reviews';
import About from './pages/About';
import Contact from './pages/Contact';
import AIStudio from './pages/AIStudio';

const PublicLayout = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow">
      <Outlet />
    </main>
    <Footer />
  </div>
);

const App: React.FC = () => {
  return (
    <DataProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="destinations" element={<Destinations />} />
            <Route path="destinations/:id" element={<DestinationDetail />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="studio" element={<AIStudio />} />
          </Route>
        </Routes>
      </Router>
    </DataProvider>
  );
};

export default App;