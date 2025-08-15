# MKT2 - Agência de Marketing Digital

Site estático moderno e responsivo em HTML/CSS/JS puro.

## Estrutura
- index.html (Home)
- about.html, services.html, projects.html, project-detail.html, contact.html
- assets/css/style.css, assets/js/main.js
- assets/img/ (adicione suas imagens)

## Como visualizar
Basta abrir `index.html` no navegador. Para melhor suporte a rotas relativas, use um servidor local:

- VS Code: Live Server
- Node: `npx serve .`

## Customização rápida
- Cores: edite variáveis em `assets/css/style.css` (seção :root)
- Logo: altere a marca em `.logo` nos headers/footers
- Imagens: substitua arquivos em `assets/img/`

## SEO e performance
- Metatags básicas e Open Graph adicionadas
- Imagens com `loading="lazy"`
- Conteúdo sem dependências externas pesadas

## Funcionalidades JS
- Menu mobile
- Animações ao rolar (IntersectionObserver)
- Contadores animados
- Contato via WhatsApp com validação, preview da mensagem e envio direto
