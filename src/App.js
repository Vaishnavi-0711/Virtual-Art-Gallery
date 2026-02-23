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
import ArtistDashboard from './pages/ArtistDashboard';
import CuratorDashboard from './pages/CuratorDashboard';
import Login from './pages/Login';
import Logout from './pages/Logout';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <Home onNavigate={setCurrentPage} />;
      case 'gallery': return <Gallery />;
      case 'artwork': return <ArtworkDetails />;
      case 'tour': return <VirtualTour />;
      case 'exhibitions': return <Exhibitions />;
      case 'about': return <About />;
      case 'contact': return <Contact />;
      case 'privacy': return <Privacy />;
      case 'artist': return <ArtistDashboard />;
      case 'curator': return <CuratorDashboard />;
      case 'login': return <Login />;
      case 'logout': return <Logout onNavigate={setCurrentPage} />;
      default: return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <Navbar onNavigate={setCurrentPage} />
      {renderPage()}
      <Footer onNavigate={setCurrentPage} />
      
      {/* Quick Navigation Panel for Demo */}
      <div className="demo-nav">
        <button onClick={() => setCurrentPage('home')}>Home</button>
        <button onClick={() => setCurrentPage('gallery')}>Gallery</button>
        <button onClick={() => setCurrentPage('artwork')}>Artwork Detail</button>
        <button onClick={() => setCurrentPage('tour')}>Virtual Tour</button>
        <button onClick={() => setCurrentPage('exhibitions')}>Exhibitions</button>
        <button onClick={() => setCurrentPage('artist')}>Artist Dashboard</button>
        <button onClick={() => setCurrentPage('curator')}>Curator Dashboard</button>
        <button onClick={() => setCurrentPage('login')}>Login</button>
        <button onClick={() => setCurrentPage('logout')}>Logout</button>
      </div>
    </div>
  );
}

export default App;