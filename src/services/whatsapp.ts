import type {OrderItem} from '../types/database';
import {brl,subtotal} from './pricing';
export type ContactDetails={name:string;phone:string;service:string;neighborhood:string;address:string;payment:string;change:string;notes:string;fee:number|null};
export function whatsappOrderLink(phone:string,items:OrderItem[],contact?:ContactDetails){
 const number=phone.replace(/\D/g,'');if(!/^\d{10,15}$/.test(number))throw new Error('WhatsApp inválido');
 const amount=subtotal(items);const lines=['Olá, Pizza 55! Gostaria de fazer um pedido:','',...items.flatMap(i=>[i.quantity+'x '+i.product_name+' — '+brl(i.quantity*i.unit_price),...(i.details?[i.details]:[])]),'','Subtotal: '+brl(amount)];
 if(contact){lines.push('Modalidade: '+contact.service,'Nome: '+contact.name,'WhatsApp: '+contact.phone);if(contact.service==='delivery')lines.push('Bairro: '+contact.neighborhood,'Endereço: '+contact.address);lines.push('Pagamento: '+contact.payment);if(contact.change)lines.push('Troco para: '+contact.change);if(contact.notes)lines.push('Observações: '+contact.notes);lines.push('Taxa: '+(contact.fee===null?'a consultar':brl(contact.fee)));if(contact.fee!==null)lines.push('Total: '+brl(amount+contact.fee));}
 lines.push('Por favor, confirme disponibilidade, valor final e prazo.');return 'https://wa.me/'+number+'?text='+encodeURIComponent(lines.join('\n'));
}
