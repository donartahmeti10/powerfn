import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import MainPage from './components/MainPage/MainPage';
import SecondPage from './components/SecondPage/SecondPage';
import ThirdPage from './components/ThirdPage/ThirdPage';
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from 'react';

function App() {

    useEffect(() => {
    Aos.init({
      duration: 1500,
      once: true,
    });
  }, []);
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/product" element={<SecondPage />} />
                    <Route path="/aboutus" element={<ThirdPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;