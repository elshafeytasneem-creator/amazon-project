import { formatCurrency } from "../Scripts/utils/money.js";

if (formatCurrency(2000.5) ==='20.01'){
  console.log('passed');
}else{
  console.log('failed');
}