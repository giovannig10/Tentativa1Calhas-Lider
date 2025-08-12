import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaPhone, 
  FaWhatsapp, 
  FaMapMarkerAlt, 
  FaEnvelope, 
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn 
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = "5511999999999";
  const whatsappMessage = "Olá! Gostaria de mais informações sobre os produtos da Calhas Líder.";

  const quickLinks = [
    { path: '/', label: 'Início' },
    { path: '/sobre', label: 'Sobre' },
    { path: '/produtos', label: 'Produtos' },
    { path: '/contato', label: 'Contato' }
  ];

  const products = [
    'Calhas Galvanizadas',
    'Calhas de Alumínio',
    'Rufos e Pingadeiras',
    'Cobertura Metálica',
    'Acessórios para Calhas'
  ];

  const socialLinks = [
    { icon: FaFacebookF, href: '#', label: 'Facebook' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="footer">
      {/* Seção principal do footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            {/* Informações da empresa */}
            <div className="footer-section">
              <div className="footer-logo">
                <div className="logo-content">
                  <div className="logo-icon">
                    <span className="logo-text">CL</span>
                  </div>
                  <div className="logo-info">
                    <h3>Calhas Líder</h3>
                    <p>Desde 1998</p>
                  </div>
                </div>
              </div>
              <p className="footer-description">
                Há mais de 25 anos no mercado, a Calhas Líder é referência em 
                soluções completas para captação de águas pluviais, oferecendo 
                qualidade, pontualidade e inovação em cada projeto.
              </p>
              <div className="social-links">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label={social.label}
                    >
                      <IconComponent />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Links rápidos */}
            <div className="footer-section">
              <h4 className="footer-title">Links Rápidos</h4>
              <ul className="footer-links">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Produtos */}
            <div className="footer-section">
              <h4 className="footer-title">Nossos Produtos</h4>
              <ul className="footer-links">
                {products.map((product, index) => (
                  <li key={index}>
                    <span className="footer-link">{product}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contato */}
            <div className="footer-section">
              <h4 className="footer-title">Contato</h4>
              <div className="contact-info">
                <div className="contact-item">
                  <FaMapMarkerAlt className="contact-icon" />
                  <div>
                    <p>Rua Itacuruçá, 755</p>
                    <p>Campinas, SP</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <FaPhone className="contact-icon" />
                  <div>
                    <p>(11) 4002-8922</p>
                    <p>(11) 99999-9999</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <div>
                    <p>contato@calhaslider.com.br</p>
                    <p>orcamento@calhaslider.com.br</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <FaClock className="contact-icon" />
                  <div>
                    <p>Seg à Sex: 7:30 às 17:30</p>
                  </div>
                </div>
              </div>

              {/* Botão WhatsApp */}
              <a 
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-footer-btn"
              >
                <FaWhatsapp />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Rodapé inferior */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>
                © {currentYear} Calhas Líder. Todos os direitos reservados.
              </p>
            </div>
            <div className="footer-bottom-links">
              <a href="#" className="footer-bottom-link">Política de Privacidade</a>
              <span className="separator">|</span>
              <a href="#" className="footer-bottom-link">Termos de Uso</a>
            </div>
          </div>
        </div>
      </div>

      {/* Selo de qualidade */}
      <div className="quality-seal">
        <div className="seal-content">
          <div className="seal-icon">
            <span>25+</span>
          </div>
          <div className="seal-text">
            <p>Anos de</p>
            <p><strong>Experiência</strong></p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
