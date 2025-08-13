// Shopping cart state
let cart = [];
let cartTotal = 0;

// DOM elements
const welcomeModal = document.getElementById('welcomeModal');
const mainContent = document.getElementById('mainContent');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const subtotalElement = document.getElementById('subtotal');
const shippingElement = document.getElementById('shipping');
const totalElement = document.getElementById('total');

// Product data (expanded from the original)
const products = [
    // Family Packs
    { name: 'FAMILY PACK 2', price: 29.99, description: '4 HAMBURGUESAS + 4 PAPAS + REFRESCO 1.5LT' },
    { name: 'FAMILY PACK 1', price: 16.99, description: '2 HAMBURGUESAS + 2 PAPAS + REFRESCO 1LT' },
    { name: 'FAMILY PACK 3', price: 19.99, description: '2 PIZZA MARGARITA GRANDE + REFRESCO 1.5LT' },

    // Combos
    { name: 'COMBO BASIC DUO', price: 9.00, description: '2 Hamburguesas basic de tu eleccion + refresco lata + papas fritas' },
    { name: 'COMBO BASIC SINGLE', price: 5.99, description: '1 Hamburguesas basic de tu eleccion + refresco lata + papas fritas' },
    { name: 'Combo 5 BASICS', price: 15.00, description: '5 Hamburguesas basic de su seleccion.' },

    // Basic Burgers
    { name: 'BASIC CAMARON', price: 3.50, description: '50g camaron crispy, queso cheddar y salsa base tartara.' },
    { name: 'BASIC CHEESE BURGER', price: 3.50, description: '70g de carne, queso cheddar y salsa BBQ de base.' },
    { name: 'BASIC CHICKEN BURGER', price: 3.50, description: '80g pollo crispy, queso cheddar y salsa base mayo especial.' },

    // Hamburguesas
    { name: 'Pollo Crispy', price: 12.99, description: '150gr Pollo Crispy, queso cheddar, tocineta y papas fritas.' },
    { name: 'Doble Bacon Cheese Burger', price: 14.99, description: '2 X 120gr carne, 2 X queso cheddar, tocineta y papas fritas.' },
    { name: 'Cheese Burger', price: 9.99, description: '120gr carne, queso cheddar y papas fritas.' },
    { name: 'Americana', price: 13.99, description: '120gr carne, queso cheddar, tocineta, cebolla caramelizada y papas fritas.' },
    { name: 'DMG', price: 13.99, description: '120gr carne, queso cheddar, cebolla empanizada, 2 dedos de mozzarella y papas fritas.' },
    { name: 'Langostino Crispy', price: 12.99, description: '120gr carne, 60gr langostinos crispy, queso mozzarella y papas fritas.' },
    { name: 'Ranchera', price: 17.99, description: '120gr carne, queso azul, cebolla caramelizada, champinones salteados y papas fritas.' },
    { name: 'Camaron Crispy NUEVA!', price: 12.99, description: '150gr camarones empanizados, queso cheddar, base de salsa tartara y papas fritas.' },

    // Pizzas
    { name: 'Pizza Grande', price: 11.25, description: 'Pizza grande 36x36, salsa, queso mozzarella' },
    { name: 'Pizza Mediana', price: 7.99, description: 'Pizza mediana 28x28, salsa, queso mozzarella' },
    { name: 'Pizza Pequeña', price: 4.25, description: 'Pizza pequeña 22x22, salsa, queso mozzarella' },

    // Ensaladas
    { name: 'Ensalada Cesar con pollo', price: 12.00, description: 'Ensalada cesar con proteína de elección, tocineta, queso parmesano, aderezo cesar y crotones.' },
    { name: 'Ensalada Cesar Langostino', price: 13.99, description: 'Ensalada cesar con langostinos, tocineta, queso parmesano, aderezo cesar y crotones.' },
    { name: 'Ensalada Cesar Camarones', price: 14.50, description: 'Ensalada cesar con camarones, tocineta, queso parmesano, aderezo cesar y crotones.' },
    { name: 'Ensalada Cesar', price: 6.99, description: 'Ensalada cesar, tocineta, queso parmesano, aderezo cesar y crotones.' },

    // Otros
    { name: 'Camarones Empanizados NUEVO!', price: 14.99, description: 'Deliciosos camarones empanizados y acompañados con papas fritas.' },
    { name: 'Tenders de Pollo', price: 7.99, description: 'Deliciosos tenders de pollos acompañados con papas fritas y salsa.' },
    { name: 'Chicken Quesadillas', price: 6.50, description: 'Rellenas de pollo, queso cheddar, queso mozzarella, pico de gallo y cebolla caramelizada.' },
    { name: 'Tenders de Pescado NUEVO!', price: 8.00, description: 'Deliciosos tenders de pescado acompañados con papas fritas y salsa.' },

    // Wraps
    { name: 'Wrap de pollo', price: 10.99, description: 'Wrap de 100gr milanesa empanizada, cebolla morada, lechuga y tomate.' },
    { name: 'Wrap de carne NUEVO!', price: 10.99, description: 'Wrap de 120gr de carne, pimentón con cebolla salteadas, base salsa champín y acompañado de papas fritas.' },
    { name: 'Wrap de pescado NUEVO!', price: 10.99, description: 'Wrap de 120gr pescado empanizado, lechuga, base tártara y acompañado de papas fritas.' },

    // Entradas
    { name: 'Alitas de pollo', price: 6.50, description: 'Deliciosas alitas empanizadas y bañadas en BBQ' },
    { name: 'Tequeños', price: 4.99, description: 'Tequeños rellenos de queso santa bárbara.' },
    { name: 'Dedos Mozzarella', price: 5.50, description: 'Dedos de mozzarella empanizados y acompañados con salsa.' },
    { name: 'Papas Bravas', price: 6.50, description: 'Papas fritas en cubos con topping de cheddar, cebollín y tocineta.' },
    { name: 'AMERICAN ONION RINGS', price: 7.99, description: 'Deliciosos aros de cebolla con topping de cheddar, tocineta y cebollín.' },
    { name: 'Plato Degustación', price: 20.99, description: '4 tequeños, 6 alitas, 4 dedos de mozzarella y 1 chicken quesadilla' },
    { name: 'Papas fritas clásicas', price: 2.50, description: 'Deliciosas papas fritas importadas acompañadas con la salsa de tu elección.' },

    // Postres
    { name: 'CheeseCake Brownie', price: 5.49, description: 'Delicioso cheesecake de brownie' },
    { name: 'CheeseCake Fresa', price: 5.49, description: 'Delicioso cheesecake de fresa' },
    { name: 'CheeseCake Oreo', price: 5.49, description: 'Delicioso cheesecake de oreo' },
    { name: 'Merengadas', price: 7.99, description: 'Deliciosas merengadas de diferentes sabores' },
    { name: 'Roll de canela', price: 2.99, description: 'Delicioso roll de canela con topping de buttercream y nutella.' },
    { name: 'Brownie', price: 5.50, description: 'Brownie casero delicioso' },
    { name: 'Galletas DMG', price: 1.00, description: 'Deliciosas galletas, chispas chocolate, Black&White, M&M' },
    { name: 'Nutella Cake', price: 7.50, description: '3 Pancakes, con topping de nutella, brownie y oreo.' },
    { name: 'Pizza Nutella', price: 18.00, description: 'Masa de pizza cubierta de nutella, flips, oreo, brownie y lluvia de colores.' },

    // Bebidas
    { name: 'Aguas', price: 1.00, description: 'Aguas de 500ml y 1.5lt' },
    { name: 'Bebidas 1.5lt', price: 3.00, description: 'Pepsi, Kolita, 7up, lipton' },
    { name: 'Bebidas 1LT', price: 2.50, description: 'Bebidas de 1 litro' },
    { name: 'Bebidas 2lt', price: 3.75, description: 'Pepsi, Kolita y 7up' },
    { name: 'Bebidas Calientes', price: 1.00, description: 'Cafés, Té.' },
    { name: 'Bebidas Pequeñas', price: 2.00, description: 'Pepsi, Kolita, 7up, lipton, yukery' },
    { name: 'Cervezas', price: 2.50, description: 'Cervezas importadas' },
    { name: 'Energizantes', price: 4.00, description: 'Redbull o Monster' }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    updateCartDisplay();
    loadProducts();
});

