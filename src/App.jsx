import { useEffect, useState } from 'react';
import Home from './pages/Home.jsx';
import LoaderPage from './pages/LoaderPage.jsx';
import './App.css';

const LOADER_DURATION = 1100;

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), LOADER_DURATION);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="app">
      {isLoading ? <LoaderPage /> : <Home />}
    </div>
  );
}

export default App;
