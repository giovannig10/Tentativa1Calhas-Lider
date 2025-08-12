# Instruções para o GitHub Copilot - Calhas Líder

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Contexto do Projeto
Este é o site da **Calhas Líder**, uma empresa especializada em soluções para captação de águas pluviais, estabelecida em 1998. O projeto utiliza React com JSX e CSS moderno.

## Padrões de Desenvolvimento

### Tecnologias Utilizadas
- **React 18** com JSX
- **React Router DOM** para navegação
- **React Icons** para ícones
- **Framer Motion** para animações (quando necessário)
- **CSS Modules** e CSS personalizado

### Paleta de Cores
- **Azul Primário**: `#005b96` (var(--primary-blue))
- **Amarelo Destaque**: `#ffd700` (var(--accent-yellow))
- **Cinza Escuro**: `#333333` (var(--dark-gray))
- **Cinza Médio**: `#666666` (var(--medium-gray))
- **Cinza Claro**: `#cccccc` (var(--light-gray))
- **Branco Fundo**: `#ffffff` (var(--background-white))

### Tipografia
- **Títulos**: 'Montserrat', sans-serif (var(--font-heading))
- **Corpo**: 'Open Sans', sans-serif (var(--font-body))

### Convenções de Código

#### Estrutura de Componentes
```jsx
import React from 'react';
import './ComponentName.css';

const ComponentName = ({ prop1, prop2 }) => {
  // Estado e lógica aqui
  
  return (
    <div className="component-name">
      {/* JSX aqui */}
    </div>
  );
};

export default ComponentName;
```

#### Nomenclatura
- **Componentes**: PascalCase (ex: `ProductCard`, `ContactForm`)
- **Arquivos CSS**: ComponentName.css
- **Classes CSS**: kebab-case (ex: `.product-card`, `.hero-section`)
- **Variáveis CSS**: kebab-case com prefixo `--` (ex: `--primary-blue`)

#### Responsividade
Sempre implementar design responsivo com breakpoints:
- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px  
- **Mobile**: < 768px
- **Mobile Small**: < 480px

#### Acessibilidade
- Usar atributos `alt` em imagens
- Incluir `aria-label` em botões sem texto
- Manter contraste adequado de cores
- Implementar navegação por teclado

### Características Específicas da Empresa

#### Informações da Empresa
- **Nome**: Calhas Líder
- **Fundação**: 1998 (25+ anos de experiência)
- **Telefone**: (11) 4002-8922
- **WhatsApp**: +55 11 99999-9999 (placeholder - ajustar conforme necessário)
- **Endereço**: Rua das Calhas, 123, São Paulo, SP - CEP 01234-567
- **Slogan**: "Qualidade, Pontualidade e Inovação desde 1998"

#### Principais Produtos/Serviços
- Instalação de Calhas
- Rufos e Pingadeiras  
- Cobertura Metálica
- Manutenção e Reparo
- Consultoria Técnica

#### Tom de Comunicação
- Profissional e confiável
- Enfatizar experiência e tradição
- Destacar qualidade e pontualidade
- Linguagem acessível para o público geral

### Padrões de CSS

#### Variáveis CSS (já definidas em global.css)
Use sempre as variáveis CSS definidas para manter consistência:
```css
:root {
  --primary-blue: #005b96;
  --accent-yellow: #ffd700;
  --font-heading: 'Montserrat', sans-serif;
  --font-body: 'Open Sans', sans-serif;
  --transition-fast: 0.2s ease;
  --shadow-light: 0 2px 8px rgba(0, 0, 0, 0.1);
}
```

#### Classes Utilitárias
Usar classes utilitárias já definidas quando possível:
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-outline`
- `.container`, `.grid`, `.grid-2`, `.grid-3`
- `.text-center`, `.text-primary`, `.mb-2`, etc.

### Práticas de Desenvolvimento
1. **Componentes reutilizáveis**: Criar componentes modulares e reutilizáveis
2. **Props tipadas**: Usar PropTypes ou comentários para documentar props esperadas
3. **Estados locais**: Preferir useState para estados simples
4. **Performance**: Usar React.memo quando necessário, lazy loading para imagens
5. **SEO**: Incluir metatags apropriadas e texto alternativo

### Estrutura de Pastas
```
src/
├── components/          # Componentes reutilizáveis
│   ├── Header/
│   ├── Footer/
│   ├── ProductCard/
│   └── ContactForm/
├── pages/              # Páginas da aplicação
│   ├── Home/
│   ├── About/
│   ├── Products/
│   ├── Services/
│   └── Contact/
├── assets/             # Estilos globais, fonts, etc.
└── App.jsx             # Roteamento principal
```

## Diretrizes Específicas

### Para componentes novos:
- Seguir a estrutura de pastas existente
- Incluir arquivo CSS próprio
- Implementar responsividade mobile-first
- Adicionar estados de loading quando aplicável
- Incluir props para personalização

### Para páginas:
- Usar SEO-friendly structure (h1, h2, meta tags)
- Implementar breadcrumbs quando necessário
- Incluir CTAs apropriados (WhatsApp, Contato)
- Manter consistência visual com o design system

### Para estilos:
- Mobile-first approach
- Usar flexbox/grid para layouts
- Implementar hover states em elementos interativos
- Manter consistência com a paleta de cores
- Usar transições suaves (var(--transition-fast/medium/slow))

Lembre-se de sempre manter a identidade visual da marca e focar na experiência do usuário, especialmente em dispositivos móveis.
