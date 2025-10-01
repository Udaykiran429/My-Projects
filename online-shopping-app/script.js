// Elements reference
const productsContainer = document.getElementById("productsContainer")
const cartContainer = document.getElementById("cartContainer")
const feedbackElement = document.getElementById("feedback");
const clearCartbtn = document.getElementById("clearCart");
const sortbyPricebtn = document.getElementById("sortByPrice");

//default products
const products = [

    {  
         id: 1,
        name: "MackBook",
        price: 95000,
    },
    {
        id: 2,
        name: "I-phone",
        price: 85000,
    },
    {
        id: 3,
        name:  "Smart-Watch",
        price: 25000,
    },
    {
        id: 4,
        name: "Samsung Galaxy",
        price: 85000, 
    },
    {
        id: 5,
        name: "HeadPhones",
        price: 50000,
    },
];

// empty cart
const cart = [];
products.forEach(function(product){
    // <div class="product-row">
    //         <p>MackBook - Rs. 95000</p>
    //         <button>Add to cart</button>
    //           </div>  
   
    const {id, name, price } = product;
   const productRow = 
   `<div class="product-row">
   <p>${name} -  Rs. ${price}</p>
   <button onclick="addTocart(${id})">Add to cart</button>
   </div>`;
   productsContainer.insertAdjacentHTML("beforeend",productRow);

//  const divElement = document.createElement("div");
//  divElement.classname = "product-row";
//  divElement.innerHTML = `
//  <p>${product.name} - Rs. ${product.price}</p>
//  <button>Add to cart</button>  `;
//  productsContainer.appendChild(divElement);
 });
 function addTocart(id) {
    // console.log('add to cart clicked', id);

    //
   const isProductAvailable = cart.some(function (product) {
       return product.id === id;  
    });
    console.log("isProductAvailable", isProductAvailable);
    if(isProductAvailable) {
     updateUserFeedback(`Item is added to the cart`, "error"); 
        return;
    }
    const productToAdd = products.find(function (product) {
       return product.id === id;
    }); 
    //  console.log(productToAdd);
     cart.push(productToAdd);
     console.log(cart);
     renderCartDetails();
    
     
updateUserFeedback(`${name} is added to the cart`, "success");
 };

 function renderCartDetails () {
      cartContainer.innerHTML = "";
    cart.forEach(function(product){
        const {id ,name, price} = product;
      
     const cartItemRow = `
    <div class="product-row">
            <p>${name} -  Rs. ${price}</p>
            <button onclick="removeFromcart(${id})">Remove</button>
              </div> `;  
    cartContainer.insertAdjacentHTML("beforeend", cartItemRow);

        });
    //     let totalPrice = 0;
    //     for(let i = 0; i<cart.length; i++) {
    //    totalPrice = totalPrice + cart[i].price 
    //     }
    console.log("cart", cart);
    const totalPrice = cart.reduce(function (acc, curProduct) {
        return acc + curProduct.price;
    }, 0);
        document.getElementById("totalPrice").textContent = `Rs. ${totalPrice}`; 
    
 }
 function removeFromcart(id){
    console.log(id);
     const product = cart.find((product) => product.id === id);
    // const updatedCart = cart.filter(function(product){
    //  return product.id !== id;    
    // });

    const productIndex = cart.findIndex((product) => product.id === id);
    cart.splice(productIndex);
    // console.log(updatedCart); 
    // cart = updatedCart;
  
   updateUserFeedback(`${product.name} is removed from the cart`);

    renderCartDetails();
 }
let timerId;
function updateUserFeedback(msg, type){
    clearTimeout(timerId);
     feedbackElement.style.display = "block";
    if(type === "success"){
        feedbackElement.style.backgroundColor = "green";
    }
    if(type === "error"){
        feedbackElement.style.backgroundColor = "red";
    }
    feedbackElement.textContent = msg;

   timerId = setTimeout(function(){
   feedbackElement.style.display = "none";
    },3000)
}

clearCartbtn.addEventListener('click', () => {
    console.log("clicking")
    console.log("cart", cart);
    cart.length = 0;
    console.log(cart);
    renderCartDetails();
    updateUserFeedback('cart is cleared', 'sucess');
} );

sortbyPricebtn.addEventListener("click", () => {
    cart.sort(function(item1, item2) {
        return item1.price - item2.price;
    });
    renderCartDetails(); 
});