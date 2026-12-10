const store = window.INTIMY;
const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const searchClear = document.querySelector("#search-clear");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const categorySlugs = {
  "Lingerie": "lingerie",
  "Biquínis": "biquinis",
  "Maiôs": "maios",
  "Saídas": "saidas"
};
let activeFilter = "todos";

function whatsappUrl(message) {
  const number = store.whatsappNumero.replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(number)) {
    throw new Error("Configure whatsappNumero em dados.js com DDI e DDD.");
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.href = whatsappUrl(link.dataset.message);
});

const instagramFeature = document.querySelector("#instagram-feature");
const instagramFeatureImage = instagramFeature.querySelector("img");
instagramFeature.href = store.instagramPost.url;
instagramFeatureImage.src = store.instagramPost.foto;
instagramFeatureImage.alt = store.instagramPost.alt;

function createProductCard(product, index) {
  const card = document.createElement("article");
  card.className = "product-card reveal";

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image-wrap";

  const image = document.createElement("img");
  image.src = product.foto;
  image.alt = product.alt;
  image.loading = index < 4 ? "eager" : "lazy";
  image.decoding = "async";
  image.width = 640;
  image.height = 640;
  image.addEventListener("error", () => {
    imageWrap.classList.add("image-unavailable");
    image.remove();
  }, { once: true });
  imageWrap.append(image);

  const info = document.createElement("div");
  info.className = "product-info";

  const name = document.createElement("h3");
  name.textContent = product.nome;

  const description = document.createElement("p");
  description.textContent = product.descricao;

  const consult = document.createElement("div");
  consult.className = "product-consult";
  const price = document.createElement("span");
  price.textContent = "Preço sob consulta";
  const sizes = document.createElement("span");
  sizes.textContent = "Tamanhos sob consulta";
  consult.append(price, sizes);

  const action = document.createElement("a");
  action.className = "product-cta";
  action.href = whatsappUrl(`Olá! Quero essa peça da Intimy Sedução: ${product.nome}. Qual é o preço e quais tamanhos estão disponíveis?`);
  action.target = "_blank";
  action.rel = "noopener noreferrer";
  action.append(document.createTextNode("Quero essa no WhatsApp "));
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  action.append(arrow);

  if (product.instagram) {
    const instagram = document.createElement("a");
    instagram.className = "product-post";
    instagram.href = product.instagram;
    instagram.target = "_blank";
    instagram.rel = "noopener noreferrer";
    instagram.textContent = "Ver publicação no Instagram";
    info.append(name, description, consult, action, instagram);
  } else {
    info.append(name, description, consult, action);
  }
  card.append(imageWrap, info);
  card.dataset.productIndex = String(index);
  return card;
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const visibleProducts = store.produtos.filter((product) => {
    const matchesCategory = activeFilter === "todos" || categorySlugs[product.categoria] === activeFilter;
    const matchesSearch = `${product.nome} ${product.descricao} ${product.categoria}`
      .toLocaleLowerCase("pt-BR")
      .includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  productGrid.replaceChildren();
  productGrid.classList.toggle("is-single", visibleProducts.length === 1);
  productGrid.classList.toggle("is-empty", visibleProducts.length === 0);

  if (!visibleProducts.length) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    const title = document.createElement("strong");
    title.textContent = "Nenhuma peça encontrada";
    const message = document.createElement("p");
    message.textContent = "Tente outro nome ou escolha uma categoria diferente.";
    emptyState.append(title, message);
    productGrid.append(emptyState);
    return;
  }

  visibleProducts.forEach((product) => {
    productGrid.append(createProductCard(product, store.produtos.indexOf(product)));
  });
  observeReveal(productGrid.querySelectorAll(".reveal"));
}

function renderFaq() {
  const questions = [
    { key: "comoDescobrirTamanho", question: "Como descubro o meu tamanho?" },
    { key: "trocas", question: "Como funcionam as trocas?" },
    { key: "prazoEntrega", question: "Qual é o prazo de entrega?" },
    { key: "pagamento", question: "Quais são as formas de pagamento?" }
  ];
  const fallbackAnswers = {
    comoDescobrirTamanho: "Para confirmar o tamanho indicado pela peça, envie sua dúvida no WhatsApp.",
    trocas: "Antes de finalizar, confirme no WhatsApp as condições de troca desta peça.",
    prazoEntrega: "Pergunte no WhatsApp qual é o prazo de entrega para sua região.",
    pagamento: "Pergunte no WhatsApp quais são as formas de pagamento disponíveis."
  };
  const faqList = document.querySelector("#faq-list");

  questions.forEach(({ key, question }) => {
    const item = document.createElement("details");
    item.className = "faq-item reveal";

    const summary = document.createElement("summary");
    summary.append(document.createTextNode(question));
    const indicator = document.createElement("span");
    indicator.setAttribute("aria-hidden", "true");
    indicator.textContent = "+";
    summary.append(indicator);

    const answer = document.createElement("p");
    if (store.faq[key].trim()) {
      answer.textContent = store.faq[key].trim();
    } else {
      const contact = document.createElement("a");
      contact.href = whatsappUrl("Olá! Gostaria de confirmar essa informação sobre a Intimy Sedução.");
      contact.target = "_blank";
      contact.rel = "noopener noreferrer";
      contact.textContent = fallbackAnswers[key];
      answer.append(contact);
    }

    item.append(summary, answer);
    faqList.append(item);
  });
}

function renderTestimonials() {
  const approved = store.depoimentos.filter((item) =>
    item.autorizado === true && item.texto && item.autoria
  );
  const section = document.querySelector("#depoimentos");
  const grid = document.querySelector("#testimonial-grid");

  if (!approved.length) return;

  approved.forEach((item) => {
    const quote = document.createElement("blockquote");
    quote.className = "testimonial-card reveal";
    const text = document.createElement("p");
    text.textContent = item.texto;
    const author = document.createElement("cite");
    author.textContent = item.autoria;
    quote.append(text, author);
    grid.append(quote);
  });
  section.hidden = false;
}

function observeReveal(elements = document.querySelectorAll(".reveal")) {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach((element) => observer.observe(element));
}

function setActiveFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  renderProducts();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setActiveFilter(button.dataset.filter));
});

document.querySelectorAll("[data-collection-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    setActiveFilter(link.dataset.collectionFilter);
  });
});

searchInput.addEventListener("input", () => {
  searchClear.hidden = searchInput.value.length === 0;
  renderProducts();
});

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchClear.hidden = true;
  renderProducts();
  searchInput.focus();
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  primaryNav.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 700) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const privacyDialog = document.querySelector("#privacy-dialog");
document.querySelector("[data-privacy-open]").addEventListener("click", (event) => {
  event.preventDefault();
  privacyDialog.showModal();
});
document.querySelector("[data-privacy-close]").addEventListener("click", () => privacyDialog.close());
privacyDialog.addEventListener("click", (event) => {
  if (event.target === privacyDialog) privacyDialog.close();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderFaq();
renderTestimonials();
observeReveal();
function updateAvailableCategories() {
  const categoryCounts = store.produtos.reduce((counts, product) => {
    const slug = categorySlugs[product.categoria];
    counts[slug] = (counts[slug] || 0) + 1;
    return counts;
  }, {});

  document.querySelectorAll("[data-filter], [data-collection-filter]").forEach((control) => {
    const filter = control.dataset.filter || control.dataset.collectionFilter;
    if (filter !== "todos") control.hidden = (categoryCounts[filter] || 0) === 0;
  });
}
updateAvailableCategories();
renderProducts();
