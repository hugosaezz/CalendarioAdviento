/**
 * =====================================================================
 *  CALENDARIO DE ADVIENTO PERSONALIZADO — PLANTILLA EDITABLE
 * =====================================================================
 *
 *  ¡Hola Hugo! Este es el ÚNICO archivo que necesitas editar para
 *  personalizar todo el calendario para Lucía.
 *
 *  Cómo añadir fotos:
 *   1. Guarda la foto en la carpeta "imagenes/" (por ejemplo: dia1.jpg)
 *   2. Pon la ruta en el campo imagen: "imagenes/dia1.jpg"
 *   3. Si un día no lleva foto, déjalo vacío: ""
 *
 *  Cuando termines de probarlo y vayas a enviárselo a Lucía:
 *   - Cambia `mostrarBotonPrueba` a `false` (así no verá el botón de
 *     modo prueba, aunque tú siempre podrás activarlo añadiendo
 *     `?prueba=1` al final de la URL).
 */

const CONFIG_CALENDARIO = {
  // Datos principales
  destinataria: "Lucía",
  remitente: "Hugo",
  ano: 2026,

  // Pantalla 1 (la puerta)
  etiquetaPuerta: "DICIEMBRE HA LLEGADO",
  tituloPuerta: "Huguito te espera dentro",
  textoLlamar: "Llama para entrar",

  // Pantalla 2 (cabecera del calendario)
  etiquetaPara: "PARA",
  mensajeBienvenida:
    "Este diciembre, cada mañana tienes una sorpresa. 24 días en los que te recuerdo lo mucho que te quiero.",
  firma: "Con cariño, Hugo",

  // Modo de prueba:
  // - true: muestra un botón discreto abajo para abrir cualquier día al probarlo.
  // - false: oculta el botón (solo se abrirá cada día en su fecha real de diciembre).
  //   Truco: aunque esté en false, puedes abrirlo añadiendo ?prueba=1 a la dirección.
  mostrarBotonPrueba: false,
};

/**
 * Contenido de las 24 puertas (del 1 al 24 de diciembre).
 *
 * Campos disponibles en cada día:
 *  - dia:       Número del 1 al 24 (no cambiar)
 *  - etiqueta:  Texto pequeño arriba del título (ej. "Día 1 · Carta", "Vale especial", "Recuerdo")
 *  - titulo:    Título de la sorpresa
 *  - mensaje:   Tu mensaje (puedes usar \n para saltos de línea)
 *  - imagen:    (Opcional) Ruta a una foto, ej. "imagenes/dia1.jpg" o "" si no lleva
 *  - vale:      (Opcional) Texto de un vale/cupón especial, o "" si no lleva
 *  - enlace:    (Opcional) { texto: "Escuchar canción", url: "https://..." } o null
 */
