import {createClient} from '@supabase/supabase-js';
const env=(import.meta as ImportMeta&{env:Record<string,string|undefined>}).env;
const url=env.VITE_SUPABASE_URL,key=env.VITE_SUPABASE_PUBLISHABLE_KEY||env.VITE_SUPABASE_ANON_KEY;
export const backendEnabled=!!(url&&key);
export const supabase=backendEnabled?createClient(url!,key!):null;
export async function isOwner(){if(!supabase)return false;const {data:{user},error}=await supabase.auth.getUser();if(error||!user)return false;const {data,error:e}=await supabase.from('pizza55_admins').select('user_id').eq('user_id',user.id).maybeSingle();return !e&&!!data}
export async function uploadPhoto(value:string){if(!supabase||!value.startsWith('data:image/'))return value;const blob=await (await fetch(value)).blob();if(!['image/webp','image/jpeg','image/png'].includes(blob.type)||blob.size>5*1024*1024)throw Error('Foto inválida ou muito grande.');const path=crypto.randomUUID()+'.'+(blob.type==='image/jpeg'?'jpg':blob.type.split('/')[1]);const {error}=await supabase.storage.from('pizza55-photos').upload(path,blob,{contentType:blob.type,upsert:false});if(error)throw new Error(error.message);return supabase.storage.from('pizza55-photos').getPublicUrl(path).data.publicUrl}
