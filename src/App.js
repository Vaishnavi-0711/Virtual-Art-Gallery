import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import ArtworkDetails from './pages/ArtworkDetails';
import VirtualTour from './pages/VirtualTour';
import Exhibitions from './pages/Exhibitions';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Logout from './pages/Logout';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  const handleNavigate = (page, data = null) => {
    console.log('Navigate to:', page, 'with data:', data);
    setCurrentPage(page);
    if (data) {
      setSelectedArtwork(data);
    }
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home onNavigate={handleNavigate} />;
      case 'gallery': return <Gallery onNavigate={handleNavigate} />;
      case 'artwork': return <ArtworkDetails onNavigate={handleNavigate} artwork={selectedArtwork} />;
      case 'tour': return <VirtualTour onNavigate={handleNavigate} />;
      case 'exhibitions': return <Exhibitions onNavigate={handleNavigate} />;
      case 'about': return <About onNavigate={handleNavigate} />;
      case 'contact': return <Contact onNavigate={handleNavigate} />;
      case 'privacy': return <Privacy onNavigate={handleNavigate} />;
      case 'dashboard': return <Dashboard />;
      case 'login': return <Login />;
      case 'logout': return <Logout onNavigate={handleNavigate} />;
      default: return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app">
      <Navbar onNavigate={setCurrentPage} />
      {renderPage()}
      <Footer onNavigate={setCurrentPage} />
      
      {/* Quick Navigation Panel for Demo */}
      <div className="demo-nav">
        <button onClick={() => handleNavigate('home')}>Home</button>
        <button onClick={() => handleNavigate('gallery')}>Gallery</button>
        <button onClick={() => handleNavigate('artwork')}>Artwork Detail</button>
        <button onClick={() => handleNavigate('tour')}>Virtual Tour</button>
        <button onClick={() => handleNavigate('exhibitions')}>Exhibitions</button>
        <button onClick={() => handleNavigate('dashboard')}>Dashboard</button>
        <button onClick={() => handleNavigate('login')}>Login</button>
        <button onClick={() => handleNavigate('logout')}>Logout</button>
      </div>
    </div>
  );
}

export default App;