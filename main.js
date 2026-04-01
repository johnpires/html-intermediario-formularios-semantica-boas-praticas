/**
 * PORTFÓLIO SEMÂNTICO — JavaScript Principal
 * Curso: HTML Intermediário — DestinoDev
 *
 * Funcionalidades:
 * - Navegação mobile (menu hamburger)
 * - Link ativo na navegação conforme scroll
 * - Animações ao entrar na viewport (Intersection Observer)
 * - Validação do formulário de contato
 * - Contador de caracteres da textarea
 * - Ano automático no rodapé
 */

// ===== ANO ATUAL NO RODAPÉ =====
const anoAtualEl = document.getElementById('ano-atual');
if (anoAtualEl) {
  anoAtualEl.textContent = new Date().getFullYear();
}

// ===== MENU MOBILE =====
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const expandido = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expandido));
    navMenu.classList.toggle('aberto');
  });

  // Fechar menu ao clicar em um link
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('aberto');
    });
  });

  // Fechar menu ao clicar fora dele
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('aberto');
    }
  });
}

// ===== LINK ATIVO NA NAVEGAÇÃO (SCROLL SPY) =====
const secoes = document.querySelectorAll('section[id]');
const linksNav = document.querySelectorAll('.nav-link');

if (secoes.length && linksNav.length) {
  const observadorNav = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        linksNav.forEach(link => {
          const href = link.getAttribute('href');
          if (href === '#' + entry.target.id) {
            link.classList.add('ativo');
            link.setAttribute('aria-current', 'page');
          } else {
            link.classList.remove('ativo');
            link.removeAttribute('aria-current');
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-80px 0px -50% 0px'
  });

  secoes.forEach(secao => observadorNav.observe(secao));
}

// ===== ANIMAÇÕES AO ENTRAR NA VIEWPORT =====
const elementosAnimados = document.querySelectorAll('.animate-on-scroll');

if (elementosAnimados.length) {
  const observadorAnimacao = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Atraso escalonado para grupos de elementos
        setTimeout(() => {
          entry.target.classList.add('visivel');
        }, index * 100);
        observadorAnimacao.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  elementosAnimados.forEach(el => observadorAnimacao.observe(el));
}

// ===== FORMULÁRIO DE CONTATO =====
const form = document.getElementById('form-contato');
const textareaMensagem = document.getElementById('mensagem');
const contadorMensagem = document.getElementById('mensagem-contador');

// Contador de caracteres
if (textareaMensagem && contadorMensagem) {
  textareaMensagem.addEventListener('input', () => {
    const atual = textareaMensagem.value.length;
    const max = textareaMensagem.getAttribute('maxlength') || 500;
    contadorMensagem.textContent = `${atual}/${max} caracteres`;

    // Alerta visual quando próximo do limite
    if (atual >= max * 0.9) {
      contadorMensagem.style.color = '#dc2626';
    } else {
      contadorMensagem.style.color = '';
    }
  });
}

// Funções de validação
function mostrarErro(campoId, mensagem) {
  const erroEl = document.getElementById(campoId + '-erro');
  const campoEl = document.getElementById(campoId);
  if (erroEl) erroEl.textContent = mensagem;
  if (campoEl) campoEl.classList.add('campo-erro-ativo');
}

function limparErro(campoId) {
  const erroEl = document.getElementById(campoId + '-erro');
  const campoEl = document.getElementById(campoId);
  if (erroEl) erroEl.textContent = '';
  if (campoEl) campoEl.classList.remove('campo-erro-ativo');
}

function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Submit do formulário
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    let valido = true;
    const formStatus = document.getElementById('form-status');
    const btnSubmit = form.querySelector('.btn-submit');

    // Limpar status anterior
    if (formStatus) {
      formStatus.className = 'form-status';
      formStatus.textContent = '';
    }

    // Validar nome
    const nomeEl = document.getElementById('nome');
    if (!nomeEl || nomeEl.value.trim().length < 2) {
      mostrarErro('nome', 'Por favor, insira seu nome completo (mínimo 2 caracteres).');
      valido = false;
    } else {
      limparErro('nome');
    }

    // Validar email
    const emailEl = document.getElementById('email');
    if (!emailEl || !validarEmail(emailEl.value)) {
      mostrarErro('email', 'Por favor, insira um endereço de e-mail válido.');
      valido = false;
    } else {
      limparErro('email');
    }

    // Validar mensagem
    const mensagemEl = document.getElementById('mensagem');
    if (!mensagemEl || mensagemEl.value.trim().length < 10) {
      mostrarErro('mensagem', 'Sua mensagem precisa ter pelo menos 10 caracteres.');
      valido = false;
    } else {
      limparErro('mensagem');
    }

    if (!valido) return;

    // Simular envio (substitua por integração real: EmailJS, Formspree, etc.)
    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.textContent = 'Enviando...';
    }

    try {
      // Simulação de delay de API
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Sucesso
      if (formStatus) {
        formStatus.className = 'form-status sucesso';
        formStatus.textContent = '✓ Mensagem enviada com sucesso! Em breve entrarei em contato.';
      }

      form.reset();
      if (contadorMensagem) contadorMensagem.textContent = '0/500 caracteres';

      // Foco no status para leitores de tela
      if (formStatus) formStatus.focus();

    } catch {
      if (formStatus) {
        formStatus.className = 'form-status erro';
        formStatus.textContent = '✗ Ocorreu um erro ao enviar a mensagem. Tente novamente ou entre em contato por e-mail.';
      }
    } finally {
      if (btnSubmit) {
        btnSubmit.disabled = false;
        btnSubmit.textContent = 'Enviar Mensagem';
      }
    }
  });
}

// ===== HEADER: SOMBRA AO ROLAR =====
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      siteHeader.style.boxShadow = '0 4px 30px rgba(0,0,0,0.15)';
    } else {
      siteHeader.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    }
  }, { passive: true });
}
