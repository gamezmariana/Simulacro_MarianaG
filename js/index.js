// Nav Mobil
let popupMenu = document.getElementById('headerMobil')

function openMenu() {
    popupMenu.classList.toggle('active')
}



// Productos
const shopSliderTrack = document.getElementById('shopSliderTrack')
const productsContent = document.getElementById('productGrid')

const products = [
    { image: 'media/arreglo_tulipanes-r.jpg', service: 'Arreglos', name: 'Tulipanes rosados', price: 37.19, description: 'Ramo de tulipanes frescos en tonos suaves rosados con matices rosas, de pétalos cerrados y elegantes. Su apariencia delicada y romántica los convierte en una opción ideal para decoración contemporánea, regalos especiales o celebraciones íntimas.' },
    { image: 'media/ramo_tulipanes-b.jpg', service: 'Ramos', name: 'Tulipanes blancos premium', price: 37.19, description: 'Ramo de tulipanes blancos de tallo largo, presentado en envoltura minimalista. Su estética limpia y sofisticada transmite pureza, serenidad y equilibrio, ideal para bodas civiles, aniversarios o regalos elegantes.' },
    { image: 'media/ramo_lisia.jpg', service: 'Ramos', name: 'Tulipanes blancos con flores silvestres', price: 54.83, description: 'Ramo floral natural y orgánico compuesto por tulipanes blancos, flores silvestres pequeñas y follaje verde. Su diseño suelto y etéreo aporta un estilo romántico y artesanal, ideal para decoración de bodas civiles, centros de mesa o espacios luminosos.' },
    { image: 'media/planta_phi.jpg', service: 'Plantas', name: 'Philodendron Florida Green Variegado', price: 42.04, description: 'Planta de interior de follaje decorativo y exótico, reconocida por sus hojas lobuladas en tonos verdes con matices variegados en amarillo claro. Su crecimiento vertical y forma escultural la convierten en una pieza ideal para dar protagonismo a espacios modernos y luminosos.' },
    { image: 'media/arreglo_tulipanes-d.jpg', service: 'Arreglos', name: 'Tulipanes rosado y durazno', price: 37.19, description: 'Ramo de tulipanes frescos en tonos suaves rosados con matices durazno, de pétalos cerrados y elegantes. Su apariencia delicada y romántica los convierte en una opción ideal para decoración contemporánea, regalos especiales o celebraciones íntimas.' },
    { image: 'media/planta_zam.jpg', service: 'Plantas', name: 'Zamioculca', price: 44.87, description: 'Planta de interior clásica y muy resistente, de hojas verdes oscuras, brillantes y estructuradas. Su porte elegante y vertical la convierte en una excelente opción para decorar espacios minimalistas, oficinas o rincones con poca luz natural.' },
    { image: 'media/arreglo_flor.jpg', service: 'Ramos', name: 'Flor Silvestre', price: 37.19, description: 'Ramo de tulipanes frescos en tonos suaves rosados con matices durazno, de pétalos cerrados y elegantes. Su apariencia delicada y romántica los convierte en una opción ideal para decoración contemporánea, regalos especiales o celebraciones íntimas.' },
    { image: 'media/planta_phired.jpg', service: 'Plantas', name: 'Philodendron Imperial Red', price: 54.32, description: 'Planta de interior elegante y sofisticada, caracterizada por sus hojas grandes y brillantes que presentan tonalidades verdes profundas con matices cobrizos y rojizos. Aporta calidez y un toque contemporáneo a cualquier ambiente.' },

]

function formatPrice(price) {
    return `${price.toFixed(2).replace('.', ',')} €`
}

function createProductCard(item) {
    const singleProduct = document.createElement('article')
    singleProduct.classList.add('shop-card')
    singleProduct.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <span class="shop-card__category h4">${item.service}</span>
        <h3>${item.name}</h3>
        <p class="shop-card__price"><strong>${formatPrice(item.price)}</strong> IVA INCL.</p>
    `
    return singleProduct
}

document.addEventListener("DOMContentLoaded", () => {
    if (!shopSliderTrack) return

    products.forEach((item) => {
        shopSliderTrack.appendChild(createProductCard(item))
    })

    const cards = Array.from(shopSliderTrack.children)
    let currentIndex = 0
    let autoplayId

    function getVisibleCards() {
        if (window.innerWidth <= 640) return 1
        if (window.innerWidth <= 991) return 2
        return 4
    }

    function updateSlider() {
        if (!cards.length) return

        const visibleCards = getVisibleCards()
        const maxIndex = Math.max(cards.length - visibleCards, 0)
        const cardWidth = cards[0].getBoundingClientRect().width
        const gap = parseFloat(window.getComputedStyle(shopSliderTrack).gap) || 0

        if (currentIndex > maxIndex) currentIndex = 0

        const moveX = currentIndex * (cardWidth + gap)
        shopSliderTrack.style.transform = `translateX(-${moveX}px)`
    }

    function startAutoplay() {
        stopAutoplay()
        autoplayId = window.setInterval(() => {
            const visibleCards = getVisibleCards()
            const maxIndex = Math.max(cards.length - visibleCards, 0)
            currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1
            updateSlider()
        }, 2800)
    }

    function stopAutoplay() {
        window.clearInterval(autoplayId)
    }

    shopSliderTrack.parentElement.addEventListener("mouseenter", stopAutoplay)
    shopSliderTrack.parentElement.addEventListener("mouseleave", startAutoplay)
    window.addEventListener("resize", updateSlider)

    updateSlider()
    startAutoplay()
})

products.forEach(item => {
    let singleProduct = document.createElement('div')
    singleProduct.classList.add('product__cards')
    singleProduct.innerHTML = `
        <img src="${item.image}">
        <h4>${item.service}</h4>
        <h3>${item.name}</h3>
        <span>${item.price}€ IVA incl.</span>
        <a href="#" title="${item.name}">Ver Producto</a>
        `

    productsContent.appendChild(singleProduct)
})

// Carrito

