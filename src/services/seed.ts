import type {Product,StoreSettings,DeliveryZone,CrustOption} from '../types/database';
import {localPhotos} from './photos.generated';

export const photo=(name:string)=>{const found=localPhotos.find(f=>f.replace(/\.(jpg|webp|png)$/i,'')===name);return found?'/photos/'+found:''};
export const gallery=[...new Set(localPhotos.map(f=>f.replace(/\.(jpg|webp|png)$/i,'')))];
export const settings:StoreSettings={name:'Pizza 55',phone_whatsapp:'5522997720599',instagram:'pizza55br',address:'Cabo Frio, RJ • endereço exato a confirmar',open_time:'17:30',close_time:'23:30',preview:true,half_price_rule:'max'};
export const categories=[{id:'combos',name:'Combos'},{id:'festival',name:'Festival'},{id:'grandes',name:'Grandes'},{id:'pequenas',name:'Pequenas'},{id:'mini',name:'Mini doces'},{id:'bebidas',name:'Bebidas'}];
const p=(id:string,category_id:string,name:string,description:string,price:number,img='',extra:Partial<Product>={}):Product=>({id,category_id,name,description,price,promo_price:null,image_url:'',badge:'',allow_half_and_half:false,needs_confirmation:false,available:true,...extra});
export const products:Product[]=[
p('combo','combos','Combo 55','Uma pizza grande de 8 fatias (sabores selecionados) + uma mini doce.',8200,'pizza-com-refrigerante',{promo_price:5500,badge:'Oferta especial'}),
p('fome','combos','Tá com fome?','Pizza grande de 35 cm com borda de requeijão cremoso.',9900,'pizza-na-embalagem',{promo_price:6990,badge:'Borda recheada'}),
p('familia','combos','Combo Família','Consulte a composição com a pizzaria.',7990,'pizza-meio-a-meio'),
p('marins','festival','A Lenda Marins','Massa de beterraba de longa fermentação, molho da casa, muçarela, ricota, parmesão, cream cheese, bacon de pernil, creme de goiaba e orégano.',6990,'',{badge:'Festival 2026'}),
p('cabo','festival','Cabofriense','Massa de longa fermentação com camarão, leite de coco, requeijão, tomate-cereja, pesto de hortelã e flor de sal.',6990,'',{badge:'Festival 2025'}),
...[['calabresa','Calabresa com requeijão','pizza-cebola'],['portuguesa','Portuguesa artesanal','pizza-vegetais'],['queijos','Quatro queijos','pizza-cremosa'],['frango','Frango com Catupiry','pizza-com-cobertura-cremosa'],['marguerita','Marguerita','pizza-tomate-e-folhas'],['bacon','Bacon crocante','pizza-meio-a-meio'],['banana','Banana com doce de leite',''],['chocolate','Chocolate com morango','pizza-doce-chocolate']].map(([id,n,img],i)=>p(id,'grandes',n,'35 cm / 8 fatias • sabor e preço demonstrativos.',i>5?4200:3990,img,{allow_half_and_half:true,needs_confirmation:true})),
p('pequena','pequenas','Pizza pequena salgada','25 cm • 1 sabor a escolher.',2990,'pizza-cebola'),p('pequenad','pequenas','Pizza pequena doce','25 cm • consulte sabores.',4200,'pizza-doce-chocolate'),
...['Chocolate','Doce de leite','Romeu e Julieta'].map((n,i)=>p('mini'+i,'mini','Mini '+n,'Pizza doce individual; preço a confirmar.',1490,i===0?'pizza-doce-chocolate':'',{needs_confirmation:true})),
...([['Água mineral',300],['Água com gás',400],['Refrigerante lata',600],['Guaraná 2L',1200],['Coca-Cola 2L',1400],['Suco especial',1500]] as const).map(([n,v],i)=>p('beb'+i,'bebidas',n,'Consulte preço e disponibilidade.',v,'',{needs_confirmation:true}))];
export const crusts:CrustOption[]=[{id:'none',name:'Sem borda adicional',price:0,needs_confirmation:false},...['Requeijão cremoso','Cheddar cremoso','Chocolate ao leite'].map((name,i)=>({id:'b'+i,name,price:i===2?1200:1000,needs_confirmation:true}))];
export const zones:DeliveryZone[]=['Parque Burle','São Cristóvão','Jardim Olinda','Centro','Passagem','Braga','Palmeiras','Jardim Excelsior','Peró','Outro bairro'].map((neighborhood,i)=>({id:String(i),neighborhood,fee:null}));
