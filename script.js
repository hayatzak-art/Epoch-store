// ADD TO CART

let buttons = document.querySelectorAll(".add-cart");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        alert("Produit ajouté au panier 🛒");

    });

});


// NAVBAR SHADOW

window.addEventListener("scroll", () => {

    let navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 5px 20px rgba(0,0,0,0.3)";

    }

    else{

        navbar.style.boxShadow = "none";

    }

});


// CARD ANIMATION

let cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
        "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "translateY(0px)";

    });

});