const  products = [
    {
        id: 1,
        name: "Laptop",
        price: 60000
    },
     {
        id: 2,
        name: "Mouse",
        price: 1000
    },
     {
        id: 3,
        name: "Headphones",
        price: 2500
    },
     {
        id: 4,
        name: "Keyboard",
        price: 2000
    },
     {
        id: 5,
        name: "USB",
        price: 800
    },
];

const productsContainer = document.getElementById("products");

const totalContainer = document.getElementById("total");


const displayProducts = (items) =>{
    productsContainer.innerHTML = "";

    items.forEach((product) => {
        productsContainer.innerHTML += `
           <div class= "card">
              <h2>${product.name}</h2>

              <p class = "price">
                Rs ${product.price}
              </p>
           </div>
        `;
    });
}

const showAllProducts = () =>{
    totalContainer.innerHTML = "";

    displayProducts(products);
}

const filterProducts = () => {
    const filteredProducts = products.filter((product) => {
        return product.price > 1000;
    });

    totalContainer.innerHTML = "";
    displayProducts(filteredProducts)
}

const mapProducts = () => {
    const updatedProducts = products.map((product) => {
        return {
            ...product,
            name: product.name.toUpperCase()
        };
    });

    totalContainer.innerHTML = "";
    displayProducts(updatedProducts);
}

const calculateTotal = () =>{
    const totalPrice = products.reduce((total, product)=> {
        return total + product.price;
    },0);
    
    displayProducts(products);
    totalContainer.innerHTML = `Total Price = Rs ${totalPrice}`;
}

showAllProducts();