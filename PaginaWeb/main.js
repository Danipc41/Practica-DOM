const products = [
    {
        name: 'HP Essentials 255 G8 AMD',
        price: 289,
        stars: 4,
        reviews: 250,
        seller: 'PcComponentes',
        image: 'https://mx-media.hptiendaenlinea.com/catalog/product/cache/b3b166914d87ce343d4dc5ec5117b502/7/J/7J059AA-1_T1687967240.png',
        category: 'Portátiles'
    },
    {
        name: 'Apple MacBook Air 13" M1',
        price: 999,
        stars: 5,
        reviews: 432,
        seller: 'Apple Store',
        image: 'https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111883_macbookair.png',
        category: 'Portátiles'
    },
    {
        name: 'Samsung Odyssey G5',
        price: 279,
        stars: 4,
        reviews: 187,
        seller: 'Samsung',
        image: 'https://images.samsung.com/is/image/samsung/p6pim/es/ls32cg552euxen/gallery/es-odyssey-g5-g55c-526413-526413-ls32cg552euxen-543953045?$684_547_PNG$',
        category: 'Periféricos'
    },
    {
        name: 'Logitech G Pro X Superlight',
        price: 129,
        stars: 5,
        reviews: 321,
        seller: 'Logitech',
        image: 'https://resource.logitech.com/content/dam/gaming/en/products/pro-x-superlight/pro-x-superlight-black-gallery-6.png',
        category: 'Periféricos'
    },
    {
        name: 'AMD Ryzen 7 5800X',
        price: 329,
        stars: 5,
        reviews: 456,
        seller: 'AMD',
        image: 'https://img4.dhresource.com/webp/m/0x0/f3/albu/km/l/10/09c88dbe-bb87-40a1-ad1d-d1e824f1d88f.png',
        category: 'Componentes'
    },
    {
        name: 'NVIDIA GeForce RTX 3070',
        price: 599,
        stars: 5,
        reviews: 789,
        seller: 'MSI',
        image: 'https://asset.msi.com/resize/image/global/product/product_8_20200902103233_5f4f0441b6450.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png',
        category: 'Componentes'
    },
    {
        name: 'Corsair K95 RGB Platinum',
        price: 199,
        stars: 4,
        reviews: 215,
        seller: 'CorSair',
        image: 'https://assets.corsair.com/image/upload/c_pad,q_auto,h_1024,w_1024,f_auto/products/Gaming-Keyboards/CH-9127114-NA/Gallery/K95_GUNMETAL_001.webp',
        category: 'Periféricos'
    },
    {
        name: 'WD Black SN850 1TB NVMe',
        price: 159,
        stars: 4,
        reviews: 198,
        seller: 'Amazon',
        image: 'https://shop.sandisk.com/content/dam/store/en-us/assets/products/internal-storage/wd-black-sn850-nvme-ssd/gallery/wd-black-sn850-nvme-ssd-heatsink-overhead.png.thumb.1280.1280.png',
        category: 'Componentes'
    }
];

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '★';
        } else {
            stars += '☆';
        }
    }
    return stars;
}

function renderProducts(productsArray) {
    const productsContainer = document.getElementById('products-container');
    productsContainer.innerHTML = '';
    
    productsArray.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-seller">Vendido por: ${product.seller}</p>
                <div class="product-rating">
                    ${generateStars(product.stars)} (${product.reviews})
                </div>
                <p class="product-price">${product.price}€</p>
                <button class="add-to-cart">Añadir al carrito</button>
            </div>
        `;
        
        productsContainer.appendChild(productCard);
    });
    
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            this.textContent = '¡Añadido!';
            this.style.backgroundColor = '#27ae60';
            
            setTimeout(() => {
                this.textContent = 'Añadir al carrito';
                this.style.backgroundColor = '#3498db';
            }, 1500);
        });
    });
}
function filterProducts() {
    const searchText = document.getElementById('search-input').value.toLowerCase();
    const maxPrice = parseInt(document.getElementById('price-range').value);
    const selectedCategories = Array.from(document.querySelectorAll('.filter-options input:checked'))
        .map(checkbox => checkbox.value);
    
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchText) || 
                            product.seller.toLowerCase().includes(searchText);
        const matchesPrice = product.price <= maxPrice;
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        
        return matchesSearch && matchesPrice && matchesCategory;
    });
    
    renderProducts(filteredProducts);
}

document.addEventListener('DOMContentLoaded', function() {
    renderProducts(products);
    

    document.getElementById('search-input').addEventListener('input', filterProducts);
    document.getElementById('price-range').addEventListener('input', function() {
        document.getElementById('price-value').textContent = this.value + '€';
        filterProducts();
    });
    
    document.querySelectorAll('.filter-options input').forEach(checkbox => {
        checkbox.addEventListener('change', filterProducts);
    });
});