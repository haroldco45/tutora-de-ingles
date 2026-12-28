// Clara guiada: conversaciones escritas y corrector de errores comunes. Se usa cuando la app se abre fuera de Claude.
// Sin IA, sin cuentas y sin costo por uso. Aquí se agregan escenas y correcciones.
// Cada turno: [inglés, español, [tres respuestas de ejemplo], [palabra, significado]]
window.CLARA=(()=>{
const F=['Great practice! Tap the finish button to see your report.','¡Buena práctica! Toca "Terminar y ver informe".',[],null];
const G={
meet:[
['Hi! I am Clara. Nice to meet you. What is your name?','¡Hola! Soy Clara. Mucho gusto. ¿Cómo te llamas?',['My name is Andrea.','I am Carlos. Nice to meet you too.','Hi, I am Luis.'],['nice to meet you','mucho gusto']],
['Great to meet you! Where are you from?','¡Qué bueno conocerte! ¿De dónde eres?',['I am from Colombia.','I am from Medellín, but I live in Caucasia.','I live in a small city in Colombia.'],['to live','vivir']],
['That sounds interesting. What do you do for work?','Suena interesante. ¿En qué trabajas?',['I work in sales.','I have my own business.','I am a student.'],['business','negocio']],
['I see. How old are you, if I may ask?','Ya veo. ¿Cuántos años tienes, si puedo preguntar?',['I am thirty years old.','I am 25 years old.','I prefer not to say.'],['years old','años de edad']],
['Thank you. What do you like to do in your free time?','Gracias. ¿Qué te gusta hacer en tu tiempo libre?',['I like to play soccer.','I like cooking for my family.','I like listening to music.'],['free time','tiempo libre']],
['How nice! Why are you learning English?','¡Qué bien! ¿Por qué estás aprendiendo inglés?',['I want a better job.','I want to travel.','I need it for my work.'],['to learn','aprender']]],
sell:[
['Hello! Your stand looks good. What do you sell?','¡Hola! Tu stand se ve bien. ¿Qué vendes?',['We sell coffee.','We sell handmade bags.','I sell food products.'],['stand','puesto o stand']],
['Interesting. What makes your product special?','Interesante. ¿Qué hace especial a tu producto?',['It is made by hand.','It has very good quality.','It is fresh and natural.'],['quality','calidad']],
['I like it. How much does it cost?','Me gusta. ¿Cuánto cuesta?',['It costs ten dollars.','The small one is five dollars.','The price depends on the size.'],['how much','cuánto (precio)']],
['OK. What sizes do you have?','Bien. ¿Qué tamaños tienes?',['We have small, medium and large.','We have two sizes.','We only have one size.'],['size','tamaño']],
['Good. How long does delivery take?','Bien. ¿Cuánto demora la entrega?',['Delivery takes five days.','It takes two weeks.','We can deliver on Monday.'],['delivery','entrega']],
['Perfect. How can I contact you?','Perfecto. ¿Cómo te contacto?',['Here is my business card.','You can write to me on WhatsApp.','You can send me an email.'],['business card','tarjeta de presentación']]],
nego:[
['Good morning. I want to place an order. What is the minimum quantity?','Buenos días. Quiero hacer un pedido. ¿Cuál es la cantidad mínima?',['The minimum is fifty boxes.','You can start with ten units.','There is no minimum.'],['order','pedido']],
['I see. What is the price per box?','Ya veo. ¿Cuál es el precio por caja?',['The price is twenty dollars per box.','It is fifteen dollars per box.','It depends on the quantity.'],['per box','por caja']],
['That is a little high for me. Can you offer a discount?','Es un poco alto para mí. ¿Puedes ofrecer un descuento?',['I can offer five percent.','Yes, if you buy one hundred boxes.','I am sorry, that is our best price.'],['discount','descuento']],
['I understand. What are your payment terms?','Entiendo. ¿Cuáles son las condiciones de pago?',['Half now and half on delivery.','You have thirty days to pay.','We accept bank transfers.'],['payment terms','condiciones de pago']],
['Fine. When can you ship the order?','Bien. ¿Cuándo puedes despachar el pedido?',['We can ship it on Friday.','We can ship it next week.','It will be ready in ten days.'],['to ship','despachar']],
['Good. What do you need from me to close the deal?','Bien. ¿Qué necesitas de mí para cerrar el trato?',['I need your address, please.','Please send me the purchase order.','I need a signed contract.'],['deal','trato']]],
phone:[
['Hello, this is Anna from Green Market. Who am I speaking with?','Hola, habla Anna de Green Market. ¿Con quién hablo?',['This is Carlos speaking.','Hello Anna, this is Laura.','You are speaking with Pedro.'],['this is … speaking','habla …']],
['Hi! I am calling because my order is late. What happened?','¡Hola! Llamo porque mi pedido está retrasado. ¿Qué pasó?',['I am very sorry about the delay.','The truck had a problem.','Let me check your order.'],['late','retrasado']],
['I understand. When will it arrive?','Entiendo. ¿Cuándo va a llegar?',['It will arrive tomorrow morning.','It will be there on Thursday.','I will call you with the date.'],['to arrive','llegar']],
['OK. What can you do about the delay?','Bien. ¿Qué puedes hacer por el retraso?',['I can offer free delivery.','I can give you a discount.','I will follow your order myself.'],['delay','retraso']],
['Thank you. I would like a meeting. What day is good for you?','Gracias. Quisiera una reunión. ¿Qué día te sirve?',['Tuesday is good for me.','I am free on Friday.','Can we meet next week?'],['meeting','reunión']],
['Good. What time works for you?','Bien. ¿A qué hora te sirve?',['Ten in the morning is fine.','At three o\'clock, please.','Any time after two.'],['works for you','te sirve']]],
app:[
['Hi! I heard you make apps. What does your app do?','¡Hola! Supe que haces apps. ¿Qué hace tu app?',['It helps stores take orders.','It helps people learn English.','It shows your daily sales.'],['to help','ayudar']],
['Interesting. Who is it for?','Interesante. ¿Para quién es?',['It is for small businesses.','It is for restaurants.','It is for families.'],['small business','negocio pequeño']],
['I see. How does it work?','Ya veo. ¿Cómo funciona?',['You open the link and choose a product.','You type your name and start.','You can use it on your phone.'],['to choose','escoger']],
['That sounds easy. What if I have no internet?','Suena fácil. ¿Y si no tengo internet?',['Some parts work without internet.','You need internet to use it.','It saves your work on the phone.'],['without','sin']],
['OK. How much does it cost?','Bien. ¿Cuánto cuesta?',['You can try it for free.','It has a monthly price.','I can send you a quote.'],['quote','cotización']],
['Good. What is the next step?','Bien. ¿Cuál es el siguiente paso?',['I can show you a demo tomorrow.','Send me your logo and photos.','Let us have a short meeting.'],['next step','siguiente paso']]],
air:[
['Good morning. Where are you flying today?','Buenos días. ¿A dónde viaja hoy?',['I am flying to Miami.','I am going to Madrid.','I am flying to New York.'],['to fly','volar']],
['Thank you. May I see your passport, please?','Gracias. ¿Me permite su pasaporte, por favor?',['Yes, here it is.','Here you are.','Sure, one moment, please.'],['here you are','aquí tiene']],
['Thank you. How many bags are you checking?','Gracias. ¿Cuántas maletas va a registrar?',['I have one bag.','I am checking two bags.','I only have a carry-on.'],['carry-on','equipaje de mano']],
['Very good. Would you like a window seat or an aisle seat?','Muy bien. ¿Quiere asiento de ventana o de pasillo?',['A window seat, please.','I would like an aisle seat.','Any seat is fine.'],['aisle','pasillo']],
['Done. Did you pack your bags yourself?','Listo. ¿Empacó usted mismo sus maletas?',['Yes, I did.','Yes, I packed them myself.','Yes, this morning.'],['to pack','empacar']],
['Thank you. You board at gate twelve. Do you have any questions?','Gracias. Aborda por la puerta doce. ¿Tiene alguna pregunta?',['What time does boarding start?','Where is gate twelve?','No, thank you very much.'],['gate','puerta de embarque']]],
food:[
['Good evening! Welcome. How many people are you?','¡Buenas noches! Bienvenido. ¿Cuántas personas son?',['We are two people.','A table for four, please.','It is just me.'],['a table for two','una mesa para dos']],
['This way, please. What would you like to drink?','Por aquí, por favor. ¿Qué desea tomar?',['I would like a lemonade, please.','Just water, please.','Can I have an orange juice?'],['I would like','quisiera']],
['Sure. What would you like to eat?','Claro. ¿Qué desea comer?',['I would like the chicken, please.','Can I have the soup?','What do you recommend?'],['chicken','pollo']],
['Very good. Would you like rice or salad with that?','Muy bien. ¿Lo quiere con arroz o con ensalada?',['Rice, please.','I would like a salad.','Can I have both?'],['both','ambos']],
['Coming right up. How is everything?','Ya se lo traigo. ¿Cómo está todo?',['It is delicious, thank you.','Everything is great.','The soup is a little cold.'],['delicious','delicioso']],
['Thank you. Anything else for you?','Gracias. ¿Algo más?',['The check, please.','Can I pay by card?','A coffee, please.'],['the check','la cuenta']]],
small:[
['Hi! It is good to see you. How are you today?','¡Hola! Qué bueno verte. ¿Cómo estás hoy?',['I am very well, thank you.','I am a little tired.','I have a cold.'],['tired','cansado']],
['Thanks for telling me. What did you do this morning?','Gracias por contarme. ¿Qué hiciste esta mañana?',['I went to work.','I had breakfast with my family.','I took my son to school.'],['breakfast','desayuno']],
['I see! Tell me about your family. Who do you live with?','¡Ya veo! Cuéntame de tu familia. ¿Con quién vives?',['I live with my wife and children.','I live with my parents.','I live alone.'],['children','hijos o niños']],
['Lovely. What do you like to eat at home?','Qué lindo. ¿Qué te gusta comer en casa?',['I like beans and rice.','We love arepas.','I like soup.'],['beans','fríjoles']],
['Sounds good! What are you doing this weekend?','¡Suena bien! ¿Qué vas a hacer este fin de semana?',['I am going to visit my mother.','I am going to rest.','I am going to the river.'],['weekend','fin de semana']],
['Nice plan. What is your dream trip?','Buen plan. ¿Cuál es el viaje de tus sueños?',['I want to visit New York.','I dream of seeing Paris.','I want to go to the beach.'],['trip','viaje']]]};
/* [error, corrección, por qué]. Solo errores seguros, para no corregir lo que está bien */
const NUM='\\d+|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?';
const R=[
[`\\bI have (${NUM}) years?(?: old)?\\b(?! (?:of|in|with|working))`,'I am $1 years old','La edad en inglés no se tiene, se es: I am … years old.'],
[`\\bI(?: a|')m (${NUM}) years(?! old)\\b(?=[.!,]|$)`,'I am $1 years old','Para la edad se dice years old completo.'],
["\\bI(?: a|')m constipated\\b",'I have a cold','Constipated significa estreñido. Resfriado se dice I have a cold.'],
["\\b(would like|want|eat) (the|some|a) kitchen(?=[.!,]| please| with|$)",'$1 $2 chicken','Kitchen es la cocina. Pollo se dice chicken.'],
["\\bI(?: a|')m agree\\b",'I agree','Agree ya es un verbo, no lleva am.'],
["\\b(I|you|we|they) no (want|like|have|know|need|understand|speak|work|sell|live|eat)\\b","$1 don't $2","Para negar se usa don't antes del verbo."],
["\\b(he|she|it) (?:don't|no) (?=[a-z])","$1 doesn't ","Con he, she, it se niega con doesn't."],
["\\bI(?: a|')m (work|live|sell|need|want|like|have|think|go)\\b",'I $1','El presente simple va sin am: I work, I live.'],
["\\bI have (hungry|thirsty|sleepy|afraid)\\b",'I am $1','En inglés se usa am: I am hungry, I am thirsty.'],
["\\bpeople is\\b",'people are','People es plural: people are.'],
["\\bpeoples\\b",'people','People ya es plural.'],["\\bchilds\\b",'children','El plural de child es children.'],
["\\binformations\\b",'information','Information no tiene plural.'],["\\bmore better\\b",'better','Better ya significa mejor, no lleva more.'],
["\\bexplain me\\b",'explain to me','Se dice explain to me.'],["\\bdepends? of\\b",'depends on','Depender de se dice depend on.'],
["\\b(can|must|should) to\\b",'$1','Después de can, must y should el verbo va sin to.'],["\\bfor to\\b",'to','Para + verbo es solo to.'],
["\\bin the night\\b",'at night','Se dice at night.'],["\\b(didn't|did not) went\\b",'$1 go','Después de did, el verbo va en su forma normal.'],
["\\bhow much cost\\b",'how much does it cost','Para preguntar el precio: How much does it cost?'],
["\\bmuch (people|boxes|products|friends|things|clients|customers)\\b",'many $1','Con lo que se puede contar se usa many.'],
["\\bI like very much (the |my )?([a-z]+)",'I like $1$2 very much','Very much va al final.'],
["\\bfrom colombian\\b",'from Colombia','El país es Colombia; Colombian es la persona.'],
["^is (very|good|big|small|possible|important|difficult|easy)\\b",'It is $1','En inglés la frase siempre lleva sujeto: It is …']
].map(([a,b,c])=>[new RegExp(a,'i'),b,c]);
const ES=/[ñ¿¡]|\b(hola|soy|tengo|quiero|vivo|trabajo|vendo|gracias|estoy|pero|porque|cómo|qué|muy|bien|años|llamo|gusta|para|una|los|las)\b/i;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function check(x,ej){x=x.replace(/[’`]/g,"'").trim();
 let y=x,why='';for(const[a,b,c]of R)if(a.test(y)){y=y.replace(a,b);why=why||c}
 if(why)return{original:x,better:cap(y),why,native:''};
 if(ES.test(x)&&ej)return{original:x,better:ej,why:'Vas bien con el español. Ahora dilo en inglés; este ejemplo te sirve de guía.',native:''};
 return null}
const mine=c=>c.msgs.filter(m=>m.r==='u');
const same=(a,b)=>{const z=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();return z(a)===z(b)};
return{check,same,scenes:G,
 turn(c,key,text){const l=G[key],n=mine(c).length,q=l[n]||F,prev=c.msgs.filter(m=>m.r==='t').at(-1);
  return{reply:q[0],reply_es:q[1],correction:text?check(text,prev?.s?.[0]):null,words:q[3]?[{en:q[3][0],es:q[3][1]}]:[],suggestions:q[2],level:''}},
 report(c,key){const u=mine(c),bad=c.msgs.filter(m=>m.c&&m.c.better),p=(a,b)=>Math.round(a/b*100),len=u.filter(m=>m.x.trim().split(/\s+/).length>=4).length,tot=G[key].length;
  return{grammar:p(u.length-bad.length,u.length),vocabulary:p(len,u.length),communication:Math.min(100,p(u.length,tot)),
   summary:`Respondiste ${u.length} de ${tot} preguntas. ${bad.length?`Clara te corrigió ${bad.length}.`:'Clara no encontró errores comunes.'}`,
   good:len?`Te animaste con respuestas largas, como "${u.map(m=>m.x).sort((a,b)=>b.length-a.length)[0]}"`:'Contestaste en la conversación, que es lo más difícil al comienzo.',
   next:[...new Set(bad.map(m=>m.c.better))].slice(0,3).concat(bad.length?[]:['Repite la escena sin tocar Ayuda','Contesta con frases más largas'])}}}})();