// Start order function
function startOrder() {
    welcomeModal.style.display = 'none';
    mainContent.style.display = 'block';

    // Smooth scroll to top
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Load additional products dynamically
function loadProducts() {
    // This function can be used to dynamically load more products
    // For now, we'll use the static HTML structure
}

// Add item to cart
function addToCart(productName, price) {
    const existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const product = products.find(p => p.name === productName) ||
                       { name: productName, price: price, description: '' };
        cart.push({
            name: productName,
            price: price,
            quantity: 1,
            description: product.description
        });
    }

    updateCartDisplay();
    showAddedToCartFeedback(productName);
}

// Remove item from cart
function removeFromCart(productName) {
    const itemIndex = cart.findIndex(item => item.name === productName);
    if (itemIndex > -1) {
        cart.splice(itemIndex, 1);
        updateCartDisplay();
    }
}

// Update item quantity
function updateQuantity(productName, change) {
    const item = cart.find(item => item.name === productName);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productName);
        } else {
            updateCartDisplay();
        }
    }
}

// Update cart display
function updateCartDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 0.00 : 0; // Example shipping cost
    const total = subtotal + shipping;

    // Update cart count
    cartCount.textContent = totalItems;

    // Update cart items
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">USD$ ${item.price.toFixed(2)} c/u</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
            </div>
            <div class="cart-item-total">
                USD$ ${(item.price * item.quantity).toFixed(2)}
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    // Update totals
    subtotalElement.textContent = `USD$ ${subtotal.toFixed(2)}`;
    shippingElement.textContent = `USD$ ${shipping.toFixed(2)}`;
    totalElement.textContent = `USD$ ${total.toFixed(2)}`;

    // Update order button state
    const orderButton = document.querySelector('.btn-order');
