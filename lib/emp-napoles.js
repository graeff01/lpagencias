// Nápoles Clube Residencial (Engefortes, Estância Velha, Canoas): atualização para o padrão do Nimbus com o
// material oficial do Drive da construtora (folder, imagens, filme, plantas e tabela de 19/11/2026) e as fotos
// do apartamento decorado. Aplicada uma vez sobre o cadastro que já existe (lib/db.js); o que não está aqui
// (endereço, mapa, pontos próximos, entrega) continua como estava.

const I = '/img/napoles-clube-residencial/';

const planta_interativa = {
  escala: 0,   // as áreas de cada cômodo vêm da própria planta oficial
  nota: 'Áreas da planta humanizada oficial. As medidas finais estão no memorial descritivo.',
  tipos: [
    { titulo: '2 dormitórios · 43,66 m²', rotulo: 'Ambiente', imagem: I + 'planta-43.webp', w: 1920, h: 1559,
      resumo: 'Living integrado à cozinha, sacada com churrasqueira, dois dormitórios e banheiro. Finais de meio de torre.',
      chips: ['43,66 m² privativos', 'Sacada com churrasqueira', '1 vaga'], foto: I + 'decorado-living.webp', fotoLeg: 'Apartamento decorado',
      comodos: [
        { nome: 'Living e cozinha', r: [1075, 60, 1865, 1215], foto: I + 'decorado-cozinha.webp', fotoLeg: 'Apartamento decorado',
          txt: 'Sala, jantar e cozinha num ambiente só, com bancada americana e área de serviço junto da cozinha.', chips: ['16,83 m²', 'Integrado', 'Área de serviço'] },
        { nome: 'Sacada com churrasqueira', r: [1075, 1255, 1870, 1530], foto: I + 'decorado-sacada.webp', fotoLeg: 'Sacada do decorado',
          txt: 'Churrasqueira própria, saindo direto da sala.', chips: ['2,78 m²', 'Churrasqueira'] },
        { nome: 'Dormitório 02', r: [55, 60, 645, 825], foto: I + 'decorado-suite.webp', fotoLeg: 'Apartamento decorado',
          txt: 'O quarto maior: cama de casal, mesas de cabeceira e roupeiro na parede inteira.', chips: ['8,65 m²', 'Cama de casal'] },
        { nome: 'Dormitório 01', r: [430, 860, 1035, 1460], foto: I + 'decorado-kids.webp', fotoLeg: 'Apartamento decorado',
          txt: 'Cama de solteiro e roupeiro. Serve de quarto de criança ou escritório.', chips: ['6,12 m²', 'Roupeiro'] },
        { nome: 'Banheiro', r: [680, 100, 1040, 570], foto: I + 'decorado-banheiro.webp', fotoLeg: 'Apartamento decorado',
          txt: 'Box de vidro, vaso e bancada com cuba.', chips: ['2,93 m²'] },
      ] },
    { titulo: '2 dormitórios · 47,32 m²', rotulo: 'Ambiente', imagem: I + 'planta-47.webp', w: 1716, h: 1600,
      resumo: 'A planta maior, nas pontas da torre: living mais amplo, dois dormitórios, banheiro e sacada com churrasqueira.',
      chips: ['47,32 m² privativos', 'Sacada com churrasqueira', '1 vaga'], foto: I + 'decorado-cozinha-2.webp', fotoLeg: 'Apartamento decorado',
      comodos: [
        { nome: 'Living e cozinha', r: [915, 60, 1655, 1285], foto: I + 'decorado-cozinha.webp', fotoLeg: 'Apartamento decorado',
          txt: 'Sala, jantar e cozinha integrados, com bancada americana e área de serviço.', chips: ['18,08 m²', 'Integrado', 'Área de serviço'] },
        { nome: 'Sacada com churrasqueira', r: [915, 1310, 1665, 1580], foto: I + 'decorado-sacada.webp', fotoLeg: 'Sacada do decorado',
          txt: 'Churrasqueira própria, saindo direto da sala.', chips: ['2,78 m²', 'Churrasqueira'] },
        { nome: 'Dormitório 02', r: [235, 60, 885, 745], foto: I + 'decorado-suite.webp', fotoLeg: 'Apartamento decorado',
          txt: 'Cama de casal com mesas de cabeceira e roupeiro na parede do fundo.', chips: ['9,15 m²', 'Cama de casal'] },
        { nome: 'Dormitório 01', r: [45, 775, 515, 1480], foto: I + 'decorado-kids.webp', fotoLeg: 'Apartamento decorado',
          txt: 'Cama de solteiro e roupeiro na lateral. Quarto de criança, hóspede ou escritório.', chips: ['7,40 m²', 'Roupeiro'] },
        { nome: 'Banheiro', r: [550, 1015, 885, 1480], foto: I + 'decorado-banheiro.webp', fotoLeg: 'Apartamento decorado',
          txt: 'Box de vidro, vaso e bancada com cuba.', chips: ['3,15 m²'] },
      ] },
  ],
};

module.exports = {
  slug: 'napoles-clube-residencial',
  dados: {
    hero_image: I + 'fachada.jpg',
    hero_video: '/midia/napoles/topo.mp4',
    video_url: '/midia/napoles/filme.mp4',
    card_imagem: I + 'fachada-2.jpg',
    preco_inicial: 262280,     // menor unidade disponível na tabela de 19/11/2026
    card_resumo: '2 dormitórios com sacada e churrasqueira, clube completo e Minha Casa Minha Vida. A partir de R$ 262 mil.',
    meta_description: 'Nápoles Clube Residencial, Estância Velha, Canoas: apartamentos de 2 dormitórios de 43 e 47 m² com sacada e churrasqueira, clube completo e Minha Casa Minha Vida. A partir de R$ 262 mil, entrada em até 36x.',
    gallery: [
      { url: I + 'fachada.jpg', tag: 'Fachada e centro comercial' },
      { url: I + 'aerea.jpg', tag: 'Vista do condomínio' },
      { url: I + 'decorado-cozinha.jpg', tag: 'Decorado: cozinha e living' },
      { url: I + 'decorado-living.jpg', tag: 'Decorado: living' },
      { url: I + 'decorado-mesa.jpg', tag: 'Decorado: bancada' },
      { url: I + 'decorado-suite.jpg', tag: 'Decorado: dormitório de casal' },
      { url: I + 'decorado-quarto.jpg', tag: 'Decorado: dormitório' },
      { url: I + 'decorado-kids.jpg', tag: 'Decorado: dormitório infantil' },
      { url: I + 'decorado-banheiro.jpg', tag: 'Decorado: banheiro' },
      { url: I + 'decorado-sacada.jpg', tag: 'Decorado: sacada com churrasqueira' },
      { url: I + 'piscina.jpg', tag: 'Piscina' },
      { url: I + 'quadra.jpg', tag: 'Quadra poliesportiva' },
      { url: I + 'infra.jpg', tag: 'Área de lazer' },
      { url: I + 'playground.jpg', tag: 'Playground' },
      { url: I + 'quiosques.jpg', tag: 'Quiosques' },
      { url: I + 'lounge.jpg', tag: 'Lounge externo' },
      { url: I + 'pet.jpg', tag: 'Pet place' },
      { url: I + 'fitness.jpg', tag: 'Fitness' },
      { url: I + 'kids.jpg', tag: 'Espaço kids' },
      { url: I + 'market.jpg', tag: 'Mini market' },
      { url: I + 'coworking.jpg', tag: 'Coworking' },
      { url: I + 'salao.jpg', tag: 'Salão de festas' },
      { url: I + 'hall.jpg', tag: 'Hall de entrada' },
      { url: I + 'garagem.jpg', tag: 'Edifício garagem' },
      { url: I + 'fachada-2.jpg', tag: 'Fachada' },
      { url: I + 'implantacao.jpg', tag: 'Implantação' },
    ],
    acabamentos: [
      { item: 'Sacada com churrasqueira', det: 'Em todos os apartamentos' },
      { item: 'Vaga de garagem', det: 'Vaga coberta disponível como opcional' },
      { item: '2 elevadores por torre', det: 'Três torres' },
      { item: 'Opcionais', det: 'Piso laminado e água quente (consulte valores)' },
    ],
    diferenciais: [
      { titulo: 'Entrada em até 36x', texto: 'Crédito associativo Caixa, entrada parcelada em até 36 vezes e ITBI, registro e despachante grátis.' },
      { titulo: 'Clube completo', texto: 'Piscina, quadra, playground, quiosques, lounge, pet place, fitness, espaço kids, mini market, coworking e salão de festas.' },
      { titulo: 'Centro comercial junto', texto: 'Lojas na frente do condomínio e parada de ônibus com linhas intermunicipais na porta.' },
      { titulo: 'Bem localizado', texto: 'Escola, mercado, farmácia e restaurante a pé. ParkShopping Canoas a 7 minutos e o centro a 11 minutos de carro.' },
    ],
    faq: [
      { q: 'Qual o valor dos apartamentos?', a: 'Os apartamentos partem de R$ 262.280 (tabela de novembro/2026). Fale com um consultor para ver as unidades disponíveis e simular a tua condição.' },
      { q: 'Como funciona o pagamento?', a: 'Pelo crédito associativo da Caixa: entrada parcelada em até 36 vezes, corrigida pelo INCC-M, e ITBI, registro e despachante grátis.' },
      { q: 'Posso usar o FGTS?', a: 'Sim. O empreendimento está no Minha Casa Minha Vida. O consultor simula o uso do FGTS e o financiamento para o teu perfil.' },
      { q: 'Quantos apartamentos são?', a: '249 apartamentos e 8 lojas, em 3 torres.' },
      { q: 'Tem apartamento decorado?', a: 'Sim. Chama no WhatsApp que um consultor marca a visita no melhor horário.' },
    ],
    planta_interativa,
  },
};
