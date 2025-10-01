// Sample products data
const products = [
  {
    id: 1,
    title: 'Modern Sofa',
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=600&q=80',
    price: 21999
  },
  {
    id: 2,
    title: 'Wooden Armchair',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    price: 8499
  },
  {
    id: 3,
    title: 'Minimalist Dining Table',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80',
    price: 17999
  },
  {
    id: 4,
    title: 'Elegant Bed Frame',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80',
    price: 25999
  },
  {
    id: 5,
    title: 'Accent Chair',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80',
    price: 6999
  },
  {
    id: 6,
    title: 'Bookshelf',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=600&q=80',
    price: 4999
  },
  {
    id: 7,
    title: 'sofa',
    image:'https://images.unsplash.com/photo-1664711942326-2c3351e215e6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHNvZmF8ZW58MHx8MHx8fDA%3D',
    price: 4999
  },
  {
    id: 8,
    title: 'Chair',
    image:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fGNoYWlyfGVufDB8fDB8fHww',
    price: 3465
  },
  {
    id: 9,
    title: 'Table',
    image:'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fHRhYmxlfGVufDB8fDB8fHww',
    price: 8999
    },
    {
    id: 10,
    title: 'Bed',
    image:'https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fGJlZHxlbnwwfHwwfHx8MA%3D%3D',
    price: 15999
    }
];

const productsContainer = document.getElementById('products');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItemsList = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const checkoutBtn = document.getElementById('checkout-btn');

let cart = [];

// Render product cards
function renderProducts() {
  productsContainer.innerHTML = '';
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" />
      <div class="product-info">
        <div class="product-title">${product.title}</div>
        <div class="product-price">&#8377;${product.price}</div>
        <button class="add-cart-btn" data-id="${product.id}">Add to Cart</button>
      </div>
    `;
    productsContainer.appendChild(card);
  });
}

// Add to cart functionality
productsContainer.addEventListener('click', function(e) {
  if (e.target.classList.contains('add-cart-btn')) {
    const id = parseInt(e.target.dataset.id);
    addToCart(id);
  }
});

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const cartItem = cart.find(item => item.id === productId);
  if (cartItem) {
    cartItem.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
  showCart();
}

function updateCart() {
  cartItemsList.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const li = document.createElement('li');
    li.innerHTML = `
      ${item.title} x ${item.qty} - &#8377;${item.price * item.qty}
      <button class="remove-item" data-id="${item.id}">&minus;</button>
    `;
    cartItemsList.appendChild(li);
  });
  cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  cartTotal.innerHTML = total > 0 ? `Total: &#8377;${total}` : 'Cart is empty.';
}

// Remove item from cart
cartItemsList.addEventListener('click', function(e) {
  if (e.target.classList.contains('remove-item')) {
    const id = parseInt(e.target.dataset.id);
    removeFromCart(id);
  }
});

function removeFromCart(productId) {
  cart = cart.reduce((acc, item) => {
    if (item.id === productId) {
      if (item.qty > 1) acc.push({ ...item, qty: item.qty - 1 });
    } else {
      acc.push(item);
    }
    return acc;
  }, []);
  updateCart();
}

cartBtn.addEventListener('click', showCart);
closeCart.addEventListener('click', () => cartModal.style.display = 'none');

function showCart() {
  cartModal.style.display = 'block';
  updateCart();
}

window.onclick = function(event) {
  if (event.target === cartModal) {
    cartModal.style.display = 'none';
  }
};

// Checkout button
checkoutBtn.addEventListener('click', function() {
  if (cart.length === 0) return;
  alert('Thank you for your purchase!');
  cart = [];
  updateCart();
  cartModal.style.display = 'none';
});

// Initial load
renderProducts();
updateCart();
