import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaPhone, 
  FaWhatsapp, 
  FaMapMarkerAlt,
  FaAward,
  FaClock,
  FaUsers,
  FaTools,
  FaShieldAlt,
  FaChevronLeft,
  FaChevronRight,
  FaStar,
  FaQuoteLeft
} from 'react-icons/fa';
import ProductCard from '../../components/ProductCard/ProductCard';
import './Home.css';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Slides do banner principal
  const bannerSlides = [
    {
      id: 1,
      title: "Calhas Líder",
      subtitle: "Qualidade, Pontualidade e Inovação desde 1998",
      description: "Soluções completas em captação de águas pluviais com mais de 25 anos de experiência no mercado.",
      image: "/images/banner-1.jpg",
      cta: "Solicitar Orçamento",
      ctaLink: "/contato"
    },
    {
      id: 2,
      title: "Instalação Profissional",
      subtitle: "Equipe especializada e equipamentos modernos",
      description: "Garantimos instalações seguras e duradouras com nossa equipe certificada e experiente.",
      image: "/images/banner-2.jpg",
      cta: "Nossos Produtos",
      ctaLink: "/produtos"
    },
    {
      id: 3,
      title: "Produtos de Qualidade",
      subtitle: "As melhores marcas do mercado",
      description: "Trabalhamos apenas com fornecedores certificados e produtos com garantia de qualidade.",
      image: "/images/banner-3.jpg",
      cta: "Ver Produtos",
      ctaLink: "/produtos"
    }
  ];

  // Produtos em destaque
  const featuredProducts = [
    {
      id: 1,
      name: "Calha Galvanizada 125mm",
      category: "Calhas",
      image: "/images/calha-galvanizada.jpg",
      description: "Calha galvanizada de alta qualidade, resistente à corrosão",
      price: "45,90",
      rating: 5,
      features: ["Resistente à corrosão", "Fácil instalação", "Garantia de 5 anos"],
      isPopular: true
    },
    {
      id: 2,
      name: "Rufo Galvanizado 25cm",
      category: "Rufos",
      image: "/images/rufo-galvanizado.jpg",
      description: "Rufo galvanizado para proteção de muros e paredes",
      price: "28,50",
      rating: 5,
      features: ["Proteção superior", "Material galvanizado", "Diversos tamanhos"],
      isNew: true
    },
    {
      id: 3,
      name: "Pingadeira em Alumínio",
      category: "Pingadeiras",
      image: "/images/pingadeira-aluminio.jpg",
      description: "Pingadeira em alumínio para janelas e portas",
      price: "35,00",
      rating: 4,
      features: ["Material resistente", "Acabamento premium", "Fácil manutenção"]
    }
  ];

  // Estatísticas da empresa
  const stats = [
    {
      icon: FaClock,
      number: "25+",
      label: "Anos de Experiência",
      description: "No mercado desde 1998"
    },
    {
      icon: FaUsers,
      number: "5000+",
      label: "Clientes Atendidos",
      description: "Satisfeitos em toda região"
    },
    {
      icon: FaTools,
      number: "100%",
      label: "Garantia",
      description: "Em todos os produtos"
    },
    {
      icon: FaAward,
      number: "50+",
      label: "Projetos/Mês",
      description: "Executados com qualidade"
    }
  ];

  // Depoimentos de clientes
  const testimonials = [
    {
      id: 1,
      name: "Maria Silva",
      role: "Proprietária",
      image: "/images/cliente-1.jpg",
      rating: 5,
      text: "Excelente serviço! A equipe é muito profissional e o resultado ficou perfeito. Recomendo!"
    },
    {
      id: 2,
      name: "João Santos",
      role: "Síndico",
      image: "/images/cliente-2.jpg",
      rating: 5,
      text: "Já contratei várias vezes para o condomínio. Sempre pontuais e com preços justos."
    },
    {
      id: 3,
      name: "Ana Costa",
      role: "Arquiteta",
      image: "/images/cliente-3.jpg",
      rating: 5,
      text: "Parceiros de confiança em meus projetos. Qualidade garantida sempre!"
    }
  ];

  // Auto-play do carrossel
  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, bannerSlides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const whatsappNumber = "5511999999999";
  const whatsappMessage = "Olá! Gostaria de solicitar um orçamento para calhas.";

  return (
    <div className="home">
      {/* Banner Principal */}
      <section className="hero-section">
        <div className="hero-carousel">
          {bannerSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{
                backgroundImage: `url(${slide.image || '/images/hero-bg.jpg'})`
              }}
            >
              <div className="hero-overlay">
                <div className="container">
                  <div className="hero-content">
                    <div className="hero-text">
                      <h1 className="hero-title">{slide.title}</h1>
                      <h2 className="hero-subtitle">{slide.subtitle}</h2>
                      <p className="hero-description">{slide.description}</p>
                      <div className="hero-actions">
                        <Link to={slide.ctaLink} className="btn btn-primary btn-lg">
                          {slide.cta}
                        </Link>
                        <a
                          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-lg"
                        >
                          <FaWhatsapp />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Controles do carrossel */}
          <button className="hero-nav prev" onClick={goToPrevSlide}>
            <FaChevronLeft />
          </button>
          <button className="hero-nav next" onClick={goToNextSlide}>
            <FaChevronRight />
          </button>
          
          {/* Indicadores */}
          <div className="hero-indicators">
            {bannerSlides.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Estatísticas */}
      <section className="stats-section section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="stat-card">
                  <div className="stat-icon">
                    <IconComponent />
                  </div>
                  <div className="stat-content">
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                    <div className="stat-description">{stat.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Produtos em Destaque */}
      <section className="featured-products section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Produtos em Destaque</h2>
            <p>Confira alguns de nossos principais produtos</p>
          </div>
          
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product}
                onViewDetails={(product) => console.log('Ver detalhes:', product)}
              />
            ))}
          </div>
          
          <div className="section-cta text-center">
            <Link to="/produtos" className="btn btn-outline btn-lg">
              Ver Todos os Produtos
            </Link>
          </div>
        </div>
      </section>

      {/* Por que escolher a Calhas Líder */}
      <section className="why-choose section">
        <div className="container">
          <div className="grid grid-2">
            <div className="why-choose-content">
              <h2>Por que escolher a Calhas Líder?</h2>
              <div className="reasons-list">
                <div className="reason-item">
                  <div className="reason-icon">
                    <FaShieldAlt />
                  </div>
                  <div className="reason-content">
                    <h4>Garantia de Qualidade</h4>
                    <p>Produtos de primeira linha com garantia estendida e assistência técnica.</p>
                  </div>
                </div>
                
                <div className="reason-item">
                  <div className="reason-icon">
                    <FaClock />
                  </div>
                  <div className="reason-content">
                    <h4>Pontualidade</h4>
                    <p>Cumprimos rigorosamente os prazos acordados em todos os projetos.</p>
                  </div>
                </div>
                
                <div className="reason-item">
                  <div className="reason-icon">
                    <FaUsers />
                  </div>
                  <div className="reason-content">
                    <h4>Equipe Especializada</h4>
                    <p>Profissionais qualificados e experientes em instalações de calhas.</p>
                  </div>
                </div>
                
                <div className="reason-item">
                  <div className="reason-icon">
                    <FaAward />
                  </div>
                  <div className="reason-content">
                    <h4>25 Anos de Experiência</h4>
                    <p>Tradição e confiança construídas ao longo de mais de duas décadas.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="why-choose-image">
              <img src="/images/why-choose.jpg" alt="Por que escolher a Calhas Líder" />
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="testimonials-section section">
        <div className="container">
          <div className="section-header text-center">
            <h2>O que nossos clientes dizem</h2>
            <p>Depoimentos reais de quem confia na Calhas Líder</p>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-content">
                  <div className="quote-icon">
                    <FaQuoteLeft />
                  </div>
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, index) => (
                      <FaStar key={index} className="star filled" />
                    ))}
                  </div>
                </div>
                <div className="testimonial-author">
                  <div className="author-image">
                    <img src={testimonial.image || '/images/avatar-placeholder.jpg'} alt={testimonial.name} />
                  </div>
                  <div className="author-info">
                    <h5>{testimonial.name}</h5>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Localização */}
      <section className="location-section section">
        <div className="container">
          <div className="grid grid-2">
            <div className="location-content">
              <h2>Nossa Localização</h2>
              <div className="location-info">
                <div className="location-item">
                  <FaMapMarkerAlt className="location-icon" />
                  <div>
                    <h4>Endereço</h4>
                    <p>Rua Itacuruçá, 755<br />Campinas, SP</p>
                  </div>
                </div>
                
                <div className="location-item">
                  <FaPhone className="location-icon" />
                  <div>
                    <h4>Telefone</h4>
                    <p>(11) 4002-8922</p>
                  </div>
                </div>
                
                <div className="location-item">
                  <FaClock className="location-icon" />
                  <div>
                    <h4>Horário de Funcionamento</h4>
                    <p>Segunda à Sexta: 7:30 às 17:30</p>
                  </div>
                </div>
              </div>
              
              <div className="location-actions">
                <Link to="/contato" className="btn btn-primary">
                  Entre em Contato
                </Link>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <FaWhatsapp />
                  WhatsApp
                </a>
              </div>
            </div>
            
            <div className="location-image">
              <img src="/images/store-front.jpg" alt="Fachada da Calhas Líder" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="final-cta section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Pronto para começar seu projeto?</h2>
            <p>Entre em contato conosco e solicite seu orçamento gratuito</p>
            <div className="cta-actions">
              <Link to="/contato" className="btn btn-primary btn-lg">
                Solicitar Orçamento Gratuito
              </Link>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-lg"
              >
                <FaWhatsapp />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
