import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import isSatFri from '../Scripts/utils/date.js';

export const deliveryOptions = [{
  id: '1',
  deliveryDays: 7,
  priceCents: 0
} , {
  id: '2',
  deliveryDays: 3,
  priceCents: 499
} , {
  id: '3',
  deliveryDays: 1,
  priceCents: 999
} ];

export function calculateDeliveryDate(deliveryOption){
      const today = dayjs();

      let daysTobeAdded=deliveryOption.deliveryDays;
      let deliveryDay=today;
      while(daysTobeAdded != 0){
        deliveryDay = deliveryDay.add(1,'days');
        if(!isSatFri(deliveryDay)){
          daysTobeAdded--;
        }
      }
      
      const dateString = deliveryDay.format('dddd, MMMM D');
      return dateString;
}