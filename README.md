# Site Calhas Líder

Site profissional para a Calhas Líder, empresa especializada em soluções completas para captação de águas pluviais, estabelecida desde 1998.

## 🏢 Sobre a Empresa

A Calhas Líder é uma empresa com mais de 25 anos de experiência no mercado, oferecendo:

- **Qualidade** - Produtos certificados e de primeira linha
- **Pontualidade** - Cumprimento rigoroso de prazos
- **Inovação** - Soluções modernas e eficientes

### Principais Serviços
- Instalação de Calhas
- Rufos e Pingadeiras
- Cobertura Metálica
- Manutenção e Reparo
- Consultoria Técnica

## 🚀 Tecnologias Utilizadas

- **React 18** - Biblioteca principal
- **React Router DOM** - Navegação entre páginas
- **React Icons** - Ícones diversos
- **Framer Motion** - Animações sutis
- **Vite** - Build tool e dev server
- **CSS3** - Estilização avançada com variáveis CSS

## 🎨 Design System

### Paleta de Cores
- **Azul Corporativo**: `#005b96` - Cor principal da marca
- **Amarelo Destaque**: `#ffd700` - Cor de realce e CTAs
- **Cinza Escuro**: `#333333` - Textos principais
- **Cinza Médio**: `#666666` - Textos secundários
- **Cinza Claro**: `#cccccc` - Bordas e divisores
- **Branco**: `#ffffff` - Fundos e textos sobre cores escuras

### Tipografia
- **Títulos**: 'Montserrat' - Fonte moderna e impactante
- **Corpo**: 'Open Sans' - Excelente legibilidade

## 📱 Funcionalidades

### Página Inicial (Home)
- ✅ Banner principal com carrossel
- ✅ Seção de estatísticas da empresa
- ✅ Produtos em destaque
- ✅ Motivos para escolher a empresa
- ✅ Depoimentos de clientes
- ✅ Informações de localização
- ✅ Call-to-actions para WhatsApp

### Componentes Principais
- ✅ **Header** - Navegação responsiva com menu mobile
- ✅ **Footer** - Informações completas e links sociais
- ✅ **ProductCard** - Cards de produtos com ações
- ⏳ **ContactForm** - Formulário de contato (em desenvolvimento)

### Páginas
- ✅ **Home** - Página inicial completa
- ⏳ **Sobre** - História e informações da empresa
- ⏳ **Produtos** - Catálogo de produtos
- ⏳ **Serviços** - Detalhes dos serviços oferecidos
- ⏳ **Contato** - Formulário e informações de contato

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone [url-do-repositorio]

# Navegue até a pasta do projeto
cd calhas-lider

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

### Scripts Disponíveis
```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Lint do código
npm run lint
```

## 📦 Estrutura do Projeto

```
calhas-lider/
├── public/                  # Arquivos estáticos
│   ├── images/              # Imagens do site
│   ├── favicon.ico          # Ícone do site
│   └── index.html           # HTML principal
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Header/          # Cabeçalho e navegação
│   │   ├── Footer/          # Rodapé
│   │   └── ProductCard/     # Card de produto
│   ├── pages/               # Páginas da aplicação
│   │   └── Home/            # Página inicial
│   ├── assets/              # Estilos globais
│   │   └── global.css       # CSS global com variáveis
│   ├── App.jsx              # Componente principal e roteamento
│   └── main.jsx             # Ponto de entrada da aplicação
├── .github/
│   └── copilot-instructions.md  # Instruções para o GitHub Copilot
├── package.json             # Dependências e scripts
└── README.md               # Este arquivo
```

## 📱 Responsividade

O site foi desenvolvido com abordagem **mobile-first** e é totalmente responsivo:

- **Desktop**: > 1024px - Layout completo com sidebar
- **Tablet**: 768px - 1024px - Layout adaptado
- **Mobile**: < 768px - Menu hambúrguer, layout em coluna
- **Mobile Small**: < 480px - Otimizado para telas pequenas

## 🔍 SEO e Performance

- ✅ Meta tags otimizadas
- ✅ Structured data (JSON-LD)
- ✅ Open Graph tags para redes sociais
- ✅ Imagens otimizadas com lazy loading
- ✅ CSS e JavaScript minificados
- ✅ Fontes otimizadas do Google Fonts

## 🎯 Próximos Passos

### Funcionalidades Pendentes
- [ ] Página Sobre completa
- [ ] Página Produtos com filtros
- [ ] Página Serviços detalhada
- [ ] Página Contato com formulário funcional
- [ ] Galeria de projetos
- [ ] Blog/Notícias
- [ ] Sistema de orçamento online

### Melhorias Técnicas
- [ ] Implementar React Query para cache
- [ ] Adicionar testes unitários
- [ ] Configurar PWA
- [ ] Implementar analytics
- [ ] Otimizar Core Web Vitals

## 📞 Informações de Contato

- **Telefone**: (11) 4002-8922
- **WhatsApp**: (11) 99999-9999
- **Endereço**: Rua das Calhas, 123, São Paulo, SP
- **Email**: contato@calhaslider.com.br

## 📄 Licença

Este projeto foi desenvolvido para uso exclusivo da Calhas Líder.

---

**Desenvolvido com ❤️ para a Calhas Líder**+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
