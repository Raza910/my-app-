import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/textForm';
import About from './components/About';
import Alert from './components/Alert';
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BrowserRouter as Router } from 'react-router-dom';

function App() {
  const [mode, setMode] = useState('light'); // whether dark mode is enabled or not
  const [alert, setAlert] = useState(null);


  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1000);
  };
  const removeAll=()=>{
    document.body.remove('bg-danger');
    document.body.remove('bg-light');
    document.body.remove('bg-success');
    document.body.remove('bg-warning');
    document.body.remove('bg-dark');
  }

  const toggleMode = (cls) => {
    document.body.classList.add('bg-'+cls);
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark mode has been enabled", "success");
      document.title = 'My-app Dark mode';
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled", "success");
      document.title = 'My-app Light mode';
    }
  };

  return (
    <>
     <Router>
      <Navbar title="My First App" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />
     <div className="container">
          <Routes>
            <Route path="/about" element={<About />}>
            </Route>
            <Route path="/" element={<TextForm heading="Enter text to analyze"  mode={mode} showAlert={showAlert} />}>
            </Route>
          </Routes>
          
        </div>

     </Router>
    </>
  );
}

export default App;
