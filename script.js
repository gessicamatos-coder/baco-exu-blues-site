document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");
    const btn = form.querySelector("button");
    const successMessage = document.getElementById("success-message");
    const birthdayMessage = document.getElementById("birthday-message");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); 

        const nome = document.getElementById("nome").value.trim();
        const apelido = document.getElementById("apelido").value.trim();
        const data = document.getElementById("data").value;
        const email = document.getElementById("email").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        successMessage.style.display = "none";
        birthdayMessage.style.display = "none";

        if (!nome || !apelido || !data || !email || !telefone || !mensagem) {
            alert("Por favor, preencha todos os campos.");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alert("Por favor, digite um email válido.");
            return;
        }

        const hoje = new Date();
        const nascimento = new Date(data);
        const ehAniversario =
            hoje.getDate() === nascimento.getDate() &&
            hoje.getMonth() === nascimento.getMonth();

      
        btn.classList.add("botao-animado");
        setTimeout(() => btn.classList.remove("botao-animado"), 300);

        successMessage.style.display = "block";

        if (ehAniversario) {
            birthdayMessage.style.display = "block";
            iniciarConfetes();
        }

       
        form.reset();
    });
});

function iniciarConfetes() {
    const cores = ["#fdd835", "#f44336", "#4caf50", "#2196f3", "#ff9800"];
    const duration = 1500; 
    const end = Date.now() + duration;

    (function frame() {
        criarConfete(cores);
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
}

function criarConfete(cores) {
    const confete = document.createElement("div");
    confete.classList.add("confete");

    confete.style.left = Math.random() * 100 + "vw";
    confete.style.backgroundColor = cores[Math.floor(Math.random() * cores.length)];
    confete.style.animationDuration = (Math.random() * 1 + 1) + "s";

    document.body.appendChild(confete);

    confete.addEventListener("animationend", () => confete.remove());
}


let catalogData = null;

document.addEventListener("DOMContentLoaded", () => {
  loadCatalog();

  
  const categorySelect = document.getElementById("category-filter");
  const productList = document.getElementById("product-list");
  const calculateBtn = document.getElementById("calculate");

  categorySelect.addEventListener("change", handleCategoryChange);
  productList.addEventListener("click", handleProductListClick);
  calculateBtn.addEventListener("click", handleCalculate);

  setupLightboxClose();
});

function loadCatalog() {
  fetch("catalog.json")
    .then((response) => {
      if (!response.ok) throw new Error("Não consegui carregar o catalog.json");
      return response.json();
    })
    .then((data) => {
      catalogData = data;

      renderCategories(data.categories);
      renderProducts(data.products);
      populateProductSelect(data.products);
    })
    .catch((err) => {
      console.error("Erro ao carregar o catálogo:", err);
      showTotalMessage("Erro ao carregar o catálogo. Verifica o Live Server e o caminho do catalog.json.", true);
    });
}



function renderCategories(categories) {
  const select = document.getElementById("category-filter");

  
  while (select.options.length > 1) select.remove(1);

  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat.id;         
    option.textContent = cat.name; 
    select.appendChild(option);
  });
}

function renderProducts(products) {
  const list = document.getElementById("product-list");
  list.innerHTML = "";

  products.forEach((p) => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";

    
    col.innerHTML = `
      <div class="card h-100"
           style="background: rgba(0,0,0,0.25);
                  border: 1px solid rgba(167,115,79,0.4);
                  color: #d7b18b;">
        <img src="${escapeHtml(p.image)}"
             class="card-img-top"
             alt="${escapeHtml(p.name)}"
             style="border-bottom: 1px solid rgba(167,115,79,0.4);">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title"
              style="color:#a8734f; font-style: italic;">
            ${escapeHtml(p.name)}
          </h5>

          <p class="card-text"
             style="color:#c79b6a;">
            € ${formatPrice(p.price)}
          </p>

          <button class="btn btn-cta mt-auto"
                  data-action="details"
                  data-id="${escapeHtml(p.id)}">
            Ver detalhes
          </button>
        </div>
      </div>
    `;

    list.appendChild(col);
  });
}

function populateProductSelect(products) {
  const select = document.getElementById("product");
  select.innerHTML = "";

  
  const first = document.createElement("option");
  first.value = "";
  first.textContent = "Selecione um produto...";
  select.appendChild(first);

  products.forEach((p) => {
    const option = document.createElement("option");
    option.value = p.id;
    option.textContent = `${p.name} — € ${formatPrice(p.price)}`;
    select.appendChild(option);
  });
}



function handleCategoryChange(e) {
  if (!catalogData) return;

  const selected = e.target.value;

  const filtered = selected
    ? catalogData.products.filter((p) => p.category === selected)
    : catalogData.products;

  renderProducts(filtered);
}



function handleProductListClick(e) {
  const btn = e.target.closest('button[data-action="details"]');
  if (!btn) return;

  const productId = btn.getAttribute("data-id");
  openLightbox(productId);
}

function openLightbox(productId) {
  if (!catalogData) return;

  const product = catalogData.products.find((p) => String(p.id) === String(productId));
  if (!product) return;

  document.getElementById("lightbox-title").textContent = product.name;
  document.getElementById("lightbox-image").src = product.image;
  document.getElementById("lightbox-image").alt = product.name;
  document.getElementById("lightbox-description").textContent = product.description;
  document.getElementById("lightbox-price").textContent = `€ ${formatPrice(product.price)}`;

  const lightbox = document.getElementById("lightbox");
  lightbox.style.display = "block";
}

function setupLightboxClose() {
  const lightbox = document.getElementById("lightbox");
  const closeBtn = document.querySelector(".close-btn");

  
  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

 
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });

  
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      lightbox.style.display = "none";
    }
  });
}



function handleCalculate() {
  if (!catalogData) return;

  const productId = document.getElementById("product").value;
  const quantityRaw = document.getElementById("quantity").value;

  
  if (!productId) {
    showTotalMessage("Selecione um produto antes de calcular.", true);
    return;
  }

  
  const quantity = Number(quantityRaw);
  if (!Number.isFinite(quantity) || quantity <= 0) {
    showTotalMessage("A quantidade tem de ser um número positivo.", true);
    return;
  }

  const product = catalogData.products.find((p) => String(p.id) === String(productId));
  if (!product) {
    showTotalMessage("Produto inválido. Verifica o catalog.json.", true);
    return;
  }

  const price = Number(product.price);
  const total = price * quantity;

  showTotalMessage(`Valor Total: € ${total.toFixed(2)}`, false);
}

function showTotalMessage(msg, isError) {
  const box = document.getElementById("total-value");
  box.textContent = msg;
  box.style.color = isError ? "#ffb3b3" : "#d7b18b";
}



function formatPrice(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return String(value);
  return n.toFixed(2);
}


function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
