
function agregarAlCarrito(nombre, precio) {
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito.push({nombre, precio});
  localStorage.setItem('carrito', JSON.stringify(carrito));
  alert(nombre + ' agregado al carrito');
}

function mostrarCarrito() {
  const cont = document.getElementById('lista-carrito');
  const totalEl = document.getElementById('total');
  if (!cont) return;
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  if (carrito.length === 0) {
    cont.innerHTML = '<h2>El carrito está vacío</h2>';
    totalEl.innerText = '';
    return;
  }
  cont.innerHTML = carrito.map((it, i) => `
    <div class="carrito-item">
      <div>
        <strong>${it.nombre}</strong><br><small>$${it.precio.toFixed(2)}</small>
      </div>
      <div>
        <button onclick="quitarDelCarrito(${i})">Quitar</button>
      </div>
    </div>
  `).join('');
  const total = carrito.reduce((s, it) => s + it.precio, 0).toFixed(2);
  totalEl.innerText = 'Total: $' + total;

  if (window.paypal) {
    // render PayPal button (re-create each time to ensure total is updated)
    document.getElementById('paypal-button-container').innerHTML = '';
    paypal.Buttons({
      createOrder: function(data, actions) {
        return actions.order.create({
          purchase_units: [{ amount: { value: total } }]
        });
      },
      onApprove: function(data, actions) {
        return actions.order.capture().then(function(details) {
          alert('Pago completado');
          localStorage.removeItem('carrito');
          location.reload();
        });
      }
    }).render('#paypal-button-container');
  }
}

function quitarDelCarrito(index) {
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito.splice(index, 1);
  localStorage.setItem('carrito', JSON.stringify(carrito));
  mostrarCarrito();
}

mostrarCarrito();
