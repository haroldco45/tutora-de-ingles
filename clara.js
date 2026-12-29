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
['I am glad you are here. Your food is ready. How is everything?','Me alegra que esté aquí. Su comida está lista. ¿Cómo está todo?',['It is delicious, thank you.','Everything is great.','The soup is a little cold.'],['delicious','delicioso']],
['Thank you. Anything else for you?','Gracias. ¿Algo más?',['The check, please.','Can I pay by card?','A coffee, please.'],['the check','la cuenta']]],
small:[
['Hi! It is good to see you. How are you today?','¡Hola! Qué bueno verte. ¿Cómo estás hoy?',['I am very well, thank you.','I am a little tired.','I have a cold.'],['tired','cansado']],
['Thanks for telling me. What did you do this morning?','Gracias por contarme. ¿Qué hiciste esta mañana?',['I went to work.','I had breakfast with my family.','I took my son to school.'],['breakfast','desayuno']],
['I see! Tell me about your family. Who do you live with?','¡Ya veo! Cuéntame de tu familia. ¿Con quién vives?',['I live with my wife and children.','I live with my parents.','I live alone.'],['children','hijos o niños']],
['Lovely. What do you like to eat at home?','Qué lindo. ¿Qué te gusta comer en casa?',['I like beans and rice.','We love arepas.','I like soup.'],['beans','fríjoles']],
['Sounds good! What are you doing this weekend?','¡Suena bien! ¿Qué vas a hacer este fin de semana?',['I am going to visit my mother.','I am going to rest.','I am going to the river.'],['weekend','fin de semana']],
['Nice plan. What is your dream trip?','Buen plan. ¿Cuál es el viaje de tus sueños?',['I want to visit New York.','I dream of seeing Paris.','I want to go to the beach.'],['trip','viaje']]]};
/* Más preguntas por escena: [posición donde entran, turnos] */
const MAS={
meet:[5,[
['Good to know! Who do you do that with?','¡Qué bueno saberlo! ¿Con quién haces eso?',['With my friends.','With my family.','I do it alone.'],['alone','solo']],
['I see. Do you have brothers or sisters?','Ya veo. ¿Tienes hermanos o hermanas?',['I have two brothers.','I have one sister.','No, I am an only child.'],['only child','hijo único']],
['Thanks for sharing. What is your city like?','Gracias por contarme. ¿Cómo es tu ciudad?',['It is hot and friendly.','It is small but beautiful.','It has a big river.'],['friendly','amable']],
['I would love to see it. What food is typical there?','Me encantaría conocerla. ¿Qué comida es típica allá?',['We eat fish and rice.','People love arepas.','The soup is very good.'],['typical','típico']],
['It sounds delicious. What languages do you speak?','Suena delicioso. ¿Qué idiomas hablas?',['I speak Spanish and a little English.','I only speak Spanish for now.','I speak two languages.'],['language','idioma']],
['Very good. What is the best part of your day?','Muy bien. ¿Cuál es la mejor parte de tu día?',['The morning, because it is quiet.','Having dinner with my family.','When I finish work.'],['quiet','tranquilo']]]],
sell:[5,[
['All right. What colors do you have?','Está bien. ¿Qué colores tienes?',['We have red, blue and black.','We have many colors.','It only comes in white.'],['it comes in','viene en']],
['I see. Can I try it?','Ya veo. ¿Puedo probarlo?',['Yes, of course. Here you are.','Sure, try this one.','Please, take a sample.'],['sample','muestra']],
['Thank you. How do you make it?','Gracias. ¿Cómo lo hacen?',['We make it at home.','We use natural materials.','My family makes it by hand.'],['by hand','a mano']],
['Impressive. How long have you had this business?','Impresionante. ¿Hace cuánto tienes este negocio?',['I have had it for five years.','We started last year.','It is a family business.'],['to start','empezar']],
['Great story. Is there a discount if I buy more?','Qué buena historia. ¿Hay descuento si compro más?',['Yes, ten percent for twelve units.','If you buy two, I give you a discount.','I am sorry, the price is fixed.'],['fixed price','precio fijo']],
['Understood. How can I pay?','Entendido. ¿Cómo puedo pagar?',['You can pay in cash or by card.','We accept bank transfers.','Cash only, please.'],['cash','efectivo']]]],
nego:[5,[
['Noted. Who pays for the shipping?','Anotado. ¿Quién paga el envío?',['The shipping is included.','The customer pays for the shipping.','We can share the cost.'],['shipping','envío']],
['OK. What happens if some products arrive damaged?','Bien. ¿Qué pasa si algunos productos llegan dañados?',['We replace them for free.','Please send us a photo.','We give you your money back.'],['damaged','dañado']],
['That is important. Do you offer a warranty?','Eso es importante. ¿Ofrecen garantía?',['Yes, it has a one-year warranty.','The warranty is three months.','No, but we check every box.'],['warranty','garantía']],
['I see. How many boxes can you deliver every month?','Ya veo. ¿Cuántas cajas puedes entregar cada mes?',['We can deliver two hundred boxes.','About fifty boxes a month.','It depends on the season.'],['season','temporada']],
['Good to know. Who are your other customers?','Bueno saberlo. ¿Quiénes son tus otros clientes?',['We sell to supermarkets.','We work with small stores.','Most of them are restaurants.'],['customer','cliente']],
['Interesting. Could you send me a sample first?','Interesante. ¿Podrías enviarme una muestra primero?',['Yes, I can send it tomorrow.','Of course, the sample is free.','Yes, but you pay for the shipping.'],['tomorrow','mañana']]]],
phone:[4,[
['I appreciate that. Can you give me the order number?','Se lo agradezco. ¿Me da el número del pedido?',['The number is four five seven.','One moment, please.','I will send it by email.'],['order number','número de pedido']],
['Sorry, the line is bad. Could you repeat that, please?','Perdón, la línea está mala. ¿Puede repetir, por favor?',['Yes, I will speak slowly.','Can you hear me now?','Sure, let me call you back.'],['to call back','devolver la llamada']],
['Much better, thank you. Is the order complete?','Mucho mejor, gracias. ¿El pedido está completo?',['Yes, everything is in the box.','Two products are missing.','I need to check it.'],['missing','faltante']],
['OK. Who will receive my call if there is another problem?','Bien. ¿Quién recibe mi llamada si hay otro problema?',['You can call me directly.','My assistant will help you.','Please ask for Marta.'],['directly','directamente']],
['Good. What is the best number to reach you?','Bien. ¿Cuál es el mejor número para contactarlo?',['This number is fine.','I will send you my cell phone number.','Please call the office.'],['to reach','contactar']],
['Got it. Can you confirm all this by email?','Entendido. ¿Puede confirmar todo esto por correo?',['Yes, I will write to you today.','Sure, what is your email?','I will send it in ten minutes.'],['to confirm','confirmar']]]],
app:[5,[
['That is good to know. What makes it different from other apps?','Bueno saberlo. ¿Qué la hace diferente de otras apps?',['It is very easy to use.','It is made for small towns.','It works in Spanish and English.'],['different from','diferente de']],
['Nice. How long does it take to make an app?','Qué bien. ¿Cuánto toma hacer una app?',['It takes two weeks.','A simple app takes a few days.','It depends on what you need.'],['a few','unos pocos']],
['I see. Can I change the photos and prices myself?','Ya veo. ¿Puedo cambiar yo mismo las fotos y los precios?',['Yes, you have your own panel.','Yes, it is very simple.','You send me the changes and I update them.'],['to update','actualizar']],
['Good. Is my information safe?','Bien. ¿Mi información está segura?',['Yes, only you can see it.','Your data is protected with a password.','We never share your data.'],['safe','seguro']],
['That is a relief. Who can help me if something fails?','Qué alivio. ¿Quién me ayuda si algo falla?',['You can write to me on WhatsApp.','I give support every day.','I will teach you how to use it.'],['support','soporte']],
['Excellent. Which businesses use your apps?','Excelente. ¿Qué negocios usan tus apps?',['A restaurant and a barber shop.','Some stores in my city.','You can be the first one!'],['barber shop','barbería']]]],
air:[5,[
['Thank you. Are you carrying any liquids?','Gracias. ¿Lleva líquidos?',['No, I am not.','Only a small bottle of water.','Yes, my shampoo is in the bag.'],['bottle','botella']],
['All right. This bag is a little heavy. What would you like to do?','Bien. Esta maleta está un poco pesada. ¿Qué desea hacer?',['I can take some things out.','How much do I have to pay?','I will move my shoes to the other bag.'],['heavy','pesado']],
['That is fine. What is the purpose of your trip?','Está bien. ¿Cuál es el motivo de su viaje?',['I am going on vacation.','It is a business trip.','I am visiting my family.'],['purpose','motivo']],
['Very well. How long are you staying?','Muy bien. ¿Cuánto tiempo se queda?',['I am staying for ten days.','Only one week.','Until January fifteenth.'],['to stay','quedarse']],
['And where are you staying?','¿Y dónde se va a hospedar?',['I am staying at a hotel.','I am staying with my cousin.','I have the address here.'],['address','dirección']],
['Perfect. Do you have a connecting flight?','Perfecto. ¿Tiene un vuelo de conexión?',['No, it is a direct flight.','Yes, I change planes in Panama.','Yes, my next flight is at five.'],['connecting flight','vuelo de conexión']]]],
food:[4,[
['Of course. Would you like something to start?','Por supuesto. ¿Desea algo para empezar?',['Yes, a small salad, please.','No, thank you. Just the main course.','What soup do you have today?'],['main course','plato fuerte']],
['No problem. Are you allergic to anything?','Con gusto. ¿Es alérgico a algo?',['No, I can eat everything.','Yes, no peanuts, please.','I do not eat seafood.'],['seafood','mariscos']],
['Good, I will tell the kitchen. How spicy do you want your food?','Bien, le aviso a la cocina. ¿Qué tan picante quiere la comida?',['Not spicy, please.','A little spicy is fine.','Very spicy!'],['spicy','picante']],
['Got it. Would you like more drinks for the table?','Entendido. ¿Desean más bebidas para la mesa?',['Yes, two more lemonades.','We are fine, thank you.','Can we have some ice, please?'],['ice','hielo']],
['Right away. Is the table comfortable for you?','Enseguida. ¿Está cómodo en la mesa?',['Yes, it is perfect.','Can we sit near the window?','It is a little noisy here.'],['noisy','ruidoso']],
['Thank you for telling me. Is this your first time here?','Gracias por decirme. ¿Es su primera vez aquí?',['Yes, a friend recommended it.','No, I come here every month.','Yes, and I like the place.'],['every month','cada mes']]]],
small:[4,[
['Yummy! Who cooks at your house?','¡Qué rico! ¿Quién cocina en tu casa?',['My wife cooks very well.','I cook on Sundays.','We all help.'],['to cook','cocinar']],
['How nice. What is the weather like today?','Qué bien. ¿Cómo está el clima hoy?',['It is very hot.','It is raining.','It is sunny and nice.'],['weather','clima']],
['I see. How was your week?','Ya veo. ¿Cómo estuvo tu semana?',['It was busy but good.','I worked a lot.','It was very quiet.'],['busy','ocupado']],
['Thanks for sharing. What music do you like?','Gracias por contarme. ¿Qué música te gusta?',['I like vallenato.','I love salsa.','I listen to old songs.'],['song','canción']],
['Good choice! Do you have any pets?','¡Buena elección! ¿Tienes mascotas?',['I have a dog.','I have two cats.','No, I do not have pets.'],['pet','mascota']],
['I see. What did you watch on TV this week?','Ya veo. ¿Qué viste en televisión esta semana?',['I watched the news.','I watched a soccer game.','I did not watch TV.'],['news','noticias']]]]};
for(const k in MAS)G[k].splice(MAS[k][0],0,...MAS[k][1]);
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
/* Comprensión: qué debe traer una respuesta para que conteste cada pregunta, en el orden de la escena.
   Y=sí/no, N=número, T=tiempo, D=día u hora. "~" al inicio: también vale una respuesta corta y libre, como un nombre o un producto. */
