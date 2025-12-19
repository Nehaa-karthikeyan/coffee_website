// Define variables for navbar, searchForm, and cartItem
const navbar = document.querySelector('.header .navbar');
const searchForm = document.querySelector('.search-form');
const cartItem = document.querySelector('.cart-items-container');

// Toggle the visibility of the navbar when the menu button is clicked
document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
    cartItem.classList.remove('active');
};

// Toggle the visibility of the cart items container when the cart button is clicked
document.querySelector('#cart-btn').onclick = () => {
    cartItem.classList.toggle('active');
    // Ensure other elements are not active
    navbar.classList.remove('active');
    searchForm.classList.remove('active');
};

// Toggle the visibility of the search form when the search button is clicked
document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    // Ensure other elements are not active
    navbar.classList.remove('active');
    cartItem.classList.remove('active');
};

// Handle scroll event to remove active classes from elements
window.onscroll = () => {
    navbar.classList.remove('active');
    searchForm.classList.remove('active');
    cartItem.classList.remove('active');
};
