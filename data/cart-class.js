import { renderPaymentSummary } from '../Scripts/checkout/checkoutSummary.js';


class Cart {
  cartItems = undefined;

  CartQuantity = undefined;

  #localStorageKeyForCart = undefined;

  #localStorageKeyForCartQuantity = undefined;

  constructor(localStorageKeyForCart,localStorageKeyForCartQuantity){
    this.#localStorageKeyForCart = localStorageKeyForCart;
    this.#localStorageKeyForCartQuantity = localStorageKeyForCartQuantity;
  }

  loadFromStorage(){
      this.cartItems =  JSON.parse(localStorage.getItem(this.#localStorageKeyForCart)) ;

      if(!this.cartItems){
        this.cartItems = [];
      }

      this.CartQuantity=JSON.parse(localStorage.getItem(this.#localStorageKeyForCartQuantity)) ;

      if(!this.CartQuantity){
        this.CartQuantity = 0;
      }
    }

    saveToStorage(){
      localStorage.setItem(this.#localStorageKeyForCart, JSON.stringify(this.cartItems));
      localStorage.setItem(this.#localStorageKeyForCartQuantity, JSON.stringify(this.CartQuantity));
    }

    addToCart(productId){
      let i=0;
          let search;
          this.cartItems.forEach((product)=>{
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
              this.cartItems.push({
                productId,
                quantity,
                deliveryOption: '1'
              });
            }
            this.saveToStorage();
            return quantity;
      }

  timeOuts = {};

  updateCartQuantity(quantity,productId){
        console.log(this.cartItems);
        this.CartQuantity+=quantity;
        

        document.querySelector(`.js-added-${productId}`).classList.add('add-message-visible');

        const priviousTimeoutId = this.timeOuts[productId];

        if(priviousTimeoutId){clearTimeout(priviousTimeoutId);}

        const timeOutId = setTimeout(()=>{document.querySelector(`.js-added-${productId}`).classList.remove('add-message-visible')},2000);

        this.timeOuts[productId]=timeOutId;

        console.log(this.CartQuantity);

        this.saveToStorage();
    }

   removeFromCart(productId){
      const newCart =[];

      this.cartItems.forEach((cartItem)=>{
        if(cartItem.productId !== productId){
          newCart.push(cartItem);
        }else{
          this.CartQuantity=this.CartQuantity-cartItem.quantity;
        }
      });

      this.cartItems=newCart;
      


      this.saveToStorage();
      renderPaymentSummary();
    }

  updateAtCheckoutPage(editedQuantity , productId ){
      let matchingItem;
      this.cartItems.forEach((cartItem)=>{
        if(cartItem.productId == productId){
          matchingItem=cartItem;
        }
      });

      this.CartQuantity = this.CartQuantity - matchingItem.quantity;

      matchingItem.quantity = editedQuantity;

      this.CartQuantity=this.CartQuantity+editedQuantity;

      document.querySelector(`.js-quantity-label-${productId}`).innerHTML=`${matchingItem.quantity}`;
      document.querySelector('.js-return-to-home-link').innerHTML=`${this.CartQuantity} items`;
      this.saveToStorage();
      renderPaymentSummary();
    }

    updateOption(productId,deliveryOption){
      let search;
        this.cartItems.forEach((product)=>{
          if(product.productId === productId){
            search=product;
          }
        });
        search.deliveryOption = deliveryOption;
        this.saveToStorage();
        renderPaymentSummary();
    }



}



const cart = new Cart('cart-oop','cartQuantity-oop');
const Bussinesscart = new Cart('cart-bussiness','cartQuantity-bussiness');






cart.loadFromStorage();
Bussinesscart.loadFromStorage();

Bussinesscart.addToCart('3ebe75dc-64d2-4137-8860-1f5a963e534b');

console.log(cart);
console.log(Bussinesscart);
