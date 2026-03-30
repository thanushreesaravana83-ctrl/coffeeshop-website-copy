let cart = [];

function addToCart(item) {
  cart.push(item);
  displayCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  displayCart();
}

function displayCart() {
  let cartList = document.getElementById("cart");
  cartList.innerHTML = "";

  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.innerHTML = item + 
      ` <button onclick="removeFromCart(${index})">Remove</button>`;
    cartList.appendChild(li);
  });
}




     

      
    




    