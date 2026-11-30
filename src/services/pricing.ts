import type {Product,CrustOption,StoreSettings,OrderItem} from '../types/database';
export const brl=(v:number)=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(v/100);
export const price=(p:Product)=>p.promo_price??p.price;
export function configuredPrice(p:Product,second:Product|undefined,crust:CrustOption|undefined,rule:StoreSettings['half_price_rule']){return (second?(rule==='max'?Math.max(price(p),price(second)):Math.round((price(p)+price(second))/2)):price(p))+(crust?.price??0)}
export const subtotal=(items:OrderItem[])=>items.reduce((n,i)=>n+i.quantity*i.unit_price,0);
export const openNow=(s:StoreSettings,date=new Date())=>{const f=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date);const v=(t:string)=>f.find(p=>p.type===t)?.value;const time=v('hour')+':'+v('minute');return v('weekday')!=='Mon'&&time>=s.open_time&&time<s.close_time};
