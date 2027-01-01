export default {
  common: {
    heading: "Guias para ouvir por site",
    screenshot: (n) => `Watt Audio lendo uma história do ${n} capítulo por capítulo, com velocidade e timer para dormir.`,
    phone: () => ({
      h: "A opção grátis que já vem no celular",
      p: [
        "No iPhone, ative Ajustes → Acessibilidade → Conteúdo Falado → Falar Tela e deslize dois dedos de cima para baixo com o capítulo aberto. No Android, ative \"Selecionar para ouvir\" em Acessibilidade e toque no texto.",
        "Para um capítulo curto, resolve. Em uma história longa cansa: o celular lê menus e comentários também, e você precisa abrir cada capítulo novo."
      ]
    }),
    watt: (n) => ({
      h: `Ouvir histórias do ${n} no Watt Audio`,
      p: ["Cole o link da história e o Watt Audio lê os capítulos em ordem. Bloqueie o celular, coloque no bolso e continue ouvindo."],
      ul: [
        "Passa sozinho para o próximo capítulo.",
        "Lembra onde você parou em cada história.",
        "Dá para mudar a velocidade e programar o timer para dormir.",
        "Histórias de sites diferentes ficam juntas na mesma estante."
      ]
    }),
    steps: (n) => [
      `Abra a história no ${n} e copie o link.`,
      "Abra o Watt Audio no Android ou iPhone e cole o link.",
      "Escolha uma voz no idioma da história e toque o primeiro capítulo.",
      "Ajuste a velocidade, bloqueie a tela e deixe seguir para o próximo."
    ],
    tips: ["Ouça um capítulo antes de escolher a voz. A que combina com comédia pode não combinar com drama."],
    faq: (n) => [
      ["O Watt Audio é grátis?", "Sim. O download é grátis, sem limite de capítulos ou de tempo, e as vozes em português são gratuitas. O Watt Audio Plus é opcional e inclui, por exemplo, downloads offline e mais músicas de fundo."],
      [`O Watt Audio é do ${n}?`, `Não. É um app independente, sem ligação com o ${n}. O áudio é para você ouvir.`]
    ]
  },
  pages: {
    "does-ao3-have-text-to-speech": {
      name: "AO3",
      title: "O AO3 lê em voz alta? Como ouvir fanfics do AO3",
      description: "O AO3 não tem botão de ouvir nem app oficial. Veja como ouvir fanfics do AO3 no celular, até as que só abrem para quem tem conta.",
      lead: "Não, o AO3 não lê em voz alta. Ele é um site de leitura e não tem app oficial. Mesmo assim dá para ouvir quase qualquer fic, porque o AO3 deixa baixar cada obra em EPUB.",
      audience: "leitores de fanfic que querem ouvir obras do AO3",
      keywords: ["ouvir AO3", "AO3 audio", "AO3 em português", "fanfic em áudio", "AO3 texto para fala", "ouvir fanfic", "podfic"],
      answer: {
        h: "Existe fic em áudio no AO3?",
        p: [
          "Existe, e se chama podfic: gravações feitas por fãs. Busque a tag Podfic junto com o seu fandom. A maioria está em inglês.",
          "Para as outras, inclusive as fics em português, você precisa da voz do celular ou de um app que leia histórias."
        ]
      },
      detail: {
        h: "Fics restritas, EPUB e notas do autor",
        p: [
          "Alguns autores só liberam a fic para quem está logado. Esse link pode não abrir em outro app. Entre na sua conta do AO3, toque em Download, escolha EPUB e abra o arquivo no Watt Audio.",
          "Quando você cola um link, o app lê só a história. Tags, resumo e notas ficam de fora, então confira os avisos no AO3 antes de dar play."
        ]
      },
      tips: ["Para achar fics brasileiras, use o filtro Language na busca e escolha português.", "Toque em Subscribe no AO3 para receber e-mail quando sair capítulo novo."],
      faq: [
        ["O AO3 tem app oficial?", "Não. Os apps com AO3 no nome são feitos por outras pessoas."],
        ["Dá para ouvir uma série inteira?", "Dá. Adicione cada obra pelo link dela e ouça na ordem."]
      ]
    },
    "does-webnovel-have-text-to-speech": {
      name: "Webnovel",
      title: "Webnovel em áudio: como ouvir e o que fazer quando não funciona",
      description: "O app do Webnovel lê capítulos em voz alta, mas às vezes o áudio para. Veja o que conferir e outra forma de ouvir web novels no celular.",
      lead: "O app do Webnovel tem um leitor de áudio próprio. O problema é quando o som some, aparece erro de rede ou a voz dispara. Tente os passos abaixo primeiro.",
      audience: "leitores de web novel que preferem ouvir",
      keywords: ["Webnovel áudio", "Webnovel áudio não funciona", "ouvir Webnovel", "web novel em áudio", "Webnovel texto para fala", "light novel em áudio"],
      answer: {
        h: "Áudio do Webnovel não funciona: o que conferir",
        p: ["Siga esta ordem."],
        ul: [
          "Internet: troque entre Wi-Fi e dados móveis.",
          "App: atualize, feche por completo e abra de novo.",
          "Voz e velocidade: volte para a velocidade normal e teste outra voz.",
          "Capítulo: se não está desbloqueado, não dá para ouvir."
        ]
      },
      detail: {
        h: "Capítulos pagos com moedas",
        p: [
          "Muitas novels começam grátis e depois pedem moedas. O Watt Audio lê os capítulos abertos para você e mostra onde termina a parte grátis. Ele não desbloqueia capítulos pagos.",
          "Se você só lê no Webnovel e o áudio de lá funciona, continue com ele. Outro app ajuda quando você também acompanha histórias no Wattpad, no AO3 ou em EPUB."
        ]
      },
      tips: ["Veja o idioma da novel antes de escolher a voz. Muitas estão em inglês.", "Antes de viajar, confira até que capítulo é grátis."],
      faq: [
        ["O Webnovel tem audiobook?", "O app lê com voz de computador. É diferente de um audiobook gravado por um narrador."],
        ["Dá para ouvir com a tela desligada?", "Dá. No Watt Audio a história continua com o celular bloqueado."]
      ]
    },
    "does-royal-road-have-text-to-speech": {
      name: "Royal Road",
      title: "O Royal Road tem áudio? Como ouvir histórias de LitRPG",
      description: "O app do Royal Road lê capítulos pelo menu Audio. Como usar, onde achar audiobooks oficiais e dicas para ouvir LitRPG em inglês.",
      lead: "Tem. O app do Royal Road lê capítulos pelo menu Audio. As histórias são em inglês, então ouvir também é um bom treino de listening para quem gosta de fantasia.",
      audience: "leitores de fantasia e LitRPG em inglês",
      keywords: ["Royal Road áudio", "Royal Road texto para fala", "ouvir Royal Road", "LitRPG em áudio", "audiobook LitRPG", "treinar listening com histórias"],
      answer: {
        h: "O que o app do Royal Road faz",
        p: [
          "Abra um capítulo no app e entre no menu Audio. Há também a lista Pronunciations, para corrigir a pronúncia dos nomes.",
          "Baixar capítulos para ler offline faz parte do Royal Road Premium. Se você lê no navegador, use a leitura em voz alta do celular."
        ]
      },
      detail: {
        h: "Tabelas de status e capítulos removidos",
        p: [
          "LitRPG tem muita tabela de atributos. Com os olhos são dois segundos; no ouvido pode ser um minuto. Histórias com mensagens curtas do sistema funcionam melhor em áudio.",
          "Se os primeiros capítulos sumiram, talvez o autor tenha levado o livro para o Kindle ou para audiobook. Procure o título na Audible."
        ]
      },
      tips: ["Para treinar inglês, leia o capítulo antes e depois ouça em 0.9x.", "Quando começar uma tabela longa, avance."],
      faq: [
        ["Tem história em português no Royal Road?", "É um site em inglês. Para histórias em português, tente o Wattpad ou o AO3."],
        ["O Royal Road vende audiobooks?", "No site, não. Algumas séries famosas têm audiobook oficial em lojas como a Audible."]
      ]
    },
    "does-fanfiction-net-have-text-to-speech": {
      name: "FanFiction.net",
      title: "Como ouvir fanfics do FanFiction.net no celular",
      description: "O app do FanFiction.net tem texto para fala, mas no site é mais difícil. Veja como ouvir fanfics longas do FFN com a tela bloqueada.",
      lead: "O app oficial do FanFiction.net tem texto para fala. No site, ouvir dá mais trabalho. Se você quer reler aquela fic antiga sem ficar preso à tela, veja como fazer.",
      audience: "leitores de fanfics antigas e longas",
      keywords: ["FanFiction.net áudio", "ouvir FanFiction.net", "FanFiction.net texto para fala", "fanfic em português áudio", "FFN áudio", "ouvir fanfic"],
      answer: {
        h: "App ou site?",
        p: [
          "No app oficial, abra a história e ligue o texto para fala. Se travar, atualize o app e veja se o celular tem voz no idioma da fic.",
          "No site, selecionar e copiar o texto é limitado, e ferramentas de copiar e colar viram dor de cabeça. Usar o link da história é mais simples."
        ]
      },
      detail: {
        h: "Achar fics em português",
        p: [
          "Na página do fandom, abra os filtros e escolha Portuguese. Harry Potter, Naruto e Saint Seiya têm fics em português.",
          "Veja se está marcada como Complete antes de começar. Muitas fics antigas pararam no meio, e alguns autores continuaram no AO3 ou no Wattpad."
        ]
      },
      tips: ["Capítulos antigos costumam abrir com respostas a reviews. Avance um pouco.", "Copie o link da história, não o da lista do fandom."],
      faq: [
        ["Dá para baixar a fic em MP3?", "O Watt Audio não é um baixador de MP3. Os capítulos tocam dentro do app."],
        ["Funciona com fics em inglês?", "Funciona. Escolha uma voz em inglês."]
      ]
    }
  }
};
