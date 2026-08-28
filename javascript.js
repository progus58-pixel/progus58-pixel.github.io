const NUMERO_WHATSAPP = "595986750584";

const productos = {
    empanadas: [
        { nombre: "Empanada de Carne", precio: 5000 },
        { nombre: "Empanada de Pollo", precio: 5000 },
        { nombre: "Empanada de Jamón y Queso", precio: 5000 }
        
    ],
    bebidas: [
        { nombre: "Gaseosa 500ml", precio: 7000 },
        { nombre: "Agua Mineral", precio: 5000 },
        { nombre: "Cerveza Lata", precio: '3x10000' },
        {nombre : "Gaseosa Personal", precio: 5000},
        {nombre: "Gaseosa 1L", precio: '15000'}
    ],
    picadas: [
        { nombre: "Picada Tradicional (2 personas)", precio: 45000 },
        { nombre: "Picada Mixta Especial", precio: 65000 }
    ],
    consultas: [
        { nombre: "Instagram", url: "https://www.instagram.com/emparricos?utm_source=ig_web_button_share_sheet&igsi=ZDNlZDc0MzIxNw==", red: "instagram" },
        { nombre: "TikTok", url: "https://www.tiktok.com/@emparricos.emparr?_r=1&_t=ZS-99GWk8s8xAS", red: "tiktok" },
        { nombre: "Facebook", url: "https://www.facebook.com/share/1EgchvYHiG/", red: "facebook" },
        { nombre: "Ubicación / Cómo llegar", url:"https://maps.app.goo.gl/3ExfMrUYgZdPsoYH6", red: "ubicacion" }
    ]
};
let carrito = [];

function abrirMenu(categoria) {
    const modal = document.getElementById('modal-productos');
    const titulo = document.getElementById('modal-titulo');
    const contenedor = document.getElementById('lista-productos');

    titulo.textContent = categoria.toUpperCase();
    contenedor.innerHTML = '';
    

    productos[categoria].forEach(prod => {
        const div = document.createElement('div');
        div.className = 'item-producto';
        if (categoria === 'consultas') {
            div.innerHTML = `
                <span>${prod.nombre}</span>
                <a href="${prod.url}" target="_blank" rel="noopener noreferrer" class="btn-agregar" style="text-decoration: none; display: inline-block; text-align: center;">Ir</a>
        `;
        } else {
            div.innerHTML = `
                <span>${prod.nombre} - ₲${prod.precio}</span>
                <button class="btn-agregar" onclick="agregarAlCarrito('${prod.nombre}', ${prod.precio})">Agregar</button>
        `; 
    }
        contenedor.appendChild(div);
    });

     if (categoria === 'consultas') {
        const contenedorImagen = document.createElement('div');
        contenedorImagen.className = 'imagen-consultas-container';
        
        contenedorImagen.innerHTML = `
            <img src="img/Ubicacion,png.png" alt="Ubicación del local" class="img-ubicacion">
        `;
        contenedor.appendChild(contenedorImagen);
    }
    modal.style.display = 'block';
}

function cerrarMenu() {
    document.getElementById('modal-productos').style.display = 'none';
}

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById('lista-carrito');
    const totalElemento = document.getElementById('total-precio');
    lista.innerHTML = '';
    let total = 0;

    carrito.forEach((prod, index) => {
        total += prod.precio;
        const li = document.createElement('li');
        li.textContent = `${prod.nombre} - ₲${prod.precio}`;
        lista.appendChild(li);
    });

    totalElemento.textContent = total;
}

function enviarWhatsApp() {
    if (carrito.length === 0) {
       mostrarAlertaVacío();
        return;
    }

    let mensaje = "¡Hola! Quisiera realizar el siguiente pedido:\n\n";
    let total = 0;

    carrito.forEach((item, i) => {
        mensaje += `${i + 1}. ${item.nombre} - ₲${item.precio}\n`;
        total += item.precio;
    });

    mensaje += `\n*Total a pagar:* ₲${total}`;

    // Codifica el texto para URL y abre WhatsApp
    const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}
function mostrarAlertaVacío() {
    const alerta = document.getElementById('alerta-personalizada');
    if (alerta) {
        alerta.classList.add('mostrar');
        
        // Se oculta automáticamente después de 3 segundos
        setTimeout(() => {
            alerta.classList.remove('mostrar');
        }, 3000);
    }
}