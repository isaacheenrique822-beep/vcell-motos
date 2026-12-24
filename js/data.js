/* =========================================================
   VOLTEK — dados do site. É só este arquivo que você edita.
   ========================================================= */

window.LOJA = {
  nome: "Voltek",
  // WhatsApp da loja, só números com 55 e DDD. Ex.: "5581999999999"
  // Enquanto estiver vazio, os botões abrem o WhatsApp com a mensagem pronta,
  // mas o contato precisa ser escolhido na hora.
  whatsapp: "",
  instagram: "",      // só o usuário, sem @
  endereco: "",       // rua, número e bairro
  cidade: "",         // cidade - UF
  horario: "",        // ex.: "Seg a sex, 8h às 18h"
  mapsUrl: "",        // link do Google Maps
  mostrarPrecos: true // false = troca os preços por "Consultar valor"
};

window.CATEGORIAS = [
  { id: "urbana", nome: "Urbanas com cesto", sing: "Urbana com cesto" },
  { id: "scooter", nome: "Scooters", sing: "Scooter" },
  { id: "maxi", nome: "Maxi-scooters", sing: "Maxi-scooter" },
  { id: "ebike", nome: "E-bikes", sing: "E-bike com pedal" },
  { id: "custom", nome: "Custom", sing: "Custom de pneu largo" },
  { id: "carga", nome: "Carga", sing: "Utilitária de carga" }
];

/* Cores: [nome, final do arquivo da foto, cor da bolinha, 2ª cor (opcional)]
   Foto em img/motos/<id>-<final>.webp */
const PRETA = ["Preta", "preta", "#17181a"], BRANCA = ["Branca", "branca", "#f7f7f5"], CINZA = ["Cinza", "cinza", "#767c84"],
      MARROM = ["Marrom", "marrom", "#a35a2a"], VERMELHA = ["Vermelha", "vermelha", "#b3161b"];

/* Medidas e números conforme a tabela do Catálogo Voltek de 01/12/2026.
   autonomia = "autonomia máxima" da tabela, em km · carga e peso em kg · entre-eixos em mm */
