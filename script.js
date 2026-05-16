const buttons = document.querySelectorAll(".buy-btn");

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        alert("Product Added To Cart!");

    });

});
const buttons = document.querySelectorAll(".buy-btn");

buttons.forEach(function(button){

    button.addEventListener("click", function(){

        localStorage.setItem("cart","Mocha Coffee");

        alert("Added To Cart!");

        window.location.href = "login.html";

    });

});


function goToPayment(){

    window.location.href = "payment.html";

}

function guestLogin(){

    window.location.href = "payment.html";

}

function payNow(){

    alert("Payment Successful!");

}