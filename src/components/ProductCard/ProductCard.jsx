import React, { useState } from 'react';
import { FaEye, FaWhatsapp, FaStar } from 'react-icons/fa';
import './ProductCard.css';

const ProductCard = ({ 
  product, 
  onViewDetails, 
  showRating = true,
  showWhatsapp = true,
  className = '' 
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const {
    name,
    image,
    description,
    price,
    originalPrice,
    category,
    rating = 5,
    features = [],
    badge = null,
    isNew = false,
    isPopular = false
  } = product;

  const whatsappNumber = "5511999999999";
  const whatsappMessage = `Olá! Gostaria de mais informações sobre o produto: ${name}`;

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const handleWhatsappClick = (e) => {
    e.stopPropagation();
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
      '_blank'
    );
  };

  const handleViewDetails = (e) => {
    e.stopPropagation();
    if (onViewDetails) {
      onViewDetails(product);
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <FaStar
        key={index}
        className={`star ${index < rating ? 'filled' : ''}`}
      />
    ));
  };

  return (
    <div
      className={`product-card ${className}`}
      onClick={handleViewDetails}
    >
      {/* Badges */}
      {(badge || isNew || isPopular) && (
        <div className="product-badges">
          {isNew && <span className="badge badge-new">Novo</span>}
          {isPopular && <span className="badge badge-popular">Popular</span>}
          {badge && <span className={`badge badge-custom`}>{badge}</span>}
        </div>
      )}

      {/* Imagem do produto */}
      <div className="product-image-container">
        {!imageError ? (
          <>
            {!imageLoaded && (
              <div className="image-skeleton">
                <div className="skeleton-placeholder"></div>
              </div>
            )}
            <img
              src={image || '/images/placeholder-product.jpg'}
              alt={name}
              className={`product-image ${imageLoaded ? 'loaded' : ''}`}
              onLoad={handleImageLoad}
              onError={handleImageError}
              loading="lazy"
            />
          </>
        ) : (
          <div className="image-fallback">
            <div className="fallback-icon">
              <span>Sem imagem</span>
            </div>
          </div>
        )}
        
        {/* Overlay com ações */}
        <div className="product-overlay">
          <div className="product-actions">
            <button
              className="action-btn view-btn"
              onClick={handleViewDetails}
              aria-label="Ver detalhes"
            >
              <FaEye />
              <span>Ver Detalhes</span>
            </button>
            {showWhatsapp && (
              <button
                className="action-btn whatsapp-btn"
                onClick={handleWhatsappClick}
                aria-label="Falar no WhatsApp"
              >
                <FaWhatsapp />
                <span>WhatsApp</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Informações do produto */}
      <div className="product-info">
        {/* Categoria */}
        {category && (
          <span className="product-category">{category}</span>
        )}

        {/* Nome do produto */}
        <h3 className="product-name">{name}</h3>

        {/* Rating */}
        {showRating && rating && (
          <div className="product-rating">
            <div className="stars">
              {renderStars(rating)}
            </div>
            <span className="rating-text">({rating}/5)</span>
          </div>
        )}

        {/* Descrição */}
        {description && (
          <p className="product-description">{description}</p>
        )}

        {/* Features */}
        {features && features.length > 0 && (
          <ul className="product-features">
            {features.slice(0, 3).map((feature, index) => (
              <li key={index} className="feature-item">
                {feature}
              </li>
            ))}
            {features.length > 3 && (
              <li className="feature-more">
                +{features.length - 3} características
              </li>
            )}
          </ul>
        )}

        {/* Preço */}
        <div className="product-pricing">
          {originalPrice && originalPrice !== price && (
            <span className="original-price">R$ {originalPrice}</span>
          )}
          {price && (
            <span className="current-price">
              {price === 'Consultar' ? 'Consultar Preço' : `R$ ${price}`}
            </span>
          )}
        </div>

        {/* Botões de ação mobile */}
        <div className="mobile-actions">
          <button
            className="mobile-action-btn primary"
            onClick={handleViewDetails}
          >
            Ver Detalhes
          </button>
          {showWhatsapp && (
            <button
              className="mobile-action-btn whatsapp"
              onClick={handleWhatsappClick}
            >
              <FaWhatsapp />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