window.MOTOS = [
  { id: "vl-001", cat: "urbana", preco: 6000, cores: [BRANCA, PRETA],
    frase: "Leve, com pedal e cesto. Fácil de estacionar e de manobrar.",
    potencia: 500, autonomia: 55, autTxt: "45 a 55 km", bateria: "Lítio", volts: 48, ah: 20, freio: "Disco dianteiro e traseiro",
    carga: 200, eixos: 1100, dim: "166 × 66 × 106 cm", susp: "Hidráulica dianteira, molas traseiras", pneu: "18 × 2.5", recarga: "6 a 8 h", carregador: "3 A, 110–240 V", peso: 41,
    cesto: true, pedal: true },
  { id: "vl-003", cat: "urbana", preco: 5500, cores: [PRETA, CINZA],
    frase: "O menor preço da linha para começar a rodar no elétrico.",
    potencia: 500, autonomia: 45, autTxt: "35 a 45 km", bateria: "Chumbo-ácido", volts: 48, ah: 20, freio: "Tambor dianteiro e traseiro",
    carga: 200, eixos: 1100, dim: "154 × 66 × 104 cm", susp: "Hidráulica dianteira, molas traseiras", pneu: "14 × 2.5", recarga: "6 a 8 h", carregador: "3 A, 110–240 V", peso: 62,
    cesto: true },
  { id: "vl-007", cat: "urbana", preco: 6000, cores: [BRANCA],
    frase: "Motor de 800 W, bateria LiFePO4 e freio a disco nas duas rodas.",
    potencia: 800, autonomia: 50, autTxt: "50 km", bateria: "LiFePO4 (fosfato de ferro-lítio)", volts: 60, ah: 20, freio: "Disco dianteiro e traseiro",
    carga: 200, eixos: 1125, dim: "157 × 69 × 108 cm", susp: "Garfo hidráulico, duplo airbag traseiro", pneu: "3.00-10", recarga: "6 a 8 h", carregador: "3 A, 110–220 V", peso: 60.6,
    cesto: true },
  { id: "vl-009", cat: "urbana", preco: 6000, cores: [["Cinza brown", "cinza-brown", "#b9b0a4", "#d2691e"]],
    frase: "Farol redondo, detalhes em laranja e bateria LiFePO4.",
    potencia: 800, autonomia: 50, autTxt: "50 km", bateria: "LiFePO4 (fosfato de ferro-lítio)", volts: 60, ah: 20, freio: "Disco dianteiro e traseiro",
    carga: 200, eixos: 1125, dim: "155 × 68 × 107 cm", susp: "Garfo hidráulico, duplo airbag traseiro", pneu: "3.00-10", recarga: "6 a 8 h", carregador: "3 A, 110–220 V", peso: 62.05,
    cesto: true },
  { id: "vl-017", cat: "scooter", preco: 8300, cores: [VERMELHA, BRANCA, PRETA],
    frase: "Visual esportivo, baú traseiro e até 300 kg de carga.",
    potencia: 1000, autonomia: 50, autTxt: "50 km", bateria: "Lítio", volts: 60, ah: 20, freio: "Disco dianteiro e traseiro",
    carga: 300, eixos: 1250, dim: "170 × 40 × 108 cm", susp: "Hidráulica dianteira, molas traseiras", pneu: "90/90-12", recarga: "6 a 8 h", carregador: "5 A, 110–240 V", peso: 73.3,
    bau: true },
  { id: "vl-023", cat: "scooter", preco: 7000, cores: [["Verde", "verde", "#5a6b38", "#d97a24"]],
    frase: "Verde militar com laranja e baú redondo. Não passa despercebida.",
    potencia: 1000, autonomia: 50, autTxt: "50 km", bateria: "Lítio", volts: 60, ah: 20, freio: "Disco dianteiro e traseiro",
    carga: 200, eixos: 1300, dim: "183 × 45 × 114 cm", susp: "Hidráulica dianteira, molas traseiras", pneu: "90/90-12", recarga: "6 a 8 h", carregador: "3 A, 110–220 V", peso: 77.7,
    bau: true },
  { id: "vl-060", cat: "ebike", preco: 7100, cores: [PRETA, MARROM],
    frase: "Pneu largo, banco comprido e freio a disco hidráulico.",
    potencia: 1000, autonomia: 60, autTxt: "50 a 60 km", bateria: "Lítio (células 21700)", volts: 48, ah: 15, freio: "Disco hidráulico",
    carga: 150, eixos: 1060, dim: "166,5 × 65 × 125,5 cm", susp: "Dupla no garfo, amortecedor central traseiro", pneu: "20 × 4.0 urbano", recarga: "9 h", carregador: "2 A, 110–240 V", peso: 41.5,
    pedal: true },
  { id: "vl-061", cat: "ebike", preco: 7200, cores: [PRETA, MARROM],
    frase: "Câmbio Shimano de 7 marchas, tela LCD colorida e alarme com NFC.",
    potencia: 1000, autonomia: 60, autTxt: "50 a 60 km", bateria: "Lítio (células 21700)", volts: 48, ah: 15, freio: "Disco hidráulico",
    carga: 150, eixos: 1100, dim: "166,5 × 65 × 125,5 cm", susp: "Dupla no garfo, dupla traseira", pneu: "20 × 4.0 urbano", recarga: "9 h", carregador: "2 A, 110–240 V", peso: 42.5,
    pedal: true, extras: ["Câmbio Shimano de 7 marchas", "Tela LCD colorida", "Alarme com NFC"] },
  { id: "vl-062", cat: "ebike", preco: 7350, cores: [MARROM, PRETA],
    frase: "Estilo trilha: pneu off-road, roda raiada e para-lama alto.",
    potencia: 1000, autonomia: 60, autTxt: "50 a 60 km", bateria: "Lítio (células 21700)", volts: 48, ah: 15, freio: "Disco hidráulico",
    carga: 150, eixos: 1200, dim: "179 × 68 × 113 cm", susp: "Dupla no garfo, central traseira", pneu: "17 × 2.0 off-road", recarga: "9 h", carregador: "2 A, 110–240 V", peso: 44.3,
    pedal: true },
  { id: "vl-063", cat: "ebike", preco: 7150, cores: [MARROM, PRETA],
    frase: "Banco em dois níveis e pneu largo para o asfalto da cidade.",
    potencia: 1000, autonomia: 60, autTxt: "50 a 60 km", bateria: "Lítio (células 21700)", volts: 48, ah: 15, freio: "Disco hidráulico",
    carga: 150, eixos: 1080, dim: "166,5 × 65 × 122,5 cm", susp: "Dupla no garfo, amortecedor central traseiro", pneu: "20 × 4.0 urbano", recarga: "9 h", carregador: "2 A, 110–240 V", peso: 42.5,
    pedal: true },
  { id: "vl-070", cat: "scooter", preco: 7500, cores: [["Verde", "verde", "#1d4a40"], CINZA, BRANCA, PRETA, ["Carbono", "carbono", "#4a4e52", "#1c1d1f"]],
    frase: "Linhas limpas, cinco cores e até 70 km por carga.",
    potencia: 1000, autonomia: 70, autTxt: "70 km", bateria: "Lítio", volts: 60, ah: 20, freio: "Disco dianteiro e traseiro",
    carga: 200, eixos: 1280, dim: "185 × 69 × 118 cm", susp: "Amortecedor hidráulico", pneu: "90/90-12", recarga: "6 a 8 h", carregador: "3 A, 110–220 V", peso: 75 },
  { id: "vl-072", cat: "scooter", preco: 8500, cores: [["Azul", "azul", "#1c449f"], CINZA, PRETA, BRANCA],
    frase: "Bateria de 72 V, até 80 km, para-brisa, baú e protetores laterais.",
    potencia: 1000, autonomia: 80, autTxt: "80 km", bateria: "Lítio", volts: 72, ah: 20, freio: "Disco dianteiro e traseiro",
    carga: 200, eixos: 1290, dim: "188 × 66 × 117 cm", susp: "Hidráulica dianteira e traseira", pneu: "3.50-10", recarga: "6 a 8 h", carregador: "110–220 V", peso: 87.5,
    bau: true, parabrisa: true },
  { id: "vl-074", cat: "urbana", preco: 6500, cores: [["Roxa", "roxa", "#54406b"], PRETA, CINZA],
    frase: "Motor de 1.000 W e até 70 km no formato urbano com cesto.",
    potencia: 1000, autonomia: 70, autTxt: "70 km", bateria: "Chumbo-ácido", volts: 60, ah: 20, freio: "Tambor dianteiro e traseiro",
    carga: 150, eixos: 1200, dim: "153 × 63 × 110 cm", susp: "Hidráulica dianteira, mola traseira", pneu: "14 × 2.75", recarga: "6 a 8 h", carregador: "110–220 V", peso: 74.6,
    cesto: true },
  { id: "vl-081", cat: "scooter", preco: 9600, cores: [["Laranja e preta", "laranja-preta", "#dc5a1e", "#17181a"], ["Branca e preta", "branca-preta", "#f7f7f5", "#17181a"], ["Cinza e preta", "cinza-preta", "#767c84", "#17181a"], PRETA],
    frase: "Até 80 km por carga, baú grande e protetor frontal.",
    potencia: 1000, autonomia: 80, autTxt: "80 km", bateria: "Lítio", volts: 72, ah: 20, freio: "Disco dianteiro e traseiro",
    carga: 200, eixos: 1290, dim: "190 × 69 × 113 cm", susp: "Hidráulica dianteira e traseira", pneu: "90/90-12 diant., 3.00-10 tras.", recarga: "6 a 8 h", carregador: "110–220 V", peso: 82,
    bau: true },
  { id: "vl-082", cat: "maxi", preco: 12500, cores: [["Camuflada", "camuflada", "#6d6a45", "#2c2d20"], PRETA, BRANCA, CINZA],
    frase: "Porte de moto grande, para-brisa alto e baú de estilo aventureiro.",
    potencia: 1000, autonomia: 75, autTxt: "75 km", bateria: "Lítio", volts: 72, ah: 20, freio: "Disco dianteiro e traseiro",
    carga: 200, eixos: 1290, dim: "198 × 76 × 122 cm", susp: "Hidráulica dianteira e traseira", pneu: "120/70-12", recarga: "6 a 8 h", carregador: "110–220 V", peso: 100.2,
    bau: true, parabrisa: true },
  { id: "vl-085", cat: "custom", preco: 7800, cores: [VERMELHA, CINZA, BRANCA, PRETA],
    frase: "Pneu largo, até 300 kg de carga e recarga em 4 horas.",
    potencia: 1000, autonomia: 50, autTxt: "45 a 50 km", bateria: null, volts: 60, ah: 24, freio: "Disco dianteiro e traseiro",
    carga: 300, eixos: 1275, dim: null, susp: "Amortecedor hidráulico", pneu: "10 polegadas", recarga: "4 h", carregador: "5 A, 110–240 V", peso: 77 },
  { id: "vl-086", cat: "custom", preco: 7800, cores: [["Cinza", "cinza", "#8b8d8e", "#e5a50f"], PRETA, BRANCA, ["Vinho", "vinho", "#4a1a1c"]],
    frase: "Guidão alto, pneu largo e recarga completa em 4 horas.",
    potencia: 1000, autonomia: 50, autTxt: "45 a 50 km", bateria: null, volts: 60, ah: 24, freio: "Disco dianteiro e traseiro",
    carga: 300, eixos: 1275, dim: null, susp: "Amortecedor hidráulico", pneu: "10 polegadas", recarga: "4 h", carregador: "5 A, 110–240 V", peso: 77 },
  { id: "vl-099", cat: "maxi", preco: 12500, cores: [VERMELHA, ["Azul", "azul", "#17294a"], CINZA, PRETA],
    frase: "A topo de linha: carenagem completa, para-brisa e baú na cor da moto.",
    potencia: 1000, autonomia: 75, autTxt: "75 km", bateria: "Lítio", volts: 72, ah: 20, freio: "Disco dianteiro e traseiro",
    carga: 200, eixos: 1290, dim: "200 × 78 × 135 cm", susp: "Hidráulica dianteira e traseira", pneu: "120/70-12", recarga: "6 a 8 h", carregador: "110–220 V", peso: 94.2,
    bau: true, parabrisa: true },
  { id: "vl-101", cat: "carga", preco: 6500, cores: [["Branca", "branca", "#efece2", "#e0731f"], PRETA, VERMELHA, CINZA],
    frase: "Bagageiro frontal largo, feita para quem trabalha com entrega.",
    potencia: 800, autonomia: 50, autTxt: "50 km", bateria: "LiFePO4 (fosfato de ferro-lítio)", volts: 60, ah: 20, freio: "Disco dianteiro e traseiro",
    carga: 200, eixos: 1280, dim: "176 × 72 × 110 cm", susp: "Garfo hidráulico, duplo airbag traseiro", pneu: "3.00-10", recarga: "6 a 8 h", carregador: "3 A, 110–220 V", peso: 67.8,
    bagageiro: true }
];

/* Calculado (não editar) */
window.MOTOS.forEach((m) => {
  m.nome = m.id.toUpperCase();
  m.velocidade = 32;
  m.niveis = 3;
  m.wh = m.volts * m.ah;
  m.disco = /disco/i.test(m.freio);
});
