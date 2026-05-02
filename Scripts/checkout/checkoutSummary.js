import { cart , CartQuantity } from "../../data/cart.js";
import { products } from "../../data/products.js";
import { deliveryOptions } from "../../data/deliverOptions.js";
import { formatCurrency } from '../utils/money.js';

export function renderPaymentSummary(){
  let productsPricecents =0;
  let shippingPrice =0;

  cart.forEach((cartItem)=>{
    let matchingProduct ;
    products.forEach((product)=>{
      if(product.id == cartItem.productId){
        matchingProduct=product;
      }
    });
    productsPricecents+=matchingProduct.priceCents * cartItem.quantity;
    console.log(productsPricecents);

    let matchingoption ;

    deliveryOptions.forEach((deliveryOption)=>{
      if(deliveryOption.id==cartItem.deliveryOption){
        matchingoption=deliveryOption;
      }
    });

    shippingPrice+=matchingoption.priceCents;
    console.log(shippingPrice);


  });

  const totalBeforeTheTaxCents = shippingPrice + productsPricecents;
  const taxCents = totalBeforeTheTaxCents * 0.1;
  const totalCents = totalBeforeTheTaxCents + taxCents;

  const checkoutSummaryHTML = `
    <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (${CartQuantity}):</div>
            <div class="payment-summary-money">$${formatCurrency(productsPricecents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${formatCurrency(shippingPrice)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(totalBeforeTheTaxCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency(taxCents)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatCurrency(totalCents)}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>
  `;

document.querySelector('.js-payment-summary').innerHTML=checkoutSummaryHTML;
    
  
}