  const menuButton = document.getElementById('menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    menuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Filter buttons
    const filterContainer = document.getElementById('filter-container');
    filterContainer.addEventListener('click', (e) => {
      const clickedButton = e.target.closest('button');
      if (clickedButton) {
        document.querySelectorAll('#filter-container button').forEach(btn => {
          btn.classList.remove('bg-yellow-500', 'text-purple-900');
          btn.classList.add('bg-white/10', 'text-white');
        });
        clickedButton.classList.add('bg-yellow-500', 'text-purple-900');
        getProducts(clickedButton.dataset.filter);
      }
    });

    // Fetch products
    async function getProducts(filterType = 'new') {
      const container = document.getElementById("product-list");
      container.innerHTML = `
        <div class="col-span-full flex justify-center py-10">
          <div class="loading-spinner"></div>
        </div>
      `;

      let apiUrl = "";
      switch (filterType) {
        case 'new': apiUrl = "https://api.itbook.store/1.0/new"; break;
        case 'popular': apiUrl = "https://api.itbook.store/1.0/search/programming"; break;
        case 'top-rated': apiUrl = "https://api.itbook.store/1.0/search/top"; break;
        default: apiUrl = "https://api.itbook.store/1.0/new";
      }

      try {
        const res = await fetch(apiUrl);
        const data = await res.json();
        renderProducts(data.books);
      } catch (error) {
        container.innerHTML = `
          <div class="col-span-full text-center py-10">
            <i class="fas fa-exclamation-circle text-red-400 text-4xl mb-3"></i>
            <p class="text-red-200">Error loading books. Please try again later.</p>
          </div>
        `;
      }
    }

    // Render products
    function renderProducts(products) {
      const container = document.getElementById("product-list");
      container.innerHTML = "";
      if (!products || products.length === 0) {
        container.innerHTML = `
          <div class="col-span-full text-center py-10">
            <i class="fas fa-book-open text-gray-400 text-4xl mb-3"></i>
            <p class="text-gray-400">No books found. Try a different filter.</p>
          </div>
        `;
        return;
      }

      products.forEach(product => {
        const card = document.createElement("div");
        card.className = `
          book-card bg-white/5 backdrop-blur-md rounded-xl p-5 flex flex-col border border-purple-500/20
          hover:bg-white/10 transition-all duration-300
        `;
        card.innerHTML = `
          <div class="mb-4 flex justify-center">
            <img src="${product.image}" alt="${product.title}"
                 class="h-52 object-contain rounded-lg shadow-md transition-transform duration-300 group-hover:scale-105" />
          </div>
          <h3 class="text-lg font-semibold text-white line-clamp-2 mb-2 flex-grow">${product.title}</h3>
          <p class="text-sm text-purple-200 mb-3 line-clamp-1">${product.subtitle || ""}</p>
          <div class="flex items-center justify-between mb-4">
            <p class="text-xl font-bold text-yellow-400">${product.price}</p>
            <div class="flex text-yellow-300 text-sm">
              <i class="fas fa-star"></i>
              <i class="fas fa-star"></i>
              <i class="fas fa-star"></i>
              <i class="fas fa-star"></i>
              <i class="fas fa-star-half-alt"></i>
            </div>
          </div>
          <div class="flex gap-3">
            <button onclick='openModal(${JSON.stringify(product).replace(/'/g, "&#39;")})'
              class="flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold bg-purple-600 text-white shadow hover:bg-purple-500 transition flex items-center justify-center">
              <i class="fas fa-eye mr-2"></i>Details
            </button>
            <a href="${product.url}" target="_blank" class="flex-1">
              <button class="w-full py-2.5 px-4 rounded-lg text-sm font-semibold bg-yellow-500 text-purple-900 shadow hover:bg-yellow-400 transition flex items-center justify-center">
                <i class="fas fa-shopping-cart mr-2"></i>Buy
              </button>
            </a>
          </div>
        `;
        container.appendChild(card);
      });
    }


    // Modal functions
    function openModal(product) {
      document.getElementById("modal-image").src = product.image;
      document.getElementById("modal-title").textContent = product.title;
      document.getElementById("modal-subtitle").textContent = product.subtitle || "No subtitle available";
      document.getElementById("modal-description").textContent = "ISBN: " + (product.isbn13 || "N/A");
      document.getElementById("modal-price").textContent = product.price;
      document.getElementById("modal-url").href = product.url;
      document.getElementById("book-modal").classList.remove("hidden");
      document.body.style.overflow = 'hidden';
    }
    
    document.getElementById("close-modal").addEventListener("click", () => {
      document.getElementById("book-modal").classList.add("hidden");
      document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside
    document.getElementById("book-modal").addEventListener("click", (e) => {
      if (e.target.id === "book-modal") {
        document.getElementById("book-modal").classList.add("hidden");
        document.body.style.overflow = 'auto';
      }
    });

    // Init
    getProducts();