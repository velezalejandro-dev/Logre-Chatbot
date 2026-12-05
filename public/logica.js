// Motor de reglas de Logré: 100% determinista, sin IA y sin costo.
// Cada tema tiene palabras clave, unas preguntas con opciones y una regla que
// arma el veredicto. Para ajustar la lógica, edita los TEMAS de abajo.

export const PIE =
  "Logré es un chat basado en las ideas de grandes autores de finanzas personales. La decisión es tuya: tú decides al final.";

// Autores en los que se inspira Logré. Las ideas están escritas con palabras propias.
export const AUTORES = {
  richards: "Carl Richards",
  housel: "Morgan Housel",
  bogle: "John C. Bogle",
  graham: "Benjamin Graham",
  sethi: "Ramit Sethi",
};
// Un consejo con la firma del autor que lo inspira.
const idea = (autor, texto) => ({ texto, autor: AUTORES[autor] });

const VEREDICTO = { verde: "🟢 Tiene sentido", amarillo: "🟡 Pausa y revisa", rojo: "🔴 Alto riesgo" };

const SI = { label: "Sí", value: "si", kw: ["si", "claro", "obvio", "correcto", "asi es"] };
const NO = { label: "No", value: "no", kw: ["no", "nop", "nada", "ninguno", "ninguna", "todavia no"] };

