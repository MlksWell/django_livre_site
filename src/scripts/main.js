document.addEventListener("DOMContentLoaded", function () {
// Elementos das abas (personagens)
const tabButtons = document.querySelectorAll("[data-tab-button]");

// Elementos do FAQ (accordion)
const faqQuestions = document.querySelectorAll("[data-faq-question]");

// Hero section para o scroll do header
const heroSection = document.querySelector(".hero");
const heroHeight = heroSection ? heroSection.clientHeight : 500;

// Header para efeito de scroll
const header = document.querySelector(".header");

// ===== SISTEMA DE ABAS (PERSONAGENS) =====
if (tabButtons.length > 0) {
    for (let i = 0; i < tabButtons.length; i++) {
    tabButtons[i].addEventListener("click", function (button) {
        const targetTab = button.target.dataset.tabButton;
        const tab = document.querySelector(`[data-tab-id="${targetTab}"]`);

        // Esconde todas as abas
        hideAllTabs();

        // Remove classe ativa de todos os botões
        removeActiveTabButtons();

        // Mostra aba alvo e marca botão como ativo
        tab.classList.add("characters__list--is-active");
        button.target.classList.add("characters__tabs__button--is-active");
    });
    }
}

// ===== FAQ ACCORDION =====
if (faqQuestions.length > 0) {
    for (let i = 0; i < faqQuestions.length; i++) {
    faqQuestions[i].addEventListener("click", toggleAnswer);
    }
}

// ===== HEADER SCROLL EFFECT (REVISADO) =====
window.addEventListener("scroll", function () {
    const currentPosition = window.scrollY;

    if (!header) return; // Segurança se header não existir

    // Se estiver no topo (menos de 50px de scroll)
    if (currentPosition < 50) {
    // Header totalmente transparente
    header.classList.remove("header--not-at-top");
    header.classList.remove("header--is-hidden");
    }
    // Se estiver no meio da hero section
    else if (currentPosition < heroHeight - 100) {
    // Header transparente (sem fundo)
    header.classList.remove("header--not-at-top");
    header.classList.add("header--is-hidden");
    }
    // Se passou da hero section
    else {
    // Header com fundo escuro
    header.classList.add("header--not-at-top");
    header.classList.remove("header--is-hidden");
    }
});

// ===== BOTÃO "ASSISTIR TRAILER" =====
const trailerButton = document.querySelector(".button--trailer");
if (trailerButton) {
    trailerButton.addEventListener("click", function () {
    const trailerSection = document.getElementById("trailer");
    if (trailerSection) {
        trailerSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
        });
    }
    });
}

// ===== BOTÕES DE NAVEGAÇÃO DO HEADER =====
const headerButtons = document.querySelectorAll('.header a[href^="#"]');
headerButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
        targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
        });
    }
    });
});

// ===== FUNÇÕES AUXILIARES =====

function hideAllTabs() {
    const tabsContainer = document.querySelectorAll("[data-tab-id]");

    for (let i = 0; i < tabsContainer.length; i++) {
    tabsContainer[i].classList.remove("characters__list--is-active");
    }
}

function removeActiveTabButtons() {
    const buttons = document.querySelectorAll("[data-tab-button]");

    for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("characters__tabs__button--is-active");
    }
}

function toggleAnswer(element) {
    const parentElement = element.target.parentNode;
    parentElement.classList.toggle("faq__questions__item--is-open");
}

// ===== INICIALIZAÇÃO =====

// Garante que header começa transparente
if (header) {
    header.classList.remove("header--not-at-top");
    header.classList.remove("header--is-hidden");
}

// Ativa primeira aba por padrão (se existir)
const firstTabButton = document.querySelector("[data-tab-button]");
const firstTab = document.querySelector("[data-tab-id]");

if (
    firstTabButton &&
    firstTab &&
    !firstTabButton.classList.contains("characters__tabs__button--is-active")
) {
    firstTabButton.classList.add("characters__tabs__button--is-active");
    firstTab.classList.add("characters__list--is-active");
}

console.log("✅ Django Livre - JavaScript carregado com sucesso!");
});
