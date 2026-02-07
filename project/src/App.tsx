import { useState } from 'react';
import Navigation from './components/Navigation';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Affiliations from './components/Affiliations';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import OurPeople from './components/OurPeople';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'about':
        return <About />;
      case 'services':
        return <Services />;
      case 'affiliations':
        return <Affiliations />;
      case 'faq':
        return <FAQ />;
      case 'contact':
        return <Contact />;
      case 'people':
        return <OurPeople />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
