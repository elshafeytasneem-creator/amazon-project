import { renderPaymentSummary } from '../Scripts/checkout/checkoutSummary.js';

export let cart ;  
loadFromStorage();

export function loadFromStorage(){
  cart =  JSON.parse(localStorage.getItem('cart')) ;

  if(!cart){
    cart = [];
  }
}

export let CartQuantity=JSON.parse(localStorage.getItem('CartQuantity')) ;

if(!CartQuantity){
  CartQuantity = 0;
}



  function saveToStorage(){
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('CartQuantity', JSON.stringify(CartQuantity));
  }
export function addToCart(productId){
  let i=0;
      let search;
      cart.forEach((product)=>{
        if(product.productId === productId){
          search=product;
          i=1;
        }
      });
      const selected = document.querySelector(`.js-quantity-selector-${productId}`);

      let quantity=1;

      if(selected != null){
         quantity = Number(selected.value);
      }
      if(i===1){
          search.quantity+=quantity;
        }else{
          cart.push({
            productId,
            quantity,
            deliveryOption: '1'
          });
        }
        saveToStorage();
        return quantity;
      

      
  }
  const timeOuts ={};
  
  
  
  export function updateCartQuantity(quantity,productId){
      console.log(cart);
      CartQuantity+=quantity;
      

      document.querySelector(`.js-added-${productId}`).classList.add('add-message-visible');

      const priviousTimeoutId = timeOuts[productId];

      if(priviousTimeoutId){clearTimeout(priviousTimeoutId);}

      const timeOutId = setTimeout(()=>{document.querySelector(`.js-added-${productId}`).classList.remove('add-message-visible')},2000);

      timeOuts[productId]=timeOutId;

      console.log(CartQuantity);

      saveToStorage();

      
  }

  export function removeFromCart(productId){
    const newCart =[];

    cart.forEach((cartItem)=>{
      if(cartItem.productId !== productId){
        newCart.push(cartItem);
      }else{
        CartQuantity=CartQuantity-cartItem.quantity;
      }
    });

    cart=newCart;
    


    saveToStorage();
    renderPaymentSummary();
  }

  export function updateAtCheckoutPage(editedQuantity , productId ){
    let matchingItem;
    cart.forEach((cartItem)=>{
      if(cartItem.productId == productId){
        matchingItem=cartItem;
      }
    });

    CartQuantity = CartQuantity - matchingItem.quantity;

    matchingItem.quantity = editedQuantity;

    CartQuantity=CartQuantity+editedQuantity;

    document.querySelector(`.js-quantity-label-${productId}`).innerHTML=`${matchingItem.quantity}`;
    document.querySelector('.js-return-to-home-link').innerHTML=`${CartQuantity} items`;
    saveToStorage();
    renderPaymentSummary();
  }

  export function updateOption(productId,deliveryOption){
    let search;
      cart.forEach((product)=>{
        if(product.productId === productId){
          search=product;
        }
      });
      search.deliveryOption = deliveryOption;
      saveToStorage();
      renderPaymentSummary();
  }