import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';

// Importar estilos globais
import './assets/global.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<div className="page-placeholder"><div className="container"><h1>Página Sobre em Desenvolvimento</h1></div></div>} />
            <Route path="/produtos" element={<div className="page-placeholder"><div className="container"><h1>Página Produtos em Desenvolvimento</h1></div></div>} />
            <Route path="/contato" element={<div className="page-placeholder"><div className="container"><h1>Página Contato em Desenvolvimento</h1></div></div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