const Y='yes|yeah|yep|no|nope|sure|of course|certainly|absolutely|okay|ok|not|maybe|i do|i am|it is|we do|don\'t|please';
const N='\\d|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|half|dozen';
const T='minute|hour|day|week|month|year|soon|today|tomorrow|tonight|now|fast|quick|until|depend';
const D='monday|tuesday|wednesday|thursday|friday|saturday|sunday|morning|afternoon|evening|night|noon|today|tomorrow|week|any time|anytime|any day|january|february|march|april|may|june|july|august|september|october|november|december|christmas';
const KW={
meet:['~name|i am|i\'m|call me','~from|live|born|colombia|city|town',"~work|job|make|build|own|business|manager|student|retired|sell|company|teach|driver|nurse|engineer|farmer|i am a|i'm a|store|unemployed|app|housewife|sales",N+'|years old|prefer not|secret|young|old','~like|love|enjoy|play|read|watch|listen|cook|walk|sleep|travel|music|rest|spend|usually','friend|family|wife|husband|son|daughter|child|kids|alone|myself|brother|sister|team|neighbor|cousin|mother|father|parents|nobody|girlfriend|boyfriend|dog|partner|people|colleague',Y+'|brother|sister|only child|siblings|'+N,'hot|cold|warm|small|big|beautiful|nice|friendly|river|quiet|noisy|people|town|city|pretty|busy|happy|safe|dangerous|place|weather|mountain|it is|it\'s|has','~eat|fish|rice|arepa|soup|bean|meat|chicken|cheese|food|cassava|plantain|yuca|egg|pork|beef|corn|sancocho|bread|typical|delicious','spanish|english|french|portuguese|italian|german|language|only|speak','morning|afternoon|evening|night|dinner|lunch|breakfast|when|family|work|home|sleep|coffee|sunset|sunrise|weekend|best|exercise|rest','want|need|because|travel|work|job|business|like|love|family|for|learn|study|talk|speak|help|customer|to '],
sell:['~sell|have|make|offer|product|distribute|food|coffee|bag|clothes|app|rice','quality|hand|fresh|natural|unique|special|good|best|cheap|price|made|make|colombia|organic|different|delicious|taste|last|strong|easy|new|local|because',N+'|dollar|peso|price|cost|depend|cheap|expensive|free|euro','small|medium|large|big|size|'+N+'|liter|gram|kilo|pound|box|bag',N+'|'+T+'|'+D,'~red|blue|black|white|green|yellow|orange|pink|purple|brown|gray|grey|gold|silver|color|all',Y+'|here|try|take|sample|go ahead|you can|sorry','hand|home|machine|natural|material|make|made|family|cook|factory|wood|cotton|leather|with|use|recipe|process|we |i ',N+'|'+T+'|start|since|family|open|began|new',Y+'|percent|discount|price|sorry|if you|'+N,'cash|card|transfer|bank|pay|online|dollar|peso|nequi|paypal|check|link|phone','card|whatsapp|email|phone|call|number|write|message|instagram|facebook|website|text|here|visit|office|store|'+N],
nego:[N+'|minimum|no minimum|any quantity|depend|start',N+'|dollar|peso|price|per box|depend|cost',Y+'|percent|discount|price|sorry|offer|if you|'+N,'half|now|delivery|pay|transfer|cash|credit|days|month|advance|bank|card|'+N,N+'|'+T+'|'+D+'|ready|ship','we|you|customer|i |pay|includ|free|share|company|buyer|seller|supplier','replace|return|refund|money back|photo|picture|change|new one|sorry|solve|send|call|free|insurance|exchange|give',Y+'|warranty|guarantee|month|year|check',N+'|depend|box|as many','~supermarket|store|restaurant|hotel|company|companies|shop|people|family|families|school|sell|work|customer|client|business|most',Y+'|send|sample|pay|tomorrow|free|'+D,'address|order|contract|sign|payment|email|document|id|name|number|need|send|confirm|nothing|money|deposit|decision|phone'],
phone:['~this is|speaking|i am|i\'m|my name|name','sorry|truck|problem|check|delay|late|driver|road|traffic|weather|rain|system|mistake|lost|know|order|accident|strike|stock|happened|because|wrong',N+'|'+T+'|'+D+'|arrive|date','offer|discount|free|call|send|refund|help|follow|check|solve|speak|change|deliver|give|money|try|talk|contact|nothing|sorry',N+'|number|moment|send|email|yes|no |sorry|check|find|have|wait|don\'t know','yes|sure|of course|slow|hear|call|repeat|said|again|sorry|better|okay|no problem|louder|i say',Y+'|complete|missing|everything|box|check|all|product|incomplete|think','me|assistant|name|call|ask|help|manager|secretary|office|boss|colleague|partner|will|service|team|marta','number|phone|call|this|office|send|whatsapp|'+N,Y+'|write|send|email|confirm|minute|can|will|'+D,D+'|free|day|fine|next|depend',N+'|'+D+'|any|after|before|o\'clock|early|late|time'],
app:['~help|show|order|sell|learn|teach|save|count|record|manage|make|let|give|organize|calculate|track|allow|send|find|sale|english|control|connect|people|store','~business|restaurant|famil|store|people|everyone|everybody|anyone|student|children|company|companies|farmer|teacher|school|customer|seller|for|me|barber|all','open|link|choose|type|name|start|phone|click|use|touch|press|write|download|install|easy|simple|select|tap|enter|internet|send|works','internet|offline|work|need|save|phone|without|problem|wait|later|connect|wifi|don\'t worry|data|still|sorry',N+'|free|dollar|peso|price|quote|cost|depend|month|cheap|pay|expensive|try','easy|simple|made|spanish|english|cheap|fast|better|unique|local|design|free|small|help|support|language|different|quality|because|no |never|only|custom',N+'|'+T+'|need|complex|simple',Y+'|panel|change|update|simple|easy|send|can|myself|yourself|admin',Y+'|safe|secure|data|protect|password|private|privacy|only you|share|encrypt|information','me|i |we|call|write|whatsapp|support|help|team|teach|email|contact|message|company','~restaurant|store|shop|barber|city|first|business|company|companies|school|farm|clients|customer|academy|hotel|sell|bakery|spa|church|many|use|brother|sister|friend|family|nobody','demo|show|logo|photo|meeting|send|call|talk|start|pay|sign|contract|need|idea|plan|visit|information|next|design|quote|let'],
air:['~to |flying|going|fly|go|travel|miami|madrid|new york','yes|sure|here|of course|moment|second|wait|sorry|passport|okay|lost|one|no ',N+'|bag|suitcase|carry|only|just|none|no ','window|aisle|middle|any|either|front|back|seat|prefer|matter|exit',Y+'|pack|myself|wife|husband|mother|by myself',Y+'|water|shampoo|perfume|bottle|only|nothing|liquid|medicine|any','take|out|pay|move|remove|leave|put|bag|open|change|how much|carry|something|buy|weigh|give','~vacation|holiday|business|work|visit|family|friend|tourism|tourist|study|wedding|conference|trip|pleasure|meeting|job|see|fun|travel|rest',N+'|'+T+'|'+D,'~hotel|house|friend|cousin|family|apartment|address|hostel|airbnb|with|at |in |brother|sister|aunt|uncle|home|center|downtown',Y+'|direct|connect|change|stop|flight|plane|next|'+N,'no|yes|what|where|when|how|which|who|can i|is |do i|thank|question'],
food:[N+'|just me|only me|alone|table|people|person|we are|myself','~water|lemonade|juice|beer|wine|coffee|tea|soda|coke|milk|drink|please|would like|can i|nothing','~chicken|soup|fish|meat|rice|salad|beef|pasta|pizza|steak|burger|recommend|menu|please|would like|i want|can i|vegetable|pork|egg|sandwich|special|shrimp','rice|salad|both|neither|please|potato|fries|nothing|none|yes|no ',Y+'|salad|soup|bread|main course|nothing|just|starter|cheese',Y+'|peanut|seafood|milk|egg|nut|allerg|everything|shrimp|gluten|nothing|eat|fish','spicy|not|little|very|medium|mild|no |hot|please|normal|lot|without',Y+'|drink|water|lemonade|juice|ice|beer|fine|more|another|soda|coffee|enough|'+N,Y+'|perfect|comfortable|fine|good|window|noisy|cold|hot|dark|small|sit|move|change|great|nice|air',Y+'|first|second|time|friend|every|always|before|here|never|often|came|last|'+N,'delicious|good|great|fine|perfect|cold|excellent|amazing|tasty|salty|wonderful|hot|love|like|thank|nice|well|bad|everything|very|needs','check|bill|card|coffee|dessert|no|yes|thank|pay|water|cake|ice cream|please|that is all|that\'s all|more|nothing|another|take|receipt'],
small:['fine|good|well|great|tired|cold|ok|okay|happy|sad|busy|sick|better|bad|so|excellent|hungry|sleepy|wonderful|not|thank|worried|relaxed|blessed','went|had|took|made|did|worked|woke|got|ate|drank|cooked|slept|cleaned|walked|studied|breakfast|coffee|work|talked|called|prayed|ran|bought|read|stayed|nothing|visited|played|was|helped|watched','wife|husband|children|child|kids|parents|alone|mother|father|son|daughter|brother|sister|family|friend|grand|myself|dog|cat|nobody|girlfriend|boyfriend|partner|with','~like|love|eat|bean|rice|arepa|soup|chicken|fish|meat|egg|salad|fruit|everything|favorite|prefer|enjoy','wife|husband|mother|father|i |me|we|my|daughter|son|sister|brother|grandmother|nobody|she|he|cook|everyone|all','hot|cold|warm|rain|sunny|sun|cloud|wind|cool|nice|good|bad|storm|humid|weather|fresh|terrible|beautiful|dry','good|busy|bad|quiet|great|work|fine|hard|long|tired|normal|nice|excellent|difficult|happy|terrible|relax|stress|boring|calm|was|had|easy','~vallenato|salsa|rock|pop|song|music|like|love|listen|reggaeton|classical|jazz|merengue|cumbia|romantic|all|everything|gospel',Y+'|dog|cat|bird|fish|pet|horse|parrot|have|had|used to|'+N,'~news|game|movie|series|soccer|football|show|program|nothing|watch|not|novela|soap|documentary|saw|netflix|cartoon|no ','going|go|visit|rest|work|stay|travel|play|sleep|clean|will|party|church|cook|family|nothing|want|plan|river|home|relax|watch|friend|know|shopping|spend','~go|visit|travel|see|want|would|paris|new york|beach|trip|europe|spain|egypt|japan|dream|cartagena|disney|world|italy|country|to ']};
const topic=k=>{const w=k.replace(/^~/,'').split('|').map(x=>/^\\d$/.test(x)?'\\d+':/ $/.test(x)?`\\b${x}`:x.length<4?`\\b${x}\\b`:`\\b${x}`);return new RegExp(w.join('|'),'i')};
const VERB=/'(m|re|ll|ve|d|s)\b|n't\b|\b(am|is|are|was|were|be|been|do|does|did|have|has|had|can|could|will|would|should|must|may|let|go(es|ing)?|went|like[sd]?|love[sd]?|want|need|sell|work|live|make|made|take|took|get|got|give|send|pay|call|write|speak|talk|help|use|try|show|know|think|see|saw|eat|ate|drink|cook|play|watch|listen|read|visit|travel|stay|start|buy|come|came|bring|offer|accept|deliver|arrive|ship|check|ask|wait|depends?|includes?|costs?|open|choose|change|move|study|learn|enjoy|prefer|recommend|replace|return|solve|put|leave|say|said|tell|told|hear|feel|find|keep|share|protect|teach|update|confirm|sign|rain|sleep|slept|rest|fly|pack|carry|sit)(s|ed|ing)?\b/i;
const toks=x=>x.toLowerCase().replace(/[’`]/g,"'").replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean);
const like=(a,b)=>{const x=toks(a),y=toks(b),z=[...y];let n=0;for(const w of x){const i=z.indexOf(w);if(i>=0){z.splice(i,1);n++}}return x.length+y.length?2*n/(x.length+y.length):0};
const LEX=new Set(Object.values(G).flat().flatMap(q=>[q[0],...q[2]]).flatMap(toks).concat('him her them us its their under over near before after always never sometimes usually also too then than great nice other more less big small old new good bad mine yours'.split(' ')));
const START=/^(yes|yeah|no|not|sure|of course|okay|ok|in|at|on|to|with|for|by|from|only|just|about|around|between|half|because|very|so|thank|thanks|good|maybe|every|once|twice|please)\b/i;
/* Devuelve null si la respuesta se entiende y contesta la pregunta; si no, el motivo y la frase más parecida */
function doubt(x,key,i,ej){const w=toks(x),k=KW[key]?.[i];if(!k||!ej?.length)return null;
 const [sim,best]=ej.map(e=>[like(x,e),e]).sort((a,b)=>b[0]-a[0])[0],no=(why,why_en)=>({why,why_en,guess:best,near:sim>=.45});
 if(ej.some(e=>same(e,x)))return null;
 if(!w.length||!/[a-z0-9]/i.test(x))return no('No alcancé a leer una respuesta.','I could not read an answer.');
 const neg=t=>/\b(can't|cannot|can not)\b/i.test(t);
 if(sim>=.4&&/\bcan\b|can't|cannot/i.test(x)&&/\bcan\b|can't|cannot/i.test(best)&&neg(x)!==neg(best))return no(neg(x)?"Dijiste can't, que significa no poder.":'Dijiste can, que significa sí poder.',neg(x)?"You said can't, the negative form.":'You said can, the positive form.');
 if(/\b(the|a|an|my|your|our|his|and|but|or|because|of|very|every|if|than)$/i.test(w.join(' '))||(/\bthat$/.test(w.join(' '))&&!VERB.test(w.slice(0,-1).join(' ').replace(/'s\b/g,''))))return no('La frase quedó incompleta.','The sentence is not complete.');
 if(/\b(i|you|we|they|he|she) wants? (today|tomorrow|now|yesterday|$)/i.test(w.join(' ')+' ')&&!/\b(what|if|as|when|whatever|how)\b/i.test(x))return no('A want le falta decir qué se quiere.','After want, say what is wanted.');
 if(/(\b[a-z']+\b)( \1){2}/i.test(w.join(' ')))return no('Se repite la misma palabra varias veces.','The same word is repeated.');
 const verb=VERB.test(x),short=k[0]==='~'&&w.length<=3&&!verb&&!/\b(i|you|we|they|he|she|it|that|this|yes|no|what|why)\b/i.test(x);
 if(!topic(k).test(x)&&!short)return no('Eso no parece contestar la pregunta.','That does not seem to answer the question.');
 if(!verb&&w.length>=3&&k[0]!=='~'&&sim<.45&&!START.test(w.join(' '))&&!new RegExp(`\\b(${N})\\b`,'i').test(x)&&w.some(y=>!LEX.has(y)&&!topic(k).test(y)))return no('No parece una frase completa.','It does not look like a complete sentence.');
 if(w.length>=9&&!verb)return no('No encontré un verbo en la frase.','I could not find a verb in the sentence.');
 return null}
const mine=c=>c.msgs.filter(m=>m.r==='u'&&!m.no);
/* De lo que el micrófono cree haber oído, la opción que contesta la pregunta y más se acerca a una respuesta posible */
const pick=(alts,key,i,ej)=>{const fit=a=>Math.max(0,...(ej||[]).map(e=>like(a,e))),ok=alts.filter(a=>!doubt(a,key,i,ej));if(!ok.length)return alts[0]||'';if(ok[0]===alts[0]&&fit(ok[0])>=.45)return ok[0];return ok.reduce((m,a)=>fit(a)>fit(m)+.2?a:m,ok[0])};
const last=t=>t.split(/(?<=[.!]) /).at(-1);
const same=(a,b)=>{const z=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,'').trim();return z(a)===z(b)};
return{check,same,doubt,pick,at:c=>mine(c).length,scenes:G,
 turn(c,key,text){const l=G[key],u=c.msgs.at(-1),fix=text?check(text,l[mine(c).length-1]?.[2]?.[0]):null,i=mine(c).length-1;
  if(text&&!fix&&!u.f){const d=doubt(text,key,i,l[i]?.[2]);if(d){u.no=1;const q=l[i];
   return{reply:'Sorry, I did not understand. '+last(q[0]),reply_es:'Perdón, no te entendí. '+last(q[1]),correction:null,words:[],suggestions:q[2],level:'',doubt:d}}}
  const q=l[i+1]||F;
  return{reply:q[0],reply_es:q[1],correction:fix,words:q[3]?[{en:q[3][0],es:q[3][1]}]:[],suggestions:q[2],level:''}},
 report(c,key){const u=mine(c),bad=c.msgs.filter(m=>m.c&&m.c.better),lost=c.msgs.filter(m=>m.no).length,free=u.filter(m=>m.f).length,p=(a,b)=>b?Math.round(a/b*100):0,len=u.filter(m=>m.x.trim().split(/\s+/).length>=4).length,tot=G[key].length;
  return{grammar:Math.max(0,p(u.length-free-bad.length,u.length-free+lost)),vocabulary:p(len,u.length),communication:Math.min(100,p(u.length,tot)),
   summary:`Respondiste ${u.length} de ${tot} preguntas. ${bad.length?`Clara te corrigió ${bad.length}.`:'Clara no encontró errores comunes.'}${lost?` No te entendió ${lost} ${lost===1?'vez':'veces'}.`:''}${free?` ${free} ${free===1?'respuesta quedó':'respuestas quedaron'} sin verificar.`:''}`,
   good:len?`Te animaste con respuestas largas, como "${u.map(m=>m.x).sort((a,b)=>b.length-a.length)[0]}"`:'Contestaste en la conversación, que es lo más difícil al comienzo.',
   next:[...new Set(bad.map(m=>m.c.better))].slice(0,3).concat(bad.length?[]:['Repite la escena sin tocar Ayuda','Contesta con frases más largas'])}}}})();
