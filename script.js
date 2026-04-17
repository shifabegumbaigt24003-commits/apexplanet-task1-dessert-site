let cart = [];

function updateBadge() {
  const badge = document.getElementById('cartCount');
  badge.textContent = cart.length;
  badge.style.transform = 'scale(1.4)';
  setTimeout(() => badge.style.transform = 'scale(1)', 250);
}

function getTotal() {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

function renderCart() {
  const list     = document.getElementById('cartList');
  const empty    = document.getElementById('cartEmpty');
  const total    = document.getElementById('cartTotal');
  const totalAmt = document.getElementById('totalAmt');
  const clearBtn = document.getElementById('clearBtn');

  list.innerHTML = '';

  if (cart.length === 0) {
    empty.style.display  = 'block';
    total.style.display  = 'none';
    clearBtn.style.display = 'none';
    return;
  }

  empty.style.display  = 'none';
  total.style.display  = 'flex';
  clearBtn.style.display = 'inline-block';

  cart.forEach((item, i) => {
    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `
      <span class="item-name">🍰 ${item.name}</span>
      <span class="item-price">₹${item.price}</span>
      <button class="item-remove" onclick="removeItem(${i})">✕</button>`;
    list.appendChild(li);
  });

  totalAmt.textContent = '₹' + getTotal();
}

function addToCart(name, price) {
  cart.push({ name, price });
  renderCart();
  updateBadge();
  toast(`🛒 "${name}" added to cart!`);
}

function removeItem(i) {
  const name = cart[i].name;
  cart.splice(i, 1);
  renderCart();
  updateBadge();
  toast(`❌ "${name}" removed.`);
}

function clearCart() {
  cart = [];
  renderCart();
  updateBadge();
  toast('🗑️ Cart cleared!');
}

function placeOrder() {
  const name    = document.getElementById('custName').value.trim();
  const email   = document.getElementById('custEmail').value.trim();
  const phone   = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();

  if (!cart.length)      return alert('🛒 Your cart is empty! Add some treats first.');
  if (!name)             return alert('😊 Please enter your name.');
  if (!email.includes('@')) return alert('📧 Please enter a valid email.');
  if (!phone)            return alert('📞 Please enter your phone number.');
  if (!address)          return alert('📍 Please enter your delivery address.');

  const items = cart.map(i => `  • ${i.name} — ₹${i.price}`).join('\n');
  alert(`🎉 Order Placed!\n\nHi ${name}, your treats are on the way! 🍰\n\nOrder:\n${items}\n\nTotal: ₹${getTotal()}\nDelivering to: ${address}\nConfirmation sent to: ${email}`);

  clearCart();
  ['custName','custEmail','custPhone','custCity','custAddress','custNote']
    .forEach(id => document.getElementById(id).value = '');
}

function toast(msg) {
  document.getElementById('toast')?.remove();
  const t = document.createElement('div');
  t.id = 'toast';
  t.textContent = msg;
  Object.assign(t.style, {
    position:'fixed', bottom:'26px', left:'50%', transform:'translateX(-50%) translateY(16px)',
    background:'#3b1a08', color:'#fff', padding:'13px 26px', borderRadius:'50px',
    fontSize:'14px', fontFamily:"'Poppins',sans-serif", fontWeight:'500',
    boxShadow:'0 8px 24px rgba(0,0,0,.25)', zIndex:'9999', opacity:'0',
    transition:'all .35s ease', pointerEvents:'none', whiteSpace:'nowrap'
  });
  document.body.appendChild(t);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    t.style.opacity = '1';
    t.style.transform = 'translateX(-50%) translateY(0)';
  }));
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateX(-50%) translateY(16px)';
    setTimeout(() => t.remove(), 400);
  }, 3000);
}

document.addEventListener('DOMContentLoaded', renderCart);
