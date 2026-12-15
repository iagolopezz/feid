let carrito = JSON.parse(localStorage.getItem('carritoFeid') || '[]');
const cantidad = document.getElementById('cantidad');

function actualizarCarrito() {
    cantidad.hidden = document.body.classList.contains("home") && carrito.length === 0;
    cantidad.textContent = carrito.length;
    localStorage.setItem('carritoFeid', JSON.stringify(carrito));
}

actualizarCarrito();

document.querySelectorAll('.add').forEach(boton => {
    boton.addEventListener('click', () => {
        carrito.push(boton.dataset.name);
        actualizarCarrito();
        boton.textContent = 'AÑADIDO ✓';
    });
});

document.getElementById('carrito').addEventListener('click', () => {
    if (!carrito.length) {
        return alert('El carrito está vacío');
    }

    if (confirm(carrito.join('\n') + '\n\n¿Vaciar carrito?')) {
        carrito = [];
        actualizarCarrito();
    }
});

document.querySelectorAll('[data-filter]').forEach(boton => {
    boton.addEventListener('click', () => {
        document.querySelectorAll('[data-category]').forEach(producto => {
            producto.hidden =
                boton.dataset.filter !== 'todos' &&
                producto.dataset.category !== boton.dataset.filter;
        });
    });
});

document.querySelectorAll('nav a').forEach(enlace => {
    if (enlace.getAttribute('href') === (location.pathname.split('/').pop() || 'index.html')) {
        enlace.classList.add('active');
    }
});
