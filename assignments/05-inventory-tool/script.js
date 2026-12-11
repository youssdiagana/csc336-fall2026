
// cars available in the dealership
let products = [
    { id: 1, name: "BMW M3 Competition", price: 85000, description: "A high-performance luxury sedan.", image: "carimages/m3.png", category: "Sedan", selected: false },
    { id: 2, name: "Audi RS3", price: 65000, description: "A compact and powerful sports sedan.", image: "carimages/rs3.png", category: "Sedan", selected: false },
    { id: 3, name: "Mercedes-AMG C63", price: 90000, description: "A combination of luxury and performance.", image: "carimages/c63.png", category: "Sedan", selected: false },
    { id: 4, name: "Porsche 911 GT3", price: 225000, description: "A track-inspired sports car.", image: "carimages/gt3.png", category: "Sports Car", selected: false },
    { id: 5, name: "Chevrolet Corvette Z06", price: 120000, description: "An American sports car built for speed.", image: "carimages/z06.png", category: "Sports Car", selected: false },
    { id: 6, name: "Lamborghini Huracan", price: 285000, description: "An Italian supercar with aggressive styling.", image: "carimages/huracan.png", category: "Sports Car", selected: false },
    { id: 7, name: "BMW X5 M", price: 125000, description: "A spacious and powerful luxury SUV.", image: "carimages/x5m.png", category: "SUV", selected: false },
    { id: 8, name: "Range Rover Sport", price: 110000, description: "A premium SUV built for comfort.", image: "carimages/rangerover.png", category: "SUV", selected: false },
    { id: 9, name: "Lamborghini Urus", price: 260000, description: "A luxury SUV with supercar performance.", image: "carimages/urus.png", category: "SUV", selected: false }
];

// Keep a copy of the original cars for resetting the store
let starterProducts = JSON.stringify(products);

// Check if any products have already been saved
let savedProducts = localStorage.getItem("youssoufsAutoProducts");

if (savedProducts !== null) {
    products = JSON.parse(savedProducts);
}

// Clear selections when the page loads
products.forEach(product => {
    product.selected = false;
});

// Empty cart and options for the dropdown menus
let cart = [];
let categories = ["All Vehicles", "Sedan", "Sports Car", "SUV"];
let sortOptions = ["Price: Low to High", "Price: High to Low"];

// Select the divs from HTML
let productDiv = document.querySelector("#productDiv");
let filterDiv = document.querySelector("#filterDiv");
let cartDiv = document.querySelector("#cartDiv");

let categorySelect = document.createElement("select");
let sortSelect = document.createElement("select");
let addSelected = document.createElement("button");

// Add categories to the filter dropdown
categories.forEach(category => {
    let option = document.createElement("option");
    option.innerHTML = category;
    option.value = category;
    categorySelect.append(option);
});

// Add price options to the sort dropdown
sortOptions.forEach(choice => {
    let option = document.createElement("option");
    option.innerHTML = choice;
    option.value = choice;
    sortSelect.append(option);
});

filterDiv.append(categorySelect);
filterDiv.append(sortSelect);
filterDiv.append(addSelected);

// Create a card for each car
function renderCard(product) {
    let card = document.createElement("div");
    card.classList.add("cardDiv");

    let name = document.createElement("h3");
    let price = document.createElement("p");
    let description = document.createElement("p");
    let image = document.createElement("img");
    let checkbox = document.createElement("input");
    let button = document.createElement("button");

    name.innerHTML = product.name;
    price.innerHTML = "$" + product.price;
    description.innerHTML = product.description;
    image.src = product.image;
    button.innerHTML = "Add to Cart";

    checkbox.type = "checkbox";
    checkbox.checked = product.selected;

    // Keep the card highlighted if it was already selected
    if (product.selected === true) {
        card.classList.add("highlight");
    }

    // Highlight the card when the checkbox is checked
    checkbox.addEventListener("change", () => {
        product.selected = checkbox.checked;

        if (product.selected === true) {
            card.classList.add("highlight");
        } else {
            card.classList.remove("highlight");
        }

        renderCart();
    });

    // Add one car to the cart
    button.addEventListener("click", () => {
        cart.push(product);
        renderCart();
    });

    card.append(checkbox);
    card.append(image);
    card.append(name);
    card.append(price);
    card.append(description);
    card.append(button);
    productDiv.append(card);
}

