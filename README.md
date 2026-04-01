# Portfólio Semântico — Projeto Final

> Projeto final do curso **HTML Intermediário: Formulários, Semântica e Boas Práticas** na plataforma [DestinoDev](https://destinodev.com).

## Sobre o Projeto

Um portfólio profissional completo construído com HTML semântico, CSS moderno e JavaScript vanilla. Este projeto demonstra as melhores práticas de:

- **HTML Semântico**: uso correto de `<header>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` e elementos de formulário
- **Acessibilidade (WCAG 2.1)**: ARIA roles, labels, live regions, skip links e navegação por teclado
- **SEO**: metadados Open Graph, Schema.org (JSON-LD), meta description e canonical URL
- **Performance**: lazy loading de imagens, fontes com `font-display: swap`, scripts com `defer`
- **Formulários avançados**: validação HTML5 + JavaScript, feedback acessível com `aria-live`
- **Responsividade**: mobile-first com CSS Grid e Flexbox
- **Animações acessíveis**: `IntersectionObserver` com respeito ao `prefers-reduced-motion`

## Tecnologias Utilizadas

| Tecnologia | Versão |
|-----------|--------|
| HTML5 | Semântico |
| CSS3 | Custom Properties, Grid, Flexbox |
| JavaScript | ES2020+ (Vanilla) |
| Google Fonts | Montserrat + Open Sans |

## Estrutura do Projeto

```
portfolio/
├── index.html          # Estrutura HTML semântica completa
├── styles.css          # Estilos com CSS custom properties e responsividade
├── main.js             # JavaScript: menu mobile, animações, formulário
├── assets/
│   ├── images/
│   │   ├── foto-perfil.jpg        # Sua foto (400x400px recomendado)
│   │   ├── foto-perfil.webp       # Versão WebP para melhor performance
│   │   └── projetos/
│   │       ├── projeto-1.png      # Screenshots dos projetos (600x400px)
│   │       ├── projeto-2.png
│   │       └── projeto-3.png
│   └── curriculo.pdf              # Seu currículo para download
├── .gitignore
└── README.md
```

## Como Usar

### 1. Clone o repositório

```bash
git clone https://github.com/seuusuario/portfolio.git
cd portfolio
```

### 2. Personalize o conteúdo

Abra o `index.html` e substitua:

- `Seu Nome` → seu nome completo
- `voce@email.com` → seu e-mail
- `seuusuario` → seu usuário do GitHub
- `seuperfil` → seu perfil do LinkedIn
- `sua-cidade, UF` → sua localização
- As descrições dos projetos pelos seus projetos reais

### 3. Adicione suas imagens

Coloque em `assets/images/`:
- `foto-perfil.jpg` e `foto-perfil.webp` — sua foto profissional
- `projetos/projeto-1.png`, `projetos/projeto-2.png`, `projetos/projeto-3.png` — screenshots dos projetos

### 4. Visualize localmente

Abra o `index.html` diretamente no navegador, ou use um servidor local:

```bash
# Com Python
python3 -m http.server 3000

# Com Node.js (npx)
npx serve .

# Com VS Code
# Instale a extensão "Live Server" e clique em "Go Live"
```

Acesse: `http://localhost:3000`

## Deploy Gratuito

### GitHub Pages

```bash
# Crie um repositório com o nome: seuusuario.github.io
git init
git add .
git commit -m "feat: portfólio inicial"
git branch -M main
git remote add origin https://github.com/seuusuario/seuusuario.github.io.git
git push -u origin main
```

Ative em: **Settings → Pages → Deploy from branch: main**

Acesse em: `https://seuusuario.github.io`

### Vercel (alternativa)

```bash
npx vercel --prod
```

## Personalização Avançada

### Cores

Edite as variáveis CSS no início do `styles.css`:

```css
:root {
  --cor-primaria: #0070f3;     /* Cor principal (botões, links) */
  --cor-secundaria: #1a1a2e;   /* Cor dos títulos e rodapé */
}
```

### Integração de E-mail Real

O formulário atualmente simula o envio. Para integrar com um serviço real, substitua a simulação no `main.js` por uma das opções:

**Formspree** (gratuito):
```html
<form action="https://formspree.io/f/SEU_ID" method="POST">
```

**EmailJS** (gratuito até 200/mês):
```javascript
emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', form);
```

## Checklist de Personalização

- [ ] Nome e informações pessoais atualizados
- [ ] Foto profissional adicionada
- [ ] 3+ projetos com screenshots reais
- [ ] Links do GitHub e LinkedIn corretos
- [ ] E-mail de contato configurado
- [ ] Meta description personalizada
- [ ] Schema.org atualizado com seus dados
- [ ] Currículo PDF adicionado (opcional)
- [ ] Testado em mobile e desktop
- [ ] Lighthouse Score > 90 em todas as categorias

## Licença

MIT — sinta-se livre para usar, modificar e distribuir.

---

Criado como projeto final do curso **HTML Intermediário** na [DestinoDev](https://destinodev.com).
