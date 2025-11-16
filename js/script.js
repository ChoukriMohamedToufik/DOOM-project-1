
var inc = document.getElementsByClassName("fa-plus-circle");
var dec = document.getElementsByClassName("fa-minus-circle");
var quantity = document.getElementsByClassName("quantity");
var remove = document.getElementsByClassName("fa-trash-alt");
var heart = document.getElementsByClassName("fa-heart");
var price = document.getElementsByClassName("unit-price");
var total = document.getElementsByClassName("total")[0];

var sumproduct = [0,0,0]; 


function calculsumProduct(i) {
    sumproduct[i] = parseInt(quantity[i].textContent) * parseInt(price[i].textContent);
    CalculTotal();
}

function CalculTotal() {
    var TotalPrice = 0;
    for (var i = 0; i < sumproduct.length; i++) {
        TotalPrice += sumproduct[i];
    }
    total.innerHTML = TotalPrice + " $";
}


for (var i = 0; i < quantity.length; i++) {

    // PLUS BUTTON
    inc[i].addEventListener("click", function(i_local) {
        return function() {
            var q = parseInt(quantity[i_local].textContent);
            q++;
            quantity[i_local].textContent = q;
            calculsumProduct(i_local);
        }
    }(i)); 


    // MINUS BUTTON
    dec[i].addEventListener("click", function(i_local) {
        return function() {
            var q = parseInt(quantity[i_local].textContent);
            if (q > 0) {
                q--;
                quantity[i_local].textContent = q;
                calculsumProduct(i_local);
            }
        }
    }(i));


    // DELETE BUTTON
    remove[i].addEventListener("click", function(i_local) {
        return function() {
            sumproduct[i_local] = 0;
            CalculTotal();
            quantity[i_local].closest(".card-body").style.display = "none";
        }
    }(i));


    // LIKE BUTTON
    heart[i].addEventListener("click", function(i_local) {
        return function() {
            if (heart[i_local].style.color == "red") {
                heart[i_local].style.color = "black";
            } else {
                heart[i_local].style.color = "red";
            }
        }
    }(i));

}
