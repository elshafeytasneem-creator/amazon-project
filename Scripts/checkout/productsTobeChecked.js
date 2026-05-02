import { cart , removeFromCart,CartQuantity,updateAtCheckoutPage,updateOption} from '../../data/cart.js';
import { products } from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import { deliveryOptions , calculateDeliveryDate } from '../../data/deliverOptions.js';
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
hello();

export function renderSummary(){
  console.log(cart);

  document.querySelector('.js-return-to-home-link').innerHTML=`${CartQuantity} items`;

  let cartSummaryHTMl ='';

  cart.forEach((cartItem)=>{
    const productId = cartItem.productId;
    let matchingProduct;
    products.forEach((product)=>{
      if(product.id == productId){
        matchingProduct=product;
      }
    });

    let deliveryOption;
    deliveryOptions.forEach((option)=>{
      if(cartItem.deliveryOption == option.id ){
        deliveryOption = option;
      }
    });

    const dateString=calculateDeliveryDate(deliveryOption);





    cartSummaryHTMl+=`<div class="cart-item-container js-cart-item-container js-cart-item-container-${matchingProduct.id} ">
                        <div class="delivery-date ">
                          Delivery date: ${dateString}
                        </div>

                        <div class="cart-item-details-grid">
                          <img class="product-image"
                            src="${matchingProduct.image}">

                          <div class="cart-item-details">
                            <div class="product-name">
                              ${matchingProduct.name}
                            </div>
                            <div class="product-price">
                              $${formatCurrency(matchingProduct.priceCents)}
                            </div>
                            <div class="product-quantity js-product-quantity-${matchingProduct.id}">
                              <span>
                                Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">${cartItem.quantity}</span>
                              </span>
                              <span class="update-quantity-link js-update-quantity-link link-primary" data-product-id="${matchingProduct.id}">
                                Update
                              </span>

                              <input class="quantity-input js-quantity-input-${matchingProduct.id}">
                              <span class="save-quantity-link js-save-quantity-link link-primary" data-product-id="${matchingProduct.id}">Save</span>

                              <span class="delete-quantity-link link-primary js-delet-link js-delet-link-${matchingProduct.id}"  data-product-id="${matchingProduct.id}">
                                Delete
                              </span>
                            </div>
                          </div>

                          <div class="delivery-options">
                            <div class="delivery-options-title">
                              Choose a delivery option:
                            </div>
                            ${deliveryOptionsGenerator(matchingProduct , cartItem)}

                          </div>
                        </div>
                      </div>`;
  });

  function deliveryOptionsGenerator(matchingProduct , cartItem){
    let deliveryOptionsHTML = '';

    deliveryOptions.forEach((deliveryOption)=>{
      const dateString=calculateDeliveryDate(deliveryOption);
      const priceString = (deliveryOption.priceCents === 0) ?
                            'FREE' : `$${formatCurrency(deliveryOption.priceCents)} -`;
      const isChecked = cartItem.deliveryOption === deliveryOption.id ;

      deliveryOptionsHTML += `<div class="delivery-option js-delivery-option"
      data-product-id="${cartItem.productId}"
      data-delivery-option="${deliveryOption.id}"
      data-date-string="${dateString}">
                              <input type="radio" 
                                ${ isChecked ? 'checked' : '' } 
                                class="delivery-option-input"
                                name="delivery-option-${matchingProduct.id}">
                              <div>
                                <div class="delivery-option-date">
                                  ${dateString}
                                </div>
                                <div class="delivery-option-price">
                                  ${priceString} Shipping
                                </div>
                              </div>
                            </div>`;
    });

    return deliveryOptionsHTML;
  }

  document.querySelector('.js-order-summary').innerHTML= cartSummaryHTMl;


  document.querySelectorAll('.js-delet-link').forEach((link)=>{
    link.addEventListener('click',()=>{
      const productId = link.dataset.productId;
      removeFromCart(productId);
      

      const container =document.querySelector(
        `.js-cart-item-container-${productId}`
      );
      container.remove();
      console.log(CartQuantity);
      document.querySelector('.js-return-to-home-link').innerHTML=`${CartQuantity} items`;

    });
  });

    document.querySelectorAll('.js-update-quantity-link').forEach((link)=>{
      link.addEventListener('click',()=>{
        const productId = link.dataset.productId;
        const container =document.querySelector(`.js-cart-item-container-${productId}`);
        container.classList.add('is-editing-quantity');

      });
    });

    document.querySelectorAll('.js-save-quantity-link').forEach((link)=>{
      link.addEventListener('click',()=>{
        const productId = link.dataset.productId;
        const container =document.querySelector(`.js-cart-item-container-${productId}`);

        const editedQuantity =Number(document.querySelector(`.js-quantity-input-${productId}`).value);

        updateAtCheckoutPage(editedQuantity , productId );


        container.classList.remove('is-editing-quantity');
        console.log(cart);
      });
    });


    document.querySelectorAll('.js-delivery-option').forEach((element)=>{
      element.addEventListener('click',()=>{
        const {productId,deliveryOption,dateString} = element.dataset;
        updateOption(productId,deliveryOption);
        renderSummary();
      });
    });
}