const DIAS_CALENDARIO = [
  {
    dia: 1,
    etiqueta: "1 de diciembre · Comienza la magia",
    titulo: "Empieza nuestro diciembre",
    mensaje:
      "Bueno pequeña, te he hecho esto para que mi chica no se quede sin su calendario de adviento… y qué mejor calendario que uno hecho por y exclusivamente para ti.\n\nQuiero que cada mañana de diciembre empiece recordándote lo importante que eres para mí. Hasta Navidad, detrás de cada puerta te espera una pequeña sorpresa pensada solo para ti.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 2,
    etiqueta: "2 de diciembre · El primer recuerdo",
    titulo: "Cómo empezó todo",
    mensaje:
      "Hoy me apetecía volver atrás y recordar el principio de todo.\n\nEsta es una de nuestras primeras fotos, donde de repente la loca de Lucia me dice que le haga una foto con ella en la pared porque le hacia mucha gracia, de aquellos paseos que parecían no tener fin, donde poco a poco me iba dando cuenta de lo maravillosa y gran persona que eres… y de la suerte que tenía de haberte encontrado.",
    imagen: "imagenes/dia2.JPG",
    vale: "",
    enlace: null,
  },
  {
    dia: 3,
    etiqueta: "3 de diciembre · Para ti, siempre",
    titulo: "Por si hoy necesitas escucharlo",
    mensaje:
      "A veces con las prisas del día a día se nos olvida decir en voz alta las cosas más importantes, así que hoy quería dejártelo escrito aquí para que puedas volver a leerlo siempre que lo necesites.\n\nEstoy increíblemente orgulloso de la mujer que eres: de tu fuerza, de cómo sigues adelante incluso cuando las cosas se ponen cuesta arriba y de la forma tan bonita que tienes de querer a los tuyos.\n\nNunca dudes de todo lo que vales, pequeña. Y pase lo que pase, en los días buenos y en los no tan buenos, aquí vas a tener siempre mi mano y un abrazo esperándote.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 4,
    etiqueta: "4 de diciembre · Canción",
    titulo: "Mi primavera",
    mensaje:
      "La primavera siempre me recuerda a ti: a luz, a alegría y a esa sensación bonita de que todo florece cuando estás cerca. Por eso, cada vez que suena esta canción de Alejandro Astola me es imposible no pensar en ti:\n\n«Mi primavera, mi buena suerte,\nme queda media vida entera para quererte.\nCuando se acabe y nos reencarnemos,\nsaldré a buscarte en todas las siguientes hasta que te encuentre.»\n\nGracias por ser mi primavera todo el año. Dale al play y escúchala pensando en nosotros.",
    imagen: "imagenes/dia4.jpg",
    vale: "",
    enlace: {
      texto: "Escuchar «Mi primavera» en Spotify",
      url: "https://open.spotify.com/album/2L173gStk1b63vyfNo3WGJ",
    },
  },
  {
    dia: 5,
    etiqueta: "5 de diciembre · Pequeños detalles",
    titulo: "5 cosas que adoro de ti",
    mensaje:
      "A veces ni te das cuenta de todas las cosas tuyas que me enamoran cada día:\n\n1. La alegría que llevas siempre dentro y cómo la contagias a los demás a pesar de todo.\n2. Esa sonrisa preciosa que se te dibuja cuando me miras.\n3. Cómo te emocionas con cada pequeño detalle, lo que me da todavía más ganas de sorprenderte día a día.\n4. La forma en la que esos ojos me miran y esos bracitos me abrazan como si no hubiera nada más en el mundo.\n5. El corazón tan enorme que tienes y lo fácil que haces que me sienta en casa con solo tenerte a mi lado.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 6,
    etiqueta: "6 de diciembre · Plan navideño",
    titulo: "Luces de Navidad contigo",
    mensaje:
      "Diciembre se disfruta el doble cuando es de tu mano. Guárdate una tarde para este plan, porque ya lo tengo reservado para nosotros.",
    imagen: "",
    vale: "Vale por un paseo a ver las luces de Navidad de la mano y una cena donde tú elijas",
    enlace: null,
  },
  {
    dia: 7,
    etiqueta: "7 de diciembre · Foto robada",
    titulo: "Te pillé durmiendo",
    mensaje:
      "No podía faltar esta foto aquí. Tú durmiendo tan a gusto a mi lado (con espíritu navideño incluido) y yo aprovechando para inmortalizar el momento.\n\nSé que igual me matas por ponerla, pero es que hasta así, sin darte cuenta, me pareces preciosa y me sacas una sonrisa cada vez que la veo.",
    imagen: "imagenes/dia7.jpg",
    vale: "",
    enlace: null,
  },
  {
    dia: 8,
    etiqueta: "8 de diciembre · Mi lugar favorito",
    titulo: "Donde quiero estar siempre",
    mensaje:
      "A veces la gente busca sitios increíbles para desconectar del mundo, pero yo descubrí hace tiempo que mi lugar favorito no es un sitio… eres tú.\n\nNo importa lo largo que haya sido el día ni el lío que tenga en la cabeza: basta con abrazarte un segundo o escuchar tu voz para que todo vuelva a estar en calma.\n\nGracias por ser mi paz y mi sitio seguro, pequeña.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 9,
    etiqueta: "9 de diciembre · Sin dudarlo",
    titulo: "Te volvería a elegir mil veces",
    mensaje:
      "Si hoy pudiera volver atrás al día en que nos conocimos, sabiendo todo lo que íbamos a vivir, cada risa, cada abrazo y cada momento juntos… no cambiaría absolutamente nada.\n\nTe volvería a elegir una y mil veces más, pequeña. Porque conocerte es, sin ninguna duda, lo mejor que me ha pasado.\n\nQue tengas un día precioso hoy. Acuérdate de que pienso en ti.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 10,
    etiqueta: "10 de diciembre · Comodín especial",
    titulo: "Hoy mandas tú",
    mensaje:
      "Como ya llevamos 10 días de diciembre y te mereces un premio por ser la mejor novia del mundo, hoy te toca un comodín especial.\n\nDa igual si es un antojo de última hora, un plan improvisado o simplemente estar juntos sin hacer nada: en cuanto saques este vale, tus deseos son órdenes, pequeña.",
    imagen: "",
    vale: "Vale comodín: elige el plan o el capricho que quieras y yo digo que sí sin rechistar",
    enlace: null,
  },
  {
    dia: 11,
    etiqueta: "11 de diciembre · Reto del día",
    titulo: "Misión de hoy",
    mensaje:
      "Hoy no te toca leer un texto largo, te toca una pequeña misión para los dos:\n\n1. Cuando nos veamos hoy, me debes un abrazo de mínimo 10 segundos sin soltarnos.\n2. Tienes que decirme una cosa que te apetezca hacer conmigo antes de que acabe el año.\n3. A cambio, yo te debo un beso enorme y el próximo café o capricho que se te antoje.\n\n¿Aceptas el reto, pequeña?",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 12,
    etiqueta: "12 de diciembre · Mitad de camino",
    titulo: "12 momentos contigo que no cambio por nada",
    mensaje:
      "Ya llegamos a la mitad del calendario, así que hoy tocan 12 pequeños momentos a tu lado que me hacen el más feliz del mundo:\n\n1. Cuando nos reímos tanto de una tontería que casi ni podemos hablar.\n2. El primer abrazo después de un día sin vernos.\n3. Quedarnos hablando hasta tarde sin mirar el reloj.\n4. Ir de tu mano paseando sin ninguna prisa.\n5. Ver cómo se te ilumina la cara cuando algo te hace ilusión.\n6. Estar pegados sin hacer nada y sentir que no falta absolutamente nada.\n7. Esas noches de peli y manta en las que el tiempo pasa volando.\n8. Esas miradas cómplices en las que nos entendemos sin decir ni una palabra.\n9. Cualquier plan improvisado que acaba siendo el mejor del día.\n10. Escuchar tu voz cuando tengo un mal día y notar que todo mejora.\n11. Imaginar viajes y futuros juntos contigo.\n12. Y, sobre todo, saber que aún nos quedan mil momentos más por vivir.\n\nGracias por esta primera mitad de diciembre… y por cada día a tu lado, pequeña.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 13,
    etiqueta: "13 de diciembre · Para hablar hoy",
    titulo: "3 preguntas para ti",
    mensaje:
      "Hoy no te toca solo leer… ¡te toca responder! Piénsalas un segundo y me las dices luego cuando nos veamos (o por mensaje):\n\n1. ¿Cuál ha sido tu momento favorito nuestro de este año?\n2. Si mañana mismo nos pudiéramos escapar juntos a cualquier sitio, ¿dónde me llevarías?\n3. ¿Qué canción suena y te hace pensar en nosotros al instante?\n\nPrometo responderte yo también a las tres, mi niña.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 14,
    etiqueta: "14 de diciembre · ¡A por la semana!",
    titulo: "Un lunes más bonito contigo",
    mensaje:
      "Sé que los lunes siempre cuestan un poquito más, así que quería ser el primero en darte un chute de energía nada más empezar la semana.\n\nSolo quedan 10 días para Nochebuena, mi niña, y pase lo que pase esta semana acuérdate de que puedes con todo y de que yo siempre estoy aquí animándote.\n\nSonríe, que te queda preciosa, y a comerte el lunes.",
    imagen: "",
    vale: "Vale por desconectar conmigo hoy (o cuando tú quieras) y olvidarnos del estrés un buen rato",
    enlace: null,
  },
  {
    dia: 15,
    etiqueta: "15 de diciembre · Mi mejor regalo",
    titulo: "No necesito pedir nada esta Navidad",
    mensaje:
      "Todo el mundo anda estos días pensando qué pedir por Navidad, haciendo listas y buscando el regalo perfecto.\n\nYo hace tiempo que no necesito pedir nada, mi niña. Porque el mejor regalo que me podía traer la vida ya lo tengo conmigo, me abraza, me hace reír y me alegra los días con solo existir.\n\nGracias por ser lo más bonito que tengo.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 16,
    etiqueta: "16 de diciembre · Nuestro pacto",
    titulo: "Un trato entre tú y yo",
    mensaje:
      "Quedan 8 días para Nochebuena y hoy quiero proponerte un trato muy serio, mi niña:\n\nTú prometes no olvidarte nunca de lo increíble que eres (ni siquiera en los días en los que estés más cansada), y yo prometo recordártelo siempre que haga falta con un abrazo fuerte y un beso.\n\nY si aceptas el trato, viene con extra incluido abajo.",
    imagen: "",
    vale: "Vale por una merienda o cena de tu antojo favorito esta semana, paga Huguito",
    enlace: null,
  },
  {
    dia: 17,
    etiqueta: "17 de diciembre · ¡Solo queda una semana!",
    titulo: "7 días para Nochebuena",
    mensaje:
      "Hoy queda exactamente una semana para Nochebuena, mi niña, y me hace muchísima ilusión estar viviendo esta cuenta atrás contigo.\n\nA veces me paro a pensar en lo rápido que pasa el tiempo, pero contigo siento que cada día suma algo bonito: una risa, una charla, un abrazo que lo arregla todo.\n\nQue tengas un jueves precioso. Ya queda nada para Navidad… y para la puerta dorada.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 18,
    etiqueta: "18 de diciembre · Último empujón",
    titulo: "Lo orgulloso que estoy de ti",
    mensaje:
      "Hoy quería aprovechar esta puerta para recordarte algo muy importante, mi niña: estoy increíblemente orgulloso de ti.\n\nSé lo duro que le estás dando y todas las horas de esfuerzo que llevas encima, pero ya no te queda absolutamente nada para acabar estos exámenes. Un último empujón y por fin vas a poder respirar tranquila y disfrutar de la Navidad como te mereces.\n\nAdmiro muchísimo tu constancia, tu fuerza y cómo eres capaz de sacarlo todo adelante sin perder nunca esa luz tan bonita que tienes. Eres mucho más capaz de lo que a veces crees, y yo no tengo ninguna duda de que te los vas a comer con patatas.\n\nEn cuanto termines, nos toca celebrarlo por todo lo alto y descansar juntos. Muchísimo ánimo hoy… te quiero muchísimo y siempre estoy aquí para ti.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 19,
    etiqueta: "19 de diciembre · Mirando adelante",
    titulo: "Todo lo que nos queda por vivir",
    mensaje:
      "Ya solo quedan 5 días para Navidad, mi niña, y cuanto más se acerca el final del año más me emociona pensar en todo lo que nos queda por delante.\n\nMe ilusiona muchísimo imaginar todos los viajes, las risas, las cenas improvisadas, los días tranquilos y las locuras que todavía tenemos que vivir juntos.\n\nNo sé qué nos traerá el año que viene, pero mientras sea de tu mano sé que va a ser increíble. Disfruta mucho de este sábado… te quiero muchísimo.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 20,
    etiqueta: "20 de diciembre · Cuenta atrás",
    titulo: "20 días contigo",
    mensaje:
      "Ya hemos abierto 20 puertas juntos, mi niña, y si te soy sincero, lo más bonito de todo este calendario no ha sido prepararlo… ha sido imaginar tu carita cada mañana al abrirlo.\n\nSolo quedan 4 días para Nochebuena y me hace feliz saber que, aunque el calendario se acabe el 24, a nosotros todavía nos quedan infinitos días por delante para seguir sorprendiéndonos.\n\nDisfruta mucho de este domingo… te quiero con locura.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 21,
    etiqueta: "21 de diciembre · ¡Último examen!",
    titulo: "¡Enhorabuena, mi niña!",
    mensaje:
      "¡Por fin llegó el último examen antes de Navidad, mi niña!\n\nAntes incluso de que entres a hacerlo, quería darte la enhorabuena por todo el curro que te has pegado estas semanas y por todos los exámenes que ya te has quitado de encima. Solo yo sé las horas que le has echado, el esfuerzo, el cansancio y las ganas que le has puesto.\n\nPase lo que pase hoy, quiero que tengas clarísimo que estoy orgullosísimo de ti y de cómo has luchado hasta el final. Eres una persona increíblemente capaz, con una fuerza y una cabeza admirables, y no tengo ni la más mínima duda de que vas a conseguir absolutamente todo lo que te propongas en la vida.\n\nSal ahí tranquila, confía en ti como yo confío en ti, y a por este último antes de las fiestas. ¡Por fin toca desconectar un poquito y disfrutar de la Navidad como te mereces! Te quiero muchísimo.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 22,
    etiqueta: "22 de diciembre · Promesas",
    titulo: "Mis promesas para ti",
    mensaje:
      "Antes de que acabe el año, quiero dejarte por escrito tres promesas:\n\n1. Seguir cuidándote y escuchándote siempre que lo necesites.\n2. No dejar nunca de intentar sacarte una sonrisa, incluso en los días difíciles.\n3. Seguir eligiéndote y demostrándote cada día cuánto te quiero.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 23,
    etiqueta: "23 de diciembre · Víspera de Nochebuena",
    titulo: "Mañana es el gran día",
    mensaje:
      "Ya solo queda una puerta… la dorada.\n\nGracias por haber compartido conmigo estos 23 días (y todos los demás). Descansa mucho hoy, pequeña, que mañana llega la última sorpresa.",
    imagen: "",
    vale: "",
    enlace: null,
  },
  {
    dia: 24,
    etiqueta: "24 de diciembre · EL GRAN DÍA",
    titulo: "¡Feliz Navidad, mi niña!",
    mensaje:
      "Por fin has abierto la puerta dorada, mi niña.\n\nHace 24 días empecé este calendario con una sola idea en la cabeza: que cada mañana de diciembre te despertaras sabiendo lo muchísimo que significas para mí. Y ahora que llegamos al final, me doy cuenta de que ni 24 puertas ni mil bastarían para contarte todo lo que siento por ti.\n\nGracias por este año tan bonito a tu lado. Gracias por cada paseo sin fin, por tu alegría contagiosa, por cómo te emocionas con los pequeños detalles, por esos abrazos en los que se para el mundo y por enseñarme cada día lo increíble que es querer y sentirse querido así.\n\nEstoy orgullosísimo de la mujer que eres, de tu fuerza y de tu corazón enorme. Me hace la persona más feliz del mundo poder celebrar esta Navidad contigo, y solo le pido al año que viene seguir sumando momentos, viajes, risas y noches de peli y manta siempre de tu mano.\n\nFelices fiestas, mi niña. Eres mi primavera en pleno invierno y el mejor regalo que me ha dado la vida.\n\nTe quiero muchísimo, hoy y siempre.",
    imagen: "",
    vale: "Vale por un abrazo enorme de Nochebuena, mil besos… y por toda una vida de Navidades juntos",
    enlace: null,
  },
];