// Filter and sort the cars before displaying them
function renderProducts() {
    productDiv.innerHTML = "";

    let filtered = products;

    if (categorySelect.value !== "All Vehicles") {
        filtered = products.filter(product => product.category === categorySelect.value);
    }

    if (sortSelect.value === "Price: High to Low") {
        filtered.sort((a, b) => b.price - a.price);
    } else {
        filtered.sort((a, b) => a.price - b.price);
    }

    filtered.forEach(product => renderCard(product));
}

// Get the prices of the cars in the cart and add them up
function total() {
    let sum = 0;
    let prices = cart.map(product => product.price);

    prices.forEach(price => {
        sum = sum + price;
    });

    return sum;
}

// Display the items in the cart and the total price
function renderCart() {
    cartDiv.innerHTML = "";

    let list = document.createElement("ul");
    let cartTotal = document.createElement("p");
    let clearButton = document.createElement("button");

    cart.forEach(product => {
        let item = document.createElement("li");
        item.innerHTML = product.name + " - $" + product.price;
        list.append(item);
    });

    cartTotal.innerHTML = "Total: $" + total() + " (" + cart.length + " items)";

    // Change the button depending on how many cars are selected
    let selected = products.filter(product => product.selected === true);

    if (selected.length > 0) {
        addSelected.innerHTML = "Add " + selected.length + " Items to Cart";
        addSelected.disabled = false;
    } else {
        addSelected.innerHTML = "Add Selected to Cart";
        addSelected.disabled = true;
    }

    // Empty the cart when the clear button is clicked
    clearButton.innerHTML = "Clear Cart";
    clearButton.addEventListener("click", () => {
        cart = [];
        renderCart();
    });

    cartDiv.append(list);
    cartDiv.append(cartTotal);
    cartDiv.append(clearButton);
}

// Add all selected cars and clear their checkboxes
addSelected.addEventListener("click", () => {
    let selected = products.filter(product => product.selected === true);

    selected.forEach(product => {
        cart.push(product);
        product.selected = false;
    });

    renderProducts();
    renderCart();
});

// Update the cars when the category changes
categorySelect.addEventListener("change", () => {
    renderProducts();
});

// Update the cars when the sorting option changes
sortSelect.addEventListener("change", () => {
    renderProducts();
});


// Select the form and its input fields
let form = document.querySelector("#addProductForm");
let carName = document.querySelector("#carName");
let carPrice = document.querySelector("#carPrice");
let carDescription = document.querySelector("#carDescription");
let carCategory = document.querySelector("#carCategory");
let carImage = document.querySelector("#carImage");
let message = document.querySelector("#message");
let resetStore = document.querySelector("#resetStore");

// Save the products in local storage
function saveProducts() {
    localStorage.setItem("youssoufsAutoProducts", JSON.stringify(products));
}

// Add a new car when the form is submitted
form.addEventListener("submit", event => {
    event.preventDefault();

    // Check if a car with the same name already exists
    let duplicates = products.filter(product => product.name === carName.value);

    if (duplicates.length > 0) {
        message.innerHTML = "A vehicle with this name already exists.";
    } else {

        // Create a new car using the form values
        let newProduct = {
            id: products.length + 1,
            name: carName.value,
            price: Number(carPrice.value),
            description: carDescription.value,
            image: carImage.value,
            category: carCategory.value,
            selected: false
        };

        // Add and save the new car
        products.push(newProduct);
        saveProducts();

        // Show the updated inventory
        categorySelect.value = "All Vehicles";
        renderProducts();

        // Clear the form and display a message
        form.reset();
        message.innerHTML = "Vehicle added successfully!";
    }
});


// Remove saved products and restore the original inventory
resetStore.addEventListener("click", () => {
    localStorage.removeItem("youssoufsAutoProducts");

    products = JSON.parse(starterProducts);
    cart = [];

    categorySelect.value = "All Vehicles";

    renderProducts();
    renderCart();

    form.reset();
    message.innerHTML = "Store has been reset.";
});


// Display the cars and cart when the page first loads
renderProducts();
renderCart();