// ---------------------------------------------------------------------------
// TEMAS
// kw: palabras o frases que activan el tema (sin tildes, en minúscula).
// preguntas: se hacen en orden. Cada opción puede traer kw para reconocer
//            respuestas escritas a mano, o para pre-llenarse desde la primera frase.
// evaluar(r, ctx): r = respuestas { idPregunta: value }, ctx.monto = monto detectado.
//                  Devuelve { color, titulo?, puntos: [], cierre }.
//                  Cada punto es un texto, o idea("autor", texto) para mostrar de quién es la idea.
// ---------------------------------------------------------------------------
export const TEMAS = [
  {
    id: "estafa",
    nombre: "Me ofrecen ganancias garantizadas",
    kw: ["garantizado", "garantizada", "garantizan", "doblar tu plata", "duplicar", "duplicas", "piramide", "captadora",
      "multinivel", "ganancia diaria", "ganancias diarias", "rentabilidad fija mensual", "sin riesgo", "te devuelven el doble"],
    preguntas: [],
    evaluar: () => ({
      color: "rojo",
      puntos: [
        "Ganancias altas, rápidas y \"garantizadas\" son la señal número uno de estafa. Si fuera tan seguro, no te lo estarían ofreciendo a ti.",
        "Las captadoras ilegales y pirámides pagan a los primeros con la plata de los nuevos, hasta que se caen.",
        idea("graham", "Invertir es proteger primero tu capital y buscar un rendimiento razonable. Lo que promete mucho más que eso es especulación disfrazada."),
        "Verifica en la Superintendencia Financiera si la entidad está vigilada antes de entregar un solo peso.",
        "La urgencia (\"solo hoy\", \"quedan pocos cupos\") es una táctica de presión, no una oportunidad.",
      ],
      cierre: "¿Quién te lo ofreció y qué gana esa persona si tú entras?",
    }),
  },
  {
    id: "vender",
    nombre: "Vender porque el mercado cae",
    kw: ["vender", "vendo", "venda", "salirme", "sacar mi plata", "retirar", "cae", "cayendo", "caida", "bajando", "baja",
      "perdiendo", "panico", "miedo", "crisis", "en rojo"],
    preguntas: [
      { id: "necesita", texto: "¿Vas a necesitar este dinero en los próximos 2 años?", opciones: [SI, NO] },
      {
        id: "motivo", prellenar: true, texto: "¿Qué te mueve a vender?",
        opciones: [
          { label: "Miedo a que siga cayendo", value: "miedo", kw: ["miedo", "panico", "susto", "nervios", "cayendo", "caida"] },
          { label: "Necesito el dinero", value: "necesito", kw: ["necesito", "lo necesito"] },
          { label: "Cambió mi plan o mi meta", value: "plan", kw: ["plan", "meta", "cambio"] },
          { label: "Me ofrecieron algo mejor", value: "mejor", kw: ["mejor", "ofrecieron", "otra opcion"] },
        ],
      },
    ],
    evaluar: (r) => {
      if (r.motivo === "mejor")
        return {
          color: "rojo",
          puntos: [
            "\"Algo mejor\" justo cuando estás asustado es el momento favorito de los vendedores.",
            "Desconfía de rendimientos altos prometidos o garantizados.",
            "Compara costos, riesgo y quién se gana la comisión si te cambias.",
          ],
          cierre: "¿Quién te ofreció la alternativa y qué gana si te cambias?",
        };
      if (r.necesita === "si")
        return {
          color: "amarillo",
          puntos: [
            "Si necesitas el dinero en menos de 2 años, tenerlo en algo seguro sí tiene sentido.",
            "Vende solo lo que vas a necesitar, no todo.",
            "Para el futuro: el dinero de corto plazo no debería estar en inversiones que suben y bajan.",
          ],
          cierre: "¿Cuánto necesitas exactamente y para cuándo?",
        };
      if (r.motivo === "plan")
        return {
          color: "amarillo",
          puntos: [
            "Cambiar de estrategia es válido si cambió tu vida, no si cambió el mercado.",
            "Si lo haces, hazlo por partes durante varias semanas o meses.",
            idea("bogle", "Cada movimiento tiene costos (comisiones, impuestos) que se comen tu rentabilidad. Moverse poco suele ganar."),
          ],
          cierre: "Si el mercado estuviera subiendo, ¿igual harías este cambio?",
        };
      return {
        color: "rojo",
        puntos: [
          idea("richards", "Vender por miedo cuando todo cae convierte una baja temporal en una pérdida real. Esa brecha entre lo que rinde la inversión y lo que gana quien la tiene es comportamiento, no mala suerte."),
          idea("graham", "El mercado es como un socio emocional que cada día te ofrece un precio distinto. No estás obligado a venderle cuando él está en pánico."),
          idea("housel", "Ver caer tus inversiones es el precio de entrada de la renta variable, no una multa por haber hecho algo mal."),
          "Si la caída no te deja dormir, quizá tu nivel de riesgo es alto. Ajústalo con calma cuando pase la tormenta, no en pleno pánico.",
        ],
        cierre: "Si no miraras el saldo durante un año, ¿cambiaría algo en tu vida?",
      };
    },
  },
  {
    id: "deuda",
    nombre: "¿Pago deudas o ahorro?",
    kw: ["deuda", "deudas", "debo", "abonar", "abono", "tarjeta de credito", "tarjeta", "credito de consumo", "libranza",
      "pagar el credito", "prepagar", "pago o ahorro", "pagar o ahorrar"],
    preguntas: [
      { id: "colchon", texto: "¿Tienes al menos un mes de gastos ahorrado para emergencias?", opciones: [SI, NO] },
      {
        id: "tasa", prellenar: true, texto: "¿Qué tan cara es tu deuda?",
        opciones: [
          { label: "Alta: tarjeta o consumo (más de 20% anual)", value: "alta", kw: ["alta", "tarjeta", "consumo", "cara"] },
          { label: "Media: entre 10% y 20% anual", value: "media", kw: ["media", "medio"] },
          { label: "Baja: hipoteca o crédito barato (menos de 10%)", value: "baja", kw: ["baja", "hipoteca", "barato", "vivienda"] },
          { label: "No sé la tasa", value: "nose", kw: ["no se", "ni idea", "no la se"] },
        ],
      },
    ],
    evaluar: (r) => {
      const base = r.colchon === "no"
        ? [idea("housel", "Deja margen de error: arma primero un mini colchón de 1 mes de gastos. Sin él, cualquier imprevisto te devuelve a la deuda.")]
        : [];
      const cierre = "¿Cuál de tus deudas tiene la tasa más alta y cuánto debes en ella?";
      if (r.tasa === "alta")
        return {
          color: "verde", titulo: "Paga la deuda primero",
          puntos: [...base,
            "Pagar una deuda al 25% anual es como ganarte un 25% seguro. Ninguna inversión normal te garantiza eso.",
            "Ataca primero la de tasa más alta y paga el mínimo en las demás.",
            "Cuando la termines, pasa esa cuota a ahorro: ya sabes vivir sin esa plata."],
          cierre,
        };
      if (r.tasa === "media")
        return {
          color: "amarillo", titulo: "Haz las dos cosas",
          puntos: [...base,
            "Con tasas medias, una mezcla funciona: abona extra a la deuda y ahorra algo en paralelo.",
            "Así avanzas en las dos y no dependes del crédito en una emergencia."],
          cierre,
        };
      if (r.tasa === "baja")
        return {
          color: "verde", titulo: "Prioriza ahorrar",
          puntos: [...base,
            "Una deuda barata y de largo plazo (como la hipoteca) no es urgente prepagarla.",
            "Prioriza tu fondo de emergencia y el ahorro de largo plazo.",
            "Si prepagar te da tranquilidad, también es válido: la paz mental cuenta."],
          cierre,
        };
      return {
        color: "amarillo", titulo: "Primero averigua la tasa",
        puntos: [...base,
          "Pide al banco la tasa efectiva anual (EA) y el saldo total de cada deuda.",
          "Si es tarjeta o crédito de consumo, casi seguro es alta: prioriza pagarla."],
        cierre,
      };
    },
  },
  {
    id: "especular",
    nombre: "Cripto, trading o \"la acción que va a subir\"",
    kw: ["cripto", "criptomoneda", "criptomonedas", "bitcoin", "btc", "ethereum", "trading", "forex", "apalancamiento",
      "se va a disparar", "va a subir", "multiplicar", "nft", "memecoin", "opciones binarias"],
    preguntas: [
      {
        id: "porcentaje", texto: "¿Qué parte de tus ahorros pondrías ahí?",
        opciones: [
          { label: "Menos del 5%", value: "bajo" },
          { label: "Entre 5% y 20%", value: "medio" },
          { label: "Más del 20%", value: "alto", kw: ["todo", "la mitad", "mucho"] },
        ],
      },
      { id: "promesa", texto: "¿Esperas o te prometen ganancias altas y rápidas?", opciones: [SI, NO] },
      { id: "base", texto: "¿Ya tienes tu fondo de emergencia y tu ahorro de largo plazo andando?", opciones: [SI, NO] },
    ],
    evaluar: (r) => {
      const puntos = [idea("graham", "Esto es especular, no invertir: el precio depende de lo que otros quieran pagar mañana, no de lo que el activo produce.")];
      if (r.promesa === "si") puntos.push("Ganancias altas y rápidas vienen con riesgo alto de perder. Si te dicen \"garantizado\", desconfía.");
      if (r.porcentaje === "alto") puntos.push("Más del 20% de tus ahorros en algo especulativo puede cambiarte la vida para mal si sale mal.");
      if (r.base === "no") puntos.push("Primero la base: colchón y ahorro de largo plazo. La especulación va al final, nunca al principio.");
      const verde = r.porcentaje === "bajo" && r.base === "si" && r.promesa === "no";
      if (verde) puntos.push(idea("richards", "Si es una parte pequeña, con tu base cubierta y como dinero que podrías perder sin cambiar tu vida, puede ser una forma de aprender."));
      const rojo = r.porcentaje === "alto" || r.base === "no";
      return { color: verde ? "verde" : rojo ? "rojo" : "amarillo", puntos, cierre: "¿Estarías tranquilo si mañana ese dinero valiera la mitad?" };
    },
  },
  {
    id: "negocio",
    nombre: "Invertir en el negocio de alguien",
    kw: ["negocio", "emprendimiento", "socio", "socia", "sociedad", "restaurante", "startup", "montar", "me ofrece invertir",
      "invertir en su"],
    preguntas: [
      {
        id: "porcentaje", texto: "¿Qué parte de tus ahorros representa?",
        opciones: [
          { label: "Menos del 10%", value: "bajo" },
          { label: "Entre 10% y 30%", value: "medio" },
          { label: "Más del 30%", value: "alto", kw: ["todo", "la mitad", "mucho"] },
        ],
      },
      { id: "escrito", texto: "¿Hay un acuerdo por escrito (qué recibes, cuándo y qué pasa si sale mal)?", opciones: [SI, NO] },
      {
        id: "perder", texto: "Si perdieras todo ese dinero, ¿qué pasaría?",
        opciones: [
          { label: "Me dolería, pero mi vida sigue igual", value: "ok", kw: ["sigue igual", "nada", "me dolería"] },
          { label: "Afectaría mis metas o mi tranquilidad", value: "afecta", kw: ["metas", "tranquilidad", "afectaria"] },
          { label: "Afectaría la relación con esa persona", value: "relacion", kw: ["relacion", "amistad"] },
        ],
      },
    ],
    evaluar: (r) => {
      const puntos = ["Invertir en el negocio de alguien es de alto riesgo: la mayoría de negocios nuevos no salen como se planean."];
      if (r.porcentaje === "alto") puntos.push(idea("bogle", "Más del 30% de tus ahorros en un solo negocio es concentrar demasiado. Diversificar es la única protección que no cuesta."));
      if (r.escrito === "no") puntos.push("Sin acuerdo escrito, un malentendido puede costarte el dinero y la amistad. Pon todo por escrito antes de entregar un peso.");
      if (r.perder === "relacion") puntos.push("Si perderlo dañaría la relación, considera ayudar de otra forma: consejo, contactos o comprando sus productos.");
      if (r.perder === "afecta") puntos.push("Si perderlo afectaría tus metas, es más dinero del que deberías arriesgar aquí.");
      const verde = r.porcentaje === "bajo" && r.escrito === "si" && r.perder === "ok";
      if (verde) puntos.push("Si es una cantidad que puedes perder sin cambiar tu vida, apoyar a alguien en quien crees puede valer la pena.");
      const rojo = r.porcentaje === "alto" || r.perder === "afecta";
      return { color: verde ? "verde" : rojo ? "rojo" : "amarillo", puntos, cierre: "¿Le darías ese dinero a un desconocido con el mismo plan de negocio?" };
    },
  },
  {
    id: "prestar",
    nombre: "Prestarle plata a alguien",
    kw: ["prestar", "prestarle", "presto", "me pide prestado", "me pidio prestado", "pide plata", "pidio plata", "fiar"],
    preguntas: [
      { id: "perderlo", texto: "¿Podrías darlo por perdido sin que te afecte?", opciones: [SI, NO] },
      {
        id: "historial", texto: "¿Esa persona te ha pagado antes?",
        opciones: [
          { label: "Sí, siempre ha cumplido", value: "cumple", kw: ["cumplido", "cumple", "siempre"] },
          { label: "No ha cumplido antes", value: "incumple", kw: ["no ha cumplido", "nunca", "no me pago"] },
          { label: "Es la primera vez", value: "primera", kw: ["primera"] },
        ],
      },
    ],
    evaluar: (r) => {
      const puntos = ["Una regla útil: presta solo lo que estarías dispuesto a regalar."];
      if (r.historial === "incumple") puntos.push("Si ya incumplió antes, lo más probable es que vuelva a pasar.");
      if (r.perderlo === "no") puntos.push("Puedes ayudar con una parte, o de otras formas, sin poner en riesgo tus metas.");
      puntos.push("Pon por escrito el monto y la fecha de pago, aunque sea familia: eso protege la relación.");
      const color = r.historial === "incumple" || r.perderlo === "no" ? (r.historial === "incumple" && r.perderlo === "no" ? "rojo" : "amarillo") : "verde";
      return { color, puntos, cierre: "¿Qué pasaría con la relación si no te paga?" };
    },
  },
  {
    id: "vivienda",
    nombre: "Comprar vivienda o arrendar",
    kw: ["casa", "apartamento", "apto", "vivienda", "hipoteca", "hipotecario", "arrendar", "arriendo", "leasing habitacional",
      "cuota inicial", "finca raiz"],
    preguntas: [
      {
        id: "tiempo", texto: "¿Cuánto tiempo piensas vivir ahí?",
        opciones: [
          { label: "Menos de 5 años", value: "corto" },
          { label: "5 años o más", value: "largo", kw: ["toda la vida", "muchos años"] },
          { label: "No sé", value: "nose", kw: ["no se", "ni idea"] },
        ],
      },
      {
        id: "inicial", texto: "¿Tienes la cuota inicial (al menos 30%) y además tu fondo de emergencia?",
        opciones: [
          { label: "Sí, las dos", value: "ambas", kw: ["las dos", "ambas"] },
          { label: "Solo la cuota inicial", value: "solo", kw: ["solo la cuota", "solo"] },
          { label: "Todavía no", value: "no", kw: ["todavia", "no"] },
        ],
      },
      { id: "cuota", texto: "¿La cuota mensual sería menos del 30% de tus ingresos?", opciones: [SI, NO] },
    ],
    evaluar: (r) => {
      const puntos = ["Comprar tiene costos que no se ven: escrituras, impuestos, administración y mantenimiento."];
      if (r.tiempo === "corto") puntos.push("Si vas a quedarte menos de 5 años, arrendar suele salir mejor: comprar y vender cuesta y se come la ganancia.");
      if (r.inicial === "solo") puntos.push("No vacíes tu colchón en la cuota inicial: el primer imprevisto en la casa nueva te llevaría a deuda cara.");
      if (r.inicial === "no") puntos.push("Arrendar mientras ahorras la cuota inicial no es botar la plata: es comprar flexibilidad.");
      if (r.cuota === "no") puntos.push("Una cuota de más del 30% de tus ingresos te deja sin aire ante cualquier cambio.");
      const verde = r.tiempo === "largo" && r.inicial === "ambas" && r.cuota === "si";
      if (verde) puntos.push(idea("housel", "No tiene que ser la decisión más rentable en una hoja de cálculo: tiene que ser razonable para tu vida. Con estabilidad, cuota inicial y colchón, comprar puede serlo."));
      const rojo = r.cuota === "no" || (r.inicial === "no" && r.tiempo !== "largo");
      return { color: verde ? "verde" : rojo ? "rojo" : "amarillo", puntos, cierre: "¿Quieres comprar por tus metas de vida o porque sientes que \"ya toca\"?" };
    },
  },
  {
    id: "carro",
    nombre: "Comprar o cambiar de carro",
    kw: ["carro", "moto", "vehiculo", "auto", "camioneta", "carro nuevo", "cambiar el carro"],
    preguntas: [
      {
        id: "pago", prellenar: true, texto: "¿Cómo lo pagarías?",
        opciones: [
          { label: "De contado", value: "contado", kw: ["contado", "efectivo"] },
          { label: "Con crédito", value: "credito", kw: ["credito", "financiado", "prestamo"] },
          { label: "Leasing o renting", value: "leasing", kw: ["leasing", "renting"] },
        ],
      },
      {
        id: "actual", texto: "¿Cómo está tu vehículo actual?",
        opciones: [
          { label: "Funciona bien", value: "bien", kw: ["bien", "funciona"] },
          { label: "Me sale caro en arreglos", value: "caro", kw: ["arreglos", "taller", "danado", "caro"] },
          { label: "No tengo vehículo", value: "ninguno", kw: ["no tengo"] },
        ],
      },
      {
        id: "peso", texto: "Sumando cuota, seguro, SOAT, gasolina y parqueadero, ¿cuánto sería frente a tus ingresos?",
        opciones: [
          { label: "Menos del 15%", value: "bajo" },
          { label: "Entre 15% y 25%", value: "medio" },
          { label: "Más del 25%", value: "alto" },
        ],
      },
    ],
    evaluar: (r) => {
      const puntos = [];
      if (r.actual !== "ninguno" || r.pago === "credito")
        puntos.push("Un carro nuevo pierde buena parte de su valor en los primeros años" +
          (r.pago === "credito" ? ", y con crédito además pagas intereses sobre algo que se deprecia." : "."));
      if (r.actual === "bien") {
        puntos.push("Si el tuyo funciona bien, seguir con él suele ser la opción que más libertad te da.");
        puntos.push(idea("housel", "La gente casi nunca te admira por tu carro: se fija en el carro, no en ti."));
      }
      if (r.actual === "caro") puntos.push("Si los arreglos ya cuestan casi lo mismo que una cuota, cambiar puede tener sentido. Considera también un usado en buen estado.");
      if (r.peso === "alto") puntos.push("Más del 25% de tus ingresos en el carro es demasiado: te deja sin margen para ahorrar o para imprevistos.");
      if (r.peso !== "alto") puntos.push(idea("sethi", "Si un buen carro es algo que de verdad valoras, gástale sin culpa, pero recorta en cosas que no te importan para pagarlo."));
      const rojo = r.peso === "alto";
      const verde = !rojo && r.pago === "contado" && r.actual !== "bien" && r.peso === "bajo";
      return { color: rojo ? "rojo" : verde ? "verde" : "amarillo", puntos, cierre: "¿Es una necesidad real o ganas de algo nuevo? Las dos son válidas, pero cambian la decisión." };
    },
  },
  {
    id: "gasto",
    nombre: "Un gasto grande o un gusto",
    kw: ["viaje", "viajar", "vacaciones", "celular", "iphone", "televisor", "computador", "ropa", "darme un gusto", "regalo",
      "fiesta", "boda", "matrimonio", "gastar", "comprarme", "me quiero comprar", "a cuotas"],
    preguntas: [
      {
        id: "pago", prellenar: true, texto: "¿Cómo lo pagarías?",
        opciones: [
          { label: "De contado, con plata que ya tengo", value: "contado", kw: ["contado", "efectivo", "ya tengo"] },
          { label: "Con tarjeta a cuotas", value: "cuotas", kw: ["cuotas", "tarjeta"] },
          { label: "Con un crédito", value: "credito", kw: ["credito", "prestamo"] },
        ],
      },
      {
        id: "metas", texto: "¿Afecta tu ahorro o tus metas?",
        opciones: [
          { label: "No, está en mi presupuesto", value: "no", kw: ["presupuesto", "no"] },
          { label: "Un poco", value: "poco", kw: ["poco"] },
          { label: "Sí, bastante", value: "mucho", kw: ["bastante", "mucho", "si"] },
        ],
      },
      {
        id: "tiempo", texto: "¿Hace cuánto lo quieres?",
        opciones: [
          { label: "Hace más de un mes", value: "largo", kw: ["meses", "ano", "mes"] },
          { label: "Lo decidí hace poco", value: "impulso", kw: ["hoy", "ayer", "poco", "ahora"] },
        ],
      },
    ],
    evaluar: (r) => {
      const puntos = [];
      if (r.pago === "cuotas") puntos.push("A cuotas pagas intereses y comprometes ingresos futuros. Si no puedes pagarlo de contado, quizá no es el momento.");
      if (r.pago === "credito") puntos.push("Endeudarte para un gusto es pagar más por algo que disfrutas menos tiempo.");
      if (r.metas === "mucho") puntos.push("Si afecta tus metas, pregúntate qué vale más para ti: esto o aquello por lo que estás ahorrando.");
      if (r.metas === "poco") puntos.push(idea("sethi", "Si afecta un poco, recorta sin piedad un gasto que no te importe este mes para que tus metas no se muevan."));
      if (r.tiempo === "impulso") puntos.push("Prueba la regla de los 30 días: si dentro de un mes lo sigues queriendo, cómpralo.");
      const verde = r.pago === "contado" && r.metas === "no" && r.tiempo === "largo";
      if (verde) puntos.push(idea("sethi", "Gasta sin culpa en lo que amas, de contado y con tus metas cubiertas. Para eso sirve el dinero. Disfrútalo."));
      const rojo = r.metas === "mucho" || r.pago === "credito";
      return { color: verde ? "verde" : rojo ? "rojo" : "amarillo", puntos, cierre: "¿Esto te acerca o te aleja de lo que más te importa?" };
    },
  },
  {
    id: "invertir",
    nombre: "¿Qué hago con un dinero? (bono, prima, ahorros)",
    kw: ["invertir", "invierto", "inversion", "cdt", "acciones", "bono", "prima", "ahorros", "ahorrado", "herencia",
      "liquidacion", "cesantias", "que hago con", "que debo hacer con", "plata extra", "dinero extra", "fondo de inversion",
      "millones", "tengo plata"],
    preguntas: [
      {
        id: "emergencia", texto: "¿Tienes un fondo de emergencia que cubra de 3 a 6 meses de tus gastos?",
        opciones: [
          { label: "Sí, completo", value: "completo", kw: ["si", "completo", "claro"] },
          { label: "Algo, pero no completo", value: "parcial", kw: ["algo", "parcial", "poco", "medio"] },
          { label: "No tengo", value: "ninguno", kw: ["no", "nada", "no tengo"] },
        ],
      },
      { id: "deuda", texto: "¿Tienes deudas caras, como tarjeta de crédito o créditos de consumo?", opciones: [SI, NO] },
      {
        id: "plazo", texto: "¿Cuándo podrías necesitar este dinero?",
        opciones: [
          { label: "En menos de 1 año", value: "lt1", kw: ["este ano", "meses", "pronto"] },
          { label: "Entre 1 y 3 años", value: "1a3" },
          { label: "Entre 3 y 5 años", value: "3a5" },
          { label: "En más de 5 años", value: "gt5", kw: ["largo plazo", "retiro", "pension", "jubilacion"] },
        ],
      },
    ],
    evaluar: (r, ctx) => {
      const puntos = [];
      if (r.emergencia === "ninguno") puntos.push(idea("housel", "Primero arma tu margen de error: separa de 3 a 6 meses de gastos en algo seguro y disponible, como una cuenta de ahorros remunerada o un CDT corto."));
      if (r.emergencia === "parcial") puntos.push("Completa primero tu fondo de emergencia: lo que te falte para llegar a 3–6 meses de gastos sale de aquí.");
      if (r.deuda === "si") puntos.push("Paga las deudas caras: una tarjeta al 25–30% anual cuesta más de lo que casi cualquier inversión te va a dar.");
      const plazo = {
        lt1: "Si lo necesitas en menos de un año, no es dinero para arriesgar: un CDT o una cuenta de ahorros sirve. Lo importante es que esté ahí cuando lo necesites.",
        "1a3": "A 1–3 años, prioriza la seguridad: CDT o fondos de renta fija de bajo riesgo. Las acciones pueden caer justo cuando necesites la plata.",
        "3a5": "A 3–5 años, una mezcla tiene sentido: una parte segura (CDT, renta fija) y otra en renta variable diversificada.",
        gt5: idea("bogle", "A más de 5 años, la renta variable diversificada (fondos amplios y de bajo costo) históricamente ha crecido más que un CDT. Mejor muchas empresas en un fondo que unas pocas acciones elegidas a mano."),
      }[r.plazo];
      if (plazo) puntos.push(plazo);
      if (r.plazo === "3a5" || r.plazo === "gt5") puntos.push(idea("bogle", "Mira las comisiones: un 1–2% anual parece poco, pero con los años se come una parte enorme de tu rentabilidad."));
      if (puntos.length < 4) puntos.push(idea("richards", "CDT o acciones no se trata de cuál es mejor, sino de cuál encaja con cuándo vas a necesitar el dinero y para qué."));
      const amarillo = r.emergencia !== "completo" || r.deuda === "si";
      const cierre = amarillo
        ? (ctx.monto ? `De tus ${ctx.monto}, ` : "") + "¿cuánto queda después de completar colchón y deudas, y para qué meta lo vas a destinar?"
        : (ctx.monto ? `¿Para qué meta concreta son tus ${ctx.monto}?` : "¿Para qué meta concreta es este dinero?") + " Ponerle nombre ayuda a no tocarlo.";
      return { color: amarillo ? "amarillo" : "verde", titulo: amarillo ? "Primero lo básico" : undefined, puntos, cierre };
    },
  },
];

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------
export const normalizar = (t) =>
  String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[¿?¡!.,;:()"]/g, " ").replace(/\s+/g, " ").trim();

// Coincidencia por palabra completa o frase (evita que "no" coincida dentro de "nota").
const contiene = (textoNorm, kw) => ` ${textoNorm} `.includes(` ${normalizar(kw)} `);

function detectarTema(textoNorm) {
  let mejor = null, puntaje = 0;
  for (const tema of TEMAS) {
    const p = tema.kw.reduce((s, k) => s + (contiene(textoNorm, k) ? (k.includes(" ") ? 2 : 1) : 0), 0);
    if (p > puntaje) { mejor = tema; puntaje = p; }
  }
  return mejor;
}

function detectarMonto(texto) {
  const t = normalizar(texto).replace(/(\d)\.(?=\d{3}\b)/g, "$1"); // 20.000.000 -> 20000000
  let m = t.match(/(\d+(?:[.,]\d+)?)\s*(millones|millon|palos|mill|m)\b/);
  let valor = m ? parseFloat(m[1].replace(",", ".")) * 1e6 : null;
  if (!valor && (m = t.match(/(\d+(?:[.,]\d+)?)\s*mil\b/))) valor = parseFloat(m[1].replace(",", ".")) * 1e3;
  if (!valor && (m = t.match(/\b(\d{6,})\b/))) valor = Number(m[1]);
  return valor ? new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(valor).replace(/\s/g, "") : null;
}

function buscarOpcion(pregunta, textoNorm) {
  // 1) Coincidencia exacta con la etiqueta. 2) Palabras clave (las frases largas primero).
  const exacta = pregunta.opciones.find((o) => normalizar(o.label) === textoNorm);
  if (exacta) return exacta;
  const candidatos = pregunta.opciones.flatMap((o) => (o.kw || []).map((k) => ({ o, k }))).sort((a, b) => b.k.length - a.k.length);
  return candidatos.find(({ k }) => contiene(textoNorm, k))?.o || null;
}

const menuTemas = () => TEMAS.map((t) => t.nombre);

// ---------------------------------------------------------------------------
// Motor de conversación
// Devuelve siempre { texto, opciones: [etiquetas], veredicto?: {color, titulo, puntos, cierre}, pie: bool }
// ---------------------------------------------------------------------------
export function crearMotor() {
  let estado = null; // { tema, paso, r, ctx }

  function preguntar() {
    const p = estado.tema.preguntas[estado.paso];
    return { texto: p.texto, opciones: p.opciones.map((o) => o.label), pie: false };
  }

  // Avanza hasta la siguiente pregunta sin responder; si ya no quedan, da el veredicto.
  function avanzar() {
    const ps = estado.tema.preguntas;
    while (estado.paso < ps.length && ps[estado.paso].id in estado.r) estado.paso++;
    if (estado.paso < ps.length) return preguntar();
    const v = estado.tema.evaluar(estado.r, estado.ctx);
    estado = null;
    return { texto: "", veredicto: { ...v, etiqueta: VEREDICTO[v.color] }, opciones: [], pie: true };
  }

  function iniciar(tema, texto) {
    estado = { tema, paso: 0, r: {}, ctx: { monto: detectarMonto(texto) } };
    // Pre-llena las preguntas marcadas con prellenar que ya vienen en la primera frase (ej. "carro con crédito").
    const n = normalizar(texto);
    for (const p of tema.preguntas) {
      const o = n && p.prellenar ? buscarOpcion(p, n) : null;
      if (o) estado.r[p.id] = o.value;
    }
    return avanzar();
  }

  return {
    get enCurso() { return !!estado; },
    reiniciar() { estado = null; },
    responder(texto) {
      const n = normalizar(texto);

      // ¿Eligió un tema del menú?
      const temaMenu = TEMAS.find((t) => normalizar(t.nombre) === n);
      if (temaMenu) return iniciar(temaMenu, "");

      // ¿Está respondiendo una pregunta en curso?
      if (estado) {
        const p = estado.tema.preguntas[estado.paso];
        const o = buscarOpcion(p, n);
        if (o) {
          estado.r[p.id] = o.value;
          return avanzar();
        }
        // Si cambió de tema a mitad de camino, lo seguimos.
        const otro = detectarTema(n);
        if (otro && otro !== estado.tema) return iniciar(otro, texto);
        return { texto: `No te entendí. ${p.texto}`, opciones: p.opciones.map((x) => x.label), pie: false };
      }

      const tema = detectarTema(n);
      if (tema) return iniciar(tema, texto);
      return {
        texto: "Soy Logré, un chat basado en las ideas de grandes autores de finanzas personales. Te ayudo a pensar decisiones de dinero antes de actuar. ¿Sobre cuál de estos temas es tu decisión?",
        opciones: menuTemas(),
        pie: false,
      };
    },
  };
}

/** Versión en texto plano de una respuesta (para pruebas y para guardar el historial). */
export function aTexto(resp) {
  if (!resp.veredicto) return resp.texto;
  const v = resp.veredicto;
  return [
    v.etiqueta + (v.titulo ? ` · ${v.titulo}` : ""),
    "",
    ...v.puntos.map((p) => (typeof p === "string" ? `• ${p}` : `• ${p.texto} (Idea de ${p.autor})`)),
    "",
    `👉 ${v.cierre}`,
    "",
    PIE,
  ].join("\n");
}
