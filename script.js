
    var products = [
      { id: 1, name: 'MacBook Pro 16"', category: 'Laptops', price: 2499, rating: 4.8, color: 'linear-gradient(135deg, #667eea, #764ba2)' },
      { id: 2, name: 'iPhone 15 Pro', category: 'Phones', price: 999, rating: 4.9, color: 'linear-gradient(135deg, #f093fb, #f5576c)' },
      { id: 3, name: 'Sony WH-1000XM5', category: 'Headphones', price: 399, rating: 4.7, color: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
      { id: 4, name: 'Dell XPS 15', category: 'Laptops', price: 1899, rating: 4.6, color: 'linear-gradient(135deg, #43e97b, #38f9d7)' },
      { id: 5, name: 'Samsung Galaxy S24', category: 'Phones', price: 899, rating: 4.7, color: 'linear-gradient(135deg, #fa709a, #fee140)' },
      { id: 6, name: 'Apple Watch Ultra 2', category: 'Watches', price: 799, rating: 4.8, color: 'linear-gradient(135deg, #30cfd0, #330867)' },
      { id: 7, name: 'Canon EOS R6', category: 'Cameras', price: 2499, rating: 4.9, color: 'linear-gradient(135deg, #a8edea, #fed6e3)' },
      { id: 8, name: 'AirPods Pro 2', category: 'Headphones', price: 249, rating: 4.8, color: 'linear-gradient(135deg, #ffecd2, #fcb69f)' },
      { id: 9, name: 'ThinkPad X1 Carbon', category: 'Laptops', price: 1599, rating: 4.5, color: 'linear-gradient(135deg, #ff9a9e, #fecfef)' },
      { id: 10, name: 'Google Pixel 8 Pro', category: 'Phones', price: 999, rating: 4.6, color: 'linear-gradient(135deg, #fbc2eb, #a6c1ee)' },
      { id: 11, name: 'Garmin Fenix 7', category: 'Watches', price: 699, rating: 4.7, color: 'linear-gradient(135deg, #fdcbf1, #e6dee9)' },
      { id: 12, name: 'Sony A7 IV', category: 'Cameras', price: 2498, rating: 4.9, color: 'linear-gradient(135deg, #a1c4fd, #c2e9fb)' }
    ];

    var allProducts = products;
    var cart = JSON.parse(localStorage.getItem('cart') || '[]');
    var currentFilter = 'all';
    var searchTerm = '';

    // RENDER PRODUCTS
    function renderProducts() {
      var grid = document.getElementById('products-grid');
      var filtered = allProducts;

      // Filter by category
      if (currentFilter !== 'all') {
        filtered = [];
        for (var i = 0; i < allProducts.length; i++) {
          if (allProducts[i].category === currentFilter) {
            filtered.push(allProducts[i]);
          }
        }
      }

      // Search filter
      if (searchTerm) {
        var searched = [];
        for (var i = 0; i < filtered.length; i++) {
          if (filtered[i].name.toLowerCase().indexOf(searchTerm.toLowerCase()) !== -1) {
            searched.push(filtered[i]);
          }
        }
        filtered = searched;
      }

      var html = '';
      for (var i = 0; i < filtered.length; i++) {
        var p = filtered[i];
        var stars = '';
        for (var j = 0; j < 5; j++) {
          stars += j < Math.floor(p.rating) ? '⭐' : '☆';
        }

        html += '<div class="product-card">' +
          '<div class="product-image" style="background:' + p.color + '"></div>' +
          '<div class="product-body">' +
            '<span class="product-category">' + p.category + '</span>' +
            '<div class="product-name">' + p.name + '</div>' +
            '<div class="product-rating">' +
              '<span class="stars">' + stars + '</span>' +
              '<span class="rating-text">' + p.rating + '</span>' +
            '</div>' +
            '<div class="product-footer">' +
              '<div class="product-price">$' + p.price + '</div>' +
              '<button class="add-to-cart-btn" onclick="addToCart(' + p.id + ')">Add to Cart</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }

      grid.innerHTML = html || '<div style="grid-column:1/-1;text-align:center;padding:60px;color:#9ca3af;">No products found</div>';
    }

    // FILTER
    function filterCategory(category) {
      currentFilter = category;
      renderProducts();

      var btns = document.querySelectorAll('.filter-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].className = 'filter-btn';
      }
      event.target.className = 'filter-btn active';
    }

    // SEARCH
    function searchProducts() {
      searchTerm = document.getElementById('search-input').value;
      renderProducts();
    }

    // ADD TO CART
    function addToCart(id) {
      var product = null;
      for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) {
          product = products[i];
          break;
        }
      }
      if (!product) return;

      var found = false;
      for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
          cart[i].quantity++;
          found = true;
          break;
        }
      }

      if (!found) {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          color: product.color,
          quantity: 1
        });
      }

      saveCart();
      updateCartBadge();
      renderCart();
    }

    // REMOVE FROM CART
    function removeFromCart(id) {
      var newCart = [];
      for (var i = 0; i < cart.length; i++) {
        if (cart[i].id !== id) {
          newCart.push(cart[i]);
        }
      }
      cart = newCart;
      saveCart();
      updateCartBadge();
      renderCart();
    }

    // UPDATE QUANTITY
    function updateQuantity(id, change) {
      for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
          cart[i].quantity += change;
          if (cart[i].quantity < 1) cart[i].quantity = 1;
          break;
        }
      }
      saveCart();
      updateCartBadge();
      renderCart();
    }

    // RENDER CART
    function renderCart() {
      var container = document.getElementById('cart-items');

      if (cart.length === 0) {
        container.innerHTML = '<div class="cart-empty"><div class="cart-empty-icon">🛒</div>Your cart is empty</div>';
        document.getElementById('total-amount').textContent = '$0';
        return;
      }

      var html = '';
      var total = 0;

      for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        var subtotal = item.price * item.quantity;
        total += subtotal;

        html += '<div class="cart-item">' +
          '<div class="cart-item-image" style="background:' + item.color + '"></div>' +
          '<div class="cart-item-details">' +
            '<div class="cart-item-name">' + item.name + '</div>' +
            '<div class="cart-item-price">$' + item.price + ' × ' + item.quantity + ' = $' + subtotal + '</div>' +
            '<div class="cart-item-controls">' +
              '<button class="qty-btn" onclick="updateQuantity(' + item.id + ', -1)">−</button>' +
              '<span class="qty-display">' + item.quantity + '</span>' +
              '<button class="qty-btn" onclick="updateQuantity(' + item.id + ', 1)">+</button>' +
              '<button class="remove-btn" onclick="removeFromCart(' + item.id + ')">Remove</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }

      container.innerHTML = html;
      document.getElementById('total-amount').textContent = '$' + total;
    }

    // UPDATE CART BADGE
    function updateCartBadge() {
      var count = 0;
      for (var i = 0; i < cart.length; i++) {
        count += cart[i].quantity;
      }
      document.getElementById('cart-badge').textContent = count;
    }

    // SAVE CART
    function saveCart() {
      localStorage.setItem('cart', JSON.stringify(cart));
    }

    // OPEN/CLOSE CART
    function openCart() {
      document.getElementById('cart-modal').className = 'cart-modal show';
      document.body.style.overflow = 'hidden';
    }

    function closeCart() {
      document.getElementById('cart-modal').className = 'cart-modal';
      document.body.style.overflow = '';
    }

    function closeCartBg(e) {
      if (e.target === document.getElementById('cart-modal')) {
        closeCart();
      }
    }

    // CHECKOUT
    function checkout() {
      if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
      }
      alert('Order placed successfully! 🎉\n\nTotal: ' + document.getElementById('total-amount').textContent + '\n\nThank you for shopping with TechStore!');
      cart = [];
      saveCart();
      updateCartBadge();
      renderCart();
      closeCart();
    }

    // INIT
    renderProducts();
    updateCartBadge();
    renderCart();