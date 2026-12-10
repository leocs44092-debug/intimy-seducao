// Substitua pelo número completo com DDI e DDD, somente dígitos. Ex.: 5511999999999
const WHATSAPP_NUMBER = "[COLOQUE SEU NÚMERO COM DDD AQUI]";

// Troque os campos de exemplo pelos produtos reais. Não inclua preços ou tamanhos sem confirmação.
const products = [
  { category: "lingerie", name: "Nome da peça", description: "Adicione uma descrição breve da peça.", sizes: "Cadastre os tamanhos disponíveis", image: "images/lingerie-placeholder.svg", imageAlt: "Placeholder da foto da peça de lingerie" },
  { category: "biquinis", name: "Nome da peça", description: "Adicione uma descrição breve da peça.", sizes: "Cadastre os tamanhos disponíveis", image: "images/instagram-post-2.jpg", imageAlt: "Top de biquíni laranja com estampa floral publicado pela Intimy Sedução" },
  { category: "maios", name: "Nome da peça", description: "Adicione uma descrição breve da peça.", sizes: "Cadastre os tamanhos disponíveis", image: "images/maios-placeholder.svg", imageAlt: "Placeholder da foto da peça de maiô" },
  { category: "saidas", name: "Nome da peça", description: "Adicione uma descrição breve da peça.", sizes: "Cadastre os tamanhos disponíveis", image: "images/saidas-placeholder.svg", imageAlt: "Placeholder da foto da peça de saída de praia" }
];

const categoryNames = {
  lingerie: "Lingerie",
  biquinis: "Biquínis",
  maios: "Maiôs",
  saidas: "Saídas de praia"
};

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let activeFilter = "todos";

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeFilter === "todos" || product.category === activeFilter;
    const matchesSearch = `${product.name} ${product.description} ${categoryNames[product.category]}`
      .toLocaleLowerCase("pt-BR")
      .includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  if (visibleProducts.length === 0) {
    productGrid.innerHTML = '<div class="empty-state"><strong>Nenhuma peça encontrada</strong><p>Tente outro nome ou escolha uma categoria diferente.</p></div>';
    return;
  }

  productGrid.innerHTML = visibleProducts.map((product) => {
    const originalIndex = products.indexOf(product);
    return `
      <article class="product-card">
        <div class="product-image-wrap">
          <img src="${product.image}" alt="${product.imageAlt}" loading="lazy" width="600" height="750">
          <span class="placeholder-tag">ESPAÇO RESERVADO</span>
        </div>
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-sizes">${product.sizes}</div>
          <label class="visually-hidden" for="product-size-${originalIndex}">Seu tamanho para ${product.name}</label>
          <input class="product-size-input" id="product-size-${originalIndex}" type="text" placeholder="Informe o tamanho desejado" autocomplete="off">
          <button class="product-cta" type="button" data-product-index="${originalIndex}">Quero esse no WhatsApp <span aria-hidden="true">↗</span></button>
        </div>
      </article>`;
  }).join("");
}

function openWhatsApp(message) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (!number) {
    window.alert("Antes de usar o WhatsApp, substitua WHATSAPP_NUMBER em script.js pelo seu número com DDI e DDD, somente dígitos.");
    return;
  }
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderProducts();
  });
});

document.querySelectorAll("[data-collection-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    const target = filterButtons.find((button) => button.dataset.filter === link.dataset.collectionFilter);
    if (target) target.click();
  });
});

searchInput.addEventListener("input", renderProducts);

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product-index]");
  if (!button) return;

  const product = products[Number(button.dataset.productIndex)];
  const sizeInput = productGrid.querySelector(`#product-size-${button.dataset.productIndex}`);
  const size = sizeInput.value.trim();
  if (!size) {
    sizeInput.focus();
    sizeInput.setCustomValidity("Informe o tamanho desejado antes de continuar.");
    sizeInput.reportValidity();
    return;
  }
  sizeInput.setCustomValidity("");
  openWhatsApp(`Olá! Quero a peça ${product.name}, tamanho ${size}. Ainda está disponível?`);
});

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp(link.dataset.message);
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    primaryNav.classList.remove("is-open");
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

renderProducts();
