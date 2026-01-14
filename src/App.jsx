import { useState } from 'react';
import DepthBackground from './components/DepthBackground';
import IcebergCanvas from './components/IcebergCanvas';
import InfoModal from './components/InfoModal';
import HelpButton from './components/HelpButton';
import icebergData from './data/icebergData.json';
import './App.css';

/**
 * Main App Component
 * Iceberg Scrollytelling Visualization
 */
function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle item click - open modal with item details
  const handleItemClick = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  // Handle modal close
  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Delay clearing the item to allow exit animation
    setTimeout(() => setSelectedItem(null), 300);
  };

  return (
    <DepthBackground>
      <div className="app">
        {/* Header */}
        <header className="app__header">
          <h1 className="app__title">El Iceberg de Cuajimalpa</h1>
          <p className="app__subtitle">
            Lo que los cerros callan y la gente cuenta en susurros.
          </p>
        </header>

        {/* Main Iceberg Visualization */}
        <main className="app__main">
          <IcebergCanvas
            backgroundImage="/iceberg.svg"
            items={icebergData}
            onItemClick={handleItemClick}
          />
        </main>

        {/* Info Modal */}
        <InfoModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          item={selectedItem}
        />

        {/* Help Button */}
        <HelpButton />
      </div>
    </DepthBackground>
  );
}

export default App;
