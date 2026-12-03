/* Reloj gratis: lo ejecuta GitHub Actions cada 15 minutos (.github/workflows/avisos.yml).
   Lee los avisos que la app guardó en Firestore y los envía por Firebase Cloud Messaging cuando les toca la hora. */
import admin from 'firebase-admin';
const sa=JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT||'{}');
if(!sa.project_id){console.error('Falta el secreto FIREBASE_SERVICE_ACCOUNT');process.exit(1)}
admin.initializeApp({credential:admin.credential.cert(sa)});
const db=admin.firestore(),msg=admin.messaging(),now=Date.now(),GRACE=6*36e5;
const snap=await db.collection('dispositivos').get();
let enviados=0,borrados=0;
for(const doc of snap.docs){
  const d=doc.data();
  if(now-(d.updated||0)>120*864e5){await doc.ref.delete();borrados++;continue}   // dispositivo sin uso hace 120 días
  if(!d.token)continue;
  const hechos=new Set(d.sent||[]);let cambio=false,muerto=false;
  for(const it of d.items||[]){
    if(!(it.at<=now&&it.at>now-GRACE)||hechos.has(it.id))continue;
    try{
      await msg.send({token:d.token,data:{title:String(it.t||'Cobros'),body:String(it.m||''),id:String(it.id)},webpush:{headers:{Urgency:'high',TTL:'43200'}}});
      hechos.add(it.id);cambio=true;enviados++;
    }catch(e){
      const c=String(e.code||e.message||'');
      if(c.includes('registration-token-not-registered')||c.includes('invalid-argument')){muerto=true;break}
      console.error('Error enviando',it.id,c);
    }
  }
  if(muerto){await doc.ref.delete();borrados++;continue}
  if(cambio)await doc.ref.set({sent:[...hechos].sort().slice(-60)},{merge:true});
}
console.log(`Listo: ${enviados} avisos enviados, ${borrados} dispositivos limpiados.`);
