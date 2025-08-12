import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaPhone, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Detectar scroll para adicionar efeito no header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fechar menu ao navegar
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { path: '/', label: 'Início' },
    { path: '/sobre', label: 'Sobre' },
    { path: '/produtos', label: 'Produtos' },
    { path: '/contato', label: 'Contato' }
  ];

  const whatsappNumber = "5511999999999"; // Substitua pelo número real
  const whatsappMessage = "Olá! Gostaria de conhecer os produtos da Calhas Líder.";

  return (
    <>
      {/* Header principal */}
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="header-content">
            {/* Logo e Contato */}
            <div className="logo-contact-section">
              <Link to="/" className="logo">
                <div className="logo-content">
                  <div className="logo-image">
                    <img 
                      src="/images/logo-telhas-e-calhas-lider-2.jpg" 
                      alt="Calhas Líder - Logo" 
                      className="logo-img"
                    />
                  </div>
                  <div className="logo-info">
                    <h3>Calhas Líder</h3>
                    <p>Desde 1998</p>
                  </div>
                </div>
              </Link>
              
              <div className="header-contact">
                <div className="contact-item">
                  <FaPhone className="contact-icon" />
                  <a href="tel:+551140028922" className="contact-link">
                    (11) 4002-8922
                  </a>
                </div>
              </div>
            </div>

            {/* Navegação Desktop */}
            <nav className="nav-desktop">
              <ul className="nav-list">
                {menuItems.map((item) => (
                  <li key={item.path}>
                    <Link 
                      to={item.path} 
                      className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* CTA Buttons */}
            <div className="header-cta">
              <a 
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <FaWhatsapp />
                WhatsApp
              </a>
              <Link to="/contato" className="btn btn-primary">
                Solicitar Orçamento
              </Link>
            </div>

            {/* Menu Mobile Toggle */}
            <button 
              className="mobile-toggle"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-content">
            <nav className="mobile-nav">
              <ul className="mobile-nav-list">
                {menuItems.map((item) => (
                  <li key={item.path}>
                    <Link 
                      to={item.path} 
                      className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mobile-cta">
              <Link to="/contato" className="btn btn-primary btn-full">
                Solicitar Orçamento
              </Link>
              <a 
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-full"
              >
                <FaWhatsapp />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
