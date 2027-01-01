export default {
  common: {
    heading: "Guías para escuchar según el sitio",
    screenshot: (n) => `Watt Audio leyendo una historia de ${n} capítulo a capítulo, con velocidad y temporizador de sueño.`,
    phone: () => ({
      h: "La opción gratis que ya tienes en el celular",
      p: [
        "En iPhone, activa Ajustes → Accesibilidad → Contenido leído → Leer pantalla y desliza dos dedos desde arriba con el capítulo abierto. En Android, activa \"Seleccionar para pronunciar\" en Accesibilidad y toca el texto.",
        "Para un capítulo corto basta. En una historia larga cansa: también lee menús y comentarios, y tienes que abrir tú cada capítulo nuevo."
      ]
    }),
    watt: (n) => ({
      h: `Escuchar ${n} con Watt Audio`,
      p: ["Pega el enlace de la historia y Watt Audio te lee los capítulos en orden. Bloquea el celular, guárdalo en el bolsillo y sigue escuchando."],
      ul: [
        "Pasa solo al siguiente capítulo.",
        "Recuerda dónde te quedaste en cada historia.",
        "Puedes cambiar la velocidad y poner un temporizador de sueño.",
        "Las historias de distintos sitios quedan juntas en un mismo estante."
      ]
    }),
    steps: (n) => [
      `Abre la historia en ${n} y copia el enlace.`,
      "Abre Watt Audio en Android o iPhone y pega el enlace.",
      "Elige una voz en el idioma de la historia y reproduce el primer capítulo.",
      "Ajusta la velocidad, bloquea la pantalla y deja que siga con el próximo."
    ],
    tips: ["Escucha un capítulo antes de decidirte por una voz. La que va bien con una comedia puede no servir para un drama."],
    faq: (n) => [
      ["¿Watt Audio es gratis?", "Sí. Se descarga gratis, sin límite de capítulos ni de tiempo, y las voces en español son gratuitas. Watt Audio Plus es opcional y añade, por ejemplo, descargas sin conexión y más música de fondo."],
      [`¿Watt Audio es de ${n}?`, `No. Es una app independiente y no está afiliada a ${n}. El audio es para escucharlo tú.`]
    ]
  },
  pages: {
    "does-ao3-have-text-to-speech": {
      name: "AO3",
      title: "¿AO3 lee en voz alta? Cómo escuchar fanfics de AO3",
      description: "AO3 no tiene botón para escuchar ni app oficial. Así puedes escuchar fanfics de AO3 en el celular, incluso los que piden iniciar sesión.",
      lead: "No, AO3 no lee en voz alta. Es un sitio web para leer y no tiene app oficial. Aun así puedes escuchar casi cualquier fanfic, porque AO3 deja descargar cada obra en EPUB.",
      audience: "lectores de fanfics que quieren escuchar obras de AO3",
      keywords: ["escuchar AO3", "AO3 audio", "AO3 texto a voz", "AO3 en español", "escuchar fanfics", "fanfics en audio", "podfic"],
      answer: {
        h: "¿Hay fanfics en audio en AO3?",
        p: [
          "Algunos. Se llaman podfics y son grabaciones hechas por fans. Busca la etiqueta Podfic junto con tu fandom. La mayoría están en inglés y son pocos comparados con todo lo que hay escrito.",
          "Para el resto, incluidos los fanfics en español, necesitas la voz del celular o una app que lea historias."
        ]
      },
      detail: {
        h: "Obras restringidas, EPUB y notas del autor",
        p: [
          "Hay autores que solo dejan leer a quien tiene cuenta. Ese enlace puede no abrir en otra app. Entra a tu cuenta de AO3, toca Download, elige EPUB y abre el archivo en Watt Audio.",
          "Al pegar un enlace, la app lee solo la historia. Salta etiquetas, resumen y notas, así que revisa las advertencias en AO3 antes de empezar."
        ]
      },
      tips: ["Para encontrar fanfics en español, usa el filtro Language en la búsqueda de AO3.", "Toca Subscribe en AO3 para recibir un correo cuando haya capítulo nuevo."],
      faq: [
        ["¿AO3 tiene app oficial?", "No. Las apps con AO3 en el nombre son de terceros."],
        ["¿Puedo escuchar una serie completa?", "Sí. Agrega cada obra con su propio enlace y reprodúcelas en orden."]
      ]
    },
    "does-webnovel-have-text-to-speech": {
      name: "Webnovel",
      title: "Webnovel en audio: cómo escucharlo y qué hacer si no suena",
      description: "La app de Webnovel lee capítulos en voz alta, pero a veces falla. Qué revisar cuando no hay sonido y otra forma de escuchar novelas web.",
      lead: "La app de Webnovel tiene su propio lector de audio. El problema es cuando deja de sonar, muestra un error de red o lee demasiado rápido. Prueba esto antes de buscar otra opción.",
      audience: "lectores de novelas web que prefieren escuchar",
      keywords: ["Webnovel audio", "Webnovel audio no funciona", "escuchar Webnovel", "novelas web en audio", "Webnovel texto a voz", "novelas ligeras en audio"],
      answer: {
        h: "El audio de Webnovel no funciona: qué revisar",
        p: ["Hazlo en este orden."],
        ul: [
          "Conexión: cambia entre Wi-Fi y datos móviles.",
          "App: actualízala, ciérrala por completo y vuelve a abrirla.",
          "Voz y velocidad: vuelve a la velocidad normal y prueba otra voz.",
          "Capítulo: si no está desbloqueado, no se puede leer en voz alta."
        ]
      },
      detail: {
        h: "Capítulos con monedas",
        p: [
          "Muchas novelas empiezan gratis y luego piden monedas. Watt Audio lee los capítulos que tienes abiertos y muestra dónde termina la parte gratis. No desbloquea capítulos de pago.",
          "Si solo lees en Webnovel y su audio te funciona, quédate con él. Otra app conviene cuando también sigues historias en Wattpad, AO3 o en archivos EPUB."
        ]
      },
      tips: ["Mira en qué idioma está la novela antes de elegir la voz. Muchas están en inglés.", "Antes de un viaje, revisa hasta qué capítulo es gratis."],
      faq: [
        ["¿Webnovel tiene audiolibros?", "Su app lee con una voz de computadora. No es lo mismo que un audiolibro grabado por un narrador."],
        ["¿Se puede escuchar con la pantalla apagada?", "Sí, en Watt Audio la historia sigue con el celular bloqueado."]
      ]
    },
    "does-royal-road-have-text-to-speech": {
      name: "Royal Road",
      title: "¿Royal Road tiene audio? Cómo escuchar novelas LitRPG",
      description: "La app de Royal Road lee capítulos desde su menú Audio. Cómo usarla, dónde están los audiolibros oficiales y consejos para escuchar LitRPG.",
      lead: "Sí, la app de Royal Road lee capítulos desde el menú Audio. El sitio publica en inglés, así que escuchar también sirve para entrenar el oído mientras sigues una buena historia de fantasía.",
      audience: "lectores de fantasía y LitRPG en inglés",
      keywords: ["Royal Road audio", "Royal Road texto a voz", "escuchar Royal Road", "LitRPG en audio", "audiolibros LitRPG", "aprender inglés con novelas"],
      answer: {
        h: "Qué ofrece la app de Royal Road",
        p: [
          "Abre un capítulo en la app y entra al menú Audio. Incluye una lista llamada Pronunciations para corregir cómo suenan los nombres.",
          "Descargar capítulos para leer sin conexión es parte de Royal Road Premium. Si lees en el navegador, usa la lectura en voz alta del celular."
        ]
      },
      detail: {
        h: "Tablas de estadísticas y capítulos retirados",
        p: [
          "El LitRPG está lleno de tablas de atributos. Verlas toma dos segundos, oírlas puede tomar un minuto. Las historias con mensajes cortos del sistema se escuchan mucho mejor.",
          "Si faltan los primeros capítulos, es posible que el autor los haya retirado para publicar en Kindle o como audiolibro. Busca el título en Audible."
        ]
      },
      tips: ["Si estás aprendiendo inglés, lee primero el capítulo y después escúchalo a 0.9x.", "Cuando empiece una tabla larga, adelanta."],
      faq: [
        ["¿Hay historias en español en Royal Road?", "Es un sitio en inglés. Para historias en español, prueba Wattpad o AO3."],
        ["¿Royal Road vende audiolibros?", "En el sitio no. Algunas series conocidas tienen audiolibro oficial en tiendas como Audible."]
      ]
    },
    "does-fanfiction-net-have-text-to-speech": {
      name: "FanFiction.net",
      title: "Cómo escuchar historias de FanFiction.net en el celular",
      description: "La app de FanFiction.net tiene texto a voz, pero en la web es más difícil. Cómo escuchar fanfics en español, aunque tengan cien capítulos.",
      lead: "La app oficial de FanFiction.net incluye texto a voz. En la web no es tan fácil. Y como ahí están muchos fanfics en español de hace años, vale la pena saber cómo escucharlos.",
      audience: "lectores de fanfics clásicos en español e inglés",
      keywords: ["FanFiction.net audio", "escuchar FanFiction.net", "fanfics en español audio", "FanFiction.net texto a voz", "FFN audio", "escuchar fanfics"],
      answer: {
        h: "¿App o página web?",
        p: [
          "En la app oficial, abre la historia y activa el texto a voz. Si se corta, actualiza la app y comprueba que tu celular tenga una voz en el idioma de la historia.",
          "En la web está limitado seleccionar y copiar texto, así que las herramientas de copiar y pegar son incómodas. Es más simple usar el enlace de la historia."
        ]
      },
      detail: {
        h: "Encontrar fanfics en español",
        p: [
          "En la página de un fandom abre los filtros y elige Spanish. Harry Potter, Naruto y Crepúsculo tienen muchísimas historias en español.",
          "Revisa si dice Complete antes de empezar. Muchos fanfics antiguos quedaron sin final, y algunos autores los continuaron en AO3 o Wattpad."
        ]
      },
      tips: ["Los capítulos antiguos suelen empezar con respuestas a reviews. Adelanta un poco.", "Copia el enlace de la historia, no el de la lista del fandom."],
      faq: [
        ["¿Puedo descargar el fanfic en MP3?", "Watt Audio no es un descargador de MP3. Los capítulos se escuchan dentro de la app."],
        ["¿Sirve para fanfics en inglés?", "Sí. Elige una voz en inglés."]
      ]
    }
  }
};