orderButton.disabled = false;
orderButton.textContent = 'Realizar Pedido';

cartTotal = total;
}


// Show form when click on "COMPRAR" button
document.getElementById('buyButton').addEventListener('click', function(e) {
    e.preventDefault(); // Evitar el comportamiento por defecto del enlace
    
    const formSection = document.getElementById('form');
    
    // Mostrar el formulario
    formSection.classList.add('show');
    
    // Deslizar hacia el formulario
    formSection.scrollIntoView({ behavior: 'smooth' });
  });





// Show feedback when item is added to cart
function showAddedToCartFeedback(productName) {
    // Create feedback element
    const feedback = document.createElement('div');
    feedback.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 10000;
        box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    feedback.textContent = `✓ ${productName} agregado al carrito`;

    document.body.appendChild(feedback);

    // Animate in
    setTimeout(() => {
        feedback.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        feedback.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(feedback);
        }, 300);
    }, 3000);
}

// Form validation
function validateForm() {
    const requiredFields = ['name', 'cedula', 'phone', 'orderType'];
    let isValid = true;

    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            field.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            field.style.borderColor = '#e0e0e0';
        }
    });

    return isValid;
}


// Place order function
function placeOrder() {
    if (cart.length === 0) {
        alert('Su carrito está vacío. Agregue productos antes de hacer el pedido.');
        return;
    }

    if (!validateForm()) {
        alert('Por favor complete todos los campos requeridos.');
        return;
    }

    // Recolecta datos del formulario
    const formData = {
        name: document.getElementById('name').value,
        cedula: document.getElementById('cedula').value,
        phone: document.getElementById('phone').value,
        orderType: document.getElementById('orderType').value,
        paymentMethod: document.getElementById('paymentMethod').value
    };


    

    // Genera el mensaje para WhatsApp
    const whatsappMessage = generateWhatsAppMessage(formData);

    // Abre WhatsApp en una nueva pestaña
    const whatsappUrl = `https://api.whatsapp.com/send?phone=+584123174003&text=${encodeURIComponent(whatsappMessage)}`;
window.open(whatsappUrl, '_blank');


    // Opcional: muestra mensaje de éxito
    showSuccessMessage();
}


