import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export default function isWeekend(date){
  const day = date.format('dddd');
  if(day=='Saturday'||day=='Friday'){
    return true;
  }
  else return false;
}
