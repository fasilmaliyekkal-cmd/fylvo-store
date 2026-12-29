
// FYLVO STORE - Product Catalogue

const products = [
    {
        name: "Aesthetic Handbag",
        price: 299,
        category: "Accessories",
        image: "https://placehold.co/600x700/e9dfd0/25231f?text=Handbag",
        link: "#"
    },
    {
        name: "Minimal Wrist Watch",
        price: 399,
        category: "Fashion",
        image: "https://placehold.co/600x700/e9dfd0/25231f?text=Watch",
        link: "#"
    },
    {
        name: "Cute Desk Organizer",
        price: 199,
        category: "Lifestyle",
        image: "https://placehold.co/600x700/e9dfd0/25231f?text=Organizer",
        link: "#"
    },
    {
        name: "Everyday Sling Bag",
        price: 349,
        category: "Accessories",
        image: "https://placehold.co/600x700/e9dfd0/25231f?text=Sling+Bag",
        link: "#"
    },
    {
        name: "Minimal Jewellery Set",
        price: 249,
        category: "Fashion",
        image: "https://placehold.co/600x700/e9dfd0/25231f?text=Jewellery",
        link: "#"
    },
    {
        name: "Home Decor Piece",
        price: 279,
        category: "Lifestyle",
        image: "https://placehold.co/600x700/e9dfd0/25231f?text=Home+Decor",
        link: "#"
    }
];

const productGrid = document.getElementById("productGrid");

function displayProducts(items) {

    productGrid.innerHTML = items.map(product => `

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <a href="${product.link}"
                   target="_blank"
                   rel="noopener noreferrer">
                    VIEW PRODUCT →
                </a>

            </div>

        </div>

    `).join("");

}

displayProducts(products);