// Generate WhatsApp message
function generateWhatsAppMessage(formData) {
    let message = `🍔 *NUEVO PEDIDO - HIGH FOOD LA GUAIRA* 🍔\n\n`;
    message += `👤 *Cliente:* ${formData.name}\n`;
    message += `🆔 *Cédula:* ${formData.cedula}\n`;
    message += `📱 *Teléfono:* ${formData.phone}\n`;
    message += `🚚 *Tipo de pedido:* ${formData.orderType}\n`;
    message += `💳 *Método de Pago:* ${formData.paymentMethod}\n\n`;

    message += `📋 *DETALLE DEL PEDIDO:*\n`;
    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name}\n`;
        message += `   Cantidad: ${item.quantity}\n`;
        message += `   Precio unitario: USD$ ${item.price.toFixed(2)}\n`;
        message += `   Subtotal: USD$ ${(item.price * item.quantity).toFixed(2)}\n\n`;
    });

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 0.00;
    const total = subtotal + shipping;

    message += `💰 *RESUMEN:*\n`;
    message += `Subtotal: USD$ ${subtotal.toFixed(2)}\n`;
    message += `Envío: USD$ ${shipping.toFixed(2)}\n`;
    message += `*TOTAL: USD$ ${total.toFixed(2)}*\n\n`;

    message += `⏰ Pedido realizado: ${new Date().toLocaleString('es-VE')}\n\n`;
    message += `¡Gracias por elegir High Food La Guaira! 🙏`;

    return message;
}

// Show success message
function showSuccessMessage() {
    const successModal = document.createElement('div');
    successModal.className = 'modal-overlay';
    successModal.innerHTML = `
        <div class="welcome-card">
            <div style="font-size: 48px; margin-bottom: 20px;">✅</div>
            <h1>¡Pedido Enviado!</h1>
            <p style="margin: 20px 0;">Su pedido ha sido enviado exitosamente a nuestro WhatsApp. Nos pondremos en contacto con usted para confirmar los detalles.</p>
            <button class="btn-start" onclick="resetOrder()">Hacer Nuevo Pedido</button>
        </div>
    `;

    document.body.appendChild(successModal);
}

// Reset order
function resetOrder() {
    cart = [];
    cartTotal = 0;
    updateCartDisplay();

    // Clear form
    document.getElementById('name').value = '';
    document.getElementById('cedula').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('orderType').value = '';

    // Remove success modal
    const successModal = document.querySelector('.modal-overlay:last-child');
    if (successModal) {
        document.body.removeChild(successModal);
    }

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href') && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Handle form input events
document.addEventListener('input', function(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') {
        e.target.style.borderColor = '#e0e0e0';
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Escape key to close modals
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal-overlay');
        modals.forEach(modal => {
            if (modal.style.display !== 'none') {
                modal.style.display = 'none';
                if (modal === welcomeModal) {
                    mainContent.style.display = 'block';
                }
            }
        });
    }
});

// Add loading states for buttons
function addLoadingState(button) {
    const originalText = button.textContent;
    button.textContent = 'Procesando...';
    button.disabled = true;

    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, 2000);
}

// Handle offline/online states
window.addEventListener('online', function() {
    console.log('Conexión restaurada');
});

window.addEventListener('offline', function() {
    console.log('Sin conexión a internet');
});

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if supported
if ('IntersectionObserver' in window) {
    document.addEventListener('DOMContentLoaded', lazyLoadImages);
}
