export type ProductCategory =
  | 'Todos'
  | 'Medicamentos'
  | 'Bebé'
  | 'Beleza'
  | 'Suplementos'
  | 'Ortopedia';

export interface ProductItem {
  /** Identificador único do produto */
  id: string;
  /** Nome exibido no cartão do produto */
  name: string;
  /** Categoria para os botões de filtro */
  category: Exclude<ProductCategory, 'Todos'>;
  /** Caminho da imagem do produto */
  image: string;
  /** Texto alternativo acessível da imagem */
  imageAlt: string;
  /** Informações complementares exibidas na ficha técnica ("Ver ficha") */
  dosageOrSize: string;
  activeIngredient: string;
  description: string;
  usage: string;
  inStock: boolean;
}

export const CATEGORY_TABS: ProductCategory[] = [
  'Todos',
  'Medicamentos',
  'Bebé',
  'Beleza',
  'Suplementos',
  'Ortopedia',
];

/**
 * ============================================================================
 * CATÁLOGO DE PRODUTOS DA JOYFARMA
 * ----------------------------------------------------------------------------
 * Para adicionar novos medicamentos ou produtos no futuro, basta acrescentar
 * um novo objecto único ao array `PRODUCTS` abaixo seguindo exactamente a
 * mesma estrutura (id, name, category, image, imageAlt, dosageOrSize,
 * activeIngredient, description, usage, inStock).
 *
 * Categorias válidas:
 * 'Medicamentos' | 'Bebé' | 'Beleza' | 'Suplementos' | 'Ortopedia'
 * ============================================================================
 */
export const PRODUCTS: ProductItem[] = [
  // --- Produtos base do catálogo ---
  {
    id: 'paracetamol-500mg',
    name: 'Paracetamol 500mg',
    category: 'Medicamentos',
    image: '/src/assets/images/product_paracetamol_box_1796743601318.jpg',
    imageAlt: 'Caixa de Paracetamol 500mg comprimidos',
    dosageOrSize: 'Caixa com 20 comprimidos • 500 mg',
    activeIngredient: 'Paracetamol 500 mg',
    description:
      'Analgésico e antipirético indicado para o alívio sintomático de dores ligeiras a moderadas e redução da febre.',
    usage:
      'Adultos e crianças acima de 12 anos: 1 a 2 comprimidos a cada 6 a 8 horas, conforme recomendação médica ou farmacêutica.',
    inStock: true,
  },
  {
    id: 'vitamina-c',
    name: 'Vitamina C',
    category: 'Suplementos',
    image: '/src/assets/images/product_vitamina_c_1796743601343.jpg',
    imageAlt: 'Frasco de suplemento Vitamina C 500mg',
    dosageOrSize: 'Frasco com 100 comprimidos • 500 mg',
    activeIngredient: 'Ácido Ascórbico (Vitamina C)',
    description:
      'Suplemento alimentar antioxidante que contribui para o normal funcionamento do sistema imunitário e redução do cansaço.',
    usage:
      'Tomar 1 comprimido por dia após uma refeição principal, com um copo de água.',
    inStock: true,
  },
  {
    id: 'la-roche-posay',
    name: 'La Roche-Posay',
    category: 'Beleza',
    image: '/src/assets/images/product_la_roche_posay_1796743601534.jpg',
    imageAlt: 'Tubo de creme hidratante dermatológico La Roche-Posay',
    dosageOrSize: 'Tubo dermatológico • 100 ml',
    activeIngredient: 'Água Termal, Niacinamida & Glicerina',
    description:
      'Cuidado dermatológico hidratante e apaziguante para pele sensível, seca ou fragilizada. Fórmula de elevada tolerância.',
    usage:
      'Aplicar diariamente na pele limpa e seca do rosto ou corpo, de manhã e/ou à noite.',
    inStock: true,
  },
  {
    id: 'fraldas-bebe',
    name: 'Fraldas Bebé',
    category: 'Bebé',
    image: '/src/assets/images/product_fraldas_bebe_1796743602973.jpg',
    imageAlt: 'Pacote de Fraldas Bebé ultra suaves',
    dosageOrSize: 'Pacote económico • 64 unidades (Tamanho 3)',
    activeIngredient: 'Material respirável hipoalergénico',
    description:
      'Fraldas descartáveis ultra suaves com canais de absorção rápida até 12 horas e protecção anti-fugas.',
    usage:
      'Indicadas para bebés entre 4 kg e 9 kg. Trocar regularmente para manter a pele do bebé seca.',
    inStock: true,
  },

  // --- Medicamentos & Material Clínico (Folha p119 & 145) ---
  {
    id: 'agadine-iodopovidona',
    name: 'Agadine Iodopovidona 10%',
    category: 'Medicamentos',
    image: '/assets/products/agadine-iodopovidona.jpg',
    imageAlt: 'Frasco de Agadine Iodopovidona 10% solução antisséptica',
    dosageOrSize: 'Frasco solução cutânea • 10%',
    activeIngredient: 'Iodopovidona 10 g / 100 ml',
    description:
      'Solução antisséptica tópica para desinfecção de feridas superficiais, cortes, escoriações e preparação da pele.',
    usage:
      'Aplicar directamente sobre a zona afectada limpa 1 a 3 vezes por dia ou segundo indicação médica.',
    inStock: true,
  },
  {
    id: 'shaldex-gotas',
    name: 'Shaldex Gotas 10mL',
    category: 'Medicamentos',
    image: '/assets/products/shaldex-gotas.jpg',
    imageAlt: 'Caixa e frasco de Shaldex Gotas oftálmicas e otológicas 10mL',
    dosageOrSize: 'Frasco conta-gotas • 10 ml',
    activeIngredient: 'Dexametasona & Cloranfenicol',
    description:
      'Solução oftálmica e otológica indicada no tratamento de processos inflamatórios e infecciosos oculares ou auriculares.',
    usage:
      'Instilar conforme prescrição médica ou orientação do farmacêutico Joyfarma.',
    inStock: true,
  },
  {
    id: 'permanganato-potassio',
    name: 'Permanganato de Potássio',
    category: 'Medicamentos',
    image: '/assets/products/permanganato-potassio.jpg',
    imageAlt: 'Saqueta Uniphar Permanganato de Potássio 97% 100mg',
    dosageOrSize: 'Envelope com 10 doses • 100 mg',
    activeIngredient: 'Permanganato de Potássio 97%',
    description:
      'Pó para solução tópica antisséptica, adstringente e desodorizante, de uso adulto e pediátrico.',
    usage:
      'Dissolver 1 dose em água morna conforme orientação farmacêutica apenas para uso externo. Nunca ingerir.',
    inStock: true,
  },
  {
    id: 'hidrali-sais',
    name: 'Hidrali Sais Reidratação',
    category: 'Medicamentos',
    image: '/assets/products/hidrali-sais.jpg',
    imageAlt: 'Caixa Hidrali Sais 45 para reidratação oral',
    dosageOrSize: 'Caixa com 4 envelopes • 28,29 g',
    activeIngredient: 'Sais minerais e glucose (SRO)',
    description:
      'Sais para reidratação oral sabor tutti-frutti indicados para reposição rápida de água e electrólitos.',
    usage:
      'Dissolver 1 envelope em 1 litro de água potável previamente fervida ou filtrada e consumir ao longo do dia.',
    inStock: true,
  },
  {
    id: 'levoque-iv',
    name: 'Levoque IV 100mL',
    category: 'Medicamentos',
    image: '/assets/products/levoque-iv.jpg',
    imageAlt: 'Caixa de Levoque IV Levofloxacina 100mL perfusão',
    dosageOrSize: 'Frasco para perfusão • 100 ml',
    activeIngredient: 'Levofloxacina',
    description:
      'Solução antibacteriana estéril para administração intravenosa sob prescrição e supervisão clínica.',
    usage:
      'Uso hospitalar ou ambulatorial estritamente conforme receita médica.',
    inStock: true,
  },
  {
    id: 'cateter-intravenoso',
    name: 'Cateter Intravenoso',
    category: 'Medicamentos',
    image: '/assets/products/cateter-intravenoso.jpg',
    imageAlt: 'Cateteres intravenosos periféricos estéreis',
    dosageOrSize: 'Unidade estéril descartável',
    activeIngredient: 'Poliuretano radiopaco estéril',
    description:
      'Cateter intravenoso periférico com asas de fixação e válvula de injecção para acesso venoso seguro.',
    usage:
      'Dispositivo médico estéril de uso único para manuseamento por profissional de saúde.',
    inStock: true,
  },
  {
    id: 'adesivo-medico',
    name: 'Adesivo Médico Rolo',
    category: 'Medicamentos',
    image: '/assets/products/adesivo-medico.jpg',
    imageAlt: 'Rolo de adesivo médico cirúrgico cor da pele',
    dosageOrSize: 'Rolo hospitalar • 5 cm x 4,5 m',
    activeIngredient: 'Tecido respirável com adesivo hipoalergénico',
    description:
      'Adesivo médico resistente e maleável para fixação segura de pensos, compressas e ligaduras.',
    usage:
      'Aplicar sobre a pele limpa e seca, pressionando suavemente para fixar o penso.',
    inStock: true,
  },
  {
    id: 'dabex-metformina',
    name: 'Dabex Metformina 850mg',
    category: 'Medicamentos',
    image: '/assets/products/dabex-metformina.jpg',
    imageAlt: 'Caixa de Dabex Metformina 850mg Merck 30 comprimidos',
    dosageOrSize: 'Caixa com 30 comprimidos • 850 mg',
    activeIngredient: 'Cloridrato de Metformina 850 mg',
    description:
      'Medicamento antidiabético oral indicado no controlo da glicemia em adultos com diabetes mellitus tipo 2.',
    usage:
      'Tomar durante ou após as refeições conforme posologia prescrita pelo seu médico.',
    inStock: true,
  },
  {
    id: 'filotempo-aminofilina',
    name: 'Filotempo Aminofilina',
    category: 'Medicamentos',
    image: '/assets/products/filotempo-aminofilina.jpg',
    imageAlt: 'Caixa de Filotempo Aminofilina 225mg 60 comprimidos',
    dosageOrSize: 'Caixa com 60 comprimidos • 225 mg',
    activeIngredient: 'Aminofilina 225 mg (libertação prolongada)',
    description:
      'Broncodilatador de libertação prolongada utilizado no alívio e prevenção de crises de broncoespasmo e asma.',
    usage:
      'Engolir os comprimidos inteiros com água, segundo prescrição médica.',
    inStock: true,
  },
  {
    id: 'cnergil-vitamina-c',
    name: "C'nergil Vitamina C 1g",
    category: 'Suplementos',
    image: '/assets/products/cnergil-vitamina-c.jpg',
    imageAlt: "Caixa de C'nergil 1g granulado Vitamina C 10 saquetas",
    dosageOrSize: 'Caixa com 10 saquetas • 1 g granulado',
    activeIngredient: 'Ácido Ascórbico 1000 mg',
    description:
      'Granulado efervescente de Vitamina C 1g para reforço imunitário rápido, energia e recuperação física.',
    usage:
      'Dissolver 1 saqueta num copo de água uma vez ao dia, preferencialmente pela manhã.',
    inStock: true,
  },
  {
    id: 'alphagan-colirio',
    name: 'Alphagan Colírio 5mL',
    category: 'Medicamentos',
    image: '/assets/products/alphagan-colirio.jpg',
    imageAlt: 'Caixa de Alphagan solução oftálmica 0,2% 5mL',
    dosageOrSize: 'Frasco oftálmico estéril • 5 ml',
    activeIngredient: 'Tartarato de Brimonidina 0,2%',
    description:
      'Solução oftálmica indicada na redução da pressão intraocular elevada em doentes com glaucoma ou hipertensão ocular.',
    usage:
      'Instilar 1 gota no(s) olho(s) afectado(s) conforme indicação do médico oftalmologista.',
    inStock: true,
  },
  {
    id: 'allergodil-colirio',
    name: 'Allergodil Colírio 6mL',
    category: 'Medicamentos',
    image: '/assets/products/allergodil-colirio.jpg',
    imageAlt: 'Caixa e frasco de Allergodil colírio 6mL Mylan',
    dosageOrSize: 'Frasco oftálmico • 6 ml (0,5 mg/ml)',
    activeIngredient: 'Cloridrato de Azelastina 0,5 mg/ml',
    description:
      'Colírio anti-alérgico para alívio rápido de comichão, vermelhidão e lacrimejo causados pela conjuntivite alérgica.',
    usage:
      'Aplicar 1 gota em cada olho, 2 vezes por dia, ou conforme recomendação médica.',
    inStock: true,
  },

  // --- Beleza & Dermatologia & Fitness ---
  {
    id: 'instituto-espanol-urea',
    name: 'Creme Ureia 20% Repara',
    category: 'Beleza',
    image: '/assets/products/instituto-espanol-urea.jpg',
    imageAlt: 'Creme reparador Instituto Español Ureia 20%',
    dosageOrSize: 'Tubo hidratante intensivo • 150 ml',
    activeIngredient: 'Ureia 20% pura',
    description:
      'Creme reparador avançado de ultra hidratação para pele muito seca, áspera, gretada ou com descamação.',
    usage:
      'Aplicar diariamente nas zonas secas (calcanhares, cotovelos, mãos ou corpo) massajando até absorção.',
    inStock: true,
  },
  {
    id: 'sweat-maker',
    name: 'Colete Térmico Sweat Maker',
    category: 'Beleza',
    image: '/assets/products/sweat-maker.jpg',
    imageAlt: 'Colete térmico Sweat Maker para treino',
    dosageOrSize: 'Colete unissexo ajustável',
    activeIngredient: 'Neoprene térmico respirável',
    description:
      'Colete térmico desportivo que aumenta a retenção de calor corporal durante o exercício físico.',
    usage:
      'Utilizar durante sessões de caminhada ou treino sobre a pele limpa. Lavar à mão com água fria.',
    inStock: true,
  },
  {
    id: 'waist-trimmer',
    name: 'Cinta Waist Trimmer',
    category: 'Beleza',
    image: '/assets/products/waist-trimmer.jpg',
    imageAlt: 'Cinta modeladora abdominal Flamingo Waist Trimmer',
    dosageOrSize: 'Tamanho ajustável com velcro',
    activeIngredient: 'Neoprene elástico de compressão',
    description:
      'Cinta abdominal modeladora Flamingo que oferece suporte lombar ligeiro e compressão térmica durante a actividade física.',
    usage:
      'Ajustar confortavelmente à volta da cintura durante o exercício ou caminhadas.',
    inStock: true,
  },
  {
    id: 'miradent-mira-2-ton',
    name: 'Miradent Mira-2-Ton',
    category: 'Beleza',
    image: '/assets/products/miradent-mira-2-ton.jpg',
    imageAlt: 'Blister Miradent Mira-2-Ton pastilhas reveladoras de placa',
    dosageOrSize: 'Embalagem com 6 pastilhas',
    activeIngredient: 'Corantes alimentares reveladores sem eritrosina',
    description:
      'Pastilhas reveladoras de placa bacteriana em duas tonalidades para melhorar a técnica de escovagem dentária.',
    usage:
      'Mastigar 1 pastilha durante 30 segundos, bochechar e observar as áreas a escovar com maior cuidado.',
    inStock: true,
  },

  // --- Ortopedia & Reabilitação ---
  {
    id: 'clavicle-brace',
    name: 'Suporte Clavícula Flamingo',
    category: 'Ortopedia',
    image: '/assets/products/clavicle-brace.jpg',
    imageAlt: 'Suporte para clavícula Flamingo Clavicle Brace',
    dosageOrSize: 'Imobilizador clavicular ajustável',
    activeIngredient: 'Espuma acolchoada respirável & fivelas',
    description:
      'Imobilizador de clavícula concebido para manter os ombros alinhados durante a recuperação de fracturas claviculares e correcção postural.',
    usage:
      'Ajustar as alças acolchoadas nas axilas e fixar nas costas sem comprometer a circulação.',
    inStock: true,
  },
  {
    id: 'wrist-brace',
    name: 'Suporte Pulso Flamingo',
    category: 'Ortopedia',
    image: '/assets/products/wrist-brace.jpg',
    imageAlt: 'Suporte de pulso Flamingo Wrist Brace',
    dosageOrSize: 'Tamanho único ajustável',
    activeIngredient: 'Tecido elástico de compressão suave',
    description:
      'Suporte ergonómico de pulso para alívio de entorses ligeiras, tendinites e fadiga articular.',
    usage:
      'Envolver o pulso e fixar com o fecho de velcro com compressão confortável.',
    inStock: true,
  },
  {
    id: 'cervical-collar',
    name: 'Colar Cervical Flamingo',
    category: 'Ortopedia',
    image: '/assets/products/cervical-collar.jpg',
    imageAlt: 'Colar cervical anatómico perfurado Flamingo',
    dosageOrSize: 'Colar cervical ventilado',
    activeIngredient: 'Espuma de alta densidade com revestimento em algodão',
    description:
      'Colar cervical macio e perfurado para suporte e estabilização suave da coluna cervical após traumatismos ou torcicolos.',
    usage:
      'Posicionar o recorte sob o queixo e fechar atrás com a faixa aderente.',
    inStock: true,
  },
  {
    id: 'dorsolumbar-spinal-brace',
    name: 'Colete Dorsolombar Flamingo',
    category: 'Ortopedia',
    image: '/assets/products/dorsolumbar-spinal-brace.jpg',
    imageAlt: 'Colete vertebral dorsolombar Flamingo Dorsolumbar Spinal Brace',
    dosageOrSize: 'Colete ortopédico com talas posteriores',
    activeIngredient: 'Tecido respirável com barras anatómicas',
    description:
      'Suporte dorsolombar completo para estabilização da coluna vertebral em casos de lombalgia aguda, osteoporose ou pós-operatório.',
    usage:
      'Colocar sobre camisola fina de algodão e ajustar as cintas abdominais e dos ombros.',
    inStock: true,
  },
  {
    id: 'sport-wrist-support',
    name: 'Suporte Pulso Desportivo',
    category: 'Ortopedia',
    image: '/assets/products/sport-wrist-support.jpg',
    imageAlt: 'Suporte de pulso Sport Support compressão azul',
    dosageOrSize: 'Tamanho único (One Size Fits All)',
    activeIngredient: 'Ligadura elástica de compressão desportiva',
    description:
      'Ligadura compressiva para protecção articular do punho durante a prática desportiva e prevenção de lesões.',
    usage:
      'Encaixar o polegar na abertura e enrolar ao redor do pulso.',
    inStock: true,
  },
  {
    id: 'gel-exercise-ball',
    name: 'Bola Exercício em Gel',
    category: 'Ortopedia',
    image: '/assets/products/gel-exercise-ball.jpg',
    imageAlt: 'Bola de reabilitação em gel Flamingo Gel Exercise Ball',
    dosageOrSize: 'Resistência média para mão e dedos',
    activeIngredient: 'Elastómero em gel hipoalergénico',
    description:
      'Bola terapêutica em gel indicada para fisioterapia, fortalecimento da mão, dedos e alívio do stress muscular.',
    usage:
      'Pressionar e soltar em séries de 10 a 15 repetições diárias conforme orientação de fisioterapia.',
    inStock: true,
  },
  {
    id: 'elastic-wrist-splint',
    name: 'Tala Elástica de Pulso',
    category: 'Ortopedia',
    image: '/assets/products/elastic-wrist-splint.jpg',
    imageAlt: 'Tala elástica imobilizadora de pulso Flamingo',
    dosageOrSize: 'Com tala rígida palmar removível',
    activeIngredient: 'Tecido elástico respirável & alumínio moldável',
    description:
      'Imobilizador de pulso com tala anatómica indicado para síndrome do túnel cárpico, tendinites e pós-imobilização.',
    usage:
      'Inserir a mão alinhando a tala na palma e apertar as correias de velcro.',
    inStock: true,
  },
  {
    id: 'cuff-collar-sling',
    name: 'Suporte Braço Cuff & Collar',
    category: 'Ortopedia',
    image: '/assets/products/cuff-collar-sling.jpg',
    imageAlt: 'Suporte suspensor de braço Flamingo Cuff & Collar Sling',
    dosageOrSize: 'Alça ajustável acolchoada',
    activeIngredient: 'Espuma macia e fita de suporte resistente',
    description:
      'Suspensor minimalista para imobilização do antebraço e descanso articular do ombro e cotovelo.',
    usage:
      'Passar a alça pelo pescoço e encaixar o punho na bolsa acolchoada.',
    inStock: true,
  },
  {
    id: 'lumbar-corset-belt',
    name: 'Cinta Lombar Corset',
    category: 'Ortopedia',
    image: '/assets/products/lumbar-corset-belt.jpg',
    imageAlt: 'Cinta lombar Flamingo Lumbar Corset Belt',
    dosageOrSize: 'Faixa lombar com reforço traseiro',
    activeIngredient: 'Elástico ortopédico respirável',
    description:
      'Cinta lombar de contenção firme para alívio de dores lombares crónicas, contraturas musculares e apoio postural.',
    usage:
      'Posicionar centrada na zona lombar e fixar frontalmente sem dificultar a respiração.',
    inStock: true,
  },
  {
    id: 'lumbar-sacro-belt',
    name: 'Cinta Lombossacra L.S.',
    category: 'Ortopedia',
    image: '/assets/products/lumbar-sacro-belt.jpg',
    imageAlt: 'Cinta lombossacra Flamingo Lumbar Sacro Belt',
    dosageOrSize: 'Suporte lombossacro com dupla tensão',
    activeIngredient: 'Elástico duplo reforçado com talas flexíveis',
    description:
      'Cinta lombossacra indicada para hérnia discal, ciática, espondilolistese e esforços laborais.',
    usage:
      'Fixar a banda principal na cintura e aplicar as faixas laterais de reforço.',
    inStock: true,
  },
  {
    id: 'maternity-belt',
    name: 'Cinta Maternal Flamingo',
    category: 'Ortopedia',
    image: '/assets/products/maternity-belt.jpg',
    imageAlt: 'Cinta de suporte pré-natal Flamingo Maternity Belt',
    dosageOrSize: 'Suporte abdominal pré-natal ajustável',
    activeIngredient: 'Algodão elástico suave e respirável',
    description:
      'Cinta maternal concebida para sustentar o peso abdominal durante a gravidez e aliviar a sobrecarga lombar.',
    usage:
      'Ajustar suavemente por baixo do abdómen durante caminhadas ou períodos prolongados em pé.',
    inStock: true,
  },
  {
    id: 'diabetic-socks',
    name: 'Meias Diabéticos Anti-Skid',
    category: 'Ortopedia',
    image: '/assets/products/diabetic-socks.jpg',
    imageAlt: 'Meias para diabéticos antiderrapantes Flamingo',
    dosageOrSize: 'Par de meias sem costuras compressivas',
    activeIngredient: 'Fibras suaves antibacterianas sem elástico apertado',
    description:
      'Meias terapêuticas sem costuras agressivas e sola antiderrapante, protegendo pés sensíveis e circulação periférica.',
    usage:
      'Calçar diariamente sobre pés limpos e secos.',
    inStock: true,
  },
  {
    id: 'posture-brace',
    name: 'Corretor Postura Flamingo',
    category: 'Ortopedia',
    image: '/assets/products/posture-brace.jpg',
    imageAlt: 'Corretor de postura Flamingo Posture Brace',
    dosageOrSize: 'Colete corrector de ombros e costas',
    activeIngredient: 'Elástico acolchoado confortável',
    description:
      'Corretor postural discreto para alinhamento dos ombros, prevenção da cifose e alívio de tensão dorsal.',
    usage:
      'Usar 1 a 2 horas por dia inicialmente, aumentando gradualmente conforme conforto.',
    inStock: true,
  },
  {
    id: 'silicone-foot-insole',
    name: 'Palmilha Silicone Pés',
    category: 'Ortopedia',
    image: '/assets/products/silicone-foot-insole.jpg',
    imageAlt: 'Palmilhas ortopédicas em silicone Flamingo Foot Care',
    dosageOrSize: 'Par anatómico completo',
    activeIngredient: 'Silicone médico de grau terapêutico',
    description:
      'Palmilha integral em silicone de dupla densidade para absorção de impacto no calcanhar e metatarso.',
    usage:
      'Inserir dentro do calçado diário ou desportivo.',
    inStock: true,
  },
  {
    id: 'silicone-medial-arch-insole',
    name: 'Palmilha Silicone Arco',
    category: 'Ortopedia',
    image: '/assets/products/silicone-medial-arch-insole.jpg',
    imageAlt: 'Suporte de arco plantar em silicone Flamingo Medial Arch',
    dosageOrSize: 'Par de suportes para arco medial',
    activeIngredient: 'Gel de silicone macio hipoalergénico',
    description:
      'Suporte plantar em silicone indicado para pé plano, fascite plantar e fadiga do arco medial.',
    usage:
      'Posicionar na zona interna do arco plantar dentro do sapato.',
    inStock: true,
  },
  {
    id: 'scrotal-support',
    name: 'Suporte Escrotal Flamingo',
    category: 'Ortopedia',
    image: '/assets/products/scrotal-support.jpg',
    imageAlt: 'Suspensor escrotal Flamingo Scrotal Support',
    dosageOrSize: 'Suspensor anatómico masculino',
    activeIngredient: 'Bolsa em algodão respirável & elástico largo',
    description:
      'Suporte escrotal confortável recomendado no pós-operatório urológico, varicocelo ou actividade física intensa.',
    usage:
      'Ajustar a faixa elástica na cintura garantindo sustentação sem compressão excessiva.',
    inStock: true,
  },
  {
    id: 'shoulder-immobilizer',
    name: 'Imobilizador Ombro Univ.',
    category: 'Ortopedia',
    image: '/assets/products/shoulder-immobilizer.jpg',
    imageAlt: 'Imobilizador universal de ombro Flamingo',
    dosageOrSize: 'Tamanho universal ambidestro',
    activeIngredient: 'Tecido acolchoado com faixa torácica',
    description:
      'Imobilizador de ombro e braço para luxações, fracturas do úmero e recuperação pós-cirúrgica.',
    usage:
      'Apoiar o antebraço na bolsa e fixar a cinta envolvente à volta do tronco.',
    inStock: true,
  },
  {
    id: 'wrist-forearm-splint',
    name: 'Tala Pulso e Antebraço',
    category: 'Ortopedia',
    image: '/assets/products/wrist-forearm-splint.jpg',
    imageAlt: 'Tala longa de pulso e antebraço Flamingo',
    dosageOrSize: 'Tala longa com suporte de antebraço',
    activeIngredient: 'Elástico anatómico e barra rígida moldada',
    description:
      'Ortótese longa para imobilização firme do punho e antebraço após fracturas ou lesões tendinosas.',
    usage:
      'Vestir alinhando a barra rígida na face palmar e apertar todas as correias.',
    inStock: true,
  },
  {
    id: 'rom-knee-brace',
    name: 'Joelheira Articulada R.O.M.',
    category: 'Ortopedia',
    image: '/assets/products/rom-knee-brace.jpg',
    imageAlt: 'Joelheira articulada R.O.M. Knee Brace Flamingo',
    dosageOrSize: 'Ortótese telescópica com regulação angular',
    activeIngredient: 'Barras metálicas R.O.M. & almofadas respiráveis',
    description:
      'Joelheira pós-operatória com bloqueio e limitação gradual de amplitude articular (flexão e extensão).',
    usage:
      'Ajustar os ângulos de bloqueio estritamente segundo prescrição ortopédica.',
    inStock: true,
  },
  {
    id: 'sibote-ankle-sleeve',
    name: 'Tornozeleira Sibote ST-7110',
    category: 'Ortopedia',
    image: '/assets/products/sibote-ankle-sleeve.jpg',
    imageAlt: 'Imobilizador de tornozelo Sibote Ankle Compression Sleeve',
    dosageOrSize: 'Bota de compressão e estabilização',
    activeIngredient: 'Neoprene reforçado com correias estabilizadoras',
    description:
      'Suporte de tornozelo de alta estabilidade para entorses graves, tendinite de Aquiles e recuperação articular.',
    usage:
      'Encaixar o pé e apertar sequencialmente as faixas frontais de velcro.',
    inStock: true,
  },
  {
    id: 'flamingo-hinged-knee-cap',
    name: 'Joelheira Gel Bi-Axial',
    category: 'Ortopedia',
    image: '/assets/products/flamingo-hinged-knee-cap.jpg',
    imageAlt: 'Joelheira Flamingo Gel Bi-Axle Hinged Knee Cap bege',
    dosageOrSize: 'Com anel patelar em gel e dobradiças laterais',
    activeIngredient: 'Tecido elástico ortopédico & anel de silicone',
    description:
      'Joelheira articulada com almofada patelar em gel para estabilização lateral e alívio de dor no joelho.',
    usage:
      'Posicionar o anel em gel centrado sobre a rótula e fixar as correias.',
    inStock: true,
  },
  {
    id: 'hernia-belt',
    name: 'Cinta para Hérnia Inguinal',
    category: 'Ortopedia',
    image: '/assets/products/hernia-belt.jpg',
    imageAlt: 'Cinta inguinal Flamingo Hernia Belt',
    dosageOrSize: 'Com almofadas de compressão removíveis',
    activeIngredient: 'Elástico suave e almofadas anatómicas',
    description:
      'Cinta ortopédica para contenção bilateral ou unilateral de hérnias inguinais redutíveis.',
    usage:
      'Colocar deitado após redução da hérnia e ajustar as alças pélvicas.',
    inStock: true,
  },
  {
    id: 'tynor-cast-shoe',
    name: 'Sapato Pós-Gesso Tynor',
    category: 'Ortopedia',
    image: '/assets/products/tynor-cast-shoe.jpg',
    imageAlt: 'Sapato ortopédico para gesso Tynor Cast Shoe',
    dosageOrSize: 'Solado antiderrapante ergonómico',
    activeIngredient: 'EVA antiderrapante e lona lavável',
    description:
      'Calçado protector para marcha segura com gesso ou penso volumoso no pé, prevenindo sujidade e desgaste.',
    usage:
      'Abrir as tiras de velcro, apoiar o pé engessado e ajustar firmemente.',
    inStock: true,
  },
  {
    id: 'flamingo-hinged-knee-brace-preta',
    name: 'Joelheira Bi-Axial Preta',
    category: 'Ortopedia',
    image: '/assets/products/flamingo-hinged-knee-brace-preta.jpg',
    imageAlt: 'Joelheira ortopédica Flamingo Gel Bi-Axle Hinged Knee Brace preta',
    dosageOrSize: 'Neoprene preto com articulações laterais',
    activeIngredient: 'Neoprene térmico & dobradiças metálicas',
    description:
      'Joelheira robusta em neoprene preto com estabilizadores bi-axiais para suporte em lesões ligamentares e desporto.',
    usage:
      'Centrar a abertura na rótula e apertar as cintas superior e inferior.',
    inStock: true,
  },
  {
    id: 'stoll-knee-brace',
    name: 'Joelheira Elástica Stoll',
    category: 'Ortopedia',
    image: '/assets/products/stoll-knee-brace.jpg',
    imageAlt: 'Joelheira de compressão Stoll Knee Brace',
    dosageOrSize: 'Manga de compressão 3D com faixas cruzadas',
    activeIngredient: 'Malha elástica respirável de alta compressão',
    description:
      'Joelheira compressiva com cintas em X para maior firmeza articular durante caminhadas, corrida ou recuperação.',
    usage:
      'Deslizar até ao joelho e cruzar as faixas elásticas de suporte.',
    inStock: true,
  },

  // --- Bebé: Alimentação, Nutrição, Higiene, Passeio & Puericultura ---
  {
    id: 'nutriben-maca',
    name: 'Papa Nutribén Maçã',
    category: 'Bebé',
    image: '/assets/products/nutriben-maca.jpg',
    imageAlt: 'Caixa Papa Nutribén Maçã Sem Glúten Láctea 4+ meses',
    dosageOrSize: 'Caixa 300 g • A partir dos 4 meses',
    activeIngredient: 'Cereais sem glúten, maçã e leite adaptado',
    description:
      'Papa infantil láctea de maçã sem glúten, enriquecida com vitaminas e minerais essenciais para o crescimento do bebé.',
    usage:
      'Misturar a quantidade recomendada em água morna até obter consistência homogénea.',
    inStock: true,
  },
  {
    id: 'nutriben-sem-lactose',
    name: 'Leite Nutribén Sem Lactose',
    category: 'Bebé',
    image: '/assets/products/nutriben-sem-lactose.jpg',
    imageAlt: 'Lata Nutribén Sem Lactose 400g',
    dosageOrSize: 'Lata metálica • 400 g',
    activeIngredient: 'Fórmula infantil isenta de lactose',
    description:
      'Fórmula láctea completa sem lactose indicada para lactentes com intolerância à lactose ou recuperação de diarreias.',
    usage:
      'Preparar cada biberão imediatamente antes da toma usando o doseador incluído e água fervida arrefecida.',
    inStock: true,
  },
  {
    id: 'ometa-baby-carrier',
    name: 'Marsúpio Ometa 4 Posições',
    category: 'Bebé',
    image: '/assets/products/ometa-baby-carrier.jpg',
    imageAlt: 'Marsúpio porta-bebé Ometa 4 Way Carrier',
    dosageOrSize: '4 posições ergonómicas de transporte',
    activeIngredient: 'Tecido acolchoado respirável',
    description:
      'Porta-bebé ergonómico com 4 modos de utilização para transportar o bebé com conforto e segurança.',
    usage:
      'Ajustar as alças aos ombros e cintura antes de acomodar o bebé.',
    inStock: true,
  },
  {
    id: 'flamingo-baby-carrier',
    name: 'Marsúpio Bebé Vermelho',
    category: 'Bebé',
    image: '/assets/products/flamingo-baby-carrier.jpg',
    imageAlt: 'Marsúpio porta-bebé acolchoado vermelho e preto',
    dosageOrSize: 'Suporte dorsal e apoio cervical acolchoado',
    activeIngredient: 'Algodão acolchoado de alta resistência',
    description:
      'Marsúpio estruturado com apoio lombar para os pais e encosto suave para a cabeça do bebé.',
    usage:
      'Verificar todos os fechos laterais de segurança antes de cada passeio.',
    inStock: true,
  },
  {
    id: 'berco-portatil-capota',
    name: 'Berço Portátil com Capota',
    category: 'Bebé',
    image: '/assets/products/berco-portatil-capota.jpg',
    imageAlt: 'Berço portátil bege para bebé com capota e móbile',
    dosageOrSize: 'Estrutura dobrável com colchão e capota',
    activeIngredient: 'Estrutura metálica leve & tecido respirável',
    description:
      'Berço moisés portátil com capota retráctil, brinquedos suspensos e laterais ventiladas para o descanso seguro do recém-nascido.',
    usage:
      'Abrir completamente as travas dos pés até ouvir o clique de bloqueio antes de colocar o bebé.',
    inStock: true,
  },
  {
    id: 'cadeira-papa-bege',
    name: 'Cadeira Papa Dobrável Bege',
    category: 'Bebé',
    image: '/assets/products/cadeira-papa-bege.jpg',
    imageAlt: 'Cadeira de alimentação dobrável bege com tabuleiro',
    dosageOrSize: 'Cadeira alta com cesto e tabuleiro amovível',
    activeIngredient: 'Alumínio leve, tecido lavável & rodas traváveis',
    description:
      'Cadeira de papa elegante e confortável com cinto de segurança de 5 pontos e cesto inferior espaçoso.',
    usage:
      'Travar as rodas e apertar sempre o cinto de segurança durante as refeições.',
    inStock: true,
  },
  {
    id: 'berco-dobravel-preto',
    name: 'Berço Moisés Preto',
    category: 'Bebé',
    image: '/assets/products/berco-dobravel-preto.jpg',
    imageAlt: 'Berço moisés portátil preto com capota bege',
    dosageOrSize: 'Berço portátil elevado dobrável',
    activeIngredient: 'Estrutura em aço leve e capota removível',
    description:
      'Berço portátil compacto com capota protectora para sestas tranquilas em casa ou em viagem.',
    usage:
      'Utilizar exclusivamente sobre superfície plana e nivelada.',
    inStock: true,
  },
  {
    id: 'carro-policia-infantil',
    name: 'Carro Eléctrico Polícia',
    category: 'Bebé',
    image: '/assets/products/carro-policia-infantil.jpg',
    imageAlt: 'Carro eléctrico infantil estilo polícia branco e preto',
    dosageOrSize: 'Viatura infantil recarregável 12V',
    activeIngredient: 'Polipropileno resistente & bateria recarregável',
    description:
      'Mini viatura eléctrica infantil estilo polícia com luzes LED frontais e cinto de segurança.',
    usage:
      'Utilizar sob supervisão de um adulto em pisos planos.',
    inStock: true,
  },
  {
    id: 'carrinho-compacto-preto',
    name: 'Carrinho Compacto Preto',
    category: 'Bebé',
    image: '/assets/products/carrinho-compacto-preto.jpg',
    imageAlt: 'Carrinho de passeio compacto dobrável preto',
    dosageOrSize: 'Dobragem compacta tipo cabina',
    activeIngredient: 'Chassis em alumínio leve & capota extensível',
    description:
      'Carrinho de passeio ultraleve com encosto reclinável, barra frontal de protecção e cesto inferior.',
    usage:
      'Activar o travão traseiro sempre que o carrinho estiver parado.',
    inStock: true,
  },
  {
    id: 'carrinho-3-rodas-preto',
    name: 'Carrinho Passeio 3 Rodas',
    category: 'Bebé',
    image: '/assets/products/carrinho-3-rodas-preto.jpg',
    imageAlt: 'Carrinho de passeio todo-terreno preto de 3 rodas',
    dosageOrSize: 'Rodas grandes com suspensão suave',
    activeIngredient: 'Chassis reforçado & tecido impermeável',
    description:
      'Carrinho robusto de 3 rodas ideal para passeios suaves em diferentes tipos de pavimento.',
    usage:
      'Bloquear a roda dianteira em percursos mais irregulares.',
    inStock: true,
  },
  {
    id: 'triciclo-dobravel-preto',
    name: 'Carrinho Triciclo Dobrável',
    category: 'Bebé',
    image: '/assets/products/triciclo-dobravel-preto.jpg',
    imageAlt: 'Carrinho triciclo dobrável preto com capota',
    dosageOrSize: 'Estrutura compacta com guiador parental',
    activeIngredient: 'Alumínio leve & capota solar',
    description:
      'Carrinho leve e ágil com guiador telescópico para passeios práticos na cidade.',
    usage:
      'Ajustar a altura do guiador e prender o cinto do assento antes de iniciar o passeio.',
    inStock: true,
  },
  {
    id: 'cadeira-refeicao-azul',
    name: 'Cadeira Refeição 2 em 1 Azul',
    category: 'Bebé',
    image: '/assets/products/cadeira-refeicao-azul.jpg',
    imageAlt: 'Cadeira de refeição infantil azul e branca 2 em 1',
    dosageOrSize: 'Conversível em cadeira baixa',
    activeIngredient: 'Polipropileno higiénico fácil de limpar',
    description:
      'Cadeira de alimentação multifuncional leve, com tabuleiro amovível e pés antiderrapantes.',
    usage:
      'Limpar o tabuleiro com pano húmido após cada refeição.',
    inStock: true,
  },
  {
    id: 'cadeira-papa-azul-marinho',
    name: 'Cadeira Papa Azul Marinho',
    category: 'Bebé',
    image: '/assets/products/cadeira-papa-azul-marinho.jpg',
    imageAlt: 'Cadeira de papa alta azul marinho e branca',
    dosageOrSize: 'Cadeira alta acolchoada com cesto',
    activeIngredient: 'Estrutura estável com estofo lavável',
    description:
      'Cadeira de papa ergonómica em azul marinho com assento acolchoado, tabuleiro duplo e cesto arrumador.',
    usage:
      'Verificar o encaixe correcto do tabuleiro e do cinto de segurança.',
    inStock: true,
  },
  {
    id: 'carrinho-verde-menta',
    name: 'Carrinho Passeio Verde Menta',
    category: 'Bebé',
    image: '/assets/products/carrinho-verde-menta.jpg',
    imageAlt: 'Carrinho de passeio compacto verde menta com capota',
    dosageOrSize: 'Assento reversível & capota extensível',
    activeIngredient: 'Chassis leve & tecido transpirável',
    description:
      'Carrinho moderno verde menta com assento reclinável, guiador confortável e dobragem rápida.',
    usage:
      'Rodar o assento para frente ou para os pais consoante a idade do bebé.',
    inStock: true,
  },
  {
    id: 'carrinho-luxo-creme',
    name: 'Carrinho Passeio Luxo Creme',
    category: 'Bebé',
    image: '/assets/products/carrinho-luxo-creme.jpg',
    imageAlt: 'Carrinho de passeio luxo creme com mala incluída',
    dosageOrSize: 'Edição completa com mala de passeio',
    activeIngredient: 'Alumínio anodizado bronze & pele sintética creme',
    description:
      'Carrinho de passeio premium com capota ampla, suporte para biberão e bolsa coordenada no guiador.',
    usage:
      'Utilizar desde o nascimento até aos 15 kg com o cinto devidamente ajustado.',
    inStock: true,
  },
  {
    id: 'assento-actividades-bebe',
    name: 'Assento Actividades Bebé',
    category: 'Bebé',
    image: '/assets/products/assento-actividades-bebe.jpg',
    imageAlt: 'Assento de actividades infantil colorido com mesa de jogos',
    dosageOrSize: 'A partir dos 6 meses',
    activeIngredient: 'Plástico resistente livre de BPA',
    description:
      'Assento de chão com tabuleiro interactivo de árvores e animais coloridos para estimular a coordenação motora.',
    usage:
      'Utilizar exclusivamente no chão, sempre sob supervisão de um adulto.',
    inStock: true,
  },
  {
    id: 'infantino-activity-walker',
    name: 'Andador Infantino 3 em 1',
    category: 'Bebé',
    image: '/assets/products/infantino-activity-walker.jpg',
    imageAlt: 'Caixa andador de actividades Infantino 3 em 1',
    dosageOrSize: 'Dos 6 aos 36 meses • 3 modos',
    activeIngredient: 'Painel de actividades amovível & rodas seguras',
    description:
      'Andador educativo Infantino 3 em 1 que acompanha o bebé desde as primeiras brincadeiras sentado até aos primeiros passos.',
    usage:
      'Ajustar a velocidade das rodas conforme a fase de marcha da criança.',
    inStock: true,
  },
  {
    id: 'tiny-love-bassinet',
    name: 'Berço 2 em 1 Tiny Love',
    category: 'Bebé',
    image: '/assets/products/tiny-love-bassinet.jpg',
    imageAlt: 'Caixa berço portátil Tiny Love 2-in-1 Take Along Bassinet',
    dosageOrSize: 'Berço e baloiço portátil 2 em 1',
    activeIngredient: 'Estrutura dobrável leve com capota cinzenta',
    description:
      'Berço portátil Tiny Love versátil que alterna facilmente entre posição fixa e baloiço suave, com móbile incluído.',
    usage:
      'Dobrar de forma plana para transporte em viagens ou visitas familiares.',
    inStock: true,
  },
  {
    id: 'chicco-benessere-vetro',
    name: 'Biberão Chicco Vidro 0m+',
    category: 'Bebé',
    image: '/assets/products/chicco-benessere-vetro.jpg',
    imageAlt: 'Biberão Chicco Benessere Vetro em vidro 0m+',
    dosageOrSize: 'Vidro puro borossilicato • 0m+',
    activeIngredient: 'Vidro resistente a choques térmicos & tetina silicone',
    description:
      'Biberão Chicco Benessere em vidro higiénico que conserva a temperatura do leite por mais tempo e possui válvula anti-cólica.',
    usage:
      'Esterilizar antes da primeira utilização e após cada toma.',
    inStock: true,
  },
  {
    id: 'suavinex-wonder-butterfly',
    name: 'Chupeta Suavinex Borboleta',
    category: 'Bebé',
    image: '/assets/products/suavinex-wonder-butterfly.jpg',
    imageAlt: 'Chupeta Suavinex Wonder Butterfly 6-18m silicone',
    dosageOrSize: '6-18 meses • Tetina fisiológica SX Pro',
    activeIngredient: 'Silicone médico suave 0% BPA',
    description:
      'Chupeta Suavinex leve e simétrica que respeita o desenvolvimento natural da cavidade oral do bebé.',
    usage:
      'Inspeccionar a tetina antes de cada utilização e substituir a cada 1-2 meses.',
    inStock: true,
  },
  {
    id: 'suavinex-aspirador-nasal',
    name: 'Aspirador Nasal Suavinex',
    category: 'Bebé',
    image: '/assets/products/suavinex-aspirador-nasal.jpg',
    imageAlt: 'Aspirador nasal anatómico Suavinex +0m',
    dosageOrSize: 'Desde o nascimento (+0m) • Ponteira macia',
    activeIngredient: 'Silicone anatómico suave com filtros higiénicos',
    description:
      'Aspirador nasal suave por sucção controlada que desobstrui o nariz do bebé facilitando a respiração e o sono.',
    usage:
      'Aplicar soro fisiológico antes da aspiração suave. Lavar a ponteira após cada uso.',
    inStock: true,
  },
  {
    id: 'suavinex-prendedor-madeira',
    name: 'Prendedor Chupeta Madeira',
    category: 'Bebé',
    image: '/assets/products/suavinex-prendedor-madeira.jpg',
    imageAlt: 'Prendedor de chupeta Suavinex com clipe em madeira natural',
    dosageOrSize: 'Desde +0m • Clipe de madeira segura',
    activeIngredient: 'Madeira natural certificada & fita resistente',
    description:
      'Prendedor de chupeta Suavinex que evita que a chupeta caia ao chão ou se perca durante o passeio.',
    usage:
      'Prender exclusivamente à roupa do bebé. Nunca usar durante o sono no berço.',
    inStock: true,
  },
  {
    id: 'momeasy-pacifier-6m',
    name: 'Chupeta Silicone Momeasy',
    category: 'Bebé',
    image: '/assets/products/momeasy-pacifier-6m.jpg',
    imageAlt: 'Pack duplo de chupetas Momeasy Silicone Pacifier 6m+',
    dosageOrSize: 'Pack com 2 unidades + tampa protectora • 6m+',
    activeIngredient: 'Silicone alimentar macio 0% BPA',
    description:
      'Conjunto de duas chupetas ventiladas com capa higiénica individual para maior protecção fora de casa.',
    usage:
      'Lavar com água morna e esterilizar regularmente.',
    inStock: true,
  },
  {
    id: 'philips-avent-chupetas',
    name: 'Chupetas Philips Avent 0-6m',
    category: 'Bebé',
    image: '/assets/products/philips-avent-chupetas.jpg',
    imageAlt: 'Chupetas Philips Avent ortodônticas 0-6m',
    dosageOrSize: 'Pack de chupetas ortodônticas • 0-6m',
    activeIngredient: 'Silicone transparente sem sabor nem odor',
    description:
      'Chupetas Philips Avent com escudo respirável e tetina ortodôntica que apoia o desenvolvimento dentário.',
    usage:
      'Utilizar a tampa de encaixe para manter a tetina limpa entre utilizações.',
    inStock: true,
  },
  {
    id: 'chicco-step-up-esterilizador',
    name: 'Esterilizador Chicco Step Up',
    category: 'Bebé',
    image: '/assets/products/chicco-step-up-esterilizador.jpg',
    imageAlt: 'Caixa esterilizador a vapor Chicco Step Up Family 0m+',
    dosageOrSize: 'Capacidade familiar • Ciclo rápido 5 min',
    activeIngredient: 'Esterilização natural a vapor sem químicos',
    description:
      'Esterilizador compacto a vapor para biberões, tetinas e chupetas que elimina 99,9% dos germes domésticos.',
    usage:
      'Adicionar água na base conforme manual e manter a tampa fechada até arrefecer.',
    inStock: true,
  },
  {
    id: 'kit-alimentacao-silicone',
    name: 'Kit Alimentação Silicone',
    category: 'Bebé',
    image: '/assets/products/kit-alimentacao-silicone.jpg',
    imageAlt: 'Conjunto alimentação silicone verde para bebé',
    dosageOrSize: 'Prato divisório, taça, copo, babete e talheres',
    activeIngredient: 'Silicone alimentar flexível livre de BPA',
    description:
      'Kit completo de introdução alimentar em silicone verde-salva com base de sucção anti-derrapante.',
    usage:
      'Apto para máquina de lavar loiça e micro-ondas.',
    inStock: true,
  },
  {
    id: 'chicco-benessere-angolato',
    name: 'Biberão Chicco Inclinado',
    category: 'Bebé',
    image: '/assets/products/chicco-benessere-angolato.jpg',
    imageAlt: 'Biberão Chicco Benessere Angolato inclinado 0m+',
    dosageOrSize: 'Formato ergonómico angulado • 0m+',
    activeIngredient: 'Polipropileno 0% BPA & tetina fisiológica',
    description:
      'Biberão inclinado que mantém a tetina sempre cheia de leite, reduzindo a ingestão de ar e o risco de cólicas.',
    usage:
      'Desmontar todas as peças para lavagem completa após cada mamada.',
    inStock: true,
  },
  {
    id: 'chicco-natural-feeling',
    name: 'Biberão NaturalFeeling 0m+',
    category: 'Bebé',
    image: '/assets/products/chicco-natural-feeling.jpg',
    imageAlt: 'Biberão Chicco NaturalFeeling 150ml 0m+',
    dosageOrSize: '150 ml • Fluxo normal recém-nascido (0m+)',
    activeIngredient: 'Tetina inclinada em silicone efeito mãe',
    description:
      'Biberão desenhado para simular a amamentação natural com dupla válvula anti-cólica integrada.',
    usage:
      'Ideal para combinar com a amamentação materna desde o primeiro dia.',
    inStock: true,
  },
  {
    id: 'chicco-discos-amamentacao',
    name: 'Discos Amamentação Chicco',
    category: 'Bebé',
    image: '/assets/products/chicco-discos-amamentacao.jpg',
    imageAlt: 'Caixa Chicco discos absorventes de amamentação',
    dosageOrSize: 'Discos ultrafinos respiráveis',
    activeIngredient: 'Micro-pérolas superabsorventes & tecido suave',
    description:
      'Discos absorventes antibacterianos que mantêm a pele da mãe seca e protegida entre mamadas.',
    usage:
      'Colocar no interior do soutien de amamentação e trocar regularmente.',
    inStock: true,
  },
  {
    id: 'chicco-bomba-tira-leite',
    name: 'Bomba Tira-Leite Chicco',
    category: 'Bebé',
    image: '/assets/products/chicco-bomba-tira-leite.jpg',
    imageAlt: 'Bomba tira-leite Chicco Breast Pump com copo em silicone',
    dosageOrSize: 'Inclui biberão e tampa de conservação',
    activeIngredient: 'Silicone extra suave & sistema anti-refluxo',
    description:
      'Bomba extratora de leite materno com campânula massajadora suave para extracção prática e confortável.',
    usage:
      'Esterilizar todas as peças em contacto com o leite antes de cada extracção.',
    inStock: true,
  },
  {
    id: 'chicco-tiralatte-manual',
    name: 'Tira-Leite Manual Chicco',
    category: 'Bebé',
    image: '/assets/products/chicco-tiralatte-manual.jpg',
    imageAlt: 'Caixa Chicco Tiralatte Manuale bomba manual',
    dosageOrSize: 'Sistema ergonómico de alavanca manual',
    activeIngredient: 'Silicone macio 0% BPA',
    description:
      'Extrator manual leve e silencioso que permite regular o ritmo de sucção de forma natural.',
    usage:
      'Pressionar suavemente a pega ergonómica mantendo o peito relaxado.',
    inStock: true,
  },
  {
    id: 'chicco-cinta-pos-parto',
    name: 'Cinta Pós-Parto Chicco',
    category: 'Bebé',
    image: '/assets/products/chicco-cinta-pos-parto.jpg',
    imageAlt: 'Caixa cinta pós-parto regulável Chicco',
    dosageOrSize: 'Cinta calção regulável pós-parto',
    activeIngredient: 'Tecido elástico transpirável forrado em algodão',
    description:
      'Cinta pós-parto ajustável que oferece suporte suave aos músculos abdominais sem comprimir em excesso.',
    usage:
      'Utilizar após o parto conforme orientação do seu médico obstetra.',
    inStock: true,
  },
  {
    id: 'baby-care-kit-rosa',
    name: 'Kit Higiene Bebé Rosa',
    category: 'Bebé',
    image: '/assets/products/baby-care-kit-rosa.jpg',
    imageAlt: 'Conjunto de cuidados e higiene para bebé Baby Care Kit rosa',
    dosageOrSize: 'Termómetro, tesoura, corta-unhas, escova e pente',
    activeIngredient: 'Aço inoxidável pontas arredondadas & plástico seguro',
    description:
      'Estojo completo de primeiros cuidados diários para recém-nascidos e bebés em rosa pastel.',
    usage:
      'Cortar as unhas do bebé quando estiver calmo ou a dormir, utilizando a tesoura de pontas arredondadas.',
    inStock: true,
  },
  {
    id: 'tommee-tippee-chupeta',
    name: 'Chupeta Tommee Tippee',
    category: 'Bebé',
    image: '/assets/products/tommee-tippee-chupeta.jpg',
    imageAlt: 'Chupeta Tommee Tippee Closer to Nature raposa BPA Free',
    dosageOrSize: 'Simétrica ortodôntica • BPA Free',
    activeIngredient: 'Silicone suave de aceitação natural',
    description:
      'Chupeta Tommee Tippee com estampa raposa e formato simétrico que facilita o posicionamento correcto.',
    usage:
      'Esterilizar por fervura durante 5 minutos antes da primeira utilização.',
    inStock: true,
  },
  {
    id: 'chicco-physioforma-mini',
    name: 'Chupeta PhysioForma 0-2m',
    category: 'Bebé',
    image: '/assets/products/chicco-physioforma-mini.jpg',
    imageAlt: 'Chupeta Chicco PhysioForma Mini Soft 0-2m azul',
    dosageOrSize: 'Pack 2 unidades • 0-2 meses (recém-nascido)',
    activeIngredient: '100% silicone macio extra compacto',
    description:
      'Chupeta mini ergonómica desenvolvida especialmente para recém-nascidos, favorecendo a respiração fisiológica.',
    usage:
      'Inclui caixa esterilizadora para micro-ondas em apenas 3 minutos.',
    inStock: true,
  },
  {
    id: 'suavinex-pacifier-box',
    name: 'Porta-Chupetas Suavinex',
    category: 'Bebé',
    image: '/assets/products/suavinex-pacifier-box.jpg',
    imageAlt: 'Caixa porta-chupetas Suavinex Wonder Butterfly',
    dosageOrSize: 'Caixa higiénica de transporte',
    activeIngredient: 'Polipropileno resistente 0% BPA',
    description:
      'Estojo rígido Suavinex para guardar e proteger a chupeta do pó e bactérias na mala de passeio.',
    usage:
      'Lavar regularmente com água e detergente neutro.',
    inStock: true,
  },
  {
    id: 'momeasy-pacifier-pack',
    name: 'Pack Chupetas Momeasy',
    category: 'Bebé',
    image: '/assets/products/momeasy-pacifier-pack.jpg',
    imageAlt: 'Pack chupetas silicone Momeasy gatinho e pinguim',
    dosageOrSize: 'Pack 2 unidades (gato & pinguim)',
    activeIngredient: 'Silicone macio com escudo ventilado',
    description:
      'Conjunto divertido de chupetas anatómicas com amplos orifícios de ventilação que previnem irritações na pele.',
    usage:
      'Verificar periodicamente se existem sinais de desgaste na tetina.',
    inStock: true,
  },
  {
    id: 'chicco-fresh-relax-mordedor',
    name: 'Mordedor Chicco Fresh Relax',
    category: 'Bebé',
    image: '/assets/products/chicco-fresh-relax-mordedor.jpg',
    imageAlt: 'Mordedor refrigerável Chicco Fresh Relax cerejas 4m+',
    dosageOrSize: 'A partir dos 4 meses • 0% BPA',
    activeIngredient: 'Água destilada estéril & plástico macio texturizado',
    description:
      'Mordedor refrigerável em formato de cerejas que alivia as gengivas inchadas durante o nascimento dos primeiros dentes.',
    usage:
      'Colocar no frigorífico (nunca no congelador) antes de entregar ao bebé.',
    inStock: true,
  },
  {
    id: 'chicco-tetina-physio',
    name: 'Tetina Chicco Physio',
    category: 'Bebé',
    image: '/assets/products/chicco-tetina-physio.jpg',
    imageAlt: 'Pack 2 tetinas Chicco Physio anti-cólica fluxo rápido 4m+',
    dosageOrSize: 'Pack 2 unidades • 4m+ Fluxo rápido',
    activeIngredient: 'Silicone macio efeito aveludado',
    description:
      'Tetina de substituição Chicco com válvula anti-cólica compatível com biberões da linha Benessere/Original Touch.',
    usage:
      'Substituir a tetina a cada 2 meses ou ao primeiro sinal de fissura.',
    inStock: true,
  },
  {
    id: 'chicco-colher-silicone',
    name: 'Colher Silicone Chicco 4m+',
    category: 'Bebé',
    image: '/assets/products/chicco-colher-silicone.jpg',
    imageAlt: 'Colher de silicone cabo longo Chicco 4m+',
    dosageOrSize: 'Cabo longo ergonómico • 4m+',
    activeIngredient: 'Silicone ultra macio para gengivas sensíveis',
    description:
      'Colher infantil com ponta macia e cabo comprido para alcançar facilmente o fundo dos frascos de papa.',
    usage:
      'Lavar antes e após cada refeição com água morna.',
    inStock: true,
  },
  {
    id: 'chicco-travel-box',
    name: 'Porta-Chupetas Duplo Chicco',
    category: 'Bebé',
    image: '/assets/products/chicco-travel-box.jpg',
    imageAlt: 'Caixa dupla Chicco Travel Box porta-chupetas rosa',
    dosageOrSize: 'Compartimento duplo separável • 0m+',
    activeIngredient: 'Plástico esterilizável 0% BPA',
    description:
      'Estojo duplo prático que permite transportar até duas chupetas separadas e higienizadas no carrinho ou mala.',
    usage:
      'Prender a alça flexível ao carrinho de passeio ou saco de fraldas.',
    inStock: true,
  },
  {
    id: 'dr-gym-prendedor',
    name: 'Prendedor Chupeta Dr Gym',
    category: 'Bebé',
    image: '/assets/products/dr-gym-prendedor.jpg',
    imageAlt: 'Prendedor de chupeta com contas madeira e silicone Dr Gym',
    dosageOrSize: 'Inclui chupeta e corrente em contas • 6m+',
    activeIngredient: 'Contas em silicone alimentar e madeira natural',
    description:
      'Conjunto prático de prendedor em contas suaves que mantém a chupeta sempre acessível e limpa.',
    usage:
      'Fixar o clipe apenas na roupa do bebé sob vigilância de um adulto.',
    inStock: true,
  },
  {
    id: 'suavinex-evolution-0-6m',
    name: 'Chupeta Evolution 0-6m',
    category: 'Bebé',
    image: '/assets/products/suavinex-evolution-0-6m.jpg',
    imageAlt: 'Chupeta Suavinex Evolution silicone 0-6m rosa',
    dosageOrSize: '0-6 meses • Escudo ergonómico ventilado',
    activeIngredient: 'Silicone médico anatómico',
    description:
      'Chupeta Suavinex Evolution com canal interno para escoamento de saliva e menor contacto com a pele.',
    usage:
      'Manter a pele ao redor da boca seca e limpa durante o uso prolongado.',
    inStock: true,
  },
  {
    id: 'suavinex-chupetas-18m',
    name: 'Chupetas Suavinex +18m',
    category: 'Bebé',
    image: '/assets/products/suavinex-chupetas-18m.jpg',
    imageAlt: 'Pack duplo de chupetas Suavinex +18m azuis',
    dosageOrSize: 'Pack 2 unidades • +18 meses',
    activeIngredient: 'Silicone firme resistente a mordidelas',
    description:
      'Conjunto de chupetas reforçadas especialmente adaptadas para crianças maiores de 18 meses.',
    usage:
      'Inspeccionar regularmente quanto a sinais de desgaste dentário.',
    inStock: true,
  },
  {
    id: 'mamaeasy-fresh-feeder',
    name: 'Alimentador Frutas Mamaeasy',
    category: 'Bebé',
    image: '/assets/products/mamaeasy-fresh-feeder.jpg',
    imageAlt: 'Alimentador de frutas frescas Mamaeasy Baby Fresh Food Feeder 6m+',
    dosageOrSize: 'A partir dos 6 meses • Pega fácil',
    activeIngredient: 'Tetina perfurada em silicone alimentar',
    description:
      'Alimentador seguro que permite ao bebé saborear frutas frescas e legumes cozidos sem risco de engasgamento.',
    usage:
      'Colocar pequenos pedaços de fruta madura no compartimento de silicone e fechar o fecho de segurança.',
    inStock: true,
  },
  {
    id: 'chicco-soft-chupeta',
    name: 'Chupeta Chicco Soft 6-12m',
    category: 'Bebé',
    image: '/assets/products/chicco-soft-chupeta.jpg',
    imageAlt: 'Chupeta Chicco Soft toda em silicone turquesa 6-12m',
    dosageOrSize: '6-12 meses • Peça única 100% silicone',
    activeIngredient: 'Silicone ultra macio nocturno',
    description:
      'Chupeta flexível em peça única que não deixa marcas no rosto do bebé mesmo enquanto dorme.',
    usage:
      'Ideal para utilização nocturna e sestas diárias.',
    inStock: true,
  },
  {
    id: 'chicco-easy-feeding-plate',
    name: 'Prato Infantil Chicco 6m+',
    category: 'Bebé',
    image: '/assets/products/chicco-easy-feeding-plate.jpg',
    imageAlt: 'Prato infantil Chicco Easy Feeding Plate raposa 6m+',
    dosageOrSize: 'A partir dos 6 meses • Base antiderrapante',
    activeIngredient: 'Polipropileno térmico seguro 0% BPA',
    description:
      'Prato infantil com zona de arrefecimento para a papa, base estável e ilustração divertida de raposa.',
    usage:
      'Apto para aquecimento rápido no micro-ondas sem tampa.',
    inStock: true,
  },
  {
    id: 'chicco-baby-powder-box',
    name: 'Caixa Pó de Talco Chicco',
    category: 'Bebé',
    image: '/assets/products/chicco-baby-powder-box.jpg',
    imageAlt: 'Caixa rosa Chicco Baby Powder Box com aplicador',
    dosageOrSize: 'Estojo higiénico com borla macia',
    activeIngredient: 'Polipropileno liso com borla em algodão suave',
    description:
      'Recipiente prático com tampa e borla macia para aplicação limpa e controlada de pó de talco após o banho.',
    usage:
      'Aplicar suavemente evitando a inalação directa pelo bebé.',
    inStock: true,
  },

  // --- Novos Produtos Clínicos, Medicamentos & Diagnóstico (Folhas p118, p135, p134) ---
  {
    id: 'frasco-colheita-70ml',
    name: 'Frasco Colheita Estéril',
    category: 'Medicamentos',
    image: '/assets/products/frasco-colheita-70ml.jpg',
    imageAlt: 'Frasco coletor estéril graduado de 70mL com tampa vermelha',
    dosageOrSize: 'Frasco graduado • 70 mL (uso único)',
    activeIngredient: 'Polipropileno grau médico estéril',
    description:
      'Recipiente estéril graduado com tampa roscada hermética para colheita higiénica de amostras laboratoriais.',
    usage:
      'Abrir apenas no momento da colheita e fechar firmemente após recolha da amostra.',
    inStock: true,
  },
  {
    id: 'sonda-foley',
    name: 'Sonda Vesical Foley',
    category: 'Medicamentos',
    image: '/assets/products/sonda-foley.jpg',
    imageAlt: 'Sonda vesical Foley 2 vias com balão',
    dosageOrSize: 'Sonda 2 vias estéril • Uso hospitalar',
    activeIngredient: 'Látex siliconado estéril flexível',
    description:
      'Cateter vesical estéril de duas vias com balão de retenção para drenagem urinária segura e confortável.',
    usage:
      'Manuseamento exclusivo por profissional de saúde qualificado sob técnica asséptica.',
    inStock: true,
  },
  {
    id: 'xanax-alprazolam',
    name: 'Xanax Alprazolam 0,25mg',
    category: 'Medicamentos',
    image: '/assets/products/xanax-alprazolam.jpg',
    imageAlt: 'Caixa de Xanax Alprazolam 0,25mg Pfizer 50 comprimidos',
    dosageOrSize: 'Caixa com 50 comprimidos • 0,25 mg',
    activeIngredient: 'Alprazolam 0,25 mg',
    description:
      'Ansiolítico benzodiazepínico indicado para o tratamento de estados de ansiedade generalizada e perturbações de pânico.',
    usage:
      'Medicamento sujeito a receita médica. Seguir rigorosamente a posologia indicada pelo médico.',
    inStock: true,
  },
  {
    id: 'nifedipina-60mg',
    name: 'Nifedipina 60mg IntraLab',
    category: 'Medicamentos',
    image: '/assets/products/nifedipina-60mg.jpg',
    imageAlt: 'Caixa de Nifedipina 60mg IntraLab libertação prolongada 100 comprimidos',
    dosageOrSize: 'Caixa com 100 comprimidos • 60 mg',
    activeIngredient: 'Nifedipina 60 mg (libertação prolongada)',
    description:
      'Bloqueador dos canais de cálcio indicado para o controlo da hipertensão arterial e prevenção da angina de peito.',
    usage:
      'Tomar inteiro com água, sem partir ou mastigar, conforme prescrição médica.',
    inStock: true,
  },
  {
    id: 'glucometro-element',
    name: 'Glucómetro Element Kit',
    category: 'Medicamentos',
    image: '/assets/products/glucometro-element.jpg',
    imageAlt: 'Sistema de monitorização de glicemia Element Auto-Coding',
    dosageOrSize: 'Medidor digital + tiras-teste • Auto-Coding',
    activeIngredient: 'Biossensor enzimático de glicose capilar',
    description:
      'Aparelho digital de medição rápida de glicemia capilar sem necessidade de codificação manual, ideal para controlo diário da diabetes.',
    usage:
      'Inserir a tira-teste limpa e aplicar uma pequena gota de sangue na extremidade absorvente.',
    inStock: true,
  },
  {
    id: 'atorvastatina-10mg',
    name: 'Atorvastatina 10mg',
    category: 'Medicamentos',
    image: '/assets/products/atorvastatina-10mg.jpg',
    imageAlt: 'Caixa e blister de Atorvastatina 10mg comprimidos revestidos',
    dosageOrSize: 'Caixa com comprimidos revestidos • 10 mg',
    activeIngredient: 'Atorvastatina Cálcica 10 mg',
    description:
      'Medicamento hipolipemiante da classe das estatinas indicado para redução do colesterol LDL e triglicéridos.',
    usage:
      'Tomar 1 comprimido por dia à noite ou conforme indicação médica.',
    inStock: true,
  },
  {
    id: 'stugeron-forte',
    name: 'Stugeron Forte Cinarizina',
    category: 'Medicamentos',
    image: '/assets/products/stugeron-forte.jpg',
    imageAlt: 'Caixa e blister de Stugeron Forte Cinnarizine Tablets',
    dosageOrSize: 'Caixa hospitalar • Comprimidos',
    activeIngredient: 'Cinarizina',
    description:
      'Indicado no tratamento de vertigens, zumbidos, perturbações do equilíbrio e melhoria da circulação periférica.',
    usage:
      'Tomar após as refeições segundo orientação do médico ou farmacêutico.',
    inStock: true,
  },
  {
    id: 'calicida-indiano',
    name: 'Calicida Indiano Pomada',
    category: 'Medicamentos',
    image: '/assets/products/calicida-indiano.jpg',
    imageAlt: 'Caixa e bisnaga de Calicida Indiano pomada queratolítica',
    dosageOrSize: 'Bisnaga • Uso tópico plantar',
    activeIngredient: 'Ácido Salicílico queratolítico',
    description:
      'Pomada tópica desenvolvida para amolecer e facilitar a remoção gradual de calosidades, calos e pele espessada nos pés.',
    usage:
      'Aplicar directamente sobre o calo após lavar os pés com água morna, protegendo a pele sã à volta.',
    inStock: true,
  },
  {
    id: 'zyrtec-10mg',
    name: 'Zyrtec 10mg Cetirizina',
    category: 'Medicamentos',
    image: '/assets/products/zyrtec-10mg.jpg',
    imageAlt: 'Caixa de Zyrtec 10mg UCB dicloridrato de cetirizina',
    dosageOrSize: 'Comprimidos revestidos • 10 mg',
    activeIngredient: 'Dicloridrato de Cetirizina 10 mg',
    description:
      'Anti-histamínico oral para alívio rápido dos sintomas nasais e oculares da rinite alérgica e urticária.',
    usage:
      'Adultos e crianças acima de 12 anos: 1 comprimido por dia, de preferência à noite.',
    inStock: true,
  },
  {
    id: 'imobilizador-braco-tipoia',
    name: 'Imobilizador Braço Tipóia',
    category: 'Ortopedia',
    image: '/assets/products/imobilizador-braco-tipoia.jpg',
    imageAlt: 'Imobilizador ergonómico de braço com alças ajustáveis',
    dosageOrSize: 'Tamanho universal ajustável • Bilateral',
    activeIngredient: 'Espuma respirável macia & alças em nylon',
    description:
      'Suporte ortopédico anatómico para imobilização confortável do antebraço, cotovelo e ombro em pós-operatório ou lesões.',
    usage:
      'Apoiar o antebraço no berço acolchoado e regular as fivelas para manter o ângulo adequado.',
    inStock: true,
  },
  {
    id: 'kit-escovas-biberon',
    name: 'Kit Escovas Limpa-Biberões',
    category: 'Bebé',
    image: '/assets/products/kit-escovas-biberon.jpg',
    imageAlt: 'Conjunto de 4 escovas para limpeza de biberões e tetinas',
    dosageOrSize: 'Conjunto com 4 escovas higiénicas',
    activeIngredient: 'Cerdas de nylon macias & cabo ergonómico',
    description:
      'Conjunto completo de escovas para higienização profunda de biberões, tetinas, palhinhas e copos de bebé sem riscar.',
    usage:
      'Lavar com detergente neutro após cada utilização e deixar secar ao ar.',
    inStock: true,
  },
  {
    id: 'nutriben-8-cereais-mel',
    name: 'Nutribén 8 Cereais e Mel',
    category: 'Bebé',
    image: '/assets/products/nutriben-8-cereais-mel.jpg',
    imageAlt: 'Caixa de papa láctea Nutribén 8 Cereais e Mel 6+ meses',
    dosageOrSize: 'Caixa 250 g • A partir dos 6 meses',
    activeIngredient: '8 Cereais (trigo, cevada, milho, arroz) & mel',
    description:
      'Papa láctea nutritiva enriquecida com vitaminas e cálcio, de sabor suave com mel para a diversificação alimentar.',
    usage:
      'Dissolver a quantidade recomendada em água morna previamente fervida até obter papa homogénea.',
    inStock: true,
  },
  {
    id: 'nutriben-biberon',
    name: 'Nutribén Biberão Cereais',
    category: 'Bebé',
    image: '/assets/products/nutriben-biberon.jpg',
    imageAlt: 'Caixa de papa sem glúten Nutribén Biberón',
    dosageOrSize: 'Caixa 250 g • Sem glúten • Fórmula para biberão',
    activeIngredient: 'Cereais hidrolisados de fácil dissolução',
    description:
      'Cereais infantis sem glúten especialmente formulados para dissolver instantaneamente no biberão de leite sem entupir a tetina.',
    usage:
      'Adicionar ao biberão com leite morno e agitar bem até completa dissolução.',
    inStock: true,
  },
  {
    id: 'nutriben-aoc-1',
    name: 'Leite Nutribén A.O.C. 1',
    category: 'Bebé',
    image: '/assets/products/nutriben-aoc-1.jpg',
    imageAlt: 'Lata de leite infantil Nutribén AOC 1 para bebés desde o nascimento',
    dosageOrSize: 'Lata 400 g • 1.ª Idade (0-6 meses)',
    activeIngredient: 'Fórmula láctea adaptada para fins medicinais',
    description:
      'Fórmula infantil nutricionalmente completa para lactentes desde o nascimento, adaptada para conforto digestivo.',
    usage:
      'Preparar 1 medida rasa para cada 30 mL de água fervida e arrefecida, seguindo orientação pediátrica.',
    inStock: true,
  },
  {
    id: 'nutriben-ar-1',
    name: 'Leite Nutribén A.R. 1',
    category: 'Bebé',
    image: '/assets/products/nutriben-ar-1.jpg',
    imageAlt: 'Lata de leite infantil anti-regurgitação Nutribén A.R. 1',
    dosageOrSize: 'Lata 400 g • Fórmula Anti-Regurgitação',
    activeIngredient: 'Fórmula com espessante natural de alfarroba',
    description:
      'Leite dietético anti-regurgitação para bebés desde o primeiro dia com refluxo gastroesofágico ou bolsar frequente.',
    usage:
      'Preparar conforme tabela da embalagem utilizando água morna fervida e agitar vigorosamente.',
    inStock: true,
  },
  {
    id: 'chicco-soft-dream',
    name: 'Marsúpio Chicco Soft Dream',
    category: 'Bebé',
    image: '/assets/products/chicco-soft-dream.jpg',
    imageAlt: 'Marsúpio ergonómico Chicco Soft & Dream bege 0m+',
    dosageOrSize: 'Desde o nascimento (0m+ até 9 kg)',
    activeIngredient: 'Tecido acolchoado respirável com redutor lateral',
    description:
      'Porta-bebés versátil com 3 posições de transporte (horizontal para recém-nascido, virado para a mãe e para a frente).',
    usage:
      'Ajustar as alças acolchoadas aos ombros garantindo suporte correcto da cabeça do bebé.',
    inStock: true,
  },
  {
    id: 'flamingo-knee-stabilizer',
    name: 'Joelheira Knee Stabilizer',
    category: 'Ortopedia',
    image: '/assets/products/flamingo-knee-stabilizer.jpg',
    imageAlt: 'Caixa de joelheira estabilizadora Flamingo Knee Stabilizer bege',
    dosageOrSize: 'Estabilizador rotuliano com fechos ajustáveis',
    activeIngredient: 'Neoprene elástico bege com abas laterais',
    description:
      'Joelheira ortopédica estabilizadora com abertura rotuliana e tiras ajustáveis para suporte firme em entorses e instabilidade.',
    usage:
      'Posicionar o orifício sobre a rótula e fixar os fechos de velcro sem compressão excessiva.',
    inStock: true,
  },
  {
    id: 'chicco-extractor-eletrico',
    name: 'Extractor Eléctrico Chicco',
    category: 'Bebé',
    image: '/assets/products/chicco-extractor-eletrico.jpg',
    imageAlt: 'Bomba tira-leite eléctrica portátil Chicco com biberão',
    dosageOrSize: 'Portátil sem fios • Bateria recarregável',
    activeIngredient: 'Copa de silicone macio 0% BPA',
    description:
      'Extractor de leite eléctrico portátil e silencioso com níveis ajustáveis de estimulação e extracção suave.',
    usage:
      'Esterilizar o kit de sucção antes do primeiro uso e seleccionar o nível de sucção confortável.',
    inStock: true,
  },
  {
    id: 'testosterona-biopharma',
    name: 'Testosterona BioPharma 250',
    category: 'Medicamentos',
    image: '/assets/products/testosterona-biopharma.jpg',
    imageAlt: 'Frasco e caixa de Testosterone Enanthate 250mg/mL BioPharma',
    dosageOrSize: 'Frasco ampola 10 mL • 250 mg/mL (I.M.)',
    activeIngredient: 'Enantato de Testosterona 250 mg/mL',
    description:
      'Solução injectável intramuscular para terapêutica de reposição hormonal masculina sob estrita vigilância médica.',
    usage:
      'Administração intramuscular profunda exclusiva mediante receita e supervisão médica.',
    inStock: true,
  },
  {
    id: 'flexar-gel',
    name: 'Flexar 5mg/g Gel Tópico',
    category: 'Medicamentos',
    image: '/assets/products/flexar-gel.jpg',
    imageAlt: 'Caixa de Flexar 5 mg/g gel anti-inflamatório tópico',
    dosageOrSize: 'Bisnaga de gel • 5 mg/g (uso cutâneo)',
    activeIngredient: 'Anti-inflamatório tópico de rápida absorção',
    description:
      'Gel de aplicação cutânea indicado para alívio local de dores musculares, articulares, entorses e tendinites.',
    usage:
      'Aplicar em camada fina na zona afectada 2 a 3 vezes por dia massajando suavemente.',
    inStock: true,
  },
  {
    id: 'dermyderm-creme',
    name: 'Creme Dermyderm Suave',
    category: 'Beleza',
    image: '/assets/products/dermyderm-creme.jpg',
    imageAlt: 'Tubo de creme dermocosmético hidratante Dermyderm',
    dosageOrSize: 'Bisnaga dermatológica • Uso diário',
    activeIngredient: 'Complexo hidratante e suavizante cutâneo',
    description:
      'Creme hidratante e reparador formulado para proteger e suavizar pele seca, sensível ou sujeita a agressões externas.',
    usage:
      'Aplicar diariamente na pele limpa até absorção completa.',
    inStock: true,
  },
  {
    id: 'dexacort-comprimidos',
    name: 'Dexacort 20 Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/dexacort-comprimidos.jpg',
    imageAlt: 'Caixa vermelha de Dexacort Dexametasona e Ciproheptadina 20 comprimidos',
    dosageOrSize: 'Caixa com 20 comprimidos • Via oral',
    activeIngredient: 'Dexametasona + Cloridrato de Ciproheptadina',
    description:
      'Associação antialérgica e anti-inflamatória oral indicada para reacções alérgicas severas e inflamações sob prescrição.',
    usage:
      'Tomar conforme indicação médica; não interromper abruptamente tratamentos prolongados.',
    inStock: true,
  },
  {
    id: 'diclopara-100',
    name: 'Diclopara 100 Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/diclopara-100.jpg',
    imageAlt: 'Caixa de Diclopara Diclofenac Sódico 50mg e Paracetamol 500mg 100 comprimidos',
    dosageOrSize: 'Caixa com 100 comprimidos (10 blisters)',
    activeIngredient: 'Diclofenaco Sódico 50 mg + Paracetamol 500 mg',
    description:
      'Analgésico e anti-inflamatório combinado eficaz no alívio de dores agudas, musculares, articulares e pós-traumáticas.',
    usage:
      'Adultos: 1 comprimido após refeição até 2 a 3 vezes por dia segundo orientação médica.',
    inStock: true,
  },
  {
    id: 'dexaval-o-colirio',
    name: 'Dexaval O Colírio 5mL',
    category: 'Medicamentos',
    image: '/assets/products/dexaval-o-colirio.jpg',
    imageAlt: 'Caixa de colírio Dexaval O Tecnifar 5mL',
    dosageOrSize: 'Frasco conta-gotas • 5 mL (uso oftálmico)',
    activeIngredient: 'Dexametasona 1 mg/mL + Neomicina 5 mg/mL',
    description:
      'Colírio estéril antibacteriano e anti-inflamatório indicado em infecções e inflamações oculares externas.',
    usage:
      'Instilar 1 a 2 gotas no olho afectado segundo prescrição médica. Usar até 28 dias após abertura.',
    inStock: true,
  },
  {
    id: 'dexaval-a-creme',
    name: 'Dexaval A Creme 30g',
    category: 'Medicamentos',
    image: '/assets/products/dexaval-a-creme.jpg',
    imageAlt: 'Caixa de Dexaval A creme dermatológico 30g Tecnifar',
    dosageOrSize: 'Bisnaga com 30 g • Uso cutâneo',
    activeIngredient: 'Valerato de Dexametasona 1 mg/g + Clorfenamina 10 mg/g',
    description:
      'Creme dermatológico corticosteroide e anti-histamínico indicado no alívio de eczemas, dermatites de contacto e prurido.',
    usage:
      'Aplicar camada fina na zona afectada 1 a 2 vezes ao dia conforme indicação clínica.',
    inStock: true,
  },
  {
    id: 'voltaren-25-capsulas',
    name: 'Voltaren 25 Cápsulas Moles',
    category: 'Medicamentos',
    image: '/assets/products/voltaren-25-capsulas.jpg',
    imageAlt: 'Caixa de Voltaren 25 diclofenaco potássico 20 cápsulas moles',
    dosageOrSize: 'Caixa com 20 cápsulas moles • 25 mg',
    activeIngredient: 'Diclofenaco de Potássio 25 mg',
    description:
      'Acção rápida contra dores musculares, dores nas costas, dores de cabeça e inflamação ligeira a moderada.',
    usage:
      'Tomar 1 cápsula mole com água a cada 8 horas se necessário, após as refeições.',
    inStock: true,
  },
  {
    id: 'zentel-suspensao',
    name: 'Zentel 400mg/10mL Suspensão',
    category: 'Medicamentos',
    image: '/assets/products/zentel-suspensao.jpg',
    imageAlt: 'Caixa de Zentel 400mg/10mL GSK suspensão oral albendazol',
    dosageOrSize: 'Frasco dose única • 10 mL (400 mg)',
    activeIngredient: 'Albendazol 400 mg / 10 mL',
    description:
      'Antiparasitário de largo espectro em suspensão oral para tratamento eficaz de infecções por vermes intestinais.',
    usage:
      'Agitar bem o frasco antes de tomar em dose única ou conforme recomendação médica.',
    inStock: true,
  },
  {
    id: 'albenzol-400',
    name: 'Albenzol 400mg 6 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/albenzol-400.jpg',
    imageAlt: 'Caixa de Albenzol 400mg Albendazole 6 comprimidos',
    dosageOrSize: 'Caixa com 6 comprimidos • 400 mg',
    activeIngredient: 'Albendazol 400 mg',
    description:
      'Anti-helmíntico oral de largo espectro indicado no controlo e eliminação de parasitas intestinais comuns.',
    usage:
      'Tomar com alimento segundo orientação médica ou farmacêutica.',
    inStock: true,
  },
  {
    id: 'mebendazol-100-ifa',
    name: 'Mebendazol 100mg (100u)',
    category: 'Medicamentos',
    image: '/assets/products/mebendazol-100-ifa.jpg',
    imageAlt: 'Caixa e blister de Mebendazol 100mg Ifa 100 comprimidos',
    dosageOrSize: 'Caixa com 100 comprimidos • 100 mg',
    activeIngredient: 'Mebendazol 100 mg',
    description:
      'Antiparasitário clássico indicado no tratamento de oxiuríase, ascaridíase e outras verminoses intestinais.',
    usage:
      'Posologia habitual: 1 comprimido de manhã e à noite durante 3 dias consecutivos.',
    inStock: true,
  },
  {
    id: 'mebendazol-altefar',
    name: 'Mebendazol Altefar 6 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/mebendazol-altefar.jpg',
    imageAlt: 'Caixa verde Mebendazol Genérico Altefar 100mg 6 comprimidos',
    dosageOrSize: 'Caixa com 6 comprimidos • 100 mg',
    activeIngredient: 'Mebendazol 100 mg',
    description:
      'Tratamento completo de 3 dias para adultos e uso pediátrico no combate eficaz a vermes intestinais.',
    usage:
      '1 comprimido duas vezes ao dia durante 3 dias seguidos.',
    inStock: true,
  },
  {
    id: 'erythrocare-200',
    name: 'ErythroCare 200mg/5mL',
    category: 'Medicamentos',
    image: '/assets/products/erythrocare-200.jpg',
    imageAlt: 'Caixa de ErythroCare eritromicina suspensão oral 100mL',
    dosageOrSize: 'Frasco 100 mL • 200 mg/5 mL',
    activeIngredient: 'Estearato / Etilsuccinato de Eritromicina',
    description:
      'Antibiótico macrólido em suspensão oral sabor laranja indicado no tratamento de infecções respiratórias e cutâneas.',
    usage:
      'Reconstituir com água fervida fria até à marca e administrar segundo peso e prescrição médica.',
    inStock: true,
  },
  {
    id: 'gino-canesten-500',
    name: 'Gino-Canesten 500mg 1 Dia',
    category: 'Medicamentos',
    image: '/assets/products/gino-canesten-500.jpg',
    imageAlt: 'Caixa de Gino-Canesten Clotrimazol 500mg comprimido vaginal com aplicador',
    dosageOrSize: '1 comprimido vaginal 500 mg + aplicador',
    activeIngredient: 'Clotrimazol 500 mg',
    description:
      'Tratamento antimicótico de dose única indicado para candidíase vaginal, aliviando comichão e corrimento.',
    usage:
      'Introduzir profundamente o comprimido vaginal ao deitar com ajuda do aplicador descartável.',
    inStock: true,
  },
  {
    id: 'gyno-pevaryl-combipack',
    name: 'Gyno-Pevaryl Combipack',
    category: 'Medicamentos',
    image: '/assets/products/gyno-pevaryl-combipack.jpg',
    imageAlt: 'Caixa de Gyno-Pevaryl Combipack creme vaginal 15g e 3 óvulos',
    dosageOrSize: 'Creme vaginal 15 g + 3 óvulos 150 mg',
    activeIngredient: 'Nitrato de Econazol 10 mg/g & 150 mg',
    description:
      'Tratamento antifúngico combinado para aplicação interna e externa das micoses vulvovaginais.',
    usage:
      'Aplicar 1 óvulo ao deitar durante 3 noites consecutivas e creme na zona externa 2 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'oftacilox-colirio',
    name: 'Oftacilox Colírio 5mL',
    category: 'Medicamentos',
    image: '/assets/products/oftacilox-colirio.jpg',
    imageAlt: 'Caixa e frasco de colírio Oftacilox NTC 5mL',
    dosageOrSize: 'Frasco gotas oculares • 5 mL',
    activeIngredient: 'Cloridrato de Ciprofloxacina 3 mg/mL',
    description:
      'Colírio antibiótico fluoroquinolona indicado para conjuntivites bacterianas e úlceras da córnea.',
    usage:
      'Aplicar 1 a 2 gotas no saco conjuntival conforme frequência indicada pelo oftalmologista.',
    inStock: true,
  },
  {
    id: 'ben-u-ron-125',
    name: 'Ben-u-ron 125mg Supos.',
    category: 'Medicamentos',
    image: '/assets/products/ben-u-ron-125.jpg',
    imageAlt: 'Caixa de Ben-u-ron 125mg 10 supositórios lactente',
    dosageOrSize: '10 supositórios • Lactentes (3 meses a 1 ano)',
    activeIngredient: 'Paracetamol 125 mg',
    description:
      'Analgésico e antipirético pediátrico em supositórios para redução suave da febre e alívio de dores em lactentes.',
    usage:
      'Administrar 1 supositório por via rectal respeitando o intervalo mínimo de 6 horas segundo o peso.',
    inStock: true,
  },
  {
    id: 'especin-2g',
    name: 'Especin 2g Injectável',
    category: 'Medicamentos',
    image: '/assets/products/especin-2g.jpg',
    imageAlt: 'Caixa de Especin Espectinomicina 2g suspensão injectável',
    dosageOrSize: 'Frasco 2 g + diluente • Uso I.M.',
    activeIngredient: 'Cloridrato de Espectinomicina 2 g',
    description:
      'Antibiótico aminociclitol injectável para tratamento em dose única de infecções bacterianas específicas.',
    usage:
      'Administração intramuscular profunda exclusiva por profissional de saúde.',
    inStock: true,
  },

  // --- Novos Produtos Cuidados Bebé, Cardiovasculares & Gerais (Folhas p122 & p124) ---
  {
    id: 'chicco-oleo-banho',
    name: 'Óleo Banho Chicco Baby',
    category: 'Bebé',
    image: '/assets/products/chicco-oleo-banho.jpg',
    imageAlt: 'Frasco amarelo de óleo de banho Chicco Baby Moments 93% natural',
    dosageOrSize: 'Frasco 200 mL • Desde o nascimento',
    activeIngredient: '93% ingredientes naturais com vitamina E',
    description:
      'Óleo de banho delicado que limpa suavemente e nutre a pele frágil do bebé sem retirar a hidratação natural.',
    usage:
      'Diluir na água morna da banheira ou aplicar na pele húmida e enxaguar com suavidade.',
    inStock: true,
  },
  {
    id: 'dexason-4mg',
    name: 'Dexason 4mg Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/dexason-4mg.jpg',
    imageAlt: 'Caixa azul e vermelha de Dexason dexametasona 4mg Teuto 10 comprimidos',
    dosageOrSize: 'Caixa com 10 comprimidos • 4 mg',
    activeIngredient: 'Dexametasona 4 mg',
    description:
      'Corticosteroide sistémico de acção potente para processos inflamatórios, alérgicos e condições reumáticas.',
    usage:
      'Uso oral mediante receita médica seguindo o esquema posológico prescrito.',
    inStock: true,
  },
  {
    id: 'kepilev-100',
    name: 'Kepilev-100 Levetiracetam',
    category: 'Medicamentos',
    image: '/assets/products/kepilev-100.jpg',
    imageAlt: 'Caixa e frasco de Kepilev-100 Levetiracetam concentrado para perfusão',
    dosageOrSize: 'Frasco para perfusão • 100 mg/mL (5 mL)',
    activeIngredient: 'Levetiracetam 100 mg/mL',
    description:
      'Antiepiléptico intravenoso hospitalar indicado no controlo agudo de crises epilépticas parciais e tónico-clónicas.',
    usage:
      'Diluir antes de perfusão intravenosa; uso exclusivo em ambiente hospitalar.',
    inStock: true,
  },
  {
    id: 'captopril-accord-25mg',
    name: 'Captopril Accord 25mg',
    category: 'Medicamentos',
    image: '/assets/products/captopril-accord-25mg.jpg',
    imageAlt: 'Caixa de Captopril 25mg Accord 56 comprimidos',
    dosageOrSize: 'Caixa com 56 comprimidos • 25 mg',
    activeIngredient: 'Captopril 25 mg',
    description:
      'Inibidor da ECA indicado para tratamento da hipertensão arterial e insuficiência cardíaca congestiva.',
    usage:
      'Tomar 1 hora antes das refeições conforme prescrição do médico cardiologista.',
    inStock: true,
  },
  {
    id: 'captopril-50mg-bp',
    name: 'Captopril 50mg Tablets BP',
    category: 'Medicamentos',
    image: '/assets/products/captopril-50mg-bp.jpg',
    imageAlt: 'Caixa amarela e blister de Captopril Tablets BP 50mg',
    dosageOrSize: 'Comprimidos orais • 50 mg',
    activeIngredient: 'Captopril 50 mg',
    description:
      'Anti-hipertensivo oral da classe dos inibidores da enzima de conversão da angiotensina para controlo tensional.',
    usage:
      'Tomar segundo indicação médica e monitorizar regularmente a pressão arterial.',
    inStock: true,
  },
  {
    id: 'candesartan-basics-8mg',
    name: 'Candesartan Basics 8mg',
    category: 'Medicamentos',
    image: '/assets/products/candesartan-basics-8mg.jpg',
    imageAlt: 'Caixa de Candesartan Basics 8mg 28 comprimidos',
    dosageOrSize: 'Caixa com 28 comprimidos • 8 mg',
    activeIngredient: 'Candesartan Cilexetil 8 mg',
    description:
      'Antagonista dos receptores da angiotensina II para redução contínua e estável da pressão arterial.',
    usage:
      'Tomar 1 comprimido por dia à mesma hora com ou sem alimentos.',
    inStock: true,
  },
  {
    id: 'oxido-zinco-50g',
    name: 'Óxido de Zinco 50g Pó',
    category: 'Medicamentos',
    image: '/assets/products/oxido-zinco-50g.jpg',
    imageAlt: 'Frasco de Óxido de Zinco 50g Biodinâmico',
    dosageOrSize: 'Frasco com 50 g',
    activeIngredient: 'Óxido de Zinco puro',
    description:
      'Pó branco farmacêutico adstringente e protector para uso tópico ou preparo de material restaurador temporário.',
    usage:
      'Utilizar conforme indicação clínica odontológica ou farmacêutica.',
    inStock: true,
  },
  {
    id: 'nistatina-oxido-zinco',
    name: 'Nistatina + Óxido Zinco',
    category: 'Bebé',
    image: '/assets/products/nistatina-oxido-zinco.jpg',
    imageAlt: 'Caixa de pomada Nistatina + Óxido de Zinco Genérico Neo Química',
    dosageOrSize: 'Bisnaga 60 g • Assaduras da fralda',
    activeIngredient: 'Nistatina 100.000 UI/g + Óxido de Zinco 200 mg/g',
    description:
      'Pomada protectora antifúngica para prevenção e tratamento eficaz de assaduras da fralda com candidíase associada.',
    usage:
      'Aplicar camada generosa a cada muda de fralda após higiene e secagem cuidadosa da pele.',
    inStock: true,
  },
  {
    id: 'desloratadin-sandoz-5mg',
    name: 'Desloratadin Sandoz 5mg',
    category: 'Medicamentos',
    image: '/assets/products/desloratadin-sandoz-5mg.jpg',
    imageAlt: 'Caixa de Desloratadin Sandoz 5mg 100 comprimidos',
    dosageOrSize: 'Caixa com 100 comprimidos • 5 mg',
    activeIngredient: 'Desloratadina 5 mg',
    description:
      'Anti-histamínico não sedativo de longa duração (24h) para alívio de espirros, coriza e comichão alérgica.',
    usage:
      'Adultos e jovens >= 12 anos: 1 comprimido por dia.',
    inStock: true,
  },
  {
    id: 'mustela-oleo-lavante',
    name: 'Óleo Lavante Mustela 500mL',
    category: 'Bebé',
    image: '/assets/products/mustela-oleo-lavante.jpg',
    imageAlt: 'Frasco doseador de óleo lavante Mustela Bébé 500mL',
    dosageOrSize: 'Frasco pump • 500 mL (Desde o nascimento)',
    activeIngredient: 'Perséose de Abacate biológico & óleos suaves',
    description:
      'Óleo de banho relipidante sem sabão para bebés e crianças, acalma a pele seca e protege contra água calcária.',
    usage:
      'Aplicar na pele molhada ou verter na água do banho e enxaguar delicadamente.',
    inStock: true,
  },
  {
    id: 'tantum-verde-240ml',
    name: 'Tantum Verde Solução',
    category: 'Medicamentos',
    image: '/assets/products/tantum-verde-240ml.jpg',
    imageAlt: 'Caixa de Tantum Verde 1,5 mg/mL solução bucal 240mL',
    dosageOrSize: 'Frasco 240 mL • 1,5 mg/mL',
    activeIngredient: 'Cloridrato de Benzidamina 1,5 mg/mL',
    description:
      'Solução analgésica e anti-inflamatória bucofaríngea para bochechos ou gargarejos em dores de garganta e aftas.',
    usage:
      'Bochechar ou gargarejar 15 mL de solução 2 a 3 vezes ao dia sem engolir.',
    inStock: true,
  },
  {
    id: 'captopril-mcc-25mg',
    name: 'Captopril MCC 25mg',
    category: 'Medicamentos',
    image: '/assets/products/captopril-mcc-25mg.jpg',
    imageAlt: 'Caixa de Captopril MCC 25mg Magistra 30 comprimidos',
    dosageOrSize: 'Caixa com 30 comprimidos • 25 mg',
    activeIngredient: 'Captopril 25 mg',
    description:
      'Comprimidos de captopril 25mg indicados para controlo diário da hipertensão arterial e protecção cardíaca.',
    usage:
      'Administrar por via oral conforme recomendação do médico assistente.',
    inStock: true,
  },
  {
    id: 'candesartan-if-16mg',
    name: 'Candesartan 16mg IF',
    category: 'Medicamentos',
    image: '/assets/products/candesartan-if-16mg.jpg',
    imageAlt: 'Caixa de Candesartan 16mg IF 30 comprimidos',
    dosageOrSize: 'Caixa com 30 comprimidos • 16 mg',
    activeIngredient: 'Candesartan Cilexetil 16 mg',
    description:
      'Medicamento anti-hipertensivo para manutenção de níveis tensionais controlados ao longo de 24 horas.',
    usage:
      'Tomar 1 comprimido por dia segundo prescrição médica.',
    inStock: true,
  },
  {
    id: 'canditen-candesartan-16mg',
    name: 'Canditen Candesartan 16mg',
    category: 'Medicamentos',
    image: '/assets/products/canditen-candesartan-16mg.jpg',
    imageAlt: 'Caixa e blisters de Canditen Candesartan 16mg',
    dosageOrSize: 'Comprimidos orais • 16 mg',
    activeIngredient: 'Candesartan Cilexetil 16 mg',
    description:
      'Bloqueador dos receptores AT1 da angiotensina II indicado para hipertensão essencial e insuficiência cardíaca.',
    usage:
      'Ingerir 1 comprimido diariamente com um pouco de água, à mesma hora.',
    inStock: true,
  },
  {
    id: 'coaprovel-300-12-5',
    name: 'CoAprovel 300mg/12,5mg',
    category: 'Medicamentos',
    image: '/assets/products/coaprovel-300-12-5.jpg',
    imageAlt: 'Caixa de CoAprovel 300mg/12,5mg Sanofi 14 comprimidos',
    dosageOrSize: '14 comprimidos revestidos • 300/12,5 mg',
    activeIngredient: 'Irbesartan 300 mg + Hidroclorotiazida 12,5 mg',
    description:
      'Associação anti-hipertensiva de dupla acção para controlo eficaz quando a monoterapia não é suficiente.',
    usage:
      'Tomar 1 comprimido por dia de preferência pela manhã segundo orientação médica.',
    inStock: true,
  },
  {
    id: 'needs-soro-nasal',
    name: 'Needs Soro Nasal 0,9%',
    category: 'Bebé',
    image: '/assets/products/needs-soro-nasal.jpg',
    imageAlt: 'Caixa de Needs solução nasal cloreto de sódio 0,9% 10 ampolas',
    dosageOrSize: '10 ampolas estéreis de 5 mL • 0,9%',
    activeIngredient: 'Cloreto de Sódio 0,9% isotónico sem conservantes',
    description:
      'Ampolas monodose estéreis para lavagem nasal suave e descongestionamento higiénico em bebés, crianças e adultos.',
    usage:
      'Destacar uma ampola e aplicar algumas gotas em cada narina várias vezes ao dia.',
    inStock: true,
  },
  {
    id: 'dodot-toalhitas',
    name: 'Toalhitas Dodot Bebé',
    category: 'Bebé',
    image: '/assets/products/dodot-toalhitas.jpg',
    imageAlt: 'Pacote azul de toalhitas húmidas Dodot Bebé',
    dosageOrSize: 'Pacote com fecho prático • Uso diário',
    activeIngredient: 'Loção suave equilibradora do pH sem álcool',
    description:
      'Toalhitas macias e resistentes que limpam eficazmente a pele delicada do rabinho, rosto e mãos do bebé.',
    usage:
      'Limpar suavemente a pele e fechar bem a aba autocolante após cada utilização.',
    inStock: true,
  },
  {
    id: 'moduretic-50-5',
    name: 'Moduretic 50mg/5mg MSD',
    category: 'Medicamentos',
    image: '/assets/products/moduretic-50-5.jpg',
    imageAlt: 'Caixa de Moduretic 50mg/5mg MSD comprimidos diuréticos',
    dosageOrSize: 'Caixa com 30 comprimidos • 50/5 mg',
    activeIngredient: 'Hidroclorotiazida 50 mg + Cloridrato de Amilorida 5 mg',
    description:
      'Diurético poupador de potássio indicado no tratamento de edemas, hipertensão e retenção de líquidos.',
    usage:
      'Tomar pela manhã após o pequeno-almoço conforme prescrição médica.',
    inStock: true,
  },
  {
    id: 'flucloxacilina-250mg',
    name: 'Flucloxacilina 250mg/5mL',
    category: 'Medicamentos',
    image: '/assets/products/flucloxacilina-250mg.jpg',
    imageAlt: 'Caixa de Flucloxacilina 250mg/5mL Andrómaco 60mL suspensão oral',
    dosageOrSize: 'Frasco 60 mL • 250 mg/5 mL',
    activeIngredient: 'Flucloxacilina Sódica 250 mg/5 mL',
    description:
      'Antibiótico betalactâmico de suspensão oral eficaz contra infecções estafilocócicas cutâneas e respiratórias.',
    usage:
      'Administrar 30 minutos antes das refeições seguindo dose e duração prescritas pelo médico.',
    inStock: true,
  },

  // --- Novos Produtos Pediátricos, Neuropsiquiátricos, Gástricos & Gerais (Folhas p120 & p121) ---
  {
    id: 'amoxicilina-mk-ninos',
    name: 'Amoxicilina MK 250mg/5mL',
    category: 'Medicamentos',
    image: '/assets/products/amoxicilina-mk-ninos.jpg',
    imageAlt: 'Caixa de Amoxicilina MK Niños 250mg/5mL sabor banana 45mL',
    dosageOrSize: 'Frasco 45 mL • Sabor banana (pediátrico)',
    activeIngredient: 'Amoxicilina Tri-hidratada 250 mg/5 mL',
    description:
      'Antibiótico pediátrico de largo espectro em suspensão oral de sabor agradável para otites, amigdalites e infecções respiratórias.',
    usage:
      'Reconstituir com água filtrada até à linha indicada, agitar antes de usar e administrar a cada 8 horas conforme prescrição.',
    inStock: true,
  },
  {
    id: 'inderal-40mg',
    name: 'Inderal 40mg Propranolol',
    category: 'Medicamentos',
    image: '/assets/products/inderal-40mg.jpg',
    imageAlt: 'Caixa de Inderal 40mg Piramal Propranolol 300 comprimidos',
    dosageOrSize: 'Caixa hospitalar 30x10 comp. • 40 mg',
    activeIngredient: 'Cloridrato de Propranolol 40 mg',
    description:
      'Betabloqueador não selectivo utilizado na hipertensão arterial, arritmias, prevenção da enxaqueca e controlo do tremor.',
    usage:
      'Tomar de acordo com prescrição médica; nunca suspender bruscamente o tratamento.',
    inStock: true,
  },
  {
    id: 'paradol-xarope',
    name: 'Paradol Paracetamol Xarope',
    category: 'Medicamentos',
    image: '/assets/products/paradol-xarope.jpg',
    imageAlt: 'Caixa vermelha de xarope infantil Paradol Paracetamol',
    dosageOrSize: 'Frasco 90 mL • Suspensão oral',
    activeIngredient: 'Paracetamol pediátrico',
    description:
      'Xarope analgésico e antipirético para alívio rápido da febre, dores de dentes e desconforto em crianças.',
    usage:
      'Administrar dose ajustada ao peso da criança a cada 6 horas usando o copo-medida.',
    inStock: true,
  },
  {
    id: 'bluecose-100mg',
    name: 'Bluecose Acarbose 100mg',
    category: 'Medicamentos',
    image: '/assets/products/bluecose-100mg.jpg',
    imageAlt: 'Caixa verde de Bluecose Acarbose 100mg Bluepharma',
    dosageOrSize: 'Comprimidos orais • 100 mg',
    activeIngredient: 'Acarbose 100 mg',
    description:
      'Antidiabético oral que retarda a digestão dos hidratos de carbono e reduz os picos pós-prandiais de glicose.',
    usage:
      'Engolir inteiro imediatamente antes das refeições ou mastigar com a primeira garfada.',
    inStock: true,
  },
  {
    id: 'shaltoux-4way',
    name: 'Shaltoux 4 Way Relief',
    category: 'Medicamentos',
    image: '/assets/products/shaltoux-4way.jpg',
    imageAlt: 'Caixa vermelha de xarope Shaltoux 4 Way Relief 100mL',
    dosageOrSize: 'Frasco 100 mL • Acção múltipla',
    activeIngredient: 'Associação antitússica e expectorante',
    description:
      'Xarope formulado para aliviar a tosse seca ou produtiva, congestão nasal e irritação na garganta.',
    usage:
      'Tomar 10 mL (adultos) ou 5 mL (crianças) 3 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'shaltoux-herbal',
    name: 'Shaltoux Herbal Mel Mentol',
    category: 'Medicamentos',
    image: '/assets/products/shaltoux-herbal.jpg',
    imageAlt: 'Caixa amarela de xarope natural Shaltoux Herbal Mel e Mentol 100mL',
    dosageOrSize: 'Frasco 100 mL • Extratos naturais',
    activeIngredient: 'Gengibre, alcaçuz, mel e mentol suavizante',
    description:
      'Xarope herbal calmante para acalmar rapidamente a tosse irritativa e refrescar as vias respiratórias.',
    usage:
      'Agitar antes de usar e tomar 5 a 10 mL até 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'artane-2mg',
    name: 'Artane 2mg 50 Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/artane-2mg.jpg',
    imageAlt: 'Caixa branca e amarela de Artane 2mg trihexifenidilo 50 comprimidos',
    dosageOrSize: 'Caixa com 50 comprimidos • 2 mg',
    activeIngredient: 'Cloridrato de Trihexifenidilo 2 mg',
    description:
      'Anticolinérgico central indicado no controlo da rigidez, tremor e sintomas extrapiramidais.',
    usage:
      'Uso exclusivamente sob prescrição e acompanhamento médico.',
    inStock: true,
  },
  {
    id: 'anafranil-75mg',
    name: 'Anafranil 75mg Clomipramina',
    category: 'Medicamentos',
    image: '/assets/products/anafranil-75mg.jpg',
    imageAlt: 'Caixa de Anafranil 75mg libertação prolongada Alpasigma',
    dosageOrSize: 'Comprimidos libertação prolongada • 75 mg',
    activeIngredient: 'Cloridrato de Clomipramina 75 mg',
    description:
      'Antidepressivo tricíclico indicado no tratamento de estados depressivos, transtorno obsessivo-compulsivo e dor crónica.',
    usage:
      'Tomar inteiro segundo esquema prescrito pelo médico psiquiatra ou clínico.',
    inStock: true,
  },
  {
    id: 'caenche-booster',
    name: 'Caenché Testo Booster',
    category: 'Suplementos',
    image: '/assets/products/caenche-booster.jpg',
    imageAlt: 'Frasco preto de suplemento Caenché Testosterona Booster Vitacare Farma',
    dosageOrSize: 'Frasco suplemento • Uso desportivo e vitalidade',
    activeIngredient: 'Complexo de aminoácidos, zinco e extratos vegetais',
    description:
      'Suplemento nutricional concebido para apoiar a vitalidade física, resistência muscular e níveis energéticos masculinos.',
    usage:
      'Tomar conforme indicação no rótulo juntamente com uma refeição.',
    inStock: true,
  },
  {
    id: 'condor-sacos-15l',
    name: 'Sacos Lixo Condor 15L',
    category: 'Beleza',
    image: '/assets/products/condor-sacos-15l.jpg',
    imageAlt: 'Pacote de Sacos de Lixo Condor 15L com 60 unidades',
    dosageOrSize: 'Rolo económico • 60 sacos de 15 L',
    activeIngredient: 'Polietileno resistente de alta densidade',
    description:
      'Sacos higiénicos resistentes de 15 litros ideais para uso doméstico, consultórios e higiene de fraldários.',
    usage:
      'Destacar ao longo do picotado e colocar no balde correspondente.',
    inStock: true,
  },
  {
    id: 'haldol-5mg-comp',
    name: 'Haldol 5mg Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/haldol-5mg-comp.jpg',
    imageAlt: 'Caixa de Haldol 5mg Haloperidol Janssen 25 comprimidos',
    dosageOrSize: 'Caixa com 25 comprimidos • 5 mg',
    activeIngredient: 'Haloperidol 5 mg',
    description:
      'Antipsicótico neuroléptico indicado para controlo de perturbações neurológicas e psiquiátricas agudas ou crónicas.',
    usage:
      'Medicamento sujeito a receita médica especial. Seguir dose prescrita.',
    inStock: true,
  },
  {
    id: 'testosterona-enantato-10ml',
    name: 'Testosterona Enantato 10mL',
    category: 'Medicamentos',
    image: '/assets/products/testosterona-enantato-10ml.jpg',
    imageAlt: 'Frasco multidose azul e caixa de Testosterone Enanthate 250mg/mL 10mL',
    dosageOrSize: 'Frasco ampola 10 mL • 250 mg/mL',
    activeIngredient: 'Enantato de Testosterona 250 mg/mL',
    description:
      'Solução oleosa estéril para administração intramuscular em terapia hormonal androgénica prescrita.',
    usage:
      'Aplicação intramuscular profunda com prescrição e monitorização médica.',
    inStock: true,
  },
  {
    id: 'omeprazol-40mg',
    name: 'Omeprazol 40mg 100 Cáps.',
    category: 'Medicamentos',
    image: '/assets/products/omeprazol-40mg.jpg',
    imageAlt: 'Caixa de Omeprazol 40mg 100 cápsulas de libertação retardada',
    dosageOrSize: 'Caixa com 100 cápsulas • 40 mg',
    activeIngredient: 'Omeprazol 40 mg',
    description:
      'Inibidor da bomba de protões indicado para gastrite, úlcera péptica, azia frequente e refluxo gastroesofágico.',
    usage:
      'Tomar 1 cápsula em jejum 30 minutos antes do pequeno-almoço com água.',
    inStock: true,
  },
  {
    id: 'gastromex-suspensao',
    name: 'Gastromex Suspensão 100mL',
    category: 'Medicamentos',
    image: '/assets/products/gastromex-suspensao.jpg',
    imageAlt: 'Caixa vermelha de Gastromex suspensão antiácida 100mL',
    dosageOrSize: 'Frasco 100 mL • Suspensão oral',
    activeIngredient: 'Complexo antiácido e protector gástrico',
    description:
      'Alívio rápido da hiperacidez gástrica, azia, ardor no estômago e indigestão ácida.',
    usage:
      'Agitar bem e tomar 10 a 15 mL após as refeições ou ao deitar.',
    inStock: true,
  },
  {
    id: 'lactogen-1',
    name: 'Leite Nestlé Lactogen 1',
    category: 'Bebé',
    image: '/assets/products/lactogen-1.jpg',
    imageAlt: 'Lata de leite infantil Nestlé Lactogen 1 desde o nascimento',
    dosageOrSize: 'Lata 400 g • Desde o nascimento (0-6 meses)',
    activeIngredient: 'Fórmula infantil com ferro, vitaminas e L. confortis',
    description:
      'Leite infantil para lactentes formulado para uma digestão confortável e aporte equilibrado de nutrientes essenciais.',
    usage:
      'Dissolver as medidas recomendadas em água fervida morna e verificar a temperatura antes de servir.',
    inStock: true,
  },
  {
    id: 'nutriben-cacau-bolacha',
    name: 'Nutribén Cacau e Bolacha',
    category: 'Bebé',
    image: '/assets/products/nutriben-cacau-bolacha.jpg',
    imageAlt: 'Caixa de papa Nutribén Cacau com bolacha Maria láctea 12+ meses',
    dosageOrSize: 'Caixa 250 g • A partir dos 12 meses',
    activeIngredient: 'Cereais, cacau suave, leite e bolacha Maria',
    description:
      'Papa láctea saborosa desenvolvida para bebés a partir de 1 ano, rica em cálcio, ferro e vitaminas.',
    usage:
      'Misturar em prato com água morna fervida até atingir consistência cremosa.',
    inStock: true,
  },
  {
    id: 'risperdal-1mg-ml',
    name: 'Risperdal 1mg/mL 30mL',
    category: 'Medicamentos',
    image: '/assets/products/risperdal-1mg-ml.jpg',
    imageAlt: 'Caixa de Risperdal 1mg/mL solução oral 30mL Janssen',
    dosageOrSize: 'Frasco 30 mL + pipeta • 1 mg/mL',
    activeIngredient: 'Risperidona 1 mg/mL',
    description:
      'Solução oral doseável com precisão para o tratamento de quadros psiquiátricos e comportamentais sob controlo clínico.',
    usage:
      'Medir o volume exacto com a pipeta graduada incluída segundo prescrição médica.',
    inStock: true,
  },
  {
    id: 'fluimucil-xarope',
    name: 'Fluimucil 20mg/mL Xarope',
    category: 'Medicamentos',
    image: '/assets/products/fluimucil-xarope.jpg',
    imageAlt: 'Caixa e frasco de xarope Fluimucil Acetilcisteína 20mg/mL 120mL Zambon',
    dosageOrSize: 'Frasco 120 mL • 20 mg/mL (uso pediátrico)',
    activeIngredient: 'Acetilcisteína 20 mg/mL',
    description:
      'Mucolítico eficaz na fluidificação das secreções brônquicas espessas e viscosas em constipações e bronquites.',
    usage:
      'Administrar 5 mL 2 a 3 vezes ao dia conforme idade e recomendação médica.',
    inStock: true,
  },
  {
    id: 'avene-cleanance-fps50',
    name: 'Kit Avène Cleanance FPS50',
    category: 'Beleza',
    image: '/assets/products/avene-cleanance-fps50.jpg',
    imageAlt: 'Gel de limpeza Avène Cleanance e protector solar Mat Perfect FPS 50',
    dosageOrSize: 'Duo pele mista/oleosa • Gel + FPS 50+',
    activeIngredient: 'Água Termal Avène, Comedoclastin & filtros UV',
    description:
      'Rotina completa para pele oleosa ou acneica: gel purificante matificante combinado com protector solar FPS 50 toque seco.',
    usage:
      'Lavar o rosto com Cleanance Gel de manhã e à noite e aplicar Mat Perfect FPS 50 antes da exposição solar.',
    inStock: true,
  },

  // --- Novos Produtos Antimaláricos, Pediátricos & Higiene Dermatológica (Folhas p112 & p116) ---
  {
    id: 'haldol-5mg-ampolas',
    name: 'Haldol 5mg/mL Ampolas',
    category: 'Medicamentos',
    image: '/assets/products/haldol-5mg-ampolas.jpg',
    imageAlt: 'Caixa de Haldol 5mg/mL solução injectável 5 ampolas de 1mL Janssen',
    dosageOrSize: 'Caixa com 5 ampolas • 5 mg/mL (I.M.)',
    activeIngredient: 'Haloperidol 5 mg/mL',
    description:
      'Solução injectável intramuscular para controlo rápido de agitação psicomotora aguda em ambiente clínico.',
    usage:
      'Administração intramuscular exclusiva por profissional de saúde habilitado.',
    inStock: true,
  },
  {
    id: 'indocid-25mg',
    name: 'Indocid 25mg Indometacina',
    category: 'Medicamentos',
    image: '/assets/products/indocid-25mg.jpg',
    imageAlt: 'Caixa de Indocid 25mg Indometacina Aspen 60 cápsulas',
    dosageOrSize: 'Caixa com 60 cápsulas • 25 mg',
    activeIngredient: 'Indometacina 25 mg',
    description:
      'Anti-inflamatório não esteroide potente indicado para gota aguda, artrite reumatóide e espondilite.',
    usage:
      'Tomar imediatamente após as refeições ou com leite para proteger o estômago.',
    inStock: true,
  },
  {
    id: 'glucophage-1000mg',
    name: 'Glucophage 1000mg Merck',
    category: 'Medicamentos',
    image: '/assets/products/glucophage-1000mg.jpg',
    imageAlt: 'Caixa de Glucophage 1000mg Metformina Merck 30 comprimidos',
    dosageOrSize: 'Caixa com 30 comprimidos • 1000 mg',
    activeIngredient: 'Cloridrato de Metformina 1000 mg',
    description:
      'Terapêutica oral de referência para controlo glicémico na diabetes mellitus tipo 2 em adultos.',
    usage:
      'Tomar durante ou após as refeições principais seguindo prescrição médica.',
    inStock: true,
  },
  {
    id: 'vasemax-vaselina',
    name: 'Vaselina Vasemax 100g',
    category: 'Beleza',
    image: '/assets/products/vasemax-vaselina.jpg',
    imageAlt: 'Pote de Vaselina Sólida Vasemax Farmax 100g',
    dosageOrSize: 'Pote de 100 g • Uso externo',
    activeIngredient: 'Vaselina sólida purificada grau farmacêutico',
    description:
      'Barreira emoliente intensa para hidratação e protecção de zonas muito secas, cotovelos, calcanhares e lábios.',
    usage:
      'Aplicar pequena quantidade na pele limpa e seca sempre que necessário.',
    inStock: true,
  },
  {
    id: 'paracetamol-generis-xarope',
    name: 'Paracetamol Generis Xarope',
    category: 'Medicamentos',
    image: '/assets/products/paracetamol-generis-xarope.jpg',
    imageAlt: 'Caixa de Paracetamol Generis 40mg/mL xarope pediátrico laranja',
    dosageOrSize: 'Frasco xarope • 40 mg/mL (sabor laranja)',
    activeIngredient: 'Paracetamol 40 mg/mL',
    description:
      'Xarope pediátrico concentrado indicado para redução da febre e alívio sintomático de dores associadas a constipações.',
    usage:
      'Medir cuidadosamente a dose conforme o peso da criança com seringa ou colher-medida.',
    inStock: true,
  },
  {
    id: 'artemether-lumefantrine',
    name: 'Artemether Lumefantrine',
    category: 'Medicamentos',
    image: '/assets/products/artemether-lumefantrine.jpg',
    imageAlt: 'Caixa de comprimidos Artemether e Lumefantrine 20mg + 120mg antimalárico',
    dosageOrSize: 'Comprimidos orais • 20 mg + 120 mg',
    activeIngredient: 'Arteméter 20 mg + Lumefantrina 120 mg',
    description:
      'Terapia combinada à base de artemisinina (ACT) de primeira linha para o tratamento curativo da malária não complicada.',
    usage:
      'Completar o esquema de 6 tomas em 3 dias após refeição ou bebida gorda para melhor absorção.',
    inStock: true,
  },
  {
    id: 'binaxnow-malaria',
    name: 'Teste Malária BinaxNOW',
    category: 'Medicamentos',
    image: '/assets/products/binaxnow-malaria.jpg',
    imageAlt: 'Cartão de teste rápido para diagnóstico de malária Abbott BinaxNOW',
    dosageOrSize: 'Teste rápido imunocromatográfico • Resultado 15 min',
    activeIngredient: 'Detecção de antigénios P. falciparum e outras espécies',
    description:
      'Teste diagnóstico rápido in vitro para detecção qualitativa de infecção por Plasmodium em amostra de sangue.',
    usage:
      'Aplicar amostra capilar e reagente segundo protocolo ilustrado e ler resultado aos 15 minutos.',
    inStock: true,
  },
  {
    id: 'artemether-80mg-ampolas',
    name: 'Artemether 80mg/mL 5 Amp.',
    category: 'Medicamentos',
    image: '/assets/products/artemether-80mg-ampolas.jpg',
    imageAlt: 'Caixa com 5 ampolas de Artemether Injection 80mg/mL 1mL',
    dosageOrSize: '5 ampolas de 1 mL • 80 mg/mL (I.M.)',
    activeIngredient: 'Arteméter 80 mg/mL',
    description:
      'Antimalárico injectável de acção rápida indicado nos quadros clínicos graves ou quando a via oral não é tolerada.',
    usage:
      'Administração intramuscular rigorosa sob indicação e vigilância médica.',
    inStock: true,
  },
  {
    id: 'propoha-propolis',
    name: 'Propoha Xarope Própolis',
    category: 'Suplementos',
    image: '/assets/products/propoha-propolis.jpg',
    imageAlt: 'Frasco âmbar de xarope de própolis e mel Propoha',
    dosageOrSize: 'Frasco âmbar • Solução oral',
    activeIngredient: 'Extrato purificado de própolis & óleos balsâmicos',
    description:
      'Suplemento balsâmico suavizante indicado para acalmar a garganta irritada e fortalecer as defesas naturais.',
    usage:
      'Tomar 1 colher de sopa 2 a 3 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'maxitrol-pomada',
    name: 'Maxitrol Pomada Oftálmica',
    category: 'Medicamentos',
    image: '/assets/products/maxitrol-pomada.jpg',
    imageAlt: 'Caixa de Maxitrol pomada oftálmica estéril 3,5g Novartis',
    dosageOrSize: 'Bisnaga oftálmica estéril • 3,5 g',
    activeIngredient: 'Dexametasona 1 mg/g + Neomicina + Polimixina B',
    description:
      'Pomada oftálmica esteroide e antibiótica de largo espectro para infecções oculares com componente inflamatório.',
    usage:
      'Aplicar pequena fita de pomada no saco conjuntival inferior ao deitar ou conforme prescrição.',
    inStock: true,
  },
  {
    id: 'velderma-baby-soro',
    name: 'Velderma Baby Soro 20 Amp.',
    category: 'Bebé',
    image: '/assets/products/velderma-baby-soro.jpg',
    imageAlt: 'Caixa verde Velderma Baby soro fisiológico com 20 ampolas',
    dosageOrSize: 'Caixa com 20 monodoses estéreis',
    activeIngredient: 'Solução fisiológica estéril sem conservantes',
    description:
      'Soro fisiológico especialmente suave para higiene nasal diária, limpeza ocular e cuidados do bebé desde o nascimento.',
    usage:
      'Utilizar uma monodose aberta de imediato em cada lavagem ocular ou nasal e descartar o restante.',
    inStock: true,
  },
  {
    id: 'sulfametoxazol-trimetoprima',
    name: 'Sulfametoxazol Trimetoprima',
    category: 'Medicamentos',
    image: '/assets/products/sulfametoxazol-trimetoprima.jpg',
    imageAlt: 'Caixa de suspensão oral Sulfametoxazol + Trimetoprima 200mg+40mg/5mL Teuto',
    dosageOrSize: 'Frasco 100 mL + copo-medida • Tutti-frutti',
    activeIngredient: 'Sulfametoxazol 200 mg + Trimetoprima 40 mg / 5 mL',
    description:
      'Associação antibacteriana (Cotrimoxazol) em suspensão oral sabor tutti-frutti para infecções respiratórias e urinárias.',
    usage:
      'Agitar bem e administrar de 12 em 12 horas de acordo com o peso e indicação médica.',
    inStock: true,
  },
  {
    id: 'largactil-100mg',
    name: 'Largactil 100mg Sanofi',
    category: 'Medicamentos',
    image: '/assets/products/largactil-100mg.jpg',
    imageAlt: 'Caixa de Largactil 100mg Clorpromazina Sanofi 20 comprimidos',
    dosageOrSize: 'Caixa com 20 comprimidos • 100 mg',
    activeIngredient: 'Cloridrato de Clorpromazina 100 mg',
    description:
      'Neuroléptico fenotiazínico utilizado em psiquiatria e no controlo de vómitos persistentes sob supervisão clínica.',
    usage:
      'Uso sujeito a receita médica. Ingerir inteiro com água após as refeições.',
    inStock: true,
  },
  {
    id: 'green-kids-colonia',
    name: 'Colónia Green Kids Rosa',
    category: 'Bebé',
    image: '/assets/products/green-kids-colonia.jpg',
    imageAlt: 'Frasco spray rosa de Água de Colónia Infantil Green Kids',
    dosageOrSize: 'Frasco spray infantil • Aroma suave',
    activeIngredient: 'Fragrância suave dermatologicamente testada',
    description:
      'Água de colónia infantil delicada com aroma fresco floral e frasco pulverizador prático para o dia a dia.',
    usage:
      'Pulverizar suavemente sobre a roupa ou pele seca evitando os olhos.',
    inStock: true,
  },
  {
    id: 'muriel-baby-lavanda',
    name: 'Colónia Muriel Baby Lavanda',
    category: 'Bebé',
    image: '/assets/products/muriel-baby-lavanda.jpg',
    imageAlt: 'Frasco lilás de Água de Colónia Muriel Baby Lavanda 100mL',
    dosageOrSize: 'Frasco 100 mL • Sem álcool etílico',
    activeIngredient: 'Extrato suave de lavanda & base aquosa delicada',
    description:
      'Água de colónia de lavanda sem álcool que proporciona sensação calmante e frescura prolongada após o banho.',
    usage:
      'Aplicar algumas gotas nas mãos e espalhar suavemente na roupinha ou corpo do bebé.',
    inStock: true,
  },
  {
    id: 'augmentin-pediatrico',
    name: 'Augmentin 125mg Pediátrico',
    category: 'Medicamentos',
    image: '/assets/products/augmentin-pediatrico.jpg',
    imageAlt: 'Caixa azul e branca de Augmentin 125mg/31,25mg/5mL suspensão pediátrica GSK',
    dosageOrSize: 'Frasco suspensão oral • 125/31,25 mg/5 mL',
    activeIngredient: 'Amoxicilina 125 mg + Ácido Clavulânico 31,25 mg / 5 mL',
    description:
      'Antibiótico pediátrico de largo espectro indicado em infecções respiratórias, otites médias e infecções urinárias.',
    usage:
      'Reconstituir com água até à marca, agitar antes de cada toma e conservar no frigorífico.',
    inStock: true,
  },
  {
    id: 'enxofre-puro-1kg',
    name: 'Enxofre Puro em Pó 1kg',
    category: 'Beleza',
    image: '/assets/products/enxofre-puro-1kg.jpg',
    imageAlt: 'Saco selado de Enxofre Puro em Pó 1kg',
    dosageOrSize: 'Embalagem selada • 1 kg',
    activeIngredient: 'Enxofre sublimado puro 99%',
    description:
      'Matéria-prima farmacêutica tradicionalmente usada em formulações tópicas queratolíticas, antisseborreicas e cuidados cutâneos.',
    usage:
      'Para utilização farmacêutica ou manipulação tópica conforme orientação especializada.',
    inStock: true,
  },
  {
    id: 'quadriderm-creme',
    name: 'Quadriderm Creme 20g',
    category: 'Medicamentos',
    image: '/assets/products/quadriderm-creme.jpg',
    imageAlt: 'Caixa e bisnaga de creme dermatológico Quadriderm 20g',
    dosageOrSize: 'Bisnaga com 20 g • Uso cutâneo',
    activeIngredient: 'Betametasona + Gentamicina + Tolnaftato + Clioquinol',
    description:
      'Creme dermatológico de acção quádrupla (anti-inflamatória, antibacteriana e antifúngica) para dermatoses mistas.',
    usage:
      'Aplicar camada fina na lesão limpa 2 a 3 vezes por dia durante o período indicado pelo médico.',
    inStock: true,
  },
  {
    id: 'lactulose-biolab-120ml',
    name: 'Lactulose Biolab 120mL',
    category: 'Medicamentos',
    image: '/assets/products/lactulose-biolab-120ml.jpg',
    imageAlt: 'Caixa de Lactulose 667mg/mL Biolab solução oral 120mL',
    dosageOrSize: 'Frasco 120 mL • 667 mg/mL',
    activeIngredient: 'Lactulose 667 mg/mL',
    description:
      'Regulador intestinal osmótico suave que restaura o trânsito regular sem irritar o intestino, seguro para uso prolongado.',
    usage:
      'Tomar em dose única diária pela manhã, puro ou misturado em água ou sumo.',
    inStock: true,
  },

  // --- Novos Produtos Médicos, Dermocosméticos & Bebé (Folhas p115, p114, p113) ---
  {
    id: 'a-saude-da-mulher',
    name: 'A Saúde da Mulher 150mL',
    category: 'Medicamentos',
    image: '/assets/products/a-saude-da-mulher.jpg',
    imageAlt: 'Caixa de solução oral A Saúde da Mulher EMS 150mL',
    dosageOrSize: 'Frasco 150 mL • Solução oral',
    activeIngredient: 'Tinturas vegetais reguladoras do ciclo menstrual',
    description:
      'Solução oral fitoterápica tradicionalmente usada como regulador menstrual e no alívio de cólicas e desconforto pélvico.',
    usage:
      'Tomar 15 mL diluídos em água 2 vezes ao dia após as refeições conforme bula.',
    inStock: true,
  },
  {
    id: 'neo-quimica-vitamina-c',
    name: 'Vitaminas Neo Química C 1g',
    category: 'Suplementos',
    image: '/assets/products/neo-quimica-vitamina-c.jpg',
    imageAlt: 'Caixa de Vitaminas Neo Química Vitamina C 1g efervescente',
    dosageOrSize: 'Tubo com 10 comp. efervescentes • 1 g',
    activeIngredient: 'Ácido Ascórbico (Vitamina C) 1.000 mg',
    description:
      'Suplemento vitamínico efervescente sabor laranja sem açúcar para reforço antioxidante e suporte do sistema imunitário.',
    usage:
      'Dissolver 1 comprimido efervescente em um copo com água fria 1 vez ao dia.',
    inStock: true,
  },
  {
    id: 'zibu-plus-250',
    name: 'Zibu Plus 250 Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/zibu-plus-250.jpg',
    imageAlt: 'Caixa grande de Zibu Plus Paracetamol e Diclofenaco 250 comprimidos',
    dosageOrSize: 'Caixa hospitalar • 250 comprimidos',
    activeIngredient: 'Paracetamol + Diclofenaco Sódico',
    description:
      'Analgésico, antipirético e anti-inflamatório de acção rápida para dores musculares, lombares, articulares e febre.',
    usage:
      'Tomar 1 comprimido após as refeições até 3 vezes ao dia conforme orientação clínica.',
    inStock: true,
  },
  {
    id: 'diclofenac-paracetamol-325',
    name: 'Diclofenac Paracetamol 325',
    category: 'Medicamentos',
    image: '/assets/products/diclofenac-paracetamol-325.jpg',
    imageAlt: 'Caixa de Diclofenac Sodium & Paracetamol Tablets 50/325mg 100 comp.',
    dosageOrSize: 'Caixa 10x10 comp. • 50 mg / 325 mg',
    activeIngredient: 'Diclofenaco Sódico 50 mg + Paracetamol 325 mg',
    description:
      'Associação analgésica e anti-inflamatória indicada no alívio sintomático de processos dolorosos e inflamatórios agudos.',
    usage:
      'Adultos: 1 comprimido a cada 8 horas após alimentação ou segundo prescrição.',
    inStock: true,
  },
  {
    id: 'dimidon-200ml',
    name: 'Dimidon Ibuprofeno 200mL',
    category: 'Medicamentos',
    image: '/assets/products/dimidon-200ml.jpg',
    imageAlt: 'Caixa de Dimidon Basi Ibuprofeno 20mg/mL suspensão oral 200mL',
    dosageOrSize: 'Frasco 200 mL • 20 mg/mL',
    activeIngredient: 'Ibuprofeno 20 mg/mL',
    description:
      'Suspensão oral anti-inflamatória e antipirética pediátrica e juvenil para controlo eficaz da febre e dor ligeira a moderada.',
    usage:
      'Agitar bem e medir a dose de acordo com o peso corporal com seringa doseadora.',
    inStock: true,
  },
  {
    id: 'hidrocortisona-bluepharma',
    name: 'Hidrocortisona Bluepharma',
    category: 'Medicamentos',
    image: '/assets/products/hidrocortisona-bluepharma.jpg',
    imageAlt: 'Caixa de Hidrocortisona Bluepharma 10mg/g creme 30g',
    dosageOrSize: 'Bisnaga 30 g • 10 mg/g (1%)',
    activeIngredient: 'Acetato de Hidrocortisona 10 mg/g',
    description:
      'Creme dermatológico corticosteroide suave indicado para alívio de dermatites, prurido, eritema e picadas de insectos.',
    usage:
      'Aplicar camada fina na área afectada 1 a 2 vezes ao dia durante poucos dias.',
    inStock: true,
  },
  {
    id: 'clomifeno-invictus',
    name: 'Clomifeno Invictus 25/50mg',
    category: 'Medicamentos',
    image: '/assets/products/clomifeno-invictus.jpg',
    imageAlt: 'Frasco de Clomifeno Invictus 25 e 50mg uso interno',
    dosageOrSize: 'Frasco • 25 mg e 50 mg',
    activeIngredient: 'Citrato de Clomifeno',
    description:
      'Modulador selectivo dos receptores de estrogénio indicado em protocolos médicos de indução ovulatória e acompanhamento hormonal.',
    usage:
      'Uso exclusivo sob prescrição e acompanhamento médico especializado.',
    inStock: true,
  },
  {
    id: 'leite-hidratante-ia',
    name: 'Leite Hidratante IA 750mL',
    category: 'Beleza',
    image: '/assets/products/leite-hidratante-ia.jpg',
    imageAlt: 'Frasco doseador de Leite Hidratante Corporal IA Aveia e Trigo 750mL',
    dosageOrSize: 'Frasco pump • 750 mL',
    activeIngredient: 'Extrato de Aveia & Gérmen de Trigo',
    description:
      'Leite corporal nutritivo de textura leve para hidratação diária prolongada e suavidade em toda a família.',
    usage:
      'Aplicar diariamente após o banho sobre a pele limpa com massagem suave.',
    inStock: true,
  },
  {
    id: 'chicco-prendedor-koala',
    name: 'Prendedor Chupeta Koala',
    category: 'Bebé',
    image: '/assets/products/chicco-prendedor-koala.jpg',
    imageAlt: 'Prendedor de chupeta Chicco 0m+ com contas e coala azul',
    dosageOrSize: 'Desde o nascimento (0m+) • Silicone & BPA Free',
    activeIngredient: 'Silicone macio alimentar livre de BPA',
    description:
      'Prendedor de chupeta higiénico e colorida com figura de coala e fecho seguro que evita que a chupeta caia ao chão.',
    usage:
      'Fixar na roupa do bebé através da mola de segurança e prender na argola da chupeta.',
    inStock: true,
  },
  {
    id: 'chicco-kit-higiene-natural',
    name: 'Kit Higiene Chicco Natural',
    category: 'Bebé',
    image: '/assets/products/chicco-kit-higiene-natural.jpg',
    imageAlt: 'Estojo rosa Chicco Natural My First Baby Care Set 0m+',
    dosageOrSize: 'Conjunto 6 peças • 0m+ (termómetro, escova, tesoura)',
    activeIngredient: 'Materiais hipoalergénicos & pontas arredondadas',
    description:
      'Kit completo para cuidados diários do recém-nascido com escova suave, pente, termómetro digital, aspirador nasal e tesoura.',
    usage:
      'Higienizar os acessórios antes e após utilização segundo instruções de cada peça.',
    inStock: true,
  },
  {
    id: 'energya-man-mom',
    name: 'Energya Man & Mom 30 Comp.',
    category: 'Suplementos',
    image: '/assets/products/energya-man-mom.jpg',
    imageAlt: 'Caixa e frasco de suplemento multivitamínico Energya Man e Mom',
    dosageOrSize: 'Caixa + frasco • 30 comprimidos',
    activeIngredient: 'Multivitamínico completo, zinco & minerais essenciais',
    description:
      'Fórmula energética e nutricional completa para combater a fadiga física e apoiar a imunidade diária.',
    usage:
      'Tomar 1 comprimido por dia juntamente com o pequeno-almoço.',
    inStock: true,
  },
  {
    id: 'ibuqwik-400mg',
    name: 'Ibuqwik Ibuprofeno 400mg',
    category: 'Medicamentos',
    image: '/assets/products/ibuqwik-400mg.jpg',
    imageAlt: 'Caixa e blister rosa de Ibuqwik Ibuprofen Tablets 400mg',
    dosageOrSize: 'Caixa 4x5x10 comp. • 400 mg',
    activeIngredient: 'Ibuprofeno 400 mg',
    description:
      'Analgésico e anti-inflamatório não esteroide para dores de cabeça, dores dentárias, musculares e estados febris.',
    usage:
      'Tomar 1 comprimido após alimentação a cada 8 horas se necessário.',
    inStock: true,
  },
  {
    id: 'codipront-60ml',
    name: 'Codipront Xarope 60mL',
    category: 'Medicamentos',
    image: '/assets/products/codipront-60ml.jpg',
    imageAlt: 'Caixa e frasco de xarope Codipront Cum Expectorant 60mL',
    dosageOrSize: 'Frasco 60 mL • Solução antitússica',
    activeIngredient: 'Codeína + Feniltoloxamina + Guaifenesina',
    description:
      'Xarope antitússico e expectorante indicado para controlo da tosse seca persistente e brônquica associada a congestão.',
    usage:
      'Administrar conforme dose prescrita pelo médico usando a colher-medida.',
    inStock: true,
  },
  {
    id: 'parlodel-2-5mg',
    name: 'Parlodel 2,5mg 30 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/parlodel-2-5mg.jpg',
    imageAlt: 'Caixa de Parlodel 2,5mg Bromocriptina 30 comprimidos',
    dosageOrSize: 'Caixa com 30 comprimidos • 2,5 mg',
    activeIngredient: 'Mesilato de Bromocriptina 2,5 mg',
    description:
      'Agonista dopaminérgico utilizado no tratamento da hiperprolactinemia, distúrbios endócrinos e doença de Parkinson.',
    usage:
      'Tomar sempre com alimentos segundo esquema gradual indicado pelo médico.',
    inStock: true,
  },
  {
    id: 'ornilox-comp',
    name: 'Ornilox Ornidazole Oflox.',
    category: 'Medicamentos',
    image: '/assets/products/ornilox-comp.jpg',
    imageAlt: 'Caixa de Ornilox Ornidazole e Ofloxacina 10 comprimidos',
    dosageOrSize: 'Caixa 1x10 comprimidos • Via oral',
    activeIngredient: 'Ornidazol 500 mg + Ofloxacina 200 mg',
    description:
      'Associação antimicrobiana de largo espectro eficaz em infecções gastrointestinais, urinárias e ginecológicas mistas.',
    usage:
      'Tomar de 12 em 12 horas pelo período exacto prescrito pelo médico.',
    inStock: true,
  },
  {
    id: 'ferro-grad-c',
    name: 'Ferro-Grad C 90 Comp.',
    category: 'Suplementos',
    image: '/assets/products/ferro-grad-c.jpg',
    imageAlt: 'Frasco de Ferro-Grad C Sulfato Ferroso e Vitamina C 90 comprimidos',
    dosageOrSize: 'Frasco 90 comp. libertação modificada',
    activeIngredient: 'Sulfato Ferroso 325 mg + Ascorbato de Sódio 562,4 mg',
    description:
      'Associação de ferro de libertação controlada com vitamina C para máxima absorção na prevenção e tratamento de anemias ferropénicas.',
    usage:
      'Tomar 1 comprimido por dia em jejum ou conforme recomendação médica.',
    inStock: true,
  },
  {
    id: 'transpulmina-infantil',
    name: 'Transpulmina Infantil 20g',
    category: 'Medicamentos',
    image: '/assets/products/transpulmina-infantil.jpg',
    imageAlt: 'Caixa de Transpulmina Infantil pomada balsâmica 20g Meda',
    dosageOrSize: 'Bisnaga 20 g • Uso pediátrico',
    activeIngredient: 'Cânfora, Eucaliptol & Mentol em concentração pediátrica',
    description:
      'Pomada balsâmica suave de fricção peitoral para aliviar a congestão nasal e desconforto respiratório em crianças.',
    usage:
      'Aplicar em pequena quantidade no peito e costas 1 a 2 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'transpulmina-adulto',
    name: 'Transpulmina Adulto 20g',
    category: 'Medicamentos',
    image: '/assets/products/transpulmina-adulto.jpg',
    imageAlt: 'Caixa de Transpulmina Adulto Associação pomada 20g Meda',
    dosageOrSize: 'Bisnaga 20 g • Uso adulto',
    activeIngredient: 'Essências balsâmicas descongestionantes',
    description:
      'Pomada aromática descongestionante para fricção torácica ou inalação em constipações, bronquites e congestão nasal.',
    usage:
      'Friccionar suavemente no peito, pescoço e costas à noite antes de dormir.',
    inStock: true,
  },
  {
    id: 'uriage-bariederm-spray',
    name: 'Uriage Bariéderm Cica+ Spray',
    category: 'Beleza',
    image: '/assets/products/uriage-bariederm-spray.jpg',
    imageAlt: 'Frasco spray Uriage Bariéderm Cica+ Spray secante reparador 100mL',
    dosageOrSize: 'Spray 100 mL • Sem perfume',
    activeIngredient: 'Água Termal Uriage, TLR2-Regul & Cobre-Zinco',
    description:
      'Spray secante apaziguante que absorve o excesso de humidade, purifica e repara zonas irritadas sujeitas a maceração e pregas.',
    usage:
      'Agitar bem e vaporizar directamente sobre a zona húmida ou fragilizada.',
    inStock: true,
  },
  {
    id: 'avene-comedomed-30ml',
    name: 'Avène Comedomed+ 30mL',
    category: 'Beleza',
    image: '/assets/products/avene-comedomed-30ml.jpg',
    imageAlt: 'Frasco Avène Cleanance Comedomed+ cuidado anti-imperfeições 30mL',
    dosageOrSize: 'Frasco doseador • 30 mL',
    activeIngredient: 'Comedoclastin concentrado & Água Termal Avène',
    description:
      'Concentrado anti-imperfeições de acção rápida que reduz borbulhas, pontos negros e previne o reaparecimento da acne.',
    usage:
      'Aplicar de manhã e à noite no rosto limpo antes do hidratante habitual.',
    inStock: true,
  },
  {
    id: 'avene-cleanance-hydra',
    name: 'Avène Cleanance Hydra 40mL',
    category: 'Beleza',
    image: '/assets/products/avene-cleanance-hydra.jpg',
    imageAlt: 'Caixa de creme apaziguante Avène Cleanance Hydra 40mL',
    dosageOrSize: 'Tubo 40 mL • Pele fragilizada',
    activeIngredient: 'Sulfato de Dextrano, Esqualano & Água Termal Avène',
    description:
      'Creme apaziguante restaurador especialmente formulado para hidratar e acalmar pele com tendência acneica ressequida por tratamentos.',
    usage:
      'Aplicar de manhã e/ou à noite no rosto previamente limpo com produto suave.',
    inStock: true,
  },
  {
    id: 'avene-eau-micellaire',
    name: 'Avène Água Micelar 400mL',
    category: 'Beleza',
    image: '/assets/products/avene-eau-micellaire.jpg',
    imageAlt: 'Frasco Avène Cleanance Água Micelar purificante 400mL',
    dosageOrSize: 'Frasco 400 mL • Sem enxaguamento',
    activeIngredient: 'Água Termal Avène & Monolaurina matificante',
    description:
      'Água micelar purificante para rosto e olhos que remove suavemente maquilhagem, impurezas e excesso de oleosidade.',
    usage:
      'Embeber um disco de algodão e passar suavemente no rosto e pescoço manhã e noite.',
    inStock: true,
  },
  {
    id: 'ambroxol-teuto-120ml',
    name: 'Ambroxol Teuto 15mg/5mL',
    category: 'Medicamentos',
    image: '/assets/products/ambroxol-teuto-120ml.jpg',
    imageAlt: 'Caixa de Cloridrato de Ambroxol Teuto Xarope 120mL sabor banana',
    dosageOrSize: 'Frasco 120 mL + copo-medida • Sabor banana',
    activeIngredient: 'Cloridrato de Ambroxol 15 mg/5 mL',
    description:
      'Xarope expectorante mucolítico que facilita a fluidificação e eliminação do muco nas vias respiratórias.',
    usage:
      'Administrar conforme idade e tabela posológica com o copo-medida incluído.',
    inStock: true,
  },
  {
    id: 'ambroxol-generis-200ml',
    name: 'Ambroxol Generis 200mL',
    category: 'Medicamentos',
    image: '/assets/products/ambroxol-generis-200ml.jpg',
    imageAlt: 'Caixa de Ambroxol Generis 3mg/mL xarope 200mL',
    dosageOrSize: 'Frasco 200 mL • 3 mg/mL',
    activeIngredient: 'Cloridrato de Ambroxol 3 mg/mL',
    description:
      'Adjuvante mucolítico indicado no tratamento das infecções broncopulmonares com hipersecreção brônquica.',
    usage:
      'Tomar 5 a 10 mL 2 a 3 vezes ao dia após as refeições.',
    inStock: true,
  },
  {
    id: 'benflux-forte-200ml',
    name: 'Benflux Forte 6mg/mL 200mL',
    category: 'Medicamentos',
    image: '/assets/products/benflux-forte-200ml.jpg',
    imageAlt: 'Caixa azul de xarope Benflux Forte Atral 6mg/mL 200mL',
    dosageOrSize: 'Frasco 200 mL • 6 mg/mL (Forte)',
    activeIngredient: 'Cloridrato de Ambroxol 6 mg/mL',
    description:
      'Mucolítico concentrado que dissolve secreções espessas e melhora a respiração em bronquites e constipações.',
    usage:
      'Adultos e jovens >= 12 anos: 5 mL 3 vezes ao dia nos primeiros dias.',
    inStock: true,
  },
  {
    id: 'alphagan-p-colirio',
    name: 'Alphagan P 0,15% 5mL',
    category: 'Medicamentos',
    image: '/assets/products/alphagan-p-colirio.jpg',
    imageAlt: 'Caixa de solução oftálmica estéril Alphagan P 0,15% 5mL Allergan',
    dosageOrSize: 'Frasco 5 mL • Tartarato de Brimonidina 0,15%',
    activeIngredient: 'Tartarato de Brimonidina 0,15% + Purite',
    description:
      'Colírio oftálmico de elevada tolerância com conservante suave indicado na redução da pressão intraocular elevada.',
    usage:
      'Instilar 1 gota no(s) olho(s) afectado(s) a cada 8 ou 12 horas conforme prescrição oftalmológica.',
    inStock: true,
  },
  {
    id: 'uriage-bariederm-pomada',
    name: 'Uriage Bariéderm Fissuras',
    category: 'Beleza',
    image: '/assets/products/uriage-bariederm-pomada.jpg',
    imageAlt: 'Pote de pomada reparadora Uriage Bariéderm-Cica fissuras e gretas',
    dosageOrSize: 'Pote 40 g • Sem perfume nem conservantes',
    activeIngredient: 'Complexo patenteado Poly-2P & Óleos reparadores',
    description:
      'Unguento barreira isolante e reparador específico para gretas, fissuras secas ou ásperas nas mãos, pés e cotovelos.',
    usage:
      'Aplicar localmente com espátula ou dedo limpo sempre que necessário para isolar e reparar a pele.',
    inStock: true,
  },
  {
    id: 'uriage-cica-daily-gel',
    name: 'Uriage Cica Daily Gel-Creme',
    category: 'Beleza',
    image: '/assets/products/uriage-cica-daily-gel.jpg',
    imageAlt: 'Tubo azul Uriage Cica Daily Gel-Crème Réparateur',
    dosageOrSize: 'Tubo 40 mL • Gel-creme facial reparador',
    activeIngredient: '10,5% Complexo Termal-Biótico, Centelha Asiática & B5',
    description:
      'Gel-creme reparador diário que fortalece a barreira cutânea, hidrata e uniformiza peles fragilizadas e stressadas.',
    usage:
      'Aplicar de manhã e à noite em todo o rosto limpo.',
    inStock: true,
  },

  // --- Novos Produtos Oftálmicos, Antibióticos, Tópicos & Bem-Estar (Folhas p110, p109, p108) ---
  {
    id: 'prednisolona-provets-5mg',
    name: 'Prednisolona Provets 5mg',
    category: 'Medicamentos',
    image: '/assets/products/prednisolona-provets-5mg.jpg',
    imageAlt: 'Caixa azul de Prednisolona Provets 5mg 10 comprimidos',
    dosageOrSize: 'Caixa com 10 comprimidos • 5 mg',
    activeIngredient: 'Prednisolona 5 mg',
    description:
      'Anti-inflamatório esteroide em comprimidos de uso veterinário para controlo de alergias e inflamações em cães e gatos.',
    usage:
      'Administrar por via oral segundo peso e prescrição médico-veterinária.',
    inStock: true,
  },
  {
    id: 'timolol-teuto-0-5',
    name: 'Maleato de Timolol 0,5%',
    category: 'Medicamentos',
    image: '/assets/products/timolol-teuto-0-5.jpg',
    imageAlt: 'Caixa de colírio Maleato de Timolol 0,5% Teuto Genérico 5mL',
    dosageOrSize: 'Frasco oftálmico • 5 mL (0,5%)',
    activeIngredient: 'Maleato de Timolol 0,5%',
    description:
      'Solução oftálmica betabloqueadora indicada no tratamento do glaucoma crónico de ângulo aberto e hipertensão ocular.',
    usage:
      'Instilar 1 gota no olho afectado 1 a 2 vezes por dia conforme indicação do oftalmologista.',
    inStock: true,
  },
  {
    id: 'rifampicina-mk-300mg',
    name: 'Rifampicina MK 300mg',
    category: 'Medicamentos',
    image: '/assets/products/rifampicina-mk-300mg.jpg',
    imageAlt: 'Caixa e blister de Rifampicina MK 300mg 20 cápsulas',
    dosageOrSize: 'Caixa com 20 cápsulas • 300 mg',
    activeIngredient: 'Rifampicina 300 mg',
    description:
      'Antibiótico bactericida de largo espectro indicado em associações terapêuticas para infecções graves e tuberculose.',
    usage:
      'Tomar em jejum 1 hora antes das refeições seguindo rigorosamente o protocolo médico.',
    inStock: true,
  },
  {
    id: 'r-cin-300-rifampicina',
    name: 'R-Cin 300 Rifampicina Lupin',
    category: 'Medicamentos',
    image: '/assets/products/r-cin-300-rifampicina.jpg',
    imageAlt: 'Caixa e blister laranja de R-Cin 300 Rifampicin Capsules Lupin',
    dosageOrSize: 'Blister 10 cápsulas • 300 mg (Lupin)',
    activeIngredient: 'Rifampicina 300 mg',
    description:
      'Cápsulas de rifampicina 300mg para protocolos antimicobacterianos e infecções bacterianas sob controlo médico.',
    usage:
      'Ingerir com um copo de água com o estômago vazio segundo prescrição médica.',
    inStock: true,
  },
  {
    id: 'cebion-laranja-1g',
    name: 'Cebion Vitamina C Laranja',
    category: 'Suplementos',
    image: '/assets/products/cebion-laranja-1g.jpg',
    imageAlt: 'Caixa e tubo efervescente Cebion Laranja Vitamina C 1g',
    dosageOrSize: 'Tubo 10 comp. efervescentes • Sabor laranja',
    activeIngredient: 'Ácido Ascórbico (Vitamina C) 1 g',
    description:
      'Suplemento clássico de Vitamina C efervescente para reforço das defesas naturais e protecção antioxidante.',
    usage:
      'Dissolver 1 comprimido por dia em água fresca e beber imediatamente.',
    inStock: true,
  },
  {
    id: 'calmidine-creme',
    name: 'Calmidine Creme Tópico',
    category: 'Medicamentos',
    image: '/assets/products/calmidine-creme.jpg',
    imageAlt: 'Caixa verde de creme dermatológico Calmidine',
    dosageOrSize: 'Bisnaga dermatológica • Uso tópico',
    activeIngredient: 'Agente calmante e anti-pruriginoso cutâneo',
    description:
      'Creme apaziguante para alívio rápido de vermelhidão, irritações cutâneas ligeiras e sensibilidade na pele.',
    usage:
      'Aplicar suavemente sobre a pele limpa 2 a 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'synalar-simple-creme',
    name: 'Synalar Simple Creme 30g',
    category: 'Medicamentos',
    image: '/assets/products/synalar-simple-creme.jpg',
    imageAlt: 'Caixa de Synalar Simple creme dermatológico 30g',
    dosageOrSize: 'Bisnaga 30 g • Uso cutâneo',
    activeIngredient: 'Acetonido de Fluocinolona',
    description:
      'Corticosteroide tópico indicado no alívio de dermatites, psoríase localizada, líquen plano e eczema inflamatório.',
    usage:
      'Aplicar camada fina na lesão 1 a 2 vezes ao dia conforme indicação clínica.',
    inStock: true,
  },
  {
    id: 'creme-fenergan-30g',
    name: 'Creme Fenergan 2% 30g',
    category: 'Medicamentos',
    image: '/assets/products/creme-fenergan-30g.jpg',
    imageAlt: 'Caixa azul e verde de Creme Fenergan Prometazina 30g',
    dosageOrSize: 'Bisnaga 30 g • 20 mg/g (2%)',
    activeIngredient: 'Prometazina 2%',
    description:
      'Anti-histamínico tópico indicado para alívio imediato da comichão causada por picadas de insectos, urticária e alergias.',
    usage:
      'Aplicar camada fina sobre a área afectada 2 a 3 vezes por dia; evitar exposição solar directa.',
    inStock: true,
  },
  {
    id: 'avodart-0-5mg-60',
    name: 'Avodart 0,5mg 60 Cáps.',
    category: 'Medicamentos',
    image: '/assets/products/avodart-0-5mg-60.jpg',
    imageAlt: 'Caixa de Avodart Dutasterida 0,5mg GSK 60 cápsulas moles',
    dosageOrSize: 'Caixa com 60 cápsulas moles • 0,5 mg',
    activeIngredient: 'Dutasterida 0,5 mg',
    description:
      'Inibidor da 5-alfa-redutase indicado para tratamento dos sintomas da hiperplasia benigna da próstata.',
    usage:
      'Engolir 1 cápsula mole inteira por dia, com ou sem alimentos, conforme prescrição urológica.',
    inStock: true,
  },
  {
    id: 'feloxam-20mg',
    name: 'Feloxam Piroxicam 20mg',
    category: 'Medicamentos',
    image: '/assets/products/feloxam-20mg.jpg',
    imageAlt: 'Caixa de Feloxam Piroxicam 20mg Unique 10 cápsulas',
    dosageOrSize: 'Caixa 1x10 cápsulas • 20 mg',
    activeIngredient: 'Piroxicam 20 mg',
    description:
      'Anti-inflamatório não esteroide para alívio de dor e rigidez articular em osteoartrite, artrite e lesões musculoesqueléticas.',
    usage:
      'Tomar 1 cápsula por dia após uma refeição principal.',
    inStock: true,
  },
  {
    id: 'lactulona-ameixa-120ml',
    name: 'Lactulona Ameixa 120mL',
    category: 'Medicamentos',
    image: '/assets/products/lactulona-ameixa-120ml.jpg',
    imageAlt: 'Caixa e frasco de xarope Lactulona sabor ameixa 120mL',
    dosageOrSize: 'Frasco 120 mL • Sabor ameixa (667 mg/mL)',
    activeIngredient: 'Lactulose 667 mg/mL',
    description:
      'Regulador suave do trânsito intestinal com agradável sabor a ameixa para adultos e uso pediátrico.',
    usage:
      'Tomar em dose única diária usando o copo-medida conforme faixa etária.',
    inStock: true,
  },
  {
    id: 'arauclav-1-2g',
    name: 'Arauclav 1,2g Injectável',
    category: 'Medicamentos',
    image: '/assets/products/arauclav-1-2g.jpg',
    imageAlt: 'Caixa de Arauclav 1,2g Amoxicilina e Ácido Clavulânico injectável IV',
    dosageOrSize: 'Frasco para injecção I.V. • 1,2 g',
    activeIngredient: 'Amoxicilina 1000 mg + Ácido Clavulânico 200 mg',
    description:
      'Antibiótico betalactâmico intravenoso de largo espectro para tratamento hospitalar de infecções bacterianas moderadas a graves.',
    usage:
      'Reconstituir e administrar exclusivamente por via intravenosa em ambiente clínico.',
    inStock: true,
  },
  {
    id: 'betatrinta-eurofarma',
    name: 'BetaTrinta Injectável Eurofarma',
    category: 'Medicamentos',
    image: '/assets/products/betatrinta-eurofarma.jpg',
    imageAlt: 'Caixa, ampola e seringa de BetaTrinta suspensão injectável Eurofarma',
    dosageOrSize: 'Ampola 1 mL + seringa descartável',
    activeIngredient: 'Dipropionato + Fosfato Dissódico de Betametasona',
    description:
      'Corticosteroide injectável de dupla acção (rápida e prolongada) para quadros inflamatórios, alérgicos e reumáticos agudos.',
    usage:
      'Administração intramuscular profunda exclusiva sob prescrição médica.',
    inStock: true,
  },
  {
    id: 'nolotil-2g-ampolas',
    name: 'Nolotil 2g/5mL 5 Ampolas',
    category: 'Medicamentos',
    image: '/assets/products/nolotil-2g-ampolas.jpg',
    imageAlt: 'Caixa de Nolotil 2g/5mL 5 ampolas injectáveis Boehringer Ingelheim',
    dosageOrSize: '5 ampolas • 2 g / 5 mL (IV ou IM)',
    activeIngredient: 'Metamizol Magnésico 2 g',
    description:
      'Analgésico e antipirético injectável potente para alívio de dor aguda intensa pós-operatória, cólica e febre refractária.',
    usage:
      'Uso parenteral exclusivo por profissional de saúde habilitado.',
    inStock: true,
  },
  {
    id: 'desdek-mometasona',
    name: 'Desdek Mometasona Pomada',
    category: 'Medicamentos',
    image: '/assets/products/desdek-mometasona.jpg',
    imageAlt: 'Caixa e bisnaga de Desdek furoato de mometasona 1mg/g pomada',
    dosageOrSize: 'Bisnaga • 1 mg/g (0,1%)',
    activeIngredient: 'Furoato de Mometasona 1 mg/g',
    description:
      'Corticosteroide tópico de aplicação diária única indicado no alívio da inflamação e comichão em dermatoses.',
    usage:
      'Aplicar camada fina na zona afectada 1 vez ao dia.',
    inStock: true,
  },
  {
    id: 'ezetimiba-sinvastatina',
    name: 'Ezetimiba + Sinvastatina',
    category: 'Medicamentos',
    image: '/assets/products/ezetimiba-sinvastatina.jpg',
    imageAlt: 'Frasco Farmacam de Ezetimiba + Sinvastatina cápsulas',
    dosageOrSize: 'Frasco manipulado farmacêutico • Uso oral',
    activeIngredient: 'Ezetimiba + Sinvastatina',
    description:
      'Combinação dupla para redução sinérgica do colesterol total e colesterol LDL sob acompanhamento médico.',
    usage:
      'Tomar 1 dose diária à noite conforme prescrição médica.',
    inStock: true,
  },
  {
    id: 'pravastatina-kern-40mg',
    name: 'Pravastatina Kern 40mg',
    category: 'Medicamentos',
    image: '/assets/products/pravastatina-kern-40mg.jpg',
    imageAlt: 'Caixa de Pravastatina Kern Pharma 40mg 28 comprimidos',
    dosageOrSize: 'Caixa com 28 comprimidos • 40 mg',
    activeIngredient: 'Pravastatina Sódica 40 mg',
    description:
      'Estatina para prevenção cardiovascular e controlo eficaz da hipercolesterolemia primária.',
    usage:
      'Tomar 1 comprimido por dia à noite, com ou sem alimentos.',
    inStock: true,
  },
  {
    id: 'urorec-8mg-30',
    name: 'Urorec 8mg Silodosina',
    category: 'Medicamentos',
    image: '/assets/products/urorec-8mg-30.jpg',
    imageAlt: 'Caixa de Urorec 8mg Silodosina 30 cápsulas',
    dosageOrSize: 'Caixa com 30 cápsulas • 8 mg',
    activeIngredient: 'Silodosina 8 mg',
    description:
      'Bloqueador alfa-1A altamente selectivo para melhoria do fluxo urinário na hiperplasia benigna da próstata.',
    usage:
      'Tomar 1 cápsula por dia à mesma hora juntamente com uma refeição.',
    inStock: true,
  },
  {
    id: 'developpe-sex-creme',
    name: 'Developpe Sex Gel Íntimo',
    category: 'Beleza',
    image: '/assets/products/developpe-sex-creme.jpg',
    imageAlt: 'Caixa e tubo de gel masculino Developpe Sex 50mL',
    dosageOrSize: 'Bisnaga 50 mL • Uso tópico',
    activeIngredient: 'Extratos botânicos estimulantes e hidratantes',
    description:
      'Gel de cuidado íntimo masculino de rápida absorção desenvolvido para hidratação, firmeza e bem-estar.',
    usage:
      'Aplicar pequena quantidade com massagem suave até absorção completa.',
    inStock: true,
  },
  {
    id: 'beard-growth-serum',
    name: 'Sérum Barba Beard Growth',
    category: 'Beleza',
    image: '/assets/products/beard-growth-serum.jpg',
    imageAlt: 'Caixa e frasco conta-gotas de óleo Beard Growth essencial para barba',
    dosageOrSize: 'Frasco conta-gotas 30 mL',
    activeIngredient: 'Óleos naturais nutritivos, vitamina E & extratos vegetais',
    description:
      'Óleo sérum nutritivo formulado para hidratar os folículos, preencher falhas e dar brilho saudável à barba.',
    usage:
      'Aplicar algumas gotas na barba limpa e massajar suavemente manhã e noite.',
    inStock: true,
  },
  {
    id: 'migretil-bial-20',
    name: 'Migrétil 20 Comprimidos Bial',
    category: 'Medicamentos',
    image: '/assets/products/migretil-bial-20.jpg',
    imageAlt: 'Caixa branca de Migrétil Bial 20 comprimidos para enxaqueca',
    dosageOrSize: 'Caixa com 20 comprimidos • Via oral',
    activeIngredient: 'Tartarato de Ergotamina + Cafeína + Associação',
    description:
      'Medicamento específico para o alívio rápido das crises agudas de enxaqueca e cefaleias vasculares.',
    usage:
      'Tomar aos primeiros sinais da crise conforme indicação médica sem exceder a dose máxima.',
    inStock: true,
  },
  {
    id: 'vicryl-5-0-ethicon',
    name: 'Sutura Vicryl 5-0 Ethicon',
    category: 'Medicamentos',
    image: '/assets/products/vicryl-5-0-ethicon.jpg',
    imageAlt: 'Caixa roxa de fios de sutura absorvíveis Ethicon Vicryl 5-0',
    dosageOrSize: 'Caixa com 12 unidades • Calibre 5-0 (45 cm)',
    activeIngredient: 'Poliglactina 910 estéril absorvível',
    description:
      'Fio cirúrgico sintético absorvível entrançado com agulha atraumática para aproximação precisa de tecidos.',
    usage:
      'Uso cirúrgico estéril exclusivo por médico ou equipa operatória.',
    inStock: true,
  },
  {
    id: 'meprobamato-400mg',
    name: 'Meprobamato 400mg Tablets',
    category: 'Medicamentos',
    image: '/assets/products/meprobamato-400mg.jpg',
    imageAlt: 'Caixa de Meprobamato 400mg Healthize',
    dosageOrSize: 'Comprimidos orais • 400 mg',
    activeIngredient: 'Meprobamato 400 mg',
    description:
      'Ansiolítico e relaxante muscular utilizado no controlo de estados de tensão nervosa e ansiedade.',
    usage:
      'Medicamento sujeito a receita médica. Tomar conforme dose prescrita.',
    inStock: true,
  },
  {
    id: 'cefalexina-250-60ml',
    name: 'Cefalexina 250mg/5mL 60mL',
    category: 'Medicamentos',
    image: '/assets/products/cefalexina-250-60ml.jpg',
    imageAlt: 'Caixa verde e frasco de Cefalexina 250mg/5mL suspensão oral banana 60mL',
    dosageOrSize: 'Frasco 60 mL • 250 mg/5 mL (sabor banana)',
    activeIngredient: 'Cefalexina Mono-hidratada 250 mg/5 mL',
    description:
      'Antibiótico cefalosporínico pediátrico para infecções respiratórias, otites, faringites e infecções da pele.',
    usage:
      'Reconstituir com água fervida até ao nível indicado, agitar bem e dar a cada 6 ou 8 horas.',
    inStock: true,
  },
  {
    id: 'cefotaxima-brixmedic-1g',
    name: 'Cefotaxima Brixmedic 1g',
    category: 'Medicamentos',
    image: '/assets/products/cefotaxima-brixmedic-1g.jpg',
    imageAlt: 'Caixa de Cefotaxima 1g Brixmedic pó para solução injectável IM/IV',
    dosageOrSize: 'Frasco ampola dose única • 1 g (IM/IV)',
    activeIngredient: 'Cefotaxima Sódica 1 g',
    description:
      'Cefalosporina de 3.ª geração injectável de largo espectro para infecções bacterianas sistémicas e hospitalares.',
    usage:
      'Administração intramuscular ou intravenosa exclusiva por profissional de saúde.',
    inStock: true,
  },
  {
    id: 'cefotaxima-medlink-10u',
    name: 'Cefotaxima Medlink 10 Frascos',
    category: 'Medicamentos',
    image: '/assets/products/cefotaxima-medlink-10u.jpg',
    imageAlt: 'Caixa azul e branca de Cefotaxima Medlink 1g embalagem com 10 frascos',
    dosageOrSize: 'Caixa hospitalar • 10 frascos de 1 g',
    activeIngredient: 'Cefotaxima Sódica 1 g por frasco',
    description:
      'Apresentação clínica múltipla de cefotaxima 1g para terapia antibacteriana injectável em clínicas e hospitais.',
    usage:
      'Uso parenteral exclusivo conforme protocolo clínico.',
    inStock: true,
  },
  {
    id: 'kenacort-retard-40mg',
    name: 'Kenacort Retard 40mg/mL',
    category: 'Medicamentos',
    image: '/assets/products/kenacort-retard-40mg.jpg',
    imageAlt: 'Caixas amarela e rosa de Kenacort Retard 40mg/1mL suspensão injectável',
    dosageOrSize: 'Frasco/ampola 1 mL • 40 mg/mL',
    activeIngredient: 'Acetonido de Triancinolona 40 mg/mL',
    description:
      'Corticosteroide de libertação prolongada indicado por via intramuscular ou intra-articular em processos inflamatórios.',
    usage:
      'Aplicação injectável rigorosamente realizada por médico ou enfermeiro habilitado.',
    inStock: true,
  },
  {
    id: 'relmus-4mg-20',
    name: 'Relmus 4mg 20 Cápsulas',
    category: 'Medicamentos',
    image: '/assets/products/relmus-4mg-20.jpg',
    imageAlt: 'Caixa de Relmus 4mg Tiocolquicosídeo 20 cápsulas',
    dosageOrSize: 'Caixa com 20 cápsulas • 4 mg',
    activeIngredient: 'Tiocolquicosídeo 4 mg',
    description:
      'Relaxante muscular de acção central para alívio de contracturas musculares dolorosas, torcicolo e lombalgia aguda.',
    usage:
      'Tomar 1 a 2 cápsulas a cada 12 horas após as refeições por curta duração.',
    inStock: true,
  },
  {
    id: 'arcoxia-120mg-7',
    name: 'Arcoxia 120mg Etoricoxib',
    category: 'Medicamentos',
    image: '/assets/products/arcoxia-120mg-7.jpg',
    imageAlt: 'Caixa de Arcoxia 120mg Etoricoxib 7 comprimidos',
    dosageOrSize: 'Caixa com 7 comprimidos • 120 mg',
    activeIngredient: 'Etoricoxib 120 mg',
    description:
      'Anti-inflamatório selectivo COX-2 indicado no alívio de curto prazo da dor intensa pós-cirúrgica dentária e crises agudas de gota.',
    usage:
      'Tomar 1 comprimido por dia em dose única diária segundo prescrição médica.',
    inStock: true,
  },

  // --- Novos Produtos Pediátricos, Antimaláricos & Especialidades (Folhas P107, P106, P104, P105) ---
  {
    id: 'paramolan-c-saquetas',
    name: 'Paramolan C Saquetas',
    category: 'Medicamentos',
    image: '/assets/products/paramolan-c-saquetas.jpg',
    imageAlt: 'Caixa laranja e saqueta de Paramolan C granulado oral',
    dosageOrSize: 'Saquetas granuladas • Paracetamol + Vitamina C',
    activeIngredient: 'Paracetamol + Ácido Ascórbico',
    description:
      'Bebida quente ou morna para alívio sintomático de gripes, constipações, febre e dores no corpo.',
    usage:
      'Dissolver o conteúdo de 1 saqueta em água quente ou fria a cada 6 a 8 horas.',
    inStock: true,
  },
  {
    id: 'paramolan-c-comp',
    name: 'Paramolan C Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/paramolan-c-comp.jpg',
    imageAlt: 'Caixa azul de Paramolan C comprimidos febre gripe constipações',
    dosageOrSize: 'Caixa com 20 comprimidos • Via oral',
    activeIngredient: 'Paracetamol + Vitamina C',
    description:
      'Comprimidos analgésicos e antipiréticos com vitamina C para combater os sintomas da gripe e estados febris.',
    usage:
      'Tomar 1 a 2 comprimidos até 3 vezes por dia após refeições.',
    inStock: true,
  },
  {
    id: 'metroprin-500mg',
    name: 'Metroprin Metronidazol 500',
    category: 'Medicamentos',
    image: '/assets/products/metroprin-500mg.jpg',
    imageAlt: 'Caixa e blister de Metroprin Metronidazole 500mg Tablets',
    dosageOrSize: 'Comprimidos orais • 500 mg',
    activeIngredient: 'Metronidazol 500 mg',
    description:
      'Antiprotozoário e antibacteriano oral eficaz no tratamento de amebíase, giardíase e infecções anaeróbicas.',
    usage:
      'Tomar às refeições segundo o esquema indicado pelo médico; evitar bebidas alcoólicas.',
    inStock: true,
  },
  {
    id: 'cetirizina-aurovitas-10mg',
    name: 'Cetirizina Aurovitas 10mg',
    category: 'Medicamentos',
    image: '/assets/products/cetirizina-aurovitas-10mg.jpg',
    imageAlt: 'Caixa verde de Cetirizina Aurovitas 10mg 20 comprimidos',
    dosageOrSize: 'Caixa com 20 comprimidos • 10 mg',
    activeIngredient: 'Dicloridrato de Cetirizina 10 mg',
    description:
      'Anti-histamínico genérico para alívio de sintomas alérgicos nasais, oculares e cutâneos.',
    usage:
      'Tomar 1 comprimido por dia à noite com um pouco de água.',
    inStock: true,
  },
  {
    id: 'maxilase-xarope',
    name: 'Maxilase Dor de Garganta',
    category: 'Medicamentos',
    image: '/assets/products/maxilase-xarope.jpg',
    imageAlt: 'Caixa e frasco de xarope Maxilase Dor de Garganta Sanofi',
    dosageOrSize: 'Frasco xarope • Alfa-amilase (uso oral)',
    activeIngredient: 'Alfa-amilase enzimática anti-edematosa',
    description:
      'Xarope com acção anti-inflamatória enzimática específica para aliviar inflamação, dor e edema da garganta.',
    usage:
      'Adultos: 1 colher de sopa 3 vezes ao dia. Crianças: dose ajustada conforme idade.',
    inStock: true,
  },
  {
    id: 'falcinol-3comp',
    name: 'Falcinol Antimalárico 3u',
    category: 'Medicamentos',
    image: '/assets/products/falcinol-3comp.jpg',
    imageAlt: 'Caixa de Falcinol Sulfadoxina 500mg + Pirimetamina 25mg 3 comprimidos',
    dosageOrSize: 'Blister 3 comprimidos • 500 mg + 25 mg',
    activeIngredient: 'Sulfadoxina 500 mg + Pirimetamina 25 mg',
    description:
      'Antimalárico oral utilizado no tratamento e profilaxia intermitente da malária sob indicação clínica.',
    usage:
      'Tomar os 3 comprimidos em toma única com bastante água após uma refeição, segundo orientação médica.',
    inStock: true,
  },
  {
    id: 'clopidogrel-75mg',
    name: 'Clopidogrel 75mg 28 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/clopidogrel-75mg.jpg',
    imageAlt: 'Caixa de Clopidogrel 75mg Film-coated Tablets 28 comprimidos',
    dosageOrSize: 'Caixa com 28 comprimidos • 75 mg',
    activeIngredient: 'Clopidogrel 75 mg',
    description:
      'Antiagregante plaquetário indicado para prevenção de eventos aterotrombóticos cardiovasculares e cerebrovasculares.',
    usage:
      'Tomar 1 comprimido por dia à mesma hora seguindo prescrição cardiológica.',
    inStock: true,
  },
  {
    id: 'fluoxetina-cinfa-20mg',
    name: 'Fluoxetina Cinfa 20mg',
    category: 'Medicamentos',
    image: '/assets/products/fluoxetina-cinfa-20mg.jpg',
    imageAlt: 'Caixa de Fluoxetina Cinfa 20mg 28 comprimidos dispersíveis',
    dosageOrSize: '28 comprimidos dispersíveis • 20 mg',
    activeIngredient: 'Cloridrato de Fluoxetina 20 mg',
    description:
      'Inibidor selectivo da recaptação da serotonina indicado no tratamento da depressão e perturbações de ansiedade.',
    usage:
      'Tomar inteiro ou disperso em água de manhã conforme indicação médica.',
    inStock: true,
  },
  {
    id: 'cefalexina-500mg-terbol',
    name: 'Cefalexina 500mg Terbol',
    category: 'Medicamentos',
    image: '/assets/products/cefalexina-500mg-terbol.jpg',
    imageAlt: 'Caixa verde de Cefalexina 500mg Terbol 100 comprimidos',
    dosageOrSize: 'Caixa com 100 comprimidos • 500 mg',
    activeIngredient: 'Cefalexina 500 mg',
    description:
      'Antibiótico oral para tratamento de infecções bacterianas respiratórias, cutâneas, urinárias e dentárias.',
    usage:
      'Adultos: 1 comprimido a cada 6 ou 8 horas durante o tempo prescrito.',
    inStock: true,
  },
  {
    id: 'microlax-adulto-6',
    name: 'Microlax Adulto 6 Bisnagas',
    category: 'Medicamentos',
    image: '/assets/products/microlax-adulto-6.jpg',
    imageAlt: 'Caixa de Microlax adulto com 6 bisnagas rectais de 5mL',
    dosageOrSize: '6 bisnagas rectais • 5 mL',
    activeIngredient: 'Citrato de Sódio + Laurilsulfoacetato de Sódio',
    description:
      'Microclister de acção rápida e local (5 a 20 minutos) para alívio pontual da obstipação intestinal.',
    usage:
      'Aplicar 1 bisnaga por via rectal quando necessário.',
    inStock: true,
  },
  {
    id: 'microlax-bebe-4',
    name: 'Microlax Bebé 4 Bisnagas',
    category: 'Bebé',
    image: '/assets/products/microlax-bebe-4.jpg',
    imageAlt: 'Caixa rosa de Microlax Bebé 4 bisnagas de 3mL',
    dosageOrSize: '4 bisnagas suaves • 3 mL (lactentes)',
    activeIngredient: 'Sorbitol + Citrato & Laurilsulfoacetato de Sódio',
    description:
      'Microclister com cânula delicada adaptado para lactentes e bebés para alívio rápido da prisão de ventre.',
    usage:
      'Aplicar suavemente seguindo as instruções da embalagem ou conselho pediátrico.',
    inStock: true,
  },
  {
    id: 'tramadol-100mg-dianedics',
    name: 'Tramadol 100mg Dianedics',
    category: 'Medicamentos',
    image: '/assets/products/tramadol-100mg-dianedics.jpg',
    imageAlt: 'Caixa e blister de Tramadol 100mg Tablets Dianedics',
    dosageOrSize: 'Caixa 10x10 comp. • 100 mg',
    activeIngredient: 'Cloridrato de Tramadol 100 mg',
    description:
      'Analgésico opioide de acção central indicado no tratamento de dores moderadas a intensas.',
    usage:
      'Uso exclusivamente sob receita médica respeitando os intervalos mínimos entre tomas.',
    inStock: true,
  },
  {
    id: 'ciprofloxacina-lazar-250',
    name: 'Ciprofloxacina Lazar 250mg',
    category: 'Medicamentos',
    image: '/assets/products/ciprofloxacina-lazar-250.jpg',
    imageAlt: 'Caixa amarela e branca de Ciprofloxacina Lazar 250mg 10 comp.',
    dosageOrSize: 'Caixa com 10 comprimidos • 250 mg',
    activeIngredient: 'Cloridrato de Ciprofloxacina 250 mg',
    description:
      'Antibiótico fluoroquinolona eficaz contra infecções urinárias não complicadas e infecções gastrointestinais.',
    usage:
      'Tomar 1 comprimido a cada 12 horas com água abundante.',
    inStock: true,
  },
  {
    id: 'piracetam-sorecicon',
    name: 'Piracetam 800mg Sorecicon',
    category: 'Medicamentos',
    image: '/assets/products/piracetam-sorecicon.jpg',
    imageAlt: 'Caixa e blisters de Piracetam Tablets Sorecicon',
    dosageOrSize: 'Comprimidos revestidos • Uso oral',
    activeIngredient: 'Piracetam',
    description:
      'Nootrópico indicado para apoio em alterações cognitivas, memória, vertigens de origem vascular e microcirculação.',
    usage:
      'Tomar dividido em 2 a 3 tomas diárias segundo prescrição clínica.',
    inStock: true,
  },
  {
    id: 'lisinopril-hctz-generis',
    name: 'Lisinopril + HCTZ Generis',
    category: 'Medicamentos',
    image: '/assets/products/lisinopril-hctz-generis.jpg',
    imageAlt: 'Caixa de Lisinopril + Hidroclorotiazida Generis 20+12,5mg 60 comp.',
    dosageOrSize: 'Caixa com 60 comprimidos • 20 mg + 12,5 mg',
    activeIngredient: 'Lisinopril 20 mg + Hidroclorotiazida 12,5 mg',
    description:
      'Associação anti-hipertensiva fixa (IECA + diurético) para controlo prolongado da tensão arterial.',
    usage:
      'Tomar 1 comprimido por dia pela manhã conforme prescrição médica.',
    inStock: true,
  },
  {
    id: 'proviron-25mg-bayer',
    name: 'Proviron 25mg Bayer',
    category: 'Medicamentos',
    image: '/assets/products/proviron-25mg-bayer.jpg',
    imageAlt: 'Caixa de Proviron 25mg Mesterolona Bayer 20 comprimidos',
    dosageOrSize: 'Caixa com 20 comprimidos • 25 mg',
    activeIngredient: 'Mesterolona 25 mg',
    description:
      'Androgénio oral indicado no tratamento de insuficiência androgénica masculina e fertilidade sob vigilância médica.',
    usage:
      'Medicamento sujeito a receita médica. Tomar conforme esquema clínico.',
    inStock: true,
  },
  {
    id: 'levofloxacina-500mg-comp',
    name: 'Levofloxacina 500mg Oral',
    category: 'Medicamentos',
    image: '/assets/products/levofloxacina-500mg-comp.jpg',
    imageAlt: 'Caixa de Levofloxacina 500mg 7 comprimidos revestidos',
    dosageOrSize: 'Caixa com 7 comprimidos • 500 mg',
    activeIngredient: 'Levofloxacina 500 mg',
    description:
      'Antibiótico oral de toma única diária para sinusite bacteriana aguda, pneumonia comunitária e infecções urinárias.',
    usage:
      'Tomar 1 comprimido por dia durante 7 dias ou conforme indicação médica.',
    inStock: true,
  },
  {
    id: 'depakine-xarope',
    name: 'Depakine 57,64mg/mL Xarope',
    category: 'Medicamentos',
    image: '/assets/products/depakine-xarope.jpg',
    imageAlt: 'Caixa, frasco e seringa de Depakine 57,64mg/mL xarope pediátrico',
    dosageOrSize: 'Frasco 150 mL + seringa doseadora',
    activeIngredient: 'Valproato de Sódio 57,64 mg/mL',
    description:
      'Solução oral antiepiléptica de fácil dosagem para o controlo de crises convulsivas em pediatria e adultos.',
    usage:
      'Medir exclusivamente com a seringa doseadora fornecida e tomar às refeições segundo o neurologista.',
    inStock: true,
  },
  {
    id: 'amitriptilina-25mg-30',
    name: 'Amitriptilina 25mg 30 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/amitriptilina-25mg-30.jpg',
    imageAlt: 'Caixa azul e blister amarelo de Amitriptilina 25mg 30 comprimidos',
    dosageOrSize: 'Caixa com 30 comprimidos • 25 mg',
    activeIngredient: 'Cloridrato de Amitriptilina 25 mg',
    description:
      'Medicamento indicado no tratamento da depressão, dor neuropática crónica e prevenção da enxaqueca.',
    usage:
      'Tomar de preferência ao deitar conforme posologia médica.',
    inStock: true,
  },
  {
    id: 'prometazina-teuto-25mg',
    name: 'Prometazina 25mg Teuto',
    category: 'Medicamentos',
    image: '/assets/products/prometazina-teuto-25mg.jpg',
    imageAlt: 'Caixa azul e amarela de Cloridrato de Prometazina 25mg Teuto 20 comp.',
    dosageOrSize: 'Caixa com 20 comprimidos • 25 mg',
    activeIngredient: 'Cloridrato de Prometazina 25 mg',
    description:
      'Anti-histamínico H1 com acção antialérgica intensa e prevenção de enjoo de movimento e vómitos.',
    usage:
      'Tomar 1 comprimido ao deitar ou conforme recomendação médica.',
    inStock: true,
  },
  {
    id: 'metronidazol-xarope-60ml',
    name: 'Metronidazol Susp. 60mL',
    category: 'Medicamentos',
    image: '/assets/products/metronidazol-xarope-60ml.jpg',
    imageAlt: 'Caixa e frasco de Metronidazol antiparasitário suspensão oral 60mL',
    dosageOrSize: 'Frasco 60 mL • 200 mg/5 mL',
    activeIngredient: 'Benzoato de Metronidazol',
    description:
      'Suspensão oral antiparasitária e antibacteriana pediátrica indicada no combate à giardíase e amebíase.',
    usage:
      'Agitar antes de cada toma e administrar segundo o peso da criança.',
    inStock: true,
  },
  {
    id: 'bactroless-amoxicilina-500',
    name: 'Bactroless Amoxicilina 500',
    category: 'Medicamentos',
    image: '/assets/products/bactroless-amoxicilina-500.jpg',
    imageAlt: 'Caixa de Bactroless Amoxicilina 500mg Medloeg 50 cápsulas',
    dosageOrSize: 'Caixa com 50 cápsulas • 500 mg',
    activeIngredient: 'Amoxicilina 500 mg',
    description:
      'Antibiótico penicilínico oral para infecções bacterianas respiratórias, odontológicas e das vias urinárias.',
    usage:
      'Tomar 1 cápsula a cada 8 horas completando todo o ciclo prescrito.',
    inStock: true,
  },
  {
    id: 'carplexil-pomada-basi',
    name: 'Carplexil Pomada Basi 30g',
    category: 'Medicamentos',
    image: '/assets/products/carplexil-pomada-basi.jpg',
    imageAlt: 'Caixa branca e vermelha de Carplexil pomada 30g Basi',
    dosageOrSize: 'Bisnaga 30 g • Uso cutâneo',
    activeIngredient: 'Hidrocortisona tópica suavizante',
    description:
      'Pomada calmante e anti-inflamatória para tratamento local de irritações, vermelhidão e eczemas cutâneos.',
    usage:
      'Aplicar camada fina na região afectada 1 a 2 vezes por dia.',
    inStock: true,
  },
  {
    id: 'carplexil-10-hidrocortisona',
    name: 'Carplexil 10 Hidrocortisona',
    category: 'Medicamentos',
    image: '/assets/products/carplexil-10-hidrocortisona.jpg',
    imageAlt: 'Caixa azul de Carplexil 10 creme 10mg/g hidrocortisona 30g',
    dosageOrSize: 'Bisnaga 30 g • 10 mg/g (1%)',
    activeIngredient: 'Hidrocortisona 10 mg/g',
    description:
      'Creme dermatológico suave para alívio rápido de dermatite de contacto, comichão alérgica e eritemas.',
    usage:
      'Aplicar em camada fina sobre a pele limpa 2 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'alprazolam-0-5mg-30',
    name: 'Alprazolam 0,5mg 30 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/alprazolam-0-5mg-30.jpg',
    imageAlt: 'Caixa e blister de Alprazolam 0,5mg 30 comprimidos',
    dosageOrSize: 'Caixa com 30 comprimidos • 0,5 mg',
    activeIngredient: 'Alprazolam 0,5 mg',
    description:
      'Ansiolítico de acção rápida indicado sob controlo médico para ansiedade aguda e distúrbios de pânico.',
    usage:
      'Medicamento sujeito a receita médica especial. Seguir estritamente a dose prescrita.',
    inStock: true,
  },
  {
    id: 'progesterona-100mg-15',
    name: 'Progesterona 100mg 15 Cáps.',
    category: 'Medicamentos',
    image: '/assets/products/progesterona-100mg-15.jpg',
    imageAlt: 'Caixa de Progesterona micronizada 100mg 15 cápsulas via oral/vaginal',
    dosageOrSize: '15 cápsulas moles • 100 mg (Oral/Vaginal)',
    activeIngredient: 'Progesterona Micronizada 100 mg',
    description:
      'Suplementação hormonal de progesterona natural indicada em insuficiência lútea, suporte gestacional e ginecologia.',
    usage:
      'Utilizar por via oral (ao deitar) ou vaginal conforme prescrição ginecológica.',
    inStock: true,
  },
  {
    id: 'ph-sabonete-intimo',
    name: 'PH 5.5 Sabonete Íntimo',
    category: 'Beleza',
    image: '/assets/products/ph-sabonete-intimo.jpg',
    imageAlt: 'Caixa e bisnaga de sabonete líquido higiene íntima pH 5.5',
    dosageOrSize: 'Bisnaga higiene íntima • pH equilibrado 5.5',
    activeIngredient: 'Ácido Láctico & Extratos suaves equilibradores',
    description:
      'Gel de higiene íntima diária que respeita a flora natural, confere frescura prolongada e previne irritações.',
    usage:
      'Aplicar pequena quantidade durante o banho e enxaguar abundantemente com água.',
    inStock: true,
  },
  {
    id: 'papaverina-ampolas-10',
    name: 'Papaverina Injectável 10 Amp.',
    category: 'Medicamentos',
    image: '/assets/products/papaverina-ampolas-10.jpg',
    imageAlt: 'Caixa verde com 10 ampolas de Cloridrato de Papaverina injectável',
    dosageOrSize: 'Caixa com 10 ampolas • Uso hospitalar',
    activeIngredient: 'Cloridrato de Papaverina',
    description:
      'Antiespasmódico vasodilatador injectável utilizado no tratamento de espasmos viscerais e vasculares.',
    usage:
      'Administração clínica exclusiva por profissional de saúde qualificado.',
    inStock: true,
  },
  {
    id: 'tadalafil-2-5mg-teva',
    name: 'Tadalafil 2,5mg Teva 28 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/tadalafil-2-5mg-teva.jpg',
    imageAlt: 'Caixa de Tadalafil 2,5mg Teva 28 comprimidos revestidos',
    dosageOrSize: 'Caixa com 28 comprimidos • 2,5 mg (uso diário)',
    activeIngredient: 'Tadalafil 2,5 mg',
    description:
      'Inibidor da PDE5 em dosagem diária contínua para melhoria da função eréctil e sintomas urinários masculinos.',
    usage:
      'Tomar 1 comprimido por dia aproximadamente à mesma hora.',
    inStock: true,
  },
  {
    id: 'concor-10-plus',
    name: 'Concor 10 Plus Merck',
    category: 'Medicamentos',
    image: '/assets/products/concor-10-plus.jpg',
    imageAlt: 'Caixa de Concor 10 Plus Bisoprolol 10mg + Hidroclorotiazida 25mg Merck',
    dosageOrSize: '100 comprimidos • 10 mg + 25 mg',
    activeIngredient: 'Fumarato de Bisoprolol 10 mg + Hidroclorotiazida 25 mg',
    description:
      'Associação betabloqueador selectivo e diurético para tratamento estável da hipertensão arterial moderada a grave.',
    usage:
      'Tomar 1 comprimido pela manhã antes ou com o pequeno-almoço.',
    inStock: true,
  },
  {
    id: 'kavlex-125-cefalexina',
    name: 'Kavlex 125 Cefalexina 60mL',
    category: 'Medicamentos',
    image: '/assets/products/kavlex-125-cefalexina.jpg',
    imageAlt: 'Caixa, frasco e pipeta de Kavlex 125 Cefalexina suspensão oral 60mL',
    dosageOrSize: 'Frasco 60 mL + seringa • 125 mg/5 mL',
    activeIngredient: 'Cefalexina 125 mg/5 mL',
    description:
      'Antibiótico pediátrico em suspensão oral de sabor agradável para tratamento de infecções bacterianas comuns na infância.',
    usage:
      'Reconstituir com água fervida até ao nível indicado e administrar segundo peso.',
    inStock: true,
  },
  {
    id: 'phexin-redisyp-125',
    name: 'Phexin Redisyp 125mg/5mL',
    category: 'Medicamentos',
    image: '/assets/products/phexin-redisyp-125.jpg',
    imageAlt: 'Caixa de Phexin Redisyp Cefalexina suspensão 125mg/5mL 60mL',
    dosageOrSize: 'Frasco 60 mL • 125 mg/5 mL (sabor laranja)',
    activeIngredient: 'Cefalexina 125 mg/5 mL',
    description:
      'Suspensão oral antibacteriana pediátrica pronta a reconstituir, indicada em faringites, otites e infecções cutâneas.',
    usage:
      'Agitar bem antes de cada utilização e conservar em local fresco.',
    inStock: true,
  },
  {
    id: 'solgar-omega-369',
    name: 'Solgar Omega 3-6-9 60 Soft.',
    category: 'Suplementos',
    image: '/assets/products/solgar-omega-369.jpg',
    imageAlt: 'Frasco de vidro âmbar Solgar Omega 3-6-9 60 cápsulas moles',
    dosageOrSize: 'Frasco 60 cápsulas moles',
    activeIngredient: 'Óleo de Peixe, Linhaça & Borragem (EPA/DHA/GLA)',
    description:
      'Suplemento premium equilibrado de ácidos gordos essenciais para saúde cardiovascular, cerebral, articular e da pele.',
    usage:
      'Tomar 1 a 3 cápsulas moles por dia, de preferência às refeições.',
    inStock: true,
  },
  {
    id: 'germol-sabonete-liquido',
    name: 'Germol Sabonete Antibact.',
    category: 'Beleza',
    image: '/assets/products/germol-sabonete-liquido.jpg',
    imageAlt: 'Frasco pump branco de sabonete líquido antibacteriano Germol',
    dosageOrSize: 'Frasco doseador • Higiene das mãos e corpo',
    activeIngredient: 'Agentes antissépticos suaves & glicerina hidratante',
    description:
      'Sabonete líquido antibacteriano que elimina bactérias eficazmente mantendo a pele macia e protegida para toda a família.',
    usage:
      'Aplicar nas mãos ou corpo molhados, esfregar durante 20 segundos e enxaguar.',
    inStock: true,
  },
  {
    id: 'momex-plus-creme',
    name: 'Momex-Plus Creme 15g',
    category: 'Beleza',
    image: '/assets/products/momex-plus-creme.jpg',
    imageAlt: 'Caixa e bisnaga verde Momex-Plus Hidroquinona + Tretinoína + Mometasona',
    dosageOrSize: 'Bisnaga 15 g • Uso tópico nocturno',
    activeIngredient: 'Hidroquinona + Tretinoína + Furoato de Mometasona',
    description:
      'Creme dermatológico despigmentante triplo indicado para redução de manchas escuras, melasma e hiperpigmentação facial.',
    usage:
      'Aplicar camada fina apenas à noite sobre as manchas; usar protector solar FPS 50+ durante o dia.',
    inStock: true,
  },
  {
    id: 'lidocaina-gel-4',
    name: 'Lidocaína Gel 4% 15g Chile',
    category: 'Medicamentos',
    image: '/assets/products/lidocaina-gel-4.jpg',
    imageAlt: 'Caixa azul de Lidocaína Cloridrato Gel 4% 15g Laboratório Chile',
    dosageOrSize: 'Bisnaga 15 g • 4%',
    activeIngredient: 'Cloridrato de Lidocaína 4%',
    description:
      'Gel anestésico local de acção rápida para procedimentos clínicos menores, sondagens e alívio de dor localizada.',
    usage:
      'Aplicar externamente na área a anestesiar segundo orientação clínica.',
    inStock: true,
  },
  {
    id: 'desloratadin-beta-5mg',
    name: 'Desloratadin Beta 5mg 20u',
    category: 'Medicamentos',
    image: '/assets/products/desloratadin-beta-5mg.jpg',
    imageAlt: 'Caixa azul de Desloratadin Beta 5mg Betapharm 20 comprimidos',
    dosageOrSize: 'Caixa com 20 comprimidos • 5 mg',
    activeIngredient: 'Desloratadina 5 mg',
    description:
      'Anti-histamínico oral não sedativo para alívio de rinite alérgica sazonal, congestão e urticária crónica.',
    usage:
      'Tomar 1 comprimido por dia com água.',
    inStock: true,
  },
  {
    id: 'desloratadina-pharmakern',
    name: 'Desloratadina Pharmakern 5mg',
    category: 'Medicamentos',
    image: '/assets/products/desloratadina-pharmakern.jpg',
    imageAlt: 'Caixa verde de Desloratadina Pharmakern 5mg 20 comprimidos',
    dosageOrSize: 'Caixa com 20 comprimidos • 5 mg',
    activeIngredient: 'Desloratadina 5 mg',
    description:
      'Controlo de 24 horas dos sintomas alérgicos respiratórios e cutâneos sem causar sonolência.',
    usage:
      'Adultos e crianças >= 12 anos: 1 comprimido por dia.',
    inStock: true,
  },
  {
    id: 'wasex-p-diclofenac',
    name: 'Wasex-P Diclofenac + Parac.',
    category: 'Medicamentos',
    image: '/assets/products/wasex-p-diclofenac.jpg',
    imageAlt: 'Caixa roxa e blister azul de Wasex-P Diclofenac + Paracetamol',
    dosageOrSize: 'Comprimidos revestidos • 50 mg + 500 mg',
    activeIngredient: 'Diclofenac Sódico 50 mg + Paracetamol 500 mg',
    description:
      'Associação analgésica e anti-inflamatória para dores musculares, articulares, dentárias e estados febris.',
    usage:
      'Tomar 1 comprimido após as refeições, até 2 a 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'diclofenac-paracetamol-500mg',
    name: 'Diclofenac 50 + Parac. 500mg',
    category: 'Medicamentos',
    image: '/assets/products/diclofenac-paracetamol-500mg.jpg',
    imageAlt: 'Caixa branca e blister de Diclofenac 50mg + Paracetamol 500mg',
    dosageOrSize: 'Comprimidos orais • 50 mg / 500 mg',
    activeIngredient: 'Diclofenac 50 mg + Paracetamol 500 mg',
    description:
      'Alívio eficaz da dor aguda moderada a intensa e redução de processos inflamatórios e febre.',
    usage:
      'Tomar 1 comprimido com água após alimentação, conforme indicação médica.',
    inStock: true,
  },
  {
    id: 'diclofenac-medreich-50mg',
    name: 'Diclofenac Sódico 50mg Medreich',
    category: 'Medicamentos',
    image: '/assets/products/diclofenac-medreich-50mg.jpg',
    imageAlt: 'Caixa azul e branca Medreich Diclofenac Sodium 50mg 84 comprimidos',
    dosageOrSize: 'Caixa com 84 comprimidos gastrorresistentes • 50 mg',
    activeIngredient: 'Diclofenac Sódico 50 mg',
    description:
      'Anti-inflamatório não esteróide em comprimidos gastrorresistentes que protegem a mucosa gástrica.',
    usage:
      'Engolir inteiro com água, sem mastigar, às refeições.',
    inStock: true,
  },
  {
    id: 'amoxicilina-clav-sandoz-iv',
    name: 'Amoxicilina/Clav. Sandoz IV',
    category: 'Medicamentos',
    image: '/assets/products/amoxicilina-clav-sandoz-iv.jpg',
    imageAlt: 'Caixa de Amoxicilina/Ácido Clavulânico Sandoz 500mg/50mg IV',
    dosageOrSize: 'Frasco injectável I.V. • 500 mg / 50 mg (10 mL)',
    activeIngredient: 'Amoxicilina 500 mg + Ácido Clavulânico 50 mg',
    description:
      'Antibiótico injectável de largo espectro para uso hospitalar e tratamento de infecções bacterianas.',
    usage:
      'Administração exclusivamente intravenosa por profissional de saúde.',
    inStock: true,
  },
  {
    id: 'curam-500mg-sandoz',
    name: 'Curam 500mg Sandoz 14 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/curam-500mg-sandoz.jpg',
    imageAlt: 'Caixa de Curam 500mg Sandoz 14 comprimidos',
    dosageOrSize: 'Caixa com 14 comprimidos • 500 mg + 125 mg',
    activeIngredient: 'Amoxicilina 500 mg + Ácido Clavulânico 125 mg',
    description:
      'Antibiótico oral de referência para infecções respiratórias, urinárias, otites e infecções cutâneas.',
    usage:
      'Tomar 1 comprimido no início da refeição, de 8 em 8 ou 12 em 12 horas.',
    inStock: true,
  },
  {
    id: 'waser-p-medreich',
    name: 'Waser P Diclofenac + Parac.',
    category: 'Medicamentos',
    image: '/assets/products/waser-p-medreich.jpg',
    imageAlt: 'Caixa amarela e azul Waser P Medreich 10x10 comprimidos',
    dosageOrSize: 'Caixa 10x10 comprimidos • 500 mg / 50 mg',
    activeIngredient: 'Paracetamol 500 mg + Diclofenac Sódico 50 mg',
    description:
      'Embalagem económica com 100 comprimidos de acção analgésica, antipirética e anti-inflamatória.',
    usage:
      'Adultos: 1 comprimido 2 a 3 vezes ao dia após as refeições.',
    inStock: true,
  },
  {
    id: 'amoxicilina-sandoz-500mg',
    name: 'Amoxicilina Sandoz 500mg',
    category: 'Medicamentos',
    image: '/assets/products/amoxicilina-sandoz-500mg.jpg',
    imageAlt: 'Caixa verde e branca de Amoxicilina Sandoz 500mg 10 cápsulas',
    dosageOrSize: 'Caixa com 10 cápsulas • 500 mg',
    activeIngredient: 'Amoxicilina 500 mg',
    description:
      'Antibiótico penicilínico oral indicado para infecções bacterianas respiratórias, urinárias e dentárias.',
    usage:
      'Tomar 1 cápsula de 8 em 8 horas durante o ciclo prescrito.',
    inStock: true,
  },
  {
    id: 'ben-u-ron-500mg-comp',
    name: 'Ben-u-ron 500mg Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/ben-u-ron-500mg-comp.jpg',
    imageAlt: 'Caixa azul de Ben-u-ron Paracetamol 500mg comprimidos bene',
    dosageOrSize: 'Comprimidos orais • 500 mg',
    activeIngredient: 'Paracetamol 500 mg',
    description:
      'Analgésico e antipirético clássico para redução rápida da febre e alívio de dores ligeiras a moderadas.',
    usage:
      'Adultos e crianças >= 12 anos: 1 a 2 comprimidos até 3 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'diclofenac-potassium-strava',
    name: 'Diclofenac Potássico Strava',
    category: 'Medicamentos',
    image: '/assets/products/diclofenac-potassium-strava.jpg',
    imageAlt: 'Caixa amarela e vermelha Strava Diclofenac Potassium 50mg',
    dosageOrSize: 'Comprimidos revestidos • 50 mg',
    activeIngredient: 'Diclofenac Potássico 50 mg',
    description:
      'Fórmula de acção rápida indicada para dores articulares, lombalgias, entorses e cólicas.',
    usage:
      'Tomar 1 comprimido com água após as refeições.',
    inStock: true,
  },
  {
    id: 'metrogyl-250-lvl',
    name: 'Metrogyl 250mg 120 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/metrogyl-250-lvl.jpg',
    imageAlt: 'Caixa de Metrogyl 250mg Metronidazol mastigável uso veterinário',
    dosageOrSize: 'Caixa com 120 comprimidos • 250 mg (Uso Veterinário)',
    activeIngredient: 'Metronidazol 250 mg',
    description:
      'Antimicrobiano e antiprotozoário mastigável de uso veterinário para tratamento de infecções gastrointestinais.',
    usage:
      'Administrar conforme o peso do animal e prescrição médico-veterinária.',
    inStock: true,
  },
  {
    id: 'clodoprin-75mg-60',
    name: 'Clodoprin 75mg 60 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/clodoprin-75mg-60.jpg',
    imageAlt: 'Caixa branca e vermelha de Clodoprin Clopidogrel 75mg 60 comprimidos',
    dosageOrSize: 'Caixa com 60 comprimidos • 75 mg',
    activeIngredient: 'Clopidogrel 75 mg',
    description:
      'Antiagregante plaquetário indicado na prevenção cardiovascular de eventos aterotrombóticos.',
    usage:
      'Tomar 1 comprimido por dia à mesma hora.',
    inStock: true,
  },
  {
    id: 'metrogyl-suspensao',
    name: 'Metrogyl Suspensão Oral',
    category: 'Medicamentos',
    image: '/assets/products/metrogyl-suspensao.jpg',
    imageAlt: 'Caixa verde de Metrogyl Metronidazol suspensão oral',
    dosageOrSize: 'Frasco suspensão oral • Via oral',
    activeIngredient: 'Benzoato de Metronidazol',
    description:
      'Suspensão oral antiparasitária e antibacteriana indicada em infecções por protozoários e bactérias anaeróbias.',
    usage:
      'Agitar bem antes de usar e medir a dose com precisão.',
    inStock: true,
  },
  {
    id: 'metronidazol-250mg-nq',
    name: 'Metronidazol 250mg Neo Química',
    category: 'Medicamentos',
    image: '/assets/products/metronidazol-250mg-nq.jpg',
    imageAlt: 'Caixa amarela Neo Química Metronidazol 250mg 20 comprimidos',
    dosageOrSize: 'Caixa com 20 comprimidos • 250 mg',
    activeIngredient: 'Metronidazol 250 mg',
    description:
      'Medicamento genérico de uso adulto para o tratamento de amebíase, giardíase, tricomoníase e infecções anaeróbias.',
    usage:
      'Tomar conforme posologia médica durante todo o tratamento.',
    inStock: true,
  },
  {
    id: 'shalcip-500-shalina',
    name: 'Shalcip 500mg Shalina',
    category: 'Medicamentos',
    image: '/assets/products/shalcip-500-shalina.jpg',
    imageAlt: 'Caixa azul de Shalcip 500mg Ciprofloxacina Shalina 10 comprimidos',
    dosageOrSize: 'Caixa com 10 comprimidos • 500 mg',
    activeIngredient: 'Cloridrato de Ciprofloxacina 500 mg',
    description:
      'Antibiótico fluoroquinolona para infecções urinárias, gastrointestinais e respiratórias.',
    usage:
      'Tomar 1 comprimido de 12 em 12 horas com bastante água.',
    inStock: true,
  },
  {
    id: 'ciprofloxacina-if-750',
    name: 'Ciprofloxacina 750mg IF',
    category: 'Medicamentos',
    image: '/assets/products/ciprofloxacina-if-750.jpg',
    imageAlt: 'Caixa de Ciprofloxacina 750mg IF 100 capletas recubiertas',
    dosageOrSize: 'Caixa hospitalar com 100 capletas • 750 mg',
    activeIngredient: 'Ciprofloxacina 750 mg',
    description:
      'Concentração elevada para infecções bacterianas moderadas a graves que exijam dose de 750 mg.',
    usage:
      'Tomar 1 capleta a cada 12 horas sob supervisão clínica.',
    inStock: true,
  },
  {
    id: 'cipro-750-bayer',
    name: 'Cipro 750mg Bayer',
    category: 'Medicamentos',
    image: '/assets/products/cipro-750-bayer.jpg',
    imageAlt: 'Caixa de Cipro 750mg Ciprofloxacino Bayer',
    dosageOrSize: 'Comprimidos revestidos • 750 mg',
    activeIngredient: 'Cloridrato de Ciprofloxacina 750 mg',
    description:
      'Antibacteriano original Bayer de largo espectro com elevada biodisponibilidade oral.',
    usage:
      'Seguir rigorosamente a duração do tratamento indicada pelo médico.',
    inStock: true,
  },
  {
    id: 'alpha-beta-next-225',
    name: 'Alpha-Beta Next 225mg/3mL',
    category: 'Medicamentos',
    image: '/assets/products/alpha-beta-next-225.jpg',
    imageAlt: 'Caixa de Alpha-Beta Next Injectável Arteether 225mg/3mL',
    dosageOrSize: 'Ampolas injectáveis I.M. • 225 mg / 3 mL',
    activeIngredient: 'Alfa-Beta Arteeter 225 mg / 3 mL',
    description:
      'Antimalárico injectável indicado para o tratamento rápido da malária grave ou resistente.',
    usage:
      'Administração exclusivamente intramuscular por profissional de saúde.',
    inStock: true,
  },
  {
    id: 'tricef-250-ilko',
    name: 'Tricef 250mg/5mL Ilko',
    category: 'Medicamentos',
    image: '/assets/products/tricef-250-ilko.jpg',
    imageAlt: 'Caixa e frasco de Tricef 250mg/5mL Ilko suspensão oral 100mL',
    dosageOrSize: 'Frasco 100 mL • 250 mg / 5 mL',
    activeIngredient: 'Cefuroxima / Cefalosporina oral',
    description:
      'Suspensão oral antibiótica de amplo espectro indicada em infecções respiratórias e otorrinolaringológicas.',
    usage:
      'Reconstituir com água até à marca e agitar antes de cada toma.',
    inStock: true,
  },
  {
    id: 'promethazine-25mg-easymeds',
    name: 'Prometazina 25mg EasyMeds',
    category: 'Medicamentos',
    image: '/assets/products/promethazine-25mg-easymeds.jpg',
    imageAlt: 'Caixa roxa de Promethazine Hydrochloride 25mg EasyMeds 56 comp.',
    dosageOrSize: 'Caixa com 56 comprimidos • 25 mg',
    activeIngredient: 'Cloridrato de Prometazina 25 mg',
    description:
      'Anti-histamínico indicado para reacções alérgicas, prurido, enjoos de viagem e insónia ocasional.',
    usage:
      'Tomar conforme indicação clínica, preferencialmente à noite.',
    inStock: true,
  },
  {
    id: 'ciprofloxacino-iv-pisa',
    name: 'Ciprofloxacino IV 200mg/100mL',
    category: 'Medicamentos',
    image: '/assets/products/ciprofloxacino-iv-pisa.jpg',
    imageAlt: 'Caixa de Ciprofloxacino 200mg/100ml solução injectável PISA',
    dosageOrSize: 'Frasco perfusão I.V. • 200 mg / 100 mL',
    activeIngredient: 'Ciprofloxacina 200 mg',
    description:
      'Solução estéril para perfusão intravenosa em contexto clínico e hospitalar.',
    usage:
      'Administrar por perfusão intravenosa lenta sob controlo médico.',
    inStock: true,
  },
  {
    id: 'biafine-emulsao',
    name: 'Biafine Emulsão Cutânea',
    category: 'Beleza',
    image: '/assets/products/biafine-emulsao.jpg',
    imageAlt: 'Caixa branca e verde de Biafine emulsão cutânea',
    dosageOrSize: 'Emulsão tópica • Uso cutâneo',
    activeIngredient: 'Trolamina 0,67 g / 100 g',
    description:
      'Emulsão protectora e calmante de referência para queimaduras superficiais, eritema solar e feridas cutâneas.',
    usage:
      'Aplicar em camada espessa sobre a zona afectada, renovando sempre que absorvida.',
    inStock: true,
  },
  {
    id: 'amidol-comprimidos',
    name: 'Amidol Analgésico Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/amidol-comprimidos.jpg',
    imageAlt: 'Caixa amarela de Amidol comprimidos para dor e febre',
    dosageOrSize: 'Caixa dispensadora • Uso adulto',
    activeIngredient: 'Analgésico / Antipirético',
    description:
      'Indicado para o alívio rápido de cefaleias, dores musculares, dores lombares e febre.',
    usage:
      'Tomar com água após as refeições, respeitando o intervalo mínimo.',
    inStock: true,
  },
  {
    id: 'amidol-pediatrico-150ml',
    name: 'Amidol Febre Pediátrico 150mL',
    category: 'Medicamentos',
    image: '/assets/products/amidol-pediatrico-150ml.jpg',
    imageAlt: 'Caixa amarela de Amidol solução oral pediátrica 150mL',
    dosageOrSize: 'Frasco 150 mL • Solução oral pediátrica',
    activeIngredient: 'Paracetamol pediátrico',
    description:
      'Solução oral formulada especialmente para baixar a febre e aliviar dores ligeiras em crianças.',
    usage:
      'Dosear de acordo com o peso da criança utilizando o copo-medida.',
    inStock: true,
  },
  {
    id: 'uriage-bariesun-fps50',
    name: 'Uriage Bariésun Creme FPS 50+',
    category: 'Beleza',
    image: '/assets/products/uriage-bariesun-fps50.jpg',
    imageAlt: 'Bisnaga laranja Uriage Bariésun Creme Protector Solar FPS 50+',
    dosageOrSize: 'Bisnaga 50 mL • Muito alta protecção UVA/UVB',
    activeIngredient: 'Complexo filtrante UVA-UVB & Água Termal Uriage',
    description:
      'Protector solar facial de elevada tolerância que previne o fotoenvelhecimento e protege a pele sensível.',
    usage:
      'Aplicar generosamente antes da exposição solar e reaplicar a cada 2 horas.',
    inStock: true,
  },
  {
    id: 'gyno-pevaryl-150mg-ovulos',
    name: 'Gyno-Pevaryl 150mg 3 Óvulos',
    category: 'Medicamentos',
    image: '/assets/products/gyno-pevaryl-150mg-ovulos.jpg',
    imageAlt: 'Caixa azul de Gyno-Pevaryl 150mg 3 óvulos vaginais Karo Pharma',
    dosageOrSize: 'Caixa com 3 óvulos vaginais • 150 mg',
    activeIngredient: 'Nitrato de Econazol 150 mg',
    description:
      'Tratamento antifúngico de 3 dias para infecções vaginais causadas por leveduras.',
    usage:
      'Introduzir 1 óvulo profundamente na vagina ao deitar durante 3 noites seguidas.',
    inStock: true,
  },
  {
    id: 'tothema-20-ampolas',
    name: "Tot'héma Ferro 20 Ampolas",
    category: 'Suplementos',
    image: '/assets/products/tothema-20-ampolas.jpg',
    imageAlt: "Caixa vermelha e ampola bebível Tot'héma Ferro Manganês Cobre",
    dosageOrSize: '20 ampolas bebibéis de 10 mL • Via oral',
    activeIngredient: 'Gluconato Ferroso 50 mg + Manganês + Cobre',
    description:
      'Suplemento antianémico bebível com ferro, manganês e cobre para reposição rápida em casos de carência férrica.',
    usage:
      'Diluir 1 a 2 ampolas por dia em água ou sumo antes das refeições.',
    inStock: true,
  },
  {
    id: 'tricef-20-bial',
    name: 'Tricef 20mg/mL Suspensão Bial',
    category: 'Medicamentos',
    image: '/assets/products/tricef-20-bial.jpg',
    imageAlt: 'Caixa branca de Tricef 20mg/mL pó para suspensão oral Bial',
    dosageOrSize: 'Pó para suspensão oral • 20 mg / mL',
    activeIngredient: 'Cefixima 20 mg / mL',
    description:
      'Antibiótico cefalosporínico pediátrico Bial para otites, amigdalites, bronquites e infecções urinárias.',
    usage:
      'Reconstituir segundo instruções da bula e administrar 1 a 2 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'fluoresceina-1-allergan',
    name: 'Fluoresceína 1% Colírio 3mL',
    category: 'Medicamentos',
    image: '/assets/products/fluoresceina-1-allergan.jpg',
    imageAlt: 'Caixa de Fluoresceína sódica 1% Allergan solução oftálmica 3mL',
    dosageOrSize: 'Frasco oftálmico estéril • 3 mL (1%)',
    activeIngredient: 'Fluoresceína Sódica 1%',
    description:
      'Solução oftálmica diagnóstica Allergan utilizada para avaliação da córnea e adaptação de lentes.',
    usage:
      'Uso exclusivamente oftálmico diagnóstico por profissional de saúde.',
    inStock: true,
  },
  {
    id: 'dorzolol-pf-colirio',
    name: 'Dorzolol PF Colírio 5mL',
    category: 'Medicamentos',
    image: '/assets/products/dorzolol-pf-colirio.jpg',
    imageAlt: 'Caixa e frasco de Dorzolol PF Dorzolamida + Timolol sem conservantes',
    dosageOrSize: 'Frasco multidose sem conservantes • 5 mL',
    activeIngredient: 'Dorzolamida 20 mg/mL + Timolol 5 mg/mL',
    description:
      'Colírio sem conservantes indicado para redução da pressão intraocular elevada no glaucoma de ângulo aberto.',
    usage:
      'Instilar 1 gota no olho afectado 2 vezes por dia, conforme prescrição.',
    inStock: true,
  },
  {
    id: 'iburon-400mg-comp',
    name: 'Ib-u-ron 400mg Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/iburon-400mg-comp.jpg',
    imageAlt: 'Caixa laranja e branca de Ib-u-ron 400mg comprimidos bene',
    dosageOrSize: 'Caixa com 20 comprimidos • 400 mg',
    activeIngredient: 'Ibuprofeno 400 mg',
    description:
      'Analgésico, anti-inflamatório e antipirético eficaz contra dores de cabeça, musculares, dentárias e febre.',
    usage:
      'Tomar 1 comprimido após as refeições, até 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'iburon-gel-mentol',
    name: 'Ib-u-ron Gel Mentol',
    category: 'Medicamentos',
    image: '/assets/products/iburon-gel-mentol.jpg',
    imageAlt: 'Caixa laranja e azul de Ib-u-ron Gel Mentol bene',
    dosageOrSize: 'Bisnaga de gel tópico • Com mentol refrescante',
    activeIngredient: 'Ibuprofeno 50 mg/g + Mentol',
    description:
      'Gel anti-inflamatório com efeito refrescante imediato para alívio localizado de entorses, tendinites e dores lombares.',
    usage:
      'Aplicar uma fina camada sobre a zona dolorosa com ligeira massagem.',
    inStock: true,
  },
  {
    id: 'brufen-600-abbott',
    name: 'Brufen 600mg Abbott',
    category: 'Medicamentos',
    image: '/assets/products/brufen-600-abbott.jpg',
    imageAlt: 'Caixa rosa e branca de Brufen 600mg Abbott',
    dosageOrSize: 'Comprimidos revestidos • 600 mg',
    activeIngredient: 'Ibuprofeno 600 mg',
    description:
      'Anti-inflamatório não esteróide de dosagem forte para dores agudas, pós-operatórias e reumatológicas.',
    usage:
      'Tomar 1 comprimido 2 a 3 vezes por dia durante ou após as refeições.',
    inStock: true,
  },
  {
    id: 'brufen-liq-400mg',
    name: "Brufen'Liq 400mg 20 Saquetas",
    category: 'Medicamentos',
    image: '/assets/products/brufen-liq-400mg.jpg',
    imageAlt: "Caixa azul e branca de Brufen'Liq 400mg 20 saquetas Mylan",
    dosageOrSize: 'Caixa com 20 saquetas líquidas • 400 mg',
    activeIngredient: 'Ibuprofeno 400 mg (Suspensão oral)',
    description:
      'Suspensão oral pronta a beber em saquetas individuais para alívio rápido da dor e febre sem necessidade de água.',
    usage:
      'Massajar a saqueta antes de abrir e ingerir directamente 1 saqueta até 3 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'brufen-400-abbott',
    name: 'Brufen 400mg Abbott',
    category: 'Medicamentos',
    image: '/assets/products/brufen-400-abbott.jpg',
    imageAlt: 'Caixa verde e branca de Brufen 400mg Abbott',
    dosageOrSize: 'Comprimidos revestidos • 400 mg',
    activeIngredient: 'Ibuprofeno 400 mg',
    description:
      'Fórmula clássica Brufen para dor ligeira a moderada, inflamação articular, dismenorreia e febre.',
    usage:
      'Tomar 1 comprimido de 8 em 8 horas após as refeições.',
    inStock: true,
  },
  {
    id: 'ibuprofen-sandoz-400-30',
    name: 'Ibuprofeno Sandoz 400mg 30u',
    category: 'Medicamentos',
    image: '/assets/products/ibuprofen-sandoz-400-30.jpg',
    imageAlt: 'Caixa bege e verde de Ibuprofen Sandoz 400mg 30 comprimidos',
    dosageOrSize: 'Caixa com 30 comprimidos • 400 mg',
    activeIngredient: 'Ibuprofeno 400 mg',
    description:
      'Anti-inflamatório e analgésico genérico Sandoz para dores musculares, febre e processos reumáticos.',
    usage:
      'Tomar 1 comprimido com água após alimentação, conforme necessidade.',
    inStock: true,
  },
  {
    id: 'ibuprofen-sandoz-400-100',
    name: 'Ibuprofeno Sandoz 400mg 100u',
    category: 'Medicamentos',
    image: '/assets/products/ibuprofen-sandoz-400-100.jpg',
    imageAlt: 'Caixa vermelha e branca de Ibuprofen Sandoz 400mg 100 comprimidos',
    dosageOrSize: 'Caixa familiar com 100 comprimidos • 400 mg',
    activeIngredient: 'Ibuprofeno 400 mg',
    description:
      'Embalagem grande com 100 comprimidos revestidos de ibuprofeno 400 mg de elevada tolerância.',
    usage:
      'Não exceder 1.200 mg a 2.400 mg por dia conforme indicação clínica.',
    inStock: true,
  },
  {
    id: 'treforce-plus-100',
    name: 'Treforce Plus Sildenafil 100mg',
    category: 'Medicamentos',
    image: '/assets/products/treforce-plus-100.jpg',
    imageAlt: 'Caixa preta e dourada Treforce Plus Sildenafil 100mg',
    dosageOrSize: 'Caixa com 4 comprimidos • 100 mg',
    activeIngredient: 'Citrato de Sildenafil 100 mg',
    description:
      'Indicado para o tratamento da disfunção eréctil masculina, actuando mediante estimulação sexual.',
    usage:
      'Tomar 1 comprimido cerca de 30 a 60 minutos antes da actividade sexual.',
    inStock: true,
  },
  {
    id: 'ronagra-oral-jelly',
    name: 'Ronagra Oral Jelly 100mg',
    category: 'Medicamentos',
    image: '/assets/products/ronagra-oral-jelly.jpg',
    imageAlt: 'Caixa branca Ronagra Oral Jelly Sildenafil 100mg 7 sabores',
    dosageOrSize: 'Caixa com 7 saquetas gel oral • 100 mg (7 sabores)',
    activeIngredient: 'Citrato de Sildenafil 100 mg',
    description:
      'Gel oral de rápida absorção em saquetas individuais aromatizadas para tratamento da disfunção eréctil.',
    usage:
      'Ingerir o conteúdo de 1 saqueta 20 a 30 minutos antes da relação.',
    inStock: true,
  },
  {
    id: 'fortice-ii-eurofarma',
    name: 'Fortice II Colágeno Eurofarma',
    category: 'Suplementos',
    image: '/assets/products/fortice-ii-eurofarma.jpg',
    imageAlt: 'Caixa azul de Fortice II Eurofarma Colágeno Tipo II',
    dosageOrSize: 'Caixa com 30 comprimidos • Colágeno Tipo II + Ácido Hialurónico',
    activeIngredient: 'Colágeno Tipo II não desnaturado + Ácido Hialurónico + Glucosamina',
    description:
      'Suplemento articular completo Eurofarma que auxilia na manutenção da função e flexibilidade das articulações.',
    usage:
      'Tomar 1 comprimido ao dia com água.',
    inStock: true,
  },
  {
    id: 'vegaronak-100',
    name: 'Vegaronak Sildenafil 100mg',
    category: 'Medicamentos',
    image: '/assets/products/vegaronak-100.jpg',
    imageAlt: 'Caixa preta Vegaronak 100 Comprimidos de Sildenafil 100mg',
    dosageOrSize: 'Caixa com 4 comprimidos • 100 mg',
    activeIngredient: 'Citrato de Sildenafil 100 mg',
    description:
      'Vasodilatador oral indicado para homens adultos com disfunção eréctil.',
    usage:
      'Uso exclusivamente sob orientação médica, no máximo 1 vez ao dia.',
    inStock: true,
  },
  {
    id: 'simba-kof-xarope',
    name: 'Simba Kof Xarope Mel 100mL',
    category: 'Medicamentos',
    image: '/assets/products/simba-kof-xarope.jpg',
    imageAlt: 'Caixa roxa Simba Kof xarope expectorante à base de plantas e mel 100mL',
    dosageOrSize: 'Frasco 100 mL • Com mel e plantas medicinais',
    activeIngredient: 'Extratos vegetais expectorantes & Mel natural',
    description:
      'Xarope fitoterápico suavizante indicado para tosse produtiva, irritação da garganta e congestão brônquica.',
    usage:
      'Agitar antes de usar; tomar 5 mL a 10 mL até 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'cevite-vitamina-c-500',
    name: 'Cevite Vitamina C 500mg',
    category: 'Suplementos',
    image: '/assets/products/cevite-vitamina-c-500.jpg',
    imageAlt: 'Caixa laranja e verde Cevite Vitamina C 500mg comprimidos mastigáveis',
    dosageOrSize: 'Comprimidos mastigáveis • 500 mg (Sabor Laranja)',
    activeIngredient: 'Ácido Ascórbico (Vitamina C) 500 mg',
    description:
      'Suplemento mastigável de Vitamina C para reforço das defesas imunitárias e protecção antioxidante diária.',
    usage:
      'Mastigar 1 comprimido ao dia após uma refeição.',
    inStock: true,
  },
  {
    id: 'kifaru-100-shalina',
    name: 'Kifaru 100mg Sildenafil',
    category: 'Medicamentos',
    image: '/assets/products/kifaru-100-shalina.jpg',
    imageAlt: 'Caixa prateada e preta de Kifaru 100 Sildenafil Shalina',
    dosageOrSize: 'Caixa com 4 comprimidos • 100 mg',
    activeIngredient: 'Citrato de Sildenafil 100 mg',
    description:
      'Comprimidos de sildenafil Shalina para melhoria da resposta eréctil em homens adultos.',
    usage:
      'Tomar 1 comprimido antes da actividade sexual, sem exceder 1 toma diária.',
    inStock: true,
  },
  {
    id: 'ben-u-ron-xarope-150ml',
    name: 'Ben-u-ron 40mg/mL Xarope',
    category: 'Medicamentos',
    image: '/assets/products/ben-u-ron-xarope-150ml.jpg',
    imageAlt: 'Caixa azul e branca de Ben-u-ron 40mg/mL xarope 150mL bene',
    dosageOrSize: 'Frasco 150 mL • 40 mg / mL',
    activeIngredient: 'Paracetamol 40 mg / mL',
    description:
      'Xarope analgésico e antipirético pediátrico bene para febre e dores ligeiras a moderadas em crianças.',
    usage:
      'Administrar de 6 em 6 ou 8 em 8 horas de acordo com o peso da criança.',
    inStock: true,
  },
  {
    id: 'supofen-40mg-basi',
    name: 'Supofen 40mg/mL Xarope Basi',
    category: 'Medicamentos',
    image: '/assets/products/supofen-40mg-basi.jpg',
    imageAlt: 'Caixa azul e branca de Supofen 40mg/mL xarope Basi',
    dosageOrSize: 'Frasco xarope • 40 mg / mL',
    activeIngredient: 'Ibuprofeno 40 mg / mL',
    description:
      'Suspensão oral concentrada Basi indicada no alívio da febre e inflamação em idade pediátrica.',
    usage:
      'Agitar vigorosamente antes de medir a dose com a seringa oral.',
    inStock: true,
  },
  {
    id: 'parol-suspensao-100ml',
    name: 'Parol Suspensão 250mg/5mL',
    category: 'Medicamentos',
    image: '/assets/products/parol-suspensao-100ml.jpg',
    imageAlt: 'Caixa amarela e frasco de Parol suspensão sabor morango 100mL',
    dosageOrSize: 'Frasco 100 mL • 250 mg / 5 mL (Sabor Morango)',
    activeIngredient: 'Paracetamol 250 mg / 5 mL',
    description:
      'Suspensão oral pediátrica agradável ao paladar para redução rápida da febre e dor infantil.',
    usage:
      'Agitar antes de cada utilização e administrar segundo o peso corporal.',
    inStock: true,
  },
  {
    id: 'diclogesic-50-20',
    name: 'Diclogesic 50mg 20 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/diclogesic-50-20.jpg',
    imageAlt: 'Caixa vermelha e dourada de Diclogesic 50mg 20 comprimidos',
    dosageOrSize: 'Caixa com 20 comprimidos entéricos • 50 mg',
    activeIngredient: 'Diclofenac Sódico 50 mg',
    description:
      'Comprimidos com revestimento entérico para dores articulares, inflamações agudas e pós-traumatismo.',
    usage:
      'Engolir inteiro após as refeições, 2 a 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'flusidon-xarope-200ml',
    name: 'Flusidon Bromexina 200mL',
    category: 'Medicamentos',
    image: '/assets/products/flusidon-xarope-200ml.jpg',
    imageAlt: 'Caixa branca de Flusidon 0,8mg/mL xarope de bromexina 200mL',
    dosageOrSize: 'Frasco 200 mL • 0,8 mg / mL (Sem açúcar)',
    activeIngredient: 'Cloridrato de Bromexina 0,8 mg / mL',
    description:
      'Mucolítico e fluidificante das secreções brônquicas sem açúcar, indicado na tosse com expectoração.',
    usage:
      'Crianças e adultos: tomar a dose indicada 3 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'coflix-xarope-holistica',
    name: 'Coflix Xarope Expectorante',
    category: 'Medicamentos',
    image: '/assets/products/coflix-xarope-holistica.jpg',
    imageAlt: 'Caixa e frasco roxo de Coflix xarope expectorante Holistica',
    dosageOrSize: 'Frasco 100 mL • Sem álcool nem açúcar',
    activeIngredient: 'Extratos vegetais expectorantes',
    description:
      'Xarope natural suave formulado para aliviar a tosse e fluidificar o muco sem provocar sonolência.',
    usage:
      'Tomar 5 mL a 10 mL 2 a 3 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'fluditec-20mg-125ml',
    name: 'Fluditec 20mg/mL 125mL',
    category: 'Medicamentos',
    image: '/assets/products/fluditec-20mg-125ml.jpg',
    imageAlt: 'Caixa e frasco de xarope amarelo Fluditec 20mg/mL 125mL',
    dosageOrSize: 'Frasco 125 mL • 20 mg / mL (Uso Pediátrico)',
    activeIngredient: 'Carbocisteína 20 mg / mL',
    description:
      'Mucolítico pediátrico Innotech que reduz a viscosidade das secreções respiratórias e facilita a respiração.',
    usage:
      'Administrar de acordo com a idade da criança utilizando o copo-doseador.',
    inStock: true,
  },
  {
    id: 'floxapen-500mg-32',
    name: 'Floxapen 500mg 32 Cáps.',
    category: 'Medicamentos',
    image: '/assets/products/floxapen-500mg-32.jpg',
    imageAlt: 'Caixa azul e branca de Floxapen 500mg 32 cápsulas',
    dosageOrSize: 'Caixa com 32 cápsulas • 500 mg',
    activeIngredient: 'Flucloxacilina 500 mg',
    description:
      'Antibiótico penicilínico resistente às beta-lactamases indicado em infecções da pele, tecidos moles e ossos.',
    usage:
      'Tomar 1 cápsula 30 a 60 minutos antes das refeições, de 6 em 6 ou 8 em 8 horas.',
    inStock: true,
  },
  {
    id: 'nolotil-575mg-capsulas',
    name: 'Nolotil 575mg 20 Cáps.',
    category: 'Medicamentos',
    image: '/assets/products/nolotil-575mg-capsulas.jpg',
    imageAlt: 'Caixa branca e verde de Nolotil 575mg 20 cápsulas duras',
    dosageOrSize: 'Caixa com 20 cápsulas duras • 575 mg',
    activeIngredient: 'Metamizol Magnésico 575 mg',
    description:
      'Analgésico e antipirético Boehringer Ingelheim indicado para dores agudas moderadas a intensas e febre alta.',
    usage:
      'Engolir 1 cápsula inteira com água até 3 a 4 vezes por dia, se necessário.',
    inStock: true,
  },
  {
    id: 'voltaren-retard-100',
    name: 'Voltarén Retard 100mg',
    category: 'Medicamentos',
    image: '/assets/products/voltaren-retard-100.jpg',
    imageAlt: 'Caixa amarela e branca Novartis Voltarén Retard 100mg',
    dosageOrSize: 'Comprimidos de libertação prolongada • 100 mg',
    activeIngredient: 'Diclofenac Sódico 100 mg',
    description:
      'Fórmula de libertação prolongada de 24 horas para dor reumática crónica, artrite e inflamação persistente.',
    usage:
      'Tomar 1 comprimido por dia inteiro à refeição, sem partir nem mastigar.',
    inStock: true,
  },
  {
    id: 'cefixime-400mg-10',
    name: 'Cefixime 400mg Dispersível',
    category: 'Medicamentos',
    image: '/assets/products/cefixime-400mg-10.jpg',
    imageAlt: 'Caixa vermelha e branca de Cefixime 400mg comprimidos dispersíveis',
    dosageOrSize: 'Caixa 1x10 comprimidos dispersíveis • 400 mg',
    activeIngredient: 'Cefixima 400 mg',
    description:
      'Cefalosporina oral de terceira geração em dose diária única para infecções urinárias, respiratórias e gonorreia não complicada.',
    usage:
      'Tomar 1 comprimido por dia ou dissolver num pouco de água.',
    inStock: true,
  },
  {
    id: 'nistatina-500000-chile',
    name: 'Nistatina 500.000 UI Oral',
    category: 'Medicamentos',
    image: '/assets/products/nistatina-500000-chile.jpg',
    imageAlt: 'Caixa azul de Nistatina 500.000 UI comprimidos Laboratório Chile',
    dosageOrSize: 'Caixa com 12 comprimidos • 500.000 UI',
    activeIngredient: 'Nistatina 500.000 UI',
    description:
      'Antifúngico poliénico oral indicado para candidíase orofaríngea e intestinal.',
    usage:
      'Seguir a posologia recomendada pelo médico até remissão completa.',
    inStock: true,
  },
  {
    id: 'sensual-gel-morango',
    name: 'Sensual Gel Víc Morango',
    category: 'Beleza',
    image: '/assets/products/sensual-gel-morango.jpg',
    imageAlt: 'Frasco transparente de Sensual Gel Víc sabor morango',
    dosageOrSize: 'Frasco gel lubrificante • Aroma Morango',
    activeIngredient: 'Gel lubrificante íntimo à base de água',
    description:
      'Gel lubrificante íntimo suave e hidratante com aroma a morango, compatível com preservativos de látex.',
    usage:
      'Aplicar a quantidade desejada na zona íntima externa antes do contacto.',
    inStock: true,
  },
  {
    id: 'puravida-bio-vit-c',
    name: 'Puravida Bio Vit. C+ 60 Cáps.',
    category: 'Suplementos',
    image: '/assets/products/puravida-bio-vit-c.jpg',
    imageAlt: 'Caixa laranja de suplemento Puravida Bio Vit. C+ 60 cápsulas',
    dosageOrSize: 'Frasco/Caixa com 60 cápsulas • Alta absorção',
    activeIngredient: 'Vitamina C + Bioflavonóides Cítricos + Zinco',
    description:
      'Suplemento antioxidante avançado com vitamina C associada a cofactores naturais para imunidade e síntese de colagénio.',
    usage:
      'Tomar 1 a 2 cápsulas por dia com uma refeição.',
    inStock: true,
  },
  {
    id: 'acido-ibandronico-150mg',
    name: 'Ácido Ibandrónico 150mg',
    category: 'Medicamentos',
    image: '/assets/products/acido-ibandronico-150mg.jpg',
    imageAlt: 'Caixa amarela e branca de Ácido Ibandrónico Vitória 150mg',
    dosageOrSize: 'Comprimido revestido mensal • 150 mg',
    activeIngredient: 'Ácido Ibandrónico 150 mg',
    description:
      'Bifosfonato mensal indicado no tratamento da osteoporose pós-menopáusica para redução do risco de fracturas.',
    usage:
      'Tomar 1 comprimido por mês em jejum com copo cheio de água, permanecendo de pé 60 minutos.',
    inStock: true,
  },
  {
    id: 'flucloxacilina-ustis-250',
    name: 'Flucloxacilina 250mg/5mL Ustis',
    category: 'Medicamentos',
    image: '/assets/products/flucloxacilina-ustis-250.jpg',
    imageAlt: 'Caixa branca e azul de Flucloxacilina 250mg/5mL pó para xarope 60mL',
    dosageOrSize: 'Frasco 60 mL • 250 mg / 5 mL',
    activeIngredient: 'Flucloxacilina 250 mg / 5 mL',
    description:
      'Pó para preparação de xarope antibiótico pediátrico indicado em infecções cutâneas e respiratórias.',
    usage:
      'Reconstituir com água e agitar bem antes de cada toma.',
    inStock: true,
  },
  {
    id: 'betadine-solucao-vaginal',
    name: 'Betadine Solução Vaginal',
    category: 'Medicamentos',
    image: '/assets/products/betadine-solucao-vaginal.jpg',
    imageAlt: 'Frasco e aplicador azul de Betadine Solução Vaginal 10%',
    dosageOrSize: 'Frasco solução vaginal + aplicador • Iodopovidona',
    activeIngredient: 'Iodopovidona 10%',
    description:
      'Antisséptico ginecológico de largo espectro para higiene íntima terapêutica e tratamento adjuvante de vaginites.',
    usage:
      'Diluir a dose indicada em água morna e utilizar o aplicador segundo instrução.',
    inStock: true,
  },
  {
    id: 'candiset-3dias-creme',
    name: 'Candiset 3 Dias Creme Vaginal',
    category: 'Medicamentos',
    image: '/assets/products/candiset-3dias-creme.jpg',
    imageAlt: 'Caixa branca e azul de Candiset 3 Dias creme vaginal Clotrimazol',
    dosageOrSize: 'Bisnaga + 3 aplicadores • 20 mg/g',
    activeIngredient: 'Clotrimazol 20 mg/g (2%)',
    description:
      'Antifúngico vaginal de acção concentrada para tratamento em 3 noites da candidíase vulvovaginal.',
    usage:
      'Aplicar 1 aplicador cheio profundamente à noite antes de deitar durante 3 dias.',
    inStock: true,
  },
  {
    id: 'nitrato-isoconazol-creme',
    name: 'Nitrato de Isoconazol Vaginal',
    category: 'Medicamentos',
    image: '/assets/products/nitrato-isoconazol-creme.jpg',
    imageAlt: 'Caixa e bisnaga de Nitrato de Isoconazol creme vaginal 20g',
    dosageOrSize: 'Bisnaga 20 g + aplicadores • Uso vaginal',
    activeIngredient: 'Nitrato de Isoconazol 1%',
    description:
      'Creme antifúngico eficaz contra micoses vaginais mistas e candidíase.',
    usage:
      'Aplicar uma dose intravaginal por dia ao deitar durante 7 dias consecutivos.',
    inStock: true,
  },
  {
    id: 'malegra-100mg-jelly',
    name: 'Malegra 100mg Oral Jelly',
    category: 'Medicamentos',
    image: '/assets/products/malegra-100mg-jelly.jpg',
    imageAlt: 'Caixa azul e branca de Malegra 100mg Oral Jelly 1 week pack',
    dosageOrSize: 'Caixa 1 week pack (7 saquetas) • 100 mg',
    activeIngredient: 'Citrato de Sildenafil 100 mg',
    description:
      'Saquetas de gel oral frutado de rápida acção para o tratamento da disfunção eréctil masculina.',
    usage:
      'Tomar 1 saqueta cerca de 20 minutos antes da actividade sexual.',
    inStock: true,
  },
  {
    id: 'dafnegil-creme-10mg',
    name: 'Dafnegil Creme 10mg/g',
    category: 'Medicamentos',
    image: '/assets/products/dafnegil-creme-10mg.jpg',
    imageAlt: 'Caixa branca e rosa de Dafnegil Ciclopirox Olamina 10mg/g creme',
    dosageOrSize: 'Bisnaga dermatológica • 10 mg/g',
    activeIngredient: 'Ciclopirox Olamina 10 mg/g',
    description:
      'Antifúngico tópico de largo espectro indicado no tratamento de micoses cutâneas e vulvovaginais.',
    usage:
      'Aplicar na zona afectada 1 a 2 vezes por dia após lavagem e secagem.',
    inStock: true,
  },
  {
    id: 'asnaapill-72-levonorgestrel',
    name: 'Asnaapill-72 Levonorgestrel',
    category: 'Medicamentos',
    image: '/assets/products/asnaapill-72-levonorgestrel.jpg',
    imageAlt: 'Caixas de Asnaapill-72 Levonorgestrel 1.5mg contracepção de emergência',
    dosageOrSize: 'Comprimido dose única • 1,5 mg',
    activeIngredient: 'Levonorgestrel 1,5 mg',
    description:
      'Contraceptivo de emergência oral eficaz quando tomado o mais cedo possível até 72 horas após relação não protegida.',
    usage:
      'Tomar 1 comprimido por via oral o mais rapidamente possível dentro de 72 horas.',
    inStock: true,
  },
  {
    id: 'artesiane-80-ampolas',
    name: 'Artesiane 80mg/mL Ampolas',
    category: 'Medicamentos',
    image: '/assets/products/artesiane-80-ampolas.jpg',
    imageAlt: 'Caixa amarela e ampolas de Artesiane 80 Artemether 80mg/mL Dafra',
    dosageOrSize: 'Ampolas injectáveis I.M. • 80 mg / 1 mL',
    activeIngredient: 'Arteméter 80 mg / mL',
    description:
      'Antimalárico injectável Dafra Pharma para adultos no tratamento da malária por Plasmodium falciparum.',
    usage:
      'Administração intramuscular profunda conforme esquema médico hospitalar.',
    inStock: true,
  },
  {
    id: 'artesiane-40-ampolas',
    name: 'Artesiane 40mg/mL Pediátrico',
    category: 'Medicamentos',
    image: '/assets/products/artesiane-40-ampolas.jpg',
    imageAlt: 'Caixa amarela e ampolas de Artesiane 40 Artemether 40mg/mL Dafra',
    dosageOrSize: 'Ampolas injectáveis I.M. • 40 mg / 1 mL',
    activeIngredient: 'Arteméter 40 mg / mL',
    description:
      'Apresentação pediátrica de arteméter injectável Dafra para tratamento eficaz da malária grave infantil.',
    usage:
      'Doseamento segundo o peso corporal por profissional de saúde.',
    inStock: true,
  },
  {
    id: 'mama-tenho-fome-xarope',
    name: 'Mama Tenho Fome Xarope 100mL',
    category: 'Suplementos',
    image: '/assets/products/mama-tenho-fome-xarope.jpg',
    imageAlt: 'Caixa vertical de xarope estimulante de apetite Mama Tenho Fome 100mL',
    dosageOrSize: 'Frasco 100 mL • Solução oral',
    activeIngredient: 'Cloridrato de Ciproheptadina + Vitaminas',
    description:
      'Solução oral estimulante do apetite para crianças e adultos com falta de apetite ou recuperação ponderal.',
    usage:
      'Tomar antes das principais refeições conforme recomendação pediátrica.',
    inStock: true,
  },
  {
    id: 'diclofenaco-100mg-pharmalife',
    name: 'Diclofenaco 100mg PharmaLife',
    category: 'Medicamentos',
    image: '/assets/products/diclofenaco-100mg-pharmalife.jpg',
    imageAlt: 'Caixa amarela de Diclofenaco 100mg PharmaLife 20 comprimidos',
    dosageOrSize: 'Caixa com 20 comprimidos libertação prolongada • 100 mg',
    activeIngredient: 'Diclofenac Sódico 100 mg',
    description:
      'Anti-inflamatório de acção prolongada para alívio contínuo da dor reumática, lombalgia e artrose.',
    usage:
      'Tomar 1 comprimido por dia à refeição, inteiro com água.',
    inStock: true,
  },
  {
    id: 'velvet-materna-suplemento',
    name: 'Velvet Materna Pré-Natal',
    category: 'Suplementos',
    image: '/assets/products/velvet-materna-suplemento.jpg',
    imageAlt: 'Caixa branca Velvet Materna pré-concepção gravidez e aleitamento',
    dosageOrSize: 'Caixa com 30 cápsulas moles • Pré-concepção, Gravidez e Aleitamento',
    activeIngredient: 'Ácido Fólico + Ferro + DHA + Vitaminas B6, B9, B12 & D',
    description:
      'Complexo multivitamínico e mineral completo formulado para acompanhar a mulher desde a pré-concepção até ao aleitamento.',
    usage:
      'Tomar 1 cápsula por dia após o pequeno-almoço ou almoço.',
    inStock: true,
  },
  {
    id: 'relief-tablets-princepharma',
    name: 'Relief Comprimidos PrincePharma',
    category: 'Medicamentos',
    image: '/assets/products/relief-tablets-princepharma.jpg',
    imageAlt: 'Caixa vermelha Relief Tablets PrincePharma alívio rápido da dor',
    dosageOrSize: 'Comprimidos orais • Alívio rápido',
    activeIngredient: 'Paracetamol + Ibuprofeno + Cafeína',
    description:
      'Associação analgésica de acção rápida para cefaleias, enxaquecas, dores musculares e dores corporais.',
    usage:
      'Tomar 1 comprimido com água após alimentação, sempre que necessário.',
    inStock: true,
  },
  {
    id: 'naproxeno-250mg-genfar',
    name: 'Naproxeno 250mg Genfar',
    category: 'Medicamentos',
    image: '/assets/products/naproxeno-250mg-genfar.jpg',
    imageAlt: 'Caixa vermelha e branca Genfar Naproxeno 250mg 10 comprimidos',
    dosageOrSize: 'Caixa com 10 comprimidos • 250 mg',
    activeIngredient: 'Naproxeno 250 mg',
    description:
      'Anti-inflamatório não esteróide de acção sustentada indicado para artrite, tendinites, cólicas menstruais e dor aguda.',
    usage:
      'Tomar 1 comprimido a cada 8 a 12 horas com alimentos.',
    inStock: true,
  },
  {
    id: 'nitrato-miconazol-vaginal',
    name: 'Nitrato de Miconazol Vaginal',
    category: 'Medicamentos',
    image: '/assets/products/nitrato-miconazol-vaginal.jpg',
    imageAlt: 'Caixa roxa e branca de Nitrato de Miconazol 20mg/g creme vaginal',
    dosageOrSize: 'Bisnaga creme vaginal • 20 mg/g (2%)',
    activeIngredient: 'Nitrato de Miconazol 20 mg/g',
    description:
      'Creme antifúngico intravaginal indicado para o tratamento eficaz da candidíase vulvovaginal.',
    usage:
      'Aplicar 1 aplicador cheio à noite antes de deitar durante 7 a 14 dias.',
    inStock: true,
  },
  {
    id: 'broncosil-xarope-200ml',
    name: 'Broncosil 6mg/mL Xarope 200mL',
    category: 'Medicamentos',
    image: '/assets/products/broncosil-xarope-200ml.jpg',
    imageAlt: 'Caixa verde de Broncosil 6mg/mL xarope sem açúcar Basi 200mL',
    dosageOrSize: 'Frasco 200 mL • 6 mg / mL (Sem açúcar, sabor baunilha e morango)',
    activeIngredient: 'Cloridrato de Ambroxol 6 mg / mL',
    description:
      'Mucolítico Basi sem açúcar que facilita a fluidificação e eliminação das secreções brônquicas na tosse produtiva.',
    usage:
      'Adultos e crianças >= 12 anos: 5 mL 2 a 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'davimov-spray-dor',
    name: 'Davimov Spray Alívio Dor',
    category: 'Medicamentos',
    image: '/assets/products/davimov-spray-dor.jpg',
    imageAlt: 'Frasco spray roxo Davimov alívio rápido da dor muscular em spray',
    dosageOrSize: 'Spray tópico • Aplicação rápida sem massagem',
    activeIngredient: 'Salicilato de Metilo + Mentol + Cânfora',
    description:
      'Spray analgésico instantâneo indicado para dores lombares, contusões, contraturas musculares e fadiga desportiva.',
    usage:
      'Pulverizar a cerca de 15 cm sobre a zona dolorosa 2 a 3 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'loprade-loperamida',
    name: 'Loprade Loperamida 2mg',
    category: 'Medicamentos',
    image: '/assets/products/loprade-loperamida.jpg',
    imageAlt: 'Caixa e blister de Loprade Loperamida antidiarreico',
    dosageOrSize: 'Comprimidos orais • 2 mg',
    activeIngredient: 'Cloridrato de Loperamida 2 mg',
    description:
      'Antidiarreico de acção rápida que reduz o peristaltismo intestinal e a perda de líquidos em episódios agudos.',
    usage:
      'Tomar 2 comprimidos inicialmente, seguidos de 1 comprimido após cada dejeção líquida.',
    inStock: true,
  },
  {
    id: 'rantudil-90-retard',
    name: 'Rantudil 90 Retard Bial',
    category: 'Medicamentos',
    image: '/assets/products/rantudil-90-retard.jpg',
    imageAlt: 'Caixa branca e vermelha de Rantudil 90 Retard 90mg cápsulas Bial',
    dosageOrSize: 'Cápsulas de libertação prolongada • 90 mg',
    activeIngredient: 'Acemetacina 90 mg',
    description:
      'Anti-inflamatório não esteróide Bial com excelente perfil gástrico para doenças reumáticas, lombalgias e gota.',
    usage:
      'Tomar 1 cápsula 1 a 2 vezes ao dia durante ou após as refeições.',
    inStock: true,
  },
  {
    id: 'tetraciclina-pomada-30g',
    name: 'Tetraciclina Pomada Dérmica 30g',
    category: 'Medicamentos',
    image: '/assets/products/tetraciclina-pomada-30g.jpg',
    imageAlt: 'Caixa e bisnaga de Tetraciclina Pomada de Cloridrato 1.0% 30g',
    dosageOrSize: 'Bisnaga dermatológica • 30 g (1,0%)',
    activeIngredient: 'Cloridrato de Tetraciclina 10 mg/g',
    description:
      'Pomada antibiótica de uso cutâneo indicada para infecções bacterianas superficiais da pele, foliculite e impetigo.',
    usage:
      'Aplicar camada fina sobre a área infectada 2 a 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'amlodipina-lisinopril-bial',
    name: 'Amlodipina + Lisinopril Bial',
    category: 'Medicamentos',
    image: '/assets/products/amlodipina-lisinopril-bial.jpg',
    imageAlt: 'Caixa branca e azul Bial Amlodipina 10mg + Lisinopril 20mg',
    dosageOrSize: 'Comprimidos orais • 10 mg + 20 mg',
    activeIngredient: 'Amlodipina 10 mg + Lisinopril 20 mg',
    description:
      'Associação anti-hipertensora fixa em toma única diária para controlo eficaz da hipertensão arterial essencial.',
    usage:
      'Tomar 1 comprimido por dia pela manhã com água.',
    inStock: true,
  },
  {
    id: 'tobrex-pomada-oftalmica',
    name: 'Tobrex Pomada Oftálmica 3,5g',
    category: 'Medicamentos',
    image: '/assets/products/tobrex-pomada-oftalmica.jpg',
    imageAlt: 'Caixa branca e azul + bisnaga Tobrex Tobramicina 0,3% pomada oftálmica 3,5g',
    dosageOrSize: 'Bisnaga oftálmica estéril • 3,5 g (0,3%)',
    activeIngredient: 'Tobramicina 3 mg/g',
    description:
      'Antibiótico oftálmico de acção prolongada para conjuntivite bacteriana, blefarite e infecções oculares externas.',
    usage:
      'Aplicar cerca de 1 cm de pomada no saco conjuntival 2 a 3 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'aquafresh-dentes-de-leite',
    name: 'Aquafresh Dentes de Leite',
    category: 'Bebé',
    image: '/assets/products/aquafresh-dentes-de-leite.jpg',
    imageAlt: 'Caixa de pasta dentífrica infantil Aquafresh Dentes de Leite 0%',
    dosageOrSize: 'Pasta dentífrica infantil • 0-2 anos (Sabor suave)',
    activeIngredient: 'Flúor adequado à idade • Sem corantes nem aromatizantes artificiais',
    description:
      'Pasta dentífrica especialmente desenvolvida para limpar e proteger suavemente os primeiros dentes de leite.',
    usage:
      'Escovar duas vezes por dia com uma quantidade do tamanho de um grão de arroz.',
    inStock: true,
  },
  {
    id: 'basiflux-xarope-basi',
    name: 'Basiflux Xarope 200mL Basi',
    category: 'Medicamentos',
    image: '/assets/products/basiflux-xarope-basi.jpg',
    imageAlt: 'Caixa azul escura de Basiflux xarope expectorante Basi 200mL',
    dosageOrSize: 'Frasco 200 mL • Solução oral',
    activeIngredient: 'Cloridrato de Bromexina',
    description:
      'Expectorante e mucolítico Basi que fluidifica o muco viscoso nas vias respiratórias facilitando a expectoração.',
    usage:
      'Adultos e crianças >= 12 anos: tomar a dose indicada 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'metamizol-vitoria-575mg',
    name: 'Metamizol Vitória 575mg 20u',
    category: 'Medicamentos',
    image: '/assets/products/metamizol-vitoria-575mg.jpg',
    imageAlt: 'Caixa azul e branca Metamizol Vitória 575mg 20 cápsulas Faes Farma',
    dosageOrSize: 'Caixa com 20 cápsulas • 575 mg',
    activeIngredient: 'Metamizol Magnésico 575 mg',
    description:
      'Analgésico e antipirético Faes Farma indicado em dores agudas moderadas a intensas, cólicas e febre alta.',
    usage:
      'Engolir 1 cápsula inteira com água até 3 a 4 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'metgen-1mg-basi',
    name: 'Metgen 1mg/mL Solução Oral 200mL',
    category: 'Medicamentos',
    image: '/assets/products/metgen-1mg-basi.jpg',
    imageAlt: 'Caixa branca e azul de Metgen 1mg/mL solução oral Basi 200mL',
    dosageOrSize: 'Frasco 200 mL • 1 mg / mL',
    activeIngredient: 'Cloridrato de Metoclopramida 1 mg / mL',
    description:
      'Procinético e antiemético Basi para prevenção e tratamento de náuseas, vómitos e alterações da motilidade gástrica.',
    usage:
      'Tomar antes das refeições conforme posologia médica.',
    inStock: true,
  },
  {
    id: 'metronidazol-500mg-brixmedic',
    name: 'Metronidazol 500mg Brixmedic',
    category: 'Medicamentos',
    image: '/assets/products/metronidazol-500mg-brixmedic.jpg',
    imageAlt: 'Caixa branca e castanha Brixmedic Metronidazol 500mg 15x10 comp.',
    dosageOrSize: 'Caixa 15x10 comprimidos • 500 mg',
    activeIngredient: 'Metronidazol 500 mg',
    description:
      'Caixa hospitalar de comprimidos revestidos para infecções por bactérias anaeróbias e parasitas intestinais.',
    usage:
      'Administrar sob prescrição clínica durante todo o período recomendado.',
    inStock: true,
  },
  {
    id: 'normegyl-comp',
    name: 'Normegyl Norfloxacina + Metronid.',
    category: 'Medicamentos',
    image: '/assets/products/normegyl-comp.jpg',
    imageAlt: 'Caixa verde e branca de Normegyl Norfloxacin + Metronidazole 1x10 comp.',
    dosageOrSize: 'Caixa 1x10 comprimidos • Uso oral',
    activeIngredient: 'Norfloxacina 400 mg + Metronidazol 500 mg',
    description:
      'Associação antimicrobiana de amplo espectro indicada no tratamento de infecções gastrointestinais mistas e diarreia infecciosa.',
    usage:
      'Tomar 1 comprimido de 12 em 12 horas com bastante água.',
    inStock: true,
  },
  {
    id: 'vita-supraz-homem',
    name: 'Vita Supraz Homem 60 Comp.',
    category: 'Suplementos',
    image: '/assets/products/vita-supraz-homem.jpg',
    imageAlt: 'Caixa azul Vita Supraz Homem 23 vitaminas e minerais 60 comp.',
    dosageOrSize: 'Caixa com 60 comprimidos • 23 Vitaminas e Minerais',
    activeIngredient: 'Vitaminas A-Z + Zinco + Selénio + Magnésio',
    description:
      'Suplemento vitamínico completo formulado para energia diária, saúde muscular e reforço do sistema imunitário masculino.',
    usage:
      'Tomar 1 comprimido ao dia com água junto a uma refeição.',
    inStock: true,
  },
  {
    id: 'omeprazol-vitoria-40mg',
    name: 'Omeprazol Vitória 40mg 38 Cáps.',
    category: 'Medicamentos',
    image: '/assets/products/omeprazol-vitoria-40mg.jpg',
    imageAlt: 'Caixa azul escura de Omeprazol Vitória 40mg 38 cápsulas Faes Farma',
    dosageOrSize: 'Caixa com 38 cápsulas gastrorresistentes • 40 mg',
    activeIngredient: 'Omeprazol 40 mg',
    description:
      'Inibidor da bomba de protões Faes Farma para refluxo gastroesofágico, úlceras gástricas e protecção digestiva.',
    usage:
      'Tomar 1 cápsula pela manhã em jejum, inteira com água.',
    inStock: true,
  },
  {
    id: 'tanzol-400mg-shalina',
    name: 'Tanzol Albendazol 400mg Dose Única',
    category: 'Medicamentos',
    image: '/assets/products/tanzol-400mg-shalina.jpg',
    imageAlt: 'Caixa amarela e branca Tanzol Albendazol 400mg Shalina dose única',
    dosageOrSize: '1 comprimido dose única • 400 mg',
    activeIngredient: 'Albendazol 400 mg',
    description:
      'Desparasitante de largo espectro em toma única indicado para ascaridíase, oxiuríase e outras helmintíases intestinais.',
    usage:
      'Tomar 1 comprimido em dose única, podendo ser mastigado ou engolido com água.',
    inStock: true,
  },
  {
    id: 'lenfance-locao-hidratante',
    name: "L'enfance Loção Hidratante 200mL",
    category: 'Bebé',
    image: '/assets/products/lenfance-locao-hidratante.jpg',
    imageAlt: "Frasco azul claro de L'enfance Loção Hidratante infantil 200mL",
    dosageOrSize: 'Frasco 200 mL • Hipoalergénico',
    activeIngredient: 'Extracto suave de aveia & glicerina hidratante',
    description:
      'Loção corporal hidratante ultra suave desenvolvida para proteger e nutrir a pele delicada do bebé após o banho.',
    usage:
      'Aplicar na pele limpa do bebé com massagem suave.',
    inStock: true,
  },
  {
    id: 'lomexin-200mg-ovulos',
    name: 'Lomexin 200mg 6 Óvulos',
    category: 'Medicamentos',
    image: '/assets/products/lomexin-200mg-ovulos.jpg',
    imageAlt: 'Caixa branca de Lomexin 200mg Nitrato de Fenticonazol 6 óvulos',
    dosageOrSize: 'Caixa com 6 óvulos vaginais • 200 mg',
    activeIngredient: 'Nitrato de Fenticonazol 200 mg',
    description:
      'Antifúngico ginecológico de amplo espectro para o tratamento da candidíase genital e infecções mistas.',
    usage:
      'Introduzir 1 óvulo profundamente ao deitar durante 3 a 6 noites consecutivas.',
    inStock: true,
  },
  {
    id: 'aerius-xarope-120ml',
    name: 'Aerius Desloratadina Xarope',
    category: 'Medicamentos',
    image: '/assets/products/aerius-xarope-120ml.jpg',
    imageAlt: 'Caixa branca e rosa de Aerius 2,5mg/5ml xarope 120mL Organon',
    dosageOrSize: 'Frasco 120 mL • 0,5 mg / mL (2,5 mg / 5 mL)',
    activeIngredient: 'Desloratadina',
    description:
      'Solução oral anti-histamínica não sedativa para alívio de rinite alérgica e urticária em crianças e adultos.',
    usage:
      'Administrar 1 vez ao dia com a colher-medida conforme a idade.',
    inStock: true,
  },
  {
    id: 'lantus-insulina-glargina',
    name: 'Lantus Insulina Glargina 100UI',
    category: 'Medicamentos',
    image: '/assets/products/lantus-insulina-glargina.jpg',
    imageAlt: 'Caixa branca e vermelha de Lantus Insulina Glargina 100 UI/mL',
    dosageOrSize: 'Solução injectável • 100 UI / mL (Cadeia de frio)',
    activeIngredient: 'Insulina Glargina 100 UI / mL',
    description:
      'Análogo de insulina de acção prolongada de 24 horas para controlo basal da glicemia na diabetes mellitus.',
    usage:
      'Administrar por via subcutânea 1 vez ao dia à mesma hora. Conservar no frigorífico (2°C–8°C).',
    inStock: true,
  },
  {
    id: 'amox-clav-sandoz-500-30',
    name: 'Amoxicilina/Clav. Sandoz 30 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/amox-clav-sandoz-500-30.jpg',
    imageAlt: 'Caixa branca de Amoxicilina/Ácido Clavulânico Sandoz 500/125mg 30 comp.',
    dosageOrSize: 'Caixa com 30 comprimidos • 500 mg / 125 mg',
    activeIngredient: 'Amoxicilina 500 mg + Ácido Clavulânico 125 mg',
    description:
      'Tratamento antibiótico prolongado Sandoz para sinusites, bronquites crónicas agudizadas e infecções complicadas.',
    usage:
      'Tomar 1 comprimido a cada 8 ou 12 horas no início da refeição.',
    inStock: true,
  },
  {
    id: 'control-thai-passion',
    name: 'Control Gel Thai Passion 200mL',
    category: 'Beleza',
    image: '/assets/products/control-thai-passion.jpg',
    imageAlt: 'Frasco rosa de gel massagem e lubrificante Control Thai Passion 200mL',
    dosageOrSize: 'Frasco 200 mL • Gel 2 em 1 massagem & lubrificação',
    activeIngredient: 'Fórmula à base de água • Sem açúcar e sem parabenos',
    description:
      'Gel hidratante de massagem sensual e lubrificante íntimo com fragrância exótica de flor de lótus e especiarias.',
    usage:
      'Aplicar suavemente sobre a pele ou zona íntima; compatível com preservativos.',
    inStock: true,
  },
  {
    id: 'becozym-c-plus-30',
    name: 'Becozym C Plus 30 Comprimidos',
    category: 'Suplementos',
    image: '/assets/products/becozym-c-plus-30.jpg',
    imageAlt: 'Caixa verde de Becozym C Plus Bayer vitaminas complexo B e Vitamina C',
    dosageOrSize: 'Caixa com 30 comprimidos • Complexo B + Vitamina C + Cálcio + Magnésio',
    activeIngredient: 'Vitaminas B1, B2, B3, B5, B6, B12, C + Minerais',
    description:
      'Polivitamínico energético Bayer que apoia o metabolismo energético, sistema nervoso e redução do cansaço.',
    usage:
      'Tomar 1 comprimido por dia ao pequeno-almoço.',
    inStock: true,
  },
  {
    id: 'fosfoglutina-b6',
    name: 'Fosfoglutina B6 Baldacci',
    category: 'Suplementos',
    image: '/assets/products/fosfoglutina-b6.jpg',
    imageAlt: 'Caixa vermelha de Fosfoglutina B6 Baldacci comprimidos',
    dosageOrSize: 'Comprimidos revestidos • Uso oral',
    activeIngredient: 'Ácido Glutâmico + Fosfato + Piridoxina (Vitamina B6)',
    description:
      'Tónico cerebral e neuroenergético indicado para fadiga intelectual, estudantes e períodos de exigência mental.',
    usage:
      'Tomar 1 a 2 comprimidos 2 vezes ao dia às refeições.',
    inStock: true,
  },
  {
    id: 'redoxon-dupla-acao',
    name: 'Redoxon Dupla Ação C + Zinco',
    category: 'Suplementos',
    image: '/assets/products/redoxon-dupla-acao.jpg',
    imageAlt: 'Caixa laranja e tubo Redoxon Dupla Ação Vitamina C 1g + Zinco',
    dosageOrSize: 'Tubo com 20 comp. efervescentes • Vitamina C 1000 mg + Zinco 10 mg',
    activeIngredient: 'Ácido Ascórbico 1000 mg + Citrato de Zinco 10 mg',
    description:
      'Fórmula imunitária Bayer com acção combinada para reforçar as barreiras naturais contra constipações e stress oxidativo.',
    usage:
      'Dissolver 1 comprimido efervescente num copo de água 1 vez ao dia.',
    inStock: true,
  },
  {
    id: 'remilax-gel-etofenamato',
    name: 'Remilax Gel Etofenamato 100g',
    category: 'Medicamentos',
    image: '/assets/products/remilax-gel-etofenamato.jpg',
    imageAlt: 'Caixa branca de Remilax Gel Etofenamato anti-inflamatório tópico',
    dosageOrSize: 'Bisnaga 100 g • 50 mg/g',
    activeIngredient: 'Etofenamato 50 mg/g',
    description:
      'Gel anti-inflamatório e analgésico cutâneo de penetração profunda para entorses, contusões, artroses e lombalgias.',
    usage:
      'Aplicar na zona dolorosa 3 a 4 vezes por dia com massagem ligeira.',
    inStock: true,
  },
  {
    id: 'amoxicilina-125-deccaa',
    name: 'Amoxicilina 125mg/5mL Deccaa',
    category: 'Medicamentos',
    image: '/assets/products/amoxicilina-125-deccaa.jpg',
    imageAlt: 'Caixa branca e laranja + frasco Amoxicilina 125mg/5mL Deccaa 60mL',
    dosageOrSize: 'Frasco 60 mL • 125 mg / 5 mL',
    activeIngredient: 'Amoxicilina Tri-hidratada 125 mg / 5 mL',
    description:
      'Suspensão oral antibiótica pediátrica de primeira linha para amigdalites, otites e infecções respiratórias infantis.',
    usage:
      'Reconstituir com água filtrada até à linha e agitar antes de cada dose.',
    inStock: true,
  },
  {
    id: 'ranitidina-150mg-phs',
    name: 'Ranitidina 150mg PHS',
    category: 'Medicamentos',
    image: '/assets/products/ranitidina-150mg-phs.jpg',
    imageAlt: 'Caixa branca e azul de Ranitidina 150mg PHS Pharmaservice',
    dosageOrSize: 'Comprimidos revestidos • 150 mg',
    activeIngredient: 'Cloridrato de Ranitidina 150 mg',
    description:
      'Antagonista dos receptores H2 que reduz a secreção de ácido gástrico, aliviando azia, gastrite e refluxo.',
    usage:
      'Tomar 1 comprimido de 12 em 12 horas ou ao deitar conforme indicação.',
    inStock: true,
  },
  {
    id: 'ranitidina-150mg-orota',
    name: 'Ranitidina 150mg Orotafarma 100u',
    category: 'Medicamentos',
    image: '/assets/products/ranitidina-150mg-orota.jpg',
    imageAlt: 'Caixa azul e branca de Ranitidina 150mg Orotafarma 100 comprimidos',
    dosageOrSize: 'Caixa hospitalar com 100 comprimidos • 150 mg',
    activeIngredient: 'Cloridrato de Ranitidina 150 mg',
    description:
      'Embalagem de 100 comprimidos para tratamento continuado de úlcera péptica, esofagite de refluxo e hiperacidez.',
    usage:
      'Seguir rigorosamente a posologia prescrita pelo médico.',
    inStock: true,
  },
  {
    id: 'gaviscon-duefet-12',
    name: 'Gaviscon Duefet 12 Saquetas',
    category: 'Medicamentos',
    image: '/assets/products/gaviscon-duefet-12.jpg',
    imageAlt: 'Caixa de Gaviscon Duefet 12x10mL saquetas menta azia e indigestão',
    dosageOrSize: 'Caixa com 12 saquetas de 10 mL • Sabor Menta',
    activeIngredient: 'Alginato de Sódio + Bicarbonato de Sódio + Carbonato de Cálcio',
    description:
      'Dupla acção contra a azia e indigestão: neutraliza rapidamente o ácido e forma uma barreira protectora anti-refluxo.',
    usage:
      'Tomar 1 a 2 saquetas após as refeições e ao deitar.',
    inStock: true,
  },
  {
    id: 'maalox-plus-40',
    name: 'Maalox Plus 40 Comp. Sanofi',
    category: 'Medicamentos',
    image: '/assets/products/maalox-plus-40.jpg',
    imageAlt: 'Caixa azul de Maalox Plus 40 comprimidos para mastigar Sanofi',
    dosageOrSize: 'Caixa com 40 comprimidos mastigáveis • Sabor Limão',
    activeIngredient: 'Hidróxido de Alumínio 200mg + Hidróxido de Magnésio 200mg + Simeticone 26,25mg',
    description:
      'Antiácido e antiflatulento mastigável Sanofi para alívio imediato da azia, enfartamento e gases.',
    usage:
      'Mastigar bem 1 a 2 comprimidos 20 a 60 minutos após as refeições.',
    inStock: true,
  },
  {
    id: 'gaviscon-liquido-200ml',
    name: 'Gaviscon Líquido Frasco 200mL',
    category: 'Medicamentos',
    image: '/assets/products/gaviscon-liquido-200ml.jpg',
    imageAlt: 'Caixa e frasco de Gaviscon Líquido suspensão oral 200mL',
    dosageOrSize: 'Frasco 200 mL • Suspensão oral',
    activeIngredient: 'Alginato de Sódio + Bicarbonato de Sódio',
    description:
      'Suspensão oral anti-refluxo que actua em minutos formando uma camada protectora sobre o conteúdo gástrico.',
    usage:
      'Agitar bem o frasco; tomar 10 mL a 20 mL após as refeições.',
    inStock: true,
  },
  {
    id: 'eno-limao-10',
    name: 'Eno Digestivo Limão 10 Saquetas',
    category: 'Medicamentos',
    image: '/assets/products/eno-limao-10.jpg',
    imageAlt: 'Caixa verde de Eno Digestivo Limão 10 saquetas efervescentes',
    dosageOrSize: 'Caixa com 10 saquetas de 5 g • Sabor Limão',
    activeIngredient: 'Bicarbonato de Sódio + Carbonato de Sódio + Ácido Cítrico',
    description:
      'Sal de frutas efervescente para alívio rápido em segundos de azia, má digestão e acidez estomacal.',
    usage:
      'Dissolver o conteúdo de 1 saqueta num copo de água fria e beber imediatamente.',
    inStock: true,
  },
  {
    id: 'figado-20-xarope',
    name: 'Fígado 2.0 Xarope Tónico 200mL',
    category: 'Suplementos',
    image: '/assets/products/figado-20-xarope.jpg',
    imageAlt: 'Caixa branca e vermelha Fígado 2.0 xarope tónico hepático 200mL',
    dosageOrSize: 'Frasco 200 mL • Tónico hepático',
    activeIngredient: 'Extractos hepatoprotectores + Colina + Metionina',
    description:
      'Tónico digestivo e hepatoprotector que auxilia na função biliar, digestão lenta e desconforto após excessos alimentares.',
    usage:
      'Tomar 1 colher de sopa (15 mL) antes ou após as principais refeições.',
    inStock: true,
  },
  {
    id: 'clorocil-pomada-oftalmica',
    name: 'Clorocil Pomada Oftálmica 3,5g',
    category: 'Medicamentos',
    image: '/assets/products/clorocil-pomada-oftalmica.jpg',
    imageAlt: 'Caixa azul e bisnaga de Clorocil Cloranfenicol 10mg/g pomada oftálmica',
    dosageOrSize: 'Bisnaga oftálmica sem conservantes • 3,5 g (10 mg/g)',
    activeIngredient: 'Cloranfenicol 10 mg/g',
    description:
      'Antibiótico oftálmico Edol sem conservantes indicado no tratamento de conjuntivites e infecções oculares bacterianas.',
    usage:
      'Aplicar no saco conjuntival inferior 2 a 4 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'buscopan-comprimidos',
    name: 'Buscopan 10mg Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/buscopan-comprimidos.jpg',
    imageAlt: 'Caixas verdes de Buscopan antiespasmódico abdominal 10mg',
    dosageOrSize: 'Comprimidos revestidos • 10 mg (20 / 40 comp.)',
    activeIngredient: 'Butilbrometo de Escopolamina 10 mg',
    description:
      'Antiespasmódico de acção específica para cólicas abdominais, intestinais, renais e dores menstruais.',
    usage:
      'Adultos e crianças >= 6 anos: 1 a 2 comprimidos até 3 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'halibut-pomada-original',
    name: 'Halibut Pomada Original',
    category: 'Bebé',
    image: '/assets/products/halibut-pomada-original.jpg',
    imageAlt: 'Caixa e bisnaga verde-escuro de Halibut Pomada Original',
    dosageOrSize: 'Bisnaga pomada • Vitamina A + Óxido de Zinco',
    activeIngredient: 'Óxido de Zinco + Óleo de Fígado de Bacalhau (Vitamina A)',
    description:
      'Pomada clássica protectora e regeneradora para assaduras da fralda, irritações cutâneas e queimaduras ligeiras.',
    usage:
      'Aplicar generosamente em cada muda da fralda ou sobre a pele irritada.',
    inStock: true,
  },
  {
    id: 'moviplus-gel-100g',
    name: 'Moviplus Gel Tópico 100g',
    category: 'Medicamentos',
    image: '/assets/products/moviplus-gel-100g.jpg',
    imageAlt: 'Caixa branca e azul de Moviplus Gel 100g',
    dosageOrSize: 'Bisnaga de gel • 100 g',
    activeIngredient: 'Mucopolissacarídeo Polissulfato + Ácido Salicílico',
    description:
      'Gel anti-inflamatório e reabsorvedor de hematomas para entorses, pancadas, tendinites e dores musculares.',
    usage:
      'Aplicar com massagem suave 2 a 3 vezes ao dia sobre a região afectada.',
    inStock: true,
  },
  {
    id: 'mivolis-calcium',
    name: 'Mivolis Cálcio Efervescente',
    category: 'Suplementos',
    image: '/assets/products/mivolis-calcium.jpg',
    imageAlt: 'Tubo efervescente Mivolis Calcium suplemento alimentar',
    dosageOrSize: 'Tubo com 20 comp. efervescentes • Sem açúcar',
    activeIngredient: 'Carbonato de Cálcio 400 mg',
    description:
      'Suplemento alemão de cálcio em comprimidos efervescentes sabor laranja para suporte ósseo e muscular.',
    usage:
      'Dissolver 1 comprimido por dia em 200 mL de água.',
    inStock: true,
  },
  {
    id: 'germol-liquido-antisseptico',
    name: 'Germol Antisséptico Líquido',
    category: 'Medicamentos',
    image: '/assets/products/germol-liquido-antisseptico.jpg',
    imageAlt: 'Frascos âmbar da gama Germol Solução Antisséptica Desinfectante',
    dosageOrSize: 'Solução desinfectante multiusos • Frasco familiar',
    activeIngredient: 'Cloroxilenol antisséptico',
    description:
      'Antisséptico líquido concentrado para desinfecção de feridas, higiene corporal diluída no banho e superfícies.',
    usage:
      'Utilizar diluído em água limpa conforme a finalidade indicada no rótulo.',
    inStock: true,
  },
  {
    id: 'agua-lavanda-puig',
    name: 'Agua Lavanda Puig Colónia',
    category: 'Beleza',
    image: '/assets/products/agua-lavanda-puig.jpg',
    imageAlt: 'Caixa verde e frasco clássico Agua Lavanda Puig',
    dosageOrSize: 'Frasco clássico • Eau de Cologne',
    activeIngredient: 'Essência natural de Lavanda Mediterrânica',
    description:
      'Colónia aromática fresca e intemporal de lavanda Puig para sensação prolongada de bem-estar após o banho.',
    usage:
      'Aplicar sobre a pele limpa após o duche ou ao longo do dia.',
    inStock: true,
  },
  {
    id: 'reumon-gel-novartis',
    name: 'Reumon Gel 50mg/g Novartis',
    category: 'Medicamentos',
    image: '/assets/products/reumon-gel-novartis.jpg',
    imageAlt: 'Caixa azul de Reumon Gel Novartis Etofenamato 50mg/g',
    dosageOrSize: 'Bisnaga gel • 50 mg/g',
    activeIngredient: 'Etofenamato 50 mg/g',
    description:
      'Gel anti-inflamatório Novartis de absorção rápida sem gordura para dores articulares, musculares e reumáticas.',
    usage:
      'Aplicar 3 a 4 vezes por dia massajando até absorção completa.',
    inStock: true,
  },
  {
    id: 'coartem-d-novartis',
    name: 'Coartem D Dispersível Novartis',
    category: 'Medicamentos',
    image: '/assets/products/coartem-d-novartis.jpg',
    imageAlt: 'Caixa azul e branca de Coartem D 20mg/120mg comprimidos dispersíveis Novartis',
    dosageOrSize: 'Comprimidos dispersíveis pediátricos • 20 mg / 120 mg',
    activeIngredient: 'Arteméter 20 mg + Lumefantrina 120 mg',
    description:
      'Tratamento antimalárico pediátrico Novartis com comprimidos facilmente dispersíveis em água com sabor agradável.',
    usage:
      'Dissolver a dose prescrita num pouco de água e administrar com alimentos ou leite.',
    inStock: true,
  },
  {
    id: 'tegretol-2-xarope',
    name: 'Tegretol 2% Xarope Novartis',
    category: 'Medicamentos',
    image: '/assets/products/tegretol-2-xarope.jpg',
    imageAlt: 'Caixa amarela e frasco de Tegretol 2% Carbamazepina xarope Novartis',
    dosageOrSize: 'Frasco 100 mL • 20 mg / mL (2%)',
    activeIngredient: 'Carbamazepina 20 mg / mL',
    description:
      'Suspensão oral antiepiléptica Novartis para controlo de crises convulsivas e nevralgia do trigémeo.',
    usage:
      'Agitar antes de medir; administrar estritamente conforme esquema médico.',
    inStock: true,
  },
  {
    id: 'tetraciclina-oftalmico-5g',
    name: 'Tetraciclina Unguento Oftálmico',
    category: 'Medicamentos',
    image: '/assets/products/tetraciclina-oftalmico-5g.jpg',
    imageAlt: 'Caixa e bisnaga pequena de Clorhidrato de Tetraciclina Unguento Oftálmico 5g',
    dosageOrSize: 'Bisnaga oftálmica estéril • 5 g (1%)',
    activeIngredient: 'Cloridrato de Tetraciclina 1%',
    description:
      'Pomada oftálmica antibiótica indicada em conjuntivite bacteriana, tracoma e profilaxia ocular neonatal.',
    usage:
      'Aplicar pequena quantidade no interior da pálpebra inferior 2 a 4 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'piridoxal-5-fosfato-b6',
    name: 'Piridoxal 5 Fosfato (Vit. B6)',
    category: 'Suplementos',
    image: '/assets/products/piridoxal-5-fosfato-b6.jpg',
    imageAlt: 'Frasco branco Formulab Piridoxal 5 Fosfato Vitamina B6 cápsulas',
    dosageOrSize: 'Frasco suplemento • Forma coenzimática activa da Vitamina B6',
    activeIngredient: 'Piridoxal-5-Fosfato (P5P)',
    description:
      'Forma biologicamente activa da Vitamina B6 de absorção imediata para suporte neurológico, metabólico e hormonal.',
    usage:
      'Tomar 1 cápsula ao dia junto a uma refeição.',
    inStock: true,
  },
  {
    id: 'clotrimazol-generis-creme',
    name: 'Clotrimazol Generis Creme',
    category: 'Medicamentos',
    image: '/assets/products/clotrimazol-generis-creme.jpg',
    imageAlt: 'Caixa verde e branca de Clotrimazol Generis creme 10mg/g',
    dosageOrSize: 'Bisnaga creme • 10 mg/g (1%)',
    activeIngredient: 'Clotrimazol 10 mg/g',
    description:
      'Antifúngico tópico Generis indicado para micoses dos pés (pé de atleta), virilhas, corpo e candidíase cutânea.',
    usage:
      'Aplicar na pele limpa e seca 2 a 3 vezes por dia durante 2 a 4 semanas.',
    inStock: true,
  },
  {
    id: 'psodermil-solucao-100ml',
    name: 'Psodermil Solução Cutânea 100mL',
    category: 'Medicamentos',
    image: '/assets/products/psodermil-solucao-100ml.jpg',
    imageAlt: 'Caixa e frasco de Psodermil solução cutânea 100mL Edol',
    dosageOrSize: 'Frasco aplicador 100 mL • Betametasona + Ácido Salicílico',
    activeIngredient: 'Dipropionato de Betametasona 0,5mg/mL + Ácido Salicílico 20mg/mL',
    description:
      'Solução cutânea Edol indicada para dermatoses inflamatórias e descamativas do couro cabeludo e psoríase.',
    usage:
      'Aplicar algumas gotas na área afectada 1 a 2 vezes ao dia massajando suavemente.',
    inStock: true,
  },
  {
    id: 'quineen-300-quinino',
    name: 'Quineen-300 Sulfato de Quinino',
    category: 'Medicamentos',
    image: '/assets/products/quineen-300-quinino.jpg',
    imageAlt: 'Caixa e blister verde de Quineen-300 Quinine Sulphate Tablets 300mg',
    dosageOrSize: 'Comprimidos orais • 300 mg',
    activeIngredient: 'Sulfato de Quinino 300 mg',
    description:
      'Antimalárico oral indicado para malária por Plasmodium falciparum resistente a outros esquemas terapêuticos.',
    usage:
      'Administrar rigorosamente na dose e intervalo prescritos pelo médico.',
    inStock: true,
  },
  {
    id: 'ronpill-72-emergencia',
    name: 'Ronpill-72 Levonorgestrel 1,5mg',
    category: 'Medicamentos',
    image: '/assets/products/ronpill-72-emergencia.jpg',
    imageAlt: 'Caixa branca e vermelha Ronpill-72 anticoncepcional de emergência',
    dosageOrSize: '1 comprimido oral • 1,5 mg',
    activeIngredient: 'Levonorgestrel 1,5 mg',
    description:
      'Pílula de contracepção de emergência em toma única para prevenção de gravidez indesejada até 72 horas.',
    usage:
      'Tomar 1 comprimido o mais rápido possível após relação desprotegida.',
    inStock: true,
  },
  {
    id: 'socomol-12-comp',
    name: 'Socomol 12 Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/socomol-12-comp.jpg',
    imageAlt: 'Caixa azul de Socomol Paracetamol + Diclofenac + Cafeína 12 comp.',
    dosageOrSize: 'Caixa com 12 comprimidos • Via oral',
    activeIngredient: 'Paracetamol + Diclofenac + Cafeína',
    description:
      'Associação analgésica com cafeína potenciadora para alívio rápido de cefaleias, dores musculares e febre.',
    usage:
      'Tomar 1 comprimido com água após as refeições.',
    inStock: true,
  },
  {
    id: 'diclofenac-bluepharma-gel',
    name: 'Diclofenac Bluepharma Gel 100g',
    category: 'Medicamentos',
    image: '/assets/products/diclofenac-bluepharma-gel.jpg',
    imageAlt: 'Caixa amarela e branca de Diclofenac Bluepharma 10mg/g gel 100g',
    dosageOrSize: 'Bisnaga grande 100 g • 10 mg/g (1%)',
    activeIngredient: 'Diclofenac Dietilamónio 10 mg/g',
    description:
      'Gel anti-inflamatório e analgésico Bluepharma de formato económico para dores musculares, articulares e entorses.',
    usage:
      'Aplicar localmente 3 a 4 vezes por dia massajando suavemente.',
    inStock: true,
  },
  {
    id: 'cerebrum-energy',
    name: 'Cerebrum Energy CoQ10 50+',
    category: 'Suplementos',
    image: '/assets/products/cerebrum-energy.jpg',
    imageAlt: 'Caixa azul e roxa de Cerebrum Energy com Coenzima Q10 e vitaminas',
    dosageOrSize: 'Suplemento cerebral • Com CoQ10 e Vitaminas',
    activeIngredient: 'Coenzima Q10 + Fósforo + Vitaminas do Complexo B',
    description:
      'Suplemento neuroenergético para melhoria da memória, concentração, redução da fadiga mental e vitalidade.',
    usage:
      'Tomar 1 ampola ou cápsula por dia de manhã.',
    inStock: true,
  },
  {
    id: 've-150-vitamina-e',
    name: 'VE 150 Vitamina E 150mg Tecnifar',
    category: 'Suplementos',
    image: '/assets/products/ve-150-vitamina-e.jpg',
    imageAlt: 'Caixa cinzenta e castanha VE 150 Acetato de Alfatocoferol Tecnifar 20 cáps.',
    dosageOrSize: 'Caixa com 20 cápsulas • 150 mg',
    activeIngredient: 'Acetato de Alfa-Tocoferol (Vitamina E) 150 mg',
    description:
      'Antioxidante lipossolúvel Tecnifar indicado na protecção celular, saúde cardiovascular e dermatológica.',
    usage:
      'Tomar 1 cápsula por dia à refeição principal.',
    inStock: true,
  },
  {
    id: 'centrum-plus-30',
    name: 'Centrum Plus Ginseng & Ginkgo',
    category: 'Suplementos',
    image: '/assets/products/centrum-plus-30.jpg',
    imageAlt: 'Caixa laranja e branca de Centrum Plus com Ginseng e Ginkgo Biloba 30 comp.',
    dosageOrSize: 'Caixa com 30 comprimidos • Completa A a Zinco + Ginseng + Ginkgo',
    activeIngredient: 'Multivitamínico completo + Extracto de Ginseng & Ginkgo Biloba',
    description:
      'Suplemento energético avançado para performance física e mental, memória e vitalidade diária.',
    usage:
      'Adultos: tomar 1 comprimido por dia à refeição.',
    inStock: true,
  },
  {
    id: 'viterra-mulher-55plus',
    name: 'Viterra Mulher 55+ 30 Comp.',
    category: 'Suplementos',
    image: '/assets/products/viterra-mulher-55plus.jpg',
    imageAlt: 'Caixa prateada e roxa Viterra Mulher 55+ multivitamínico 30 comprimidos',
    dosageOrSize: 'Caixa com 30 comprimidos • Fórmula 55+ anos',
    activeIngredient: 'Vitaminas A-Z + Cálcio + Vitamina D + Magnésio + Ferro',
    description:
      'Multivitamínico especialmente adaptado às necessidades nutricionais da mulher após os 55 anos, ossos e vitalidade.',
    usage:
      'Tomar 1 comprimido por dia de preferência ao pequeno-almoço.',
    inStock: true,
  },
  {
    id: 'viterra-mulher-adulto',
    name: 'Viterra Mulher Adulto 30 Comp.',
    category: 'Suplementos',
    image: '/assets/products/viterra-mulher-adulto.jpg',
    imageAlt: 'Caixa branca e rosa Viterra Mulher Adulto multivitamínico 30 comp.',
    dosageOrSize: 'Caixa com 30 comprimidos • Multivitamínico diário',
    activeIngredient: 'Ferro + Ácido Fólico + Biotina + Complexo B + Vitamina C e D',
    description:
      'Fórmula diária para energia, imunidade, saúde do cabelo, unhas e pele da mulher em idade adulta.',
    usage:
      'Tomar 1 comprimido por dia com um copo de água.',
    inStock: true,
  },
  {
    id: 'vita-ce-30',
    name: 'Vita Cê Vitamina C + Zinco 30u',
    category: 'Suplementos',
    image: '/assets/products/vita-ce-30.jpg',
    imageAlt: 'Caixa amarela e laranja de Vita Cê Vitamina C + Zinco + Equinácea + Inulina',
    dosageOrSize: 'Caixa com 30 comprimidos • Vitamina C + Zinco + Equinácea',
    activeIngredient: 'Vitamina C + Zinco + Equinácea + Inulina',
    description:
      'Suplemento imunitário quádruplo com prébiótico inulina e equinácea para reforço sazonal das defesas.',
    usage:
      'Tomar 1 comprimido por dia após refeição.',
    inStock: true,
  },
  {
    id: 'levotiroxina-25mcg',
    name: 'Levotiroxina Sódica 25mcg',
    category: 'Medicamentos',
    image: '/assets/products/levotiroxina-25mcg.jpg',
    imageAlt: 'Caixa branca de Levotiroxina Sódica 25mcg comprimidos genérico',
    dosageOrSize: 'Comprimidos orais • 25 mcg',
    activeIngredient: 'Levotiroxina Sódica 25 mcg',
    description:
      'Terapia hormonal de reposição tiroideia para o tratamento do hipotiroidismo.',
    usage:
      'Tomar 1 dose por dia em jejum, 30 a 60 minutos antes do pequeno-almoço.',
    inStock: true,
  },
  {
    id: 'marnys-vitahelp-c-zinc',
    name: 'Marnys VitaHelp Vit. C + Zinc',
    category: 'Suplementos',
    image: '/assets/products/marnys-vitahelp-c-zinc.jpg',
    imageAlt: 'Frasco âmbar Marnys VitaHelp Vitamina C + Zinc 50 cápsulas',
    dosageOrSize: 'Frasco com 50 cápsulas • Vitamina C + Zinco',
    activeIngredient: 'Ácido Ascórbico + Óxido de Zinco',
    description:
      'Suplemento Marnys de alta qualidade para reforço do sistema imunitário e protecção celular antioxidante.',
    usage:
      'Tomar 1 cápsula ao dia de preferência pela manhã.',
    inStock: true,
  },
  {
    id: 'hidrarapid-20-saquetas',
    name: 'HidraRapid Sais Reidratação',
    category: 'Medicamentos',
    image: '/assets/products/hidrarapid-20-saquetas.jpg',
    imageAlt: 'Caixa branca e laranja HidraRapid 20 saquetas reidratação oral',
    dosageOrSize: 'Caixa com 20 saquetas • Uso adulto e pediátrico',
    activeIngredient: 'Sais de Reidratação Oral (Glicose + Sódio + Potássio + Citrato)',
    description:
      'Fórmula equilibrada de reposição hidroeletrolítica para casos de diarreia, vómitos, febre e desidratação.',
    usage:
      'Dissolver 1 saqueta em 200 mL de água potável e beber em pequenos goles.',
    inStock: true,
  },
  {
    id: 'bisolvon-linctus-adulto',
    name: 'Bisolvon Linctus Adulto 200mL',
    category: 'Medicamentos',
    image: '/assets/products/bisolvon-linctus-adulto.jpg',
    imageAlt: 'Caixa amarela e branca Bisolvon Linctus Adulto xarope 200mL',
    dosageOrSize: 'Frasco 200 mL • Sem açúcar (1,6 mg/mL)',
    activeIngredient: 'Cloridrato de Bromexina 1,6 mg / mL',
    description:
      'Xarope mucolítico de referência para facilitar a expectoração e libertar as vias respiratórias congestionadas.',
    usage:
      'Adultos e adolescentes >= 12 anos: 5 mL 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'clavamox-250-bial',
    name: 'Clavamox 250mg/62,5mg Bial',
    category: 'Medicamentos',
    image: '/assets/products/clavamox-250-bial.jpg',
    imageAlt: 'Caixa branca de Clavamox 250mg/62,5mg/5ml pó para suspensão oral Bial',
    dosageOrSize: 'Pó para suspensão oral • 250 mg / 62,5 mg por 5 mL',
    activeIngredient: 'Amoxicilina + Ácido Clavulânico',
    description:
      'Antibiótico pediátrico Bial de amplo espectro para infecções respiratórias, otites médias e infecções urinárias.',
    usage:
      'Reconstituir com água e administrar a cada 8 horas conforme peso corporal.',
    inStock: true,
  },
  {
    id: 'veltuss-adulto-200ml',
    name: 'Veltuss Adulto Mel e Limão 200mL',
    category: 'Medicamentos',
    image: '/assets/products/veltuss-adulto-200ml.jpg',
    imageAlt: 'Caixa laranja e branca Veltuss Adulto solução oral 200mL',
    dosageOrSize: 'Frasco 200 mL • Sem açúcar • Mel e Limão',
    activeIngredient: 'Extractos de Tanchagem, Tomilho, Alcaçuz, Própolis & Vitamina C',
    description:
      'Solução xarópica natural Velvetmed que acalma a garganta irritada e apoia o conforto respiratório.',
    usage:
      'Tomar 10 mL 2 a 3 vezes por dia, puro ou diluído em chá morno.',
    inStock: true,
  },
  {
    id: 'complexo-b-forte-velvetmed',
    name: 'Complexo B Forte Velvetmed',
    category: 'Suplementos',
    image: '/assets/products/complexo-b-forte-velvetmed.jpg',
    imageAlt: 'Caixa verde vertical Complexo B Forte Velvetmed 20 ampolas bebíveis',
    dosageOrSize: '20 ampolas bebíveis / comprimidos • Complexo B completo',
    activeIngredient: 'Vitaminas B1, B2, B3, B5, B6, B9 & B12',
    description:
      'Suplemento de vitaminas do complexo B de alta dosagem para combate à fadiga física e nervosa.',
    usage:
      'Tomar 1 dose por dia pela manhã.',
    inStock: true,
  },
  {
    id: 'cegripe-20-comp',
    name: 'Cêgripe 20 Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/cegripe-20-comp.jpg',
    imageAlt: 'Caixa amarela e azul de Cêgripe 20 comprimidos para gripe e constipações',
    dosageOrSize: 'Caixa com 20 comprimidos • Paracetamol 500mg + Clorofenamina 1mg',
    activeIngredient: 'Paracetamol 500 mg + Maleato de Clorofenamina 1 mg',
    description:
      'Alívio eficaz dos sintomas da gripe e constipação: febre, dores no corpo, corrimento nasal e espirros.',
    usage:
      'Adultos: tomar 1 a 2 comprimidos a cada 6 a 8 horas com água.',
    inStock: true,
  },
  {
    id: 'lucaste-montelukast-4mg',
    name: 'Lucaste Montelukast 4mg 30u',
    category: 'Medicamentos',
    image: '/assets/products/lucaste-montelukast-4mg.jpg',
    imageAlt: 'Caixa azul e amarela Eurofarma Lucaste Montelukast 4mg 30 saquetas',
    dosageOrSize: 'Caixa com 30 saquetas granuladas • 4 mg',
    activeIngredient: 'Montelucaste Sódico 4 mg',
    description:
      'Antagonista dos leucotrienos indicado na prevenção de crises de asma e rinite alérgica em crianças pequenas.',
    usage:
      'Administrar 1 saqueta ao deitar, directamente ou misturada em alimento mole frio.',
    inStock: true,
  },
  {
    id: 'sinutab-ii-comp',
    name: 'Sinutab II 20 Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/sinutab-ii-comp.jpg',
    imageAlt: 'Caixa branca e rosa de Sinutab II 20 comprimidos congestão nasal',
    dosageOrSize: 'Caixa com 20 comprimidos • Paracetamol + Pseudoefedrina',
    activeIngredient: 'Paracetamol 500 mg + Cloridrato de Pseudoefedrina 30 mg',
    description:
      'Descongestionante nasal e analgésico sem sonolência para alívio da dor sinusal, congestão nasal e cefaleias.',
    usage:
      'Tomar 1 a 2 comprimidos a cada 4 a 6 horas, máximo 8 por dia.',
    inStock: true,
  },
  {
    id: 'fortaline-plus-100ml',
    name: 'Fortaline Plus Solução 100mL',
    category: 'Suplementos',
    image: '/assets/products/fortaline-plus-100ml.jpg',
    imageAlt: 'Caixa amarela e frasco Fortaline Plus solução oral 100mL',
    dosageOrSize: 'Frasco 100 mL • Solução bebível',
    activeIngredient: 'Complexo multivitamínico + Lisina + Ômega-3',
    description:
      'Solução nutricional pediátrica e juvenil para estimular o apetite, energia e desenvolvimento cognitivo.',
    usage:
      'Tomar 5 mL a 10 mL por dia antes das refeições.',
    inStock: true,
  },
  {
    id: 'hemoforce-gravida',
    name: 'Hemoforce Grávida 30 Comp.',
    category: 'Suplementos',
    image: '/assets/products/hemoforce-gravida.jpg',
    imageAlt: 'Caixa branca e vermelha Hemoforce Grávida ferro e ácido fólico',
    dosageOrSize: 'Caixa com 30 comprimidos • Ferro + Ácido Fólico + B12',
    activeIngredient: 'Ferro Elementar + Ácido Fólico + Vitamina C e B12',
    description:
      'Suplemento antianémico desenvolvido para prevenir e tratar carências de ferro e folato durante a gravidez.',
    usage:
      'Tomar 1 comprimido por dia conforme acompanhamento pré-natal.',
    inStock: true,
  },
  {
    id: 'caladryl-200ml',
    name: 'Caladryl Loção Calmante 200mL',
    category: 'Medicamentos',
    image: '/assets/products/caladryl-200ml.jpg',
    imageAlt: 'Caixa branca de Caladryl Perrigo loção cutânea 200mL',
    dosageOrSize: 'Frasco 200 mL • Uso cutâneo',
    activeIngredient: 'Calamina 80 mg/mL + Cloridrato de Difenidramina 10 mg/mL + Cânfora',
    description:
      'Loção calmante e antipruriginosa Perrigo para picadas de insectos, queimaduras solares, urticária e varicela.',
    usage:
      'Agitar bem e aplicar localmente 3 a 4 vezes por dia.',
    inStock: true,
  },
  {
    id: 'ezetimiba-vitoria-10mg',
    name: 'Ezetimiba Vitória 10mg 28 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/ezetimiba-vitoria-10mg.jpg',
    imageAlt: 'Caixa verde e branca Ezetimiba Vitória 10mg 28 comprimidos Faes Farma',
    dosageOrSize: 'Caixa com 28 comprimidos • 10 mg',
    activeIngredient: 'Ezetimiba 10 mg',
    description:
      'Inibidor selectivo da absorção intestinal do colesterol Faes Farma para controlo das dislipidemias.',
    usage:
      'Tomar 1 comprimido por dia a qualquer hora, com ou sem alimentos.',
    inStock: true,
  },
  {
    id: 'max-man-gel',
    name: 'Max Man Gel Tópico Masculino',
    category: 'Beleza',
    image: '/assets/products/max-man-gel.jpg',
    imageAlt: 'Caixa e bisnaga vermelha Max Man Men Gel uso tópico',
    dosageOrSize: 'Bisnaga 50 mL • Uso externo',
    activeIngredient: 'Extractos botânicos estimulantes & glicerina hidratante',
    description:
      'Gel tópico masculino de textura suave formulado para hidratação, conforto e vitalidade íntima.',
    usage:
      'Aplicar pequena quantidade com massagem suave 10 a 15 minutos antes do uso.',
    inStock: true,
  },
  {
    id: 'ottoduo-gotas-5ml',
    name: 'Ottoduo Gotas Auriculares 5mL',
    category: 'Medicamentos',
    image: '/assets/products/ottoduo-gotas-5ml.jpg',
    imageAlt: 'Caixa e frasco de Ottoduo gotas auriculares 5mL Edol',
    dosageOrSize: 'Frasco conta-gotas • 5 mL',
    activeIngredient: 'Fosfato de Dexametasona 1 mg/mL + Ofloxacina 3 mg/mL',
    description:
      'Gotas auriculares antibióticas e anti-inflamatórias Edol para o tratamento de otite externa bacteriana.',
    usage:
      'Instilar 4 a 5 gotas no ouvido afectado 2 vezes por dia, aquecendo o frasco na mão antes.',
    inStock: true,
  },
  {
    id: 'cebion-para-levar-8',
    name: 'Cebion Para Levar 8 Mastigáveis',
    category: 'Suplementos',
    image: '/assets/products/cebion-para-levar-8.jpg',
    imageAlt: 'Saqueta laranja Cebion Para Levar 8 comprimidos mastigáveis C + Zinco',
    dosageOrSize: 'Saqueta prática com 8 mastigáveis • Sem açúcar',
    activeIngredient: 'Vitamina C + Zinco',
    description:
      'Formato prático portátil de comprimidos mastigáveis sem açúcar com Vitamina C e Zinco para levar consigo.',
    usage:
      'Mastigar 1 comprimido ao dia sem necessidade de água.',
    inStock: true,
  },
  {
    id: 'aero-om-42mg-60',
    name: 'Aero-OM 42mg Simeticone 60u',
    category: 'Medicamentos',
    image: '/assets/products/aero-om-42mg-60.jpg',
    imageAlt: 'Caixa rosa de Aero-OM 42mg Simeticone 60 comprimidos mastigáveis',
    dosageOrSize: 'Caixa com 60 comprimidos mastigáveis • 42 mg',
    activeIngredient: 'Simeticone 42 mg',
    description:
      'Antiflatulento mastigável para alívio rápido da barriga inchada, gases abdominais e desconforto pós-prandial.',
    usage:
      'Mastigar 2 comprimidos após as principais refeições e ao deitar.',
    inStock: true,
  },
  {
    id: 'fluconazol-vitoria-150mg',
    name: 'Fluconazol Vitória 150mg 2 Cáps.',
    category: 'Medicamentos',
    image: '/assets/products/fluconazol-vitoria-150mg.jpg',
    imageAlt: 'Caixa bordeaux e branca Fluconazol Vitória 150mg 2 cápsulas Faes Farma',
    dosageOrSize: 'Caixa com 2 cápsulas • 150 mg',
    activeIngredient: 'Fluconazol 150 mg',
    description:
      'Antifúngico sistémico oral Faes Farma indicado no tratamento da candidíase vaginal e micoses cutâneas.',
    usage:
      'Tomar 1 cápsula em dose única ou conforme indicação clínica.',
    inStock: true,
  },
  {
    id: 'bactrim-forte-800-160',
    name: 'Bactrim Forte 800/160mg',
    category: 'Medicamentos',
    image: '/assets/products/bactrim-forte-800-160.jpg',
    imageAlt: 'Caixa branca e amarela de Bactrim Forte 800/160mg Roche',
    dosageOrSize: 'Comprimidos orais • 800 mg / 160 mg',
    activeIngredient: 'Sulfametoxazol 800 mg + Trimetoprima 160 mg',
    description:
      'Antibacteriano de dupla acção indicado para infecções urinárias, bronquites crónicas e infecções gastrointestinais.',
    usage:
      'Tomar 1 comprimido de 12 em 12 horas com bastante água após as refeições.',
    inStock: true,
  },
  {
    id: 'flagyl-250mg-40',
    name: 'Flagyl 250mg 40 Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/flagyl-250mg-40.jpg',
    imageAlt: 'Caixa branca e azul de Flagyl 250mg Metronidazol 40 comprimidos',
    dosageOrSize: 'Caixa com 40 comprimidos revestidos • 250 mg',
    activeIngredient: 'Metronidazol 250 mg',
    description:
      'Antibacteriano e antiparasitário de referência indicado em giardíase, amebíase, vaginites e infecções anaeróbias.',
    usage:
      'Tomar conforme posologia prescrita durante ou após as refeições.',
    inStock: true,
  },
  {
    id: 'bertocil-5mg-edol',
    name: 'Bertocil 5mg/mL Gotas Edol',
    category: 'Medicamentos',
    image: '/assets/products/bertocil-5mg-edol.jpg',
    imageAlt: 'Caixa e frasco de Bertocil Betametasona 5mg/mL gotas Edol 5mL',
    dosageOrSize: 'Frasco conta-gotas • 5 mL (5 mg/mL)',
    activeIngredient: 'Fosfato Sódico de Betametasona 5 mg / mL',
    description:
      'Solução corticosteroide Edol para processos inflamatórios e alérgicos oculares, auriculares e nasais.',
    usage:
      'Instilar 1 a 2 gotas 2 a 4 vezes ao dia sob supervisão médica.',
    inStock: true,
  },
  {
    id: 'on-amino-energy-blue-raspberry',
    name: 'Optimum Nutrition Essential Amino Energy Blue Raspberry',
    category: 'Suplementos',
    image: '/assets/products/on-amino-energy-blue-raspberry.jpg',
    imageAlt: 'Boião Optimum Nutrition Essential Amino Energy sabor Blue Raspberry 65 doses',
    dosageOrSize: 'Embalagem • 585 g (65 doses)',
    activeIngredient: 'Aminoácidos Essenciais (BCAA, Glutamina, Taurina) + Cafeína Natural',
    description:
      'Fórmula de aminoácidos com cafeína de origem natural e zero açúcar para energia, foco e recuperação muscular.',
    usage:
      'Misturar 2 colheres-medida em 300 mL de água fria antes do treino ou ao longo do dia.',
    inStock: true,
  },
  {
    id: 'self-whey-protein-shake',
    name: 'Self Omninutrition Whey Protein Shake Chocolate',
    category: 'Suplementos',
    image: '/assets/products/self-whey-protein-shake.jpg',
    imageAlt: 'Boião preto Self Omninutrition Whey Protein Shake sabor Chocolate',
    dosageOrSize: 'Boião • Proteína de soro de leite em pó',
    activeIngredient: 'Concentrado Proteico de Soro de Leite (Whey)',
    description:
      'Batido proteico de rápida absorção desenvolvido para apoiar a síntese e manutenção da massa muscular magra.',
    usage:
      'Diluir 1 dose em 250 mL de água ou leite após o treino.',
    inStock: true,
  },
  {
    id: 'haliborange-creatine-gummies',
    name: 'Haliborange Creatine Monohydrate 3000mg 60 Gomas',
    category: 'Suplementos',
    image: '/assets/products/haliborange-creatine-gummies.jpg',
    imageAlt: 'Frasco Haliborange Creatine Monohydrate 3000mg 60 gomas sabor morango',
    dosageOrSize: 'Frasco com 60 gomas sem açúcar • 3000 mg',
    activeIngredient: 'Creatina Monohidratada 3000 mg por dose',
    description:
      'Gomas mastigáveis sem açúcar com sabor a morango para reforço da força explosiva e rendimento físico diário.',
    usage:
      'Mastigar a dose diária recomendada conforme indicação do rótulo.',
    inStock: true,
  },
  {
    id: 'usn-super-grow-beast',
    name: 'USN Super Grow Beast Extreme Mass Gainer',
    category: 'Suplementos',
    image: '/assets/products/usn-super-grow-beast.jpg',
    imageAlt: 'Saco USN Super Grow Beast Extreme Mass Gainer',
    dosageOrSize: 'Saco de recarga • Hipercalórico Extreme Mass Gainer',
    activeIngredient: 'Complexo Proteico Multi-Fonte + Hidratos de Carbono Complexos',
    description:
      'Suplemento hipercalórico completo concebido para apoiar o ganho de peso, volume e força em treinos intensos.',
    usage:
      'Misturar uma porção em 400–500 mL de água ou leite entre refeições ou pós-treino.',
    inStock: true,
  },
  {
    id: 'on-micronised-creatine-powder',
    name: 'Optimum Nutrition Micronised Creatine Powder',
    category: 'Suplementos',
    image: '/assets/products/on-micronised-creatine-powder.jpg',
    imageAlt: 'Boião Optimum Nutrition Micronised Creatine Powder sem sabor',
    dosageOrSize: 'Boião • Pó micronizado sem sabor (100% Creapure / pura)',
    activeIngredient: 'Creatina Monohidratada Micronizada 100% Pura',
    description:
      'Creatina micronizada de elevada pureza e solubilidade para aumentar o desempenho físico em séries sucessivas de alta intensidade.',
    usage:
      'Dissolver 1 colher-medida (3–5 g) em água ou batido uma vez ao dia.',
    inStock: true,
  },
  {
    id: 'pure-gummies-creatine-vegan',
    name: 'Pure Gummies Creatine Vegan 60 Gomas',
    category: 'Suplementos',
    image: '/assets/products/pure-gummies-creatine-vegan.jpg',
    imageAlt: 'Frasco Pure Gummies Creatine 5g fórmula vegana 60 gomas de mirtilo',
    dosageOrSize: 'Frasco com 60 gomas veganas • 5 g por dose',
    activeIngredient: 'Creatina Monohidratada 5 g (fórmula vegana sem açúcar)',
    description:
      'Gomas de creatina sabor mirtilo para ganho de força e resistência muscular sem necessidade de mistura em pó.',
    usage:
      'Tomar a dose diária recomendada com ou após as refeições.',
    inStock: true,
  },
  {
    id: 'usn-creatine-hydrator-orange',
    name: 'USN Zero Sugar Creatine Hydrator Laranja',
    category: 'Suplementos',
    image: '/assets/products/usn-creatine-hydrator-orange.jpg',
    imageAlt: 'Boião USN Zero Sugar Creatine Hydrator sabor Laranja',
    dosageOrSize: 'Boião • Creatina + Eletrólitos sabor Laranja',
    activeIngredient: 'Creatina Monohidratada + Complexo de Eletrólitos',
    description:
      'Combinação de creatina monohidratada e sais hidratantes sem açúcar para apoiar massa magra e reposição hídrica.',
    usage:
      'Misturar 1 dose em 300 mL de água fria antes, durante ou após o exercício.',
    inStock: true,
  },
  {
    id: 'skin-whitening-gummies-floral',
    name: 'Skin Whitening Gummies Suplemento Cutâneo',
    category: 'Beleza',
    image: '/assets/products/skin-whitening-gummies-floral.jpg',
    imageAlt: 'Frasco Skin Whitening Gummies rótulo floral com maracujá',
    dosageOrSize: 'Frasco de gomas antioxidantes para pele',
    activeIngredient: 'Glutationa + Colagénio + Vitamina C e E',
    description:
      'Gomas nutricosméticas antioxidantes formuladas para promover luminosidade, hidratação e uniformidade do tom da pele.',
    usage:
      'Mastigar 2 gomas por dia juntamente com uma refeição.',
    inStock: true,
  },
  {
    id: 'vitamin-d3-k2-5000iu',
    name: 'Vitamin D3 + K2 5000 IU / 100 mcg 300 Cápsulas',
    category: 'Suplementos',
    image: '/assets/products/vitamin-d3-k2-5000iu.jpg',
    imageAlt: 'Bolsa branca Vitamin D3 + K2 5000 IU e 100 mcg com 300 cápsulas moles',
    dosageOrSize: 'Bolsa com 300 cápsulas moles • D3 5000 IU + K2 100 mcg',
    activeIngredient: 'Vitamina D3 (Colecalciferol) 5000 IU + Vitamina K2 (MK-7) 100 mcg',
    description:
      'Suplemento sinérgico 2-em-1 para absorção óptima de cálcio, saúde óssea, cardiovascular e função imunitária.',
    usage:
      'Tomar 1 cápsula mole por dia com uma refeição rica em gorduras saudáveis.',
    inStock: true,
  },
  {
    id: 'usn-spike-energy-drink',
    name: 'USN Spike Energy Original 500mL',
    category: 'Suplementos',
    image: '/assets/products/usn-spike-energy-drink.jpg',
    imageAlt: 'Lata azul USN Spike Energy Original',
    dosageOrSize: 'Lata pronta a beber • Bebida energética desportiva',
    activeIngredient: 'Cafeína + Taurina + Vitaminas do Complexo B',
    description:
      'Bebida energética funcional pré-treino formulada para estado de alerta, concentração e rendimento físico.',
    usage:
      'Consumir fresca antes da actividade física ou momentos de maior exigência.',
    inStock: true,
  },
  {
    id: 'npl-hyper-gain-mass-morango',
    name: 'NPL Hyper Gain Mass Morango',
    category: 'Suplementos',
    image: '/assets/products/npl-hyper-gain-mass-morango.jpg',
    imageAlt: 'Saco amarelo e preto NPL Hyper Gain Mass sabor Morango',
    dosageOrSize: 'Saco hipercalórico All-in-One • Sabor Morango',
    activeIngredient: 'Matriz Proteica (52 g) + Hidratos de Carbono (1350 kcal/dose)',
    description:
      'Hipercalórico avançado tudo-em-um para atletas com metabolismo acelerado que procuram aumento rápido de massa corporal.',
    usage:
      'Misturar a dose recomendada em 500 mL de água ou leite após o treino.',
    inStock: true,
  },
  {
    id: 'on-amino-energy-grape',
    name: 'Optimum Nutrition Essential Amino Energy Uva',
    category: 'Suplementos',
    image: '/assets/products/on-amino-energy-grape.jpg',
    imageAlt: 'Boião roxo Optimum Nutrition Essential Amino Energy sabor Uva 30 doses',
    dosageOrSize: 'Boião • 270 g (30 doses sabor Uva)',
    activeIngredient: 'Aminoácidos Essenciais Micronizados + Extracto de Chá Verde e Café Verde',
    description:
      'Suplemento versátil de aminoácidos e energia limpa com sabor a uva para apoio muscular pré ou intra-treino.',
    usage:
      'Misturar 2 colheres-medida em 300 mL de água fria a qualquer hora do dia.',
    inStock: true,
  },
  {
    id: 'usn-fast-grow-anabol-pouch',
    name: 'USN Fast Grow Anabol Bolsa',
    category: 'Suplementos',
    image: '/assets/products/usn-fast-grow-anabol-pouch.jpg',
    imageAlt: 'Bolsa azul USN Fast Grow Anabol All-in-One Ultra Lean Gainer',
    dosageOrSize: 'Bolsa recarregável • All-in-One Ultra Lean Gainer',
    activeIngredient: 'Isolado e Concentrado de Whey + Creatina + BCAAs',
    description:
      'Fórmula tudo-em-um de desenvolvimento muscular magro que combina proteína de alta qualidade, hidratos e micronutrientes.',
    usage:
      'Diluir 2 medidas em 350–400 mL de água fresca após o treino.',
    inStock: true,
  },
  {
    id: 'usn-fast-grow-anabol-tub',
    name: 'USN Fast Grow Anabol Boião',
    category: 'Suplementos',
    image: '/assets/products/usn-fast-grow-anabol-tub.jpg',
    imageAlt: 'Boião azul USN Fast Grow Anabol All-in-One Ultra Lean Gainer',
    dosageOrSize: 'Boião plástico com tampa • Ultra Lean Gainer',
    activeIngredient: 'Matriz Proteica Multi-Estágio + Creatina + Glutamina',
    description:
      'Apresentação em boião rígido da fórmula anabólica completa USN para suporte contínuo de recuperação e volume muscular.',
    usage:
      'Tomar 1 a 2 doses por dia conforme necessidades calóricas e proteicas.',
    inStock: true,
  },
  {
    id: 'nutriplus-vegan-3k-protein',
    name: 'Nutri+ Vegan 3K Protein 500g',
    category: 'Suplementos',
    image: '/assets/products/nutriplus-vegan-3k-protein.jpg',
    imageAlt: 'Bolsa Nutri+ Vegan 3K Protein 500g proteína vegetal',
    dosageOrSize: 'Bolsa • 500 g (Proteína Vegetal 3 Fontes)',
    activeIngredient: 'Proteína de Soja, Ervilha e Arroz (3K Vegan Blend)',
    description:
      'Mistura proteica 100% vegetal sem lactose nem aditivos artificiais, ideal para dietas vegetarianas e recuperação pós-treino.',
    usage:
      'Misturar 30 g em 300 mL de água ou bebida vegetal.',
    inStock: true,
  },
  {
    id: 'balincer-skin-whitening-gummies',
    name: 'Balincer Skin Whitening Gummies 60 Gomas',
    category: 'Beleza',
    image: '/assets/products/balincer-skin-whitening-gummies.jpg',
    imageAlt: 'Frasco rosa Balincer Skin Whitening Gummies 60 gomas',
    dosageOrSize: 'Frasco com 60 gomas • Cuidado cutâneo antioxidante',
    activeIngredient: 'Glutationa + Colagénio + Biotina + Vitamina B12 + Zinco',
    description:
      'Gomas nutricosméticas Balincer que auxiliam na hidratação profunda, brilho natural e atenuação de manchas cutâneas.',
    usage:
      'Mastigar 2 gomas ao dia, preferencialmente após uma refeição.',
    inStock: true,
  },
  {
    id: 'body-builder-creatine-5000mg',
    name: 'Body Builder Creatine 5000mg Micronizada',
    category: 'Suplementos',
    image: '/assets/products/body-builder-creatine-5000mg.jpg',
    imageAlt: 'Boião preto e amarelo Body Builder Pure Micronized Creatine 5000mg 60 doses',
    dosageOrSize: 'Boião • 300 g (60 doses de 5000 mg sem sabor)',
    activeIngredient: 'Creatina Monohidratada Pura Micronizada 5000 mg',
    description:
      'Creatina pura sem sabor de absorção rápida para incremento de força, potência explosiva e recuperação entre séries.',
    usage:
      'Misturar 1 medida (5 g) em 200 mL de água ou sumo diariamente.',
    inStock: true,
  },
  {
    id: 'npl-anabolic-creatine-675g',
    name: 'NPL Anabolic Creatine 675g',
    category: 'Suplementos',
    image: '/assets/products/npl-anabolic-creatine-675g.jpg',
    imageAlt: 'Saco preto NPL Anabolic Creatine All-in-One 675g',
    dosageOrSize: 'Saco • 675 g (32 doses pré e pós-treino)',
    activeIngredient: 'Creatina 5 g + Carbo-Transporte + L-Glutamina e Taurina',
    description:
      'Fórmula de creatina tudo-em-um concebida para potenciar a absorção celular, resistência muscular e recuperação pós-treino.',
    usage:
      'Dissolver 1 porção em 250 mL de água fria antes ou depois do treino.',
    inStock: true,
  },
  {
    id: 'npl-anabolic-whey-1-8kg',
    name: 'NPL Anabolic Whey 1.8kg Chocolate',
    category: 'Suplementos',
    image: '/assets/products/npl-anabolic-whey-1-8kg.jpg',
    imageAlt: 'Boião preto NPL Anabolic Whey All-in-One 1.8kg sabor Chocolate',
    dosageOrSize: 'Boião • 1,8 kg (26 g proteína por dose)',
    activeIngredient: 'Whey Protein All-in-One + Creatina + Aminoácidos Ramificados',
    description:
      'Proteína anabólica completa de sabor a chocolate para suporte máximo do crescimento e recuperação muscular.',
    usage:
      'Misturar 1 a 2 doses em 250–350 mL de água fresca imediatamente após o treino.',
    inStock: true,
  },
  {
    id: 'biyiode-whey-protein-vanilla',
    name: 'Biyiode Whey Protein Powder Baunilha',
    category: 'Suplementos',
    image: '/assets/products/biyiode-whey-protein-vanilla.jpg',
    imageAlt: 'Boião azul e amarelo Biyiode Whey Protein Powder sabor Baunilha',
    dosageOrSize: 'Boião • Proteína em pó sabor Baunilha',
    activeIngredient: 'Concentrado de Proteína de Soro de Leite',
    description:
      'Suplemento proteico de digestão fácil com sabor suave a baunilha para apoio nutricional diário de atletas e praticantes.',
    usage:
      'Misturar 1 medida em água, leite ou batidos de fruta.',
    inStock: true,
  },
  {
    id: 'biotechusa-creatine-100',
    name: 'BioTechUSA 100% Creatine Monohydrate',
    category: 'Suplementos',
    image: '/assets/products/biotechusa-creatine-100.jpg',
    imageAlt: 'Boião preto e verde BioTechUSA 100% Creatine Monohydrate sem sabor',
    dosageOrSize: 'Boião • Creatina pura micronizada sem sabor',
    activeIngredient: 'Creatina Monohidratada 100% Micronizada',
    description:
      'Creatina farmacêutica BioTechUSA sem aditivos para aumento da performance física em esforços curtos e repetidos.',
    usage:
      'Diluir 3,4 g (1 colher rasa) em 300 mL da sua bebida favorita por dia.',
    inStock: true,
  },
  {
    id: 'usn-isopro-whey-isolate',
    name: 'USN IsoPro 100% Whey Protein Isolate Chocolate',
    category: 'Suplementos',
    image: '/assets/products/usn-isopro-whey-isolate.jpg',
    imageAlt: 'Boião branco e azul USN IsoPro 100% Whey Protein Isolate Chocolate',
    dosageOrSize: 'Boião • Proteína Isolada 100% Whey',
    activeIngredient: 'Isolado de Proteína de Soro de Leite Ultra-Filtrado',
    description:
      'Proteína isolada de rápida assimilação com baixo teor de gordura e lactose, ideal para definição e recuperação muscular.',
    usage:
      'Misturar 1 colher-medida em 200 mL de água fria após a actividade física.',
    inStock: true,
  },
  {
    id: 'usn-3in1-creatine-whey',
    name: 'USN 3-in-1 Creatine & Whey Protein Isolate Chocolate',
    category: 'Suplementos',
    image: '/assets/products/usn-3in1-creatine-whey.jpg',
    imageAlt: 'Boião branco e azul USN 3-in-1 Creatine 100% Whey Protein Isolate Chocolate',
    dosageOrSize: 'Boião • 27 g Proteína + 3 g Creatina por dose',
    activeIngredient: 'Isolado de Whey + Creatina Monohidratada + L-Glutamina',
    description:
      'Fórmula combinada 3-em-1 que reúne isolado de proteína whey, creatina pura e aminoácidos para ganho de força e massa limpa.',
    usage:
      'Diluir 1 dose em 250 mL de água após o treino ou pela manhã.',
    inStock: true,
  },
  {
    id: 'collagen-peptides-3000mg-gummies',
    name: 'Hydrolyzed Collagen Peptides 3000mg 60 Gomas',
    category: 'Beleza',
    image: '/assets/products/collagen-peptides-3000mg-gummies.jpg',
    imageAlt: 'Frasco roxo e rosa Hydrolyzed Collagen Peptides 3000mg 60 gomas',
    dosageOrSize: 'Frasco com 60 gomas • 3000 mg (Tipos I, II, III, V e X)',
    activeIngredient: 'Péptidos de Colagénio Hidrolisado Multitipo 3000 mg + Vitamina C',
    description:
      'Gomas de colagénio hidrolisado com sabor a morango para elasticidade da pele, fortalecimento capilar, unhas e articulações.',
    usage:
      'Mastigar 2 gomas diariamente.',
    inStock: true,
  },
  {
    id: 'usn-creatine-hydrator-lemon',
    name: 'USN Zero Sugar Creatine Hydrator Limão',
    category: 'Suplementos',
    image: '/assets/products/usn-creatine-hydrator-lemon.jpg',
    imageAlt: 'Boião branco e azul USN Zero Sugar Creatine Hydrator sabor Limão',
    dosageOrSize: 'Boião • Creatina + Eletrólitos sabor Limão',
    activeIngredient: 'Creatina Monohidratada + Sais Minerais Hidratantes',
    description:
      'Creatina zero açúcar refrescante sabor limão concebida para hidratar o músculo e optimizar o desempenho em treinos intensos.',
    usage:
      'Misturar 1 colher-medida em 300 mL de água fria uma vez por dia.',
    inStock: true,
  },
  {
    id: 'npl-hyper-gain-mass-chocolate',
    name: 'NPL Hyper Gain Mass Chocolate',
    category: 'Suplementos',
    image: '/assets/products/npl-hyper-gain-mass-chocolate.jpg',
    imageAlt: 'Saco amarelo e preto NPL Hyper Gain Mass Chocolate',
    dosageOrSize: 'Saco hipercalórico All-in-One • Sabor Chocolate',
    activeIngredient: 'Proteínas de Soro e Caseína + Hidratos Complexos',
    description:
      'Hipercalórico sabor chocolate com alto aporte proteico e energético para suporte ao aumento de massa muscular.',
    usage:
      'Misturar uma porção em 500 mL de água ou leite meio-gordo.',
    inStock: true,
  },
  {
    id: 'clicks-pro-mass-gainer',
    name: 'Clicks 5-in-1 Pro Mass Gainer Chocolate',
    category: 'Suplementos',
    image: '/assets/products/clicks-pro-mass-gainer.jpg',
    imageAlt: 'Boião preto Clicks 5-in-1 Pro Mass Gainer Chocolate',
    dosageOrSize: 'Boião • 30 g Proteína por dose (Chocolate)',
    activeIngredient: 'Fórmula 5-em-1: Proteínas, Hidratos, Creatina, Aminoácidos e Vitaminas',
    description:
      'Ganho de massa 5-em-1 sabor chocolate para apoiar o aporte calórico diário e recuperação após esforço físico.',
    usage:
      'Dissolver a dose recomendada em 350–450 mL de água ou leite.',
    inStock: true,
  },
  {
    id: 'usn-3in1-creatine-grape',
    name: 'USN 3-in-1 Creatine Uva',
    category: 'Suplementos',
    image: '/assets/products/usn-3in1-creatine-grape.jpg',
    imageAlt: 'Boião branco e azul USN 3-in-1 Creatine sabor Uva',
    dosageOrSize: 'Boião • Creatina Tripla Acção sabor Uva',
    activeIngredient: 'Creatina Monohidratada + Creatina HCl + Malato de Tricreatina',
    description:
      'Sistema avançado de creatina 3-em-1 com sabor a uva para saturação rápida, aumento de força e recuperação muscular.',
    usage:
      'Misturar 1 dose em 250 mL de água fresca antes ou após o treino.',
    inStock: true,
  },
  {
    id: 'usn-bluelab-whey-protein',
    name: 'USN BlueLab 100% Whey Protein',
    category: 'Suplementos',
    image: '/assets/products/usn-bluelab-whey-protein.jpg',
    imageAlt: 'Boião branco e azul USN BlueLab 100% Whey Premium Protein',
    dosageOrSize: 'Boião • Proteína Premium Tripla Fonte (Isolado, Hidrolisado e Concentrado)',
    activeIngredient: '100% Whey Protein (Isolado + Hidrolisado + Concentrado)',
    description:
      'Proteína premium desenvolvida por atletas para máxima biodisponibilidade, manutenção de massa magra e recuperação pós-treino.',
    usage:
      'Diluir 1 a 2 colheres-medida em 150–200 mL de água fria por scoop.',
    inStock: true,
  },
  {
    id: 'reavita-tribulus-terrestris',
    name: 'Reavita Tribulus Terrestris 60 Cápsulas',
    category: 'Suplementos',
    image: '/assets/products/reavita-tribulus-terrestris.jpg',
    imageAlt: 'Frasco âmbar Reavita Tribulus Terrestris 60 cápsulas',
    dosageOrSize: 'Frasco com 60 cápsulas',
    activeIngredient: 'Extracto de Tribulus terrestris estandardizado em saponinas',
    description:
      'Suplemento fitoterápico indicado para apoiar a vitalidade, vigor físico e desempenho masculino.',
    usage:
      'Tomar 1 a 2 cápsulas ao dia com água junto às refeições.',
    inStock: true,
  },
  {
    id: 'usn-hyperbolic-mass-gh',
    name: 'USN Hyperbolic Mass gH All-in-One',
    category: 'Suplementos',
    image: '/assets/products/usn-hyperbolic-mass-gh.jpg',
    imageAlt: 'Boião preto e azul USN Hyperbolic Mass gH Extreme Mass Gainer',
    dosageOrSize: 'Boião • Extreme Mass Gainer All-in-One',
    activeIngredient: 'Complexo Proteico + Hidratos Anabólicos + Creatina + BCAAs',
    description:
      'Hipercalórico extremo destinado a atletas que necessitam de elevado excedente energético e nutricional para hipertrofia.',
    usage:
      'Misturar a porção indicada em água ou leite e consumir entre refeições ou pós-treino.',
    inStock: true,
  },
  {
    id: 'lifeworth-super-standard-whey',
    name: 'Lifeworth Super Standard 100% Whey',
    category: 'Suplementos',
    image: '/assets/products/lifeworth-super-standard-whey.jpg',
    imageAlt: 'Boião preto e vermelho Lifeworth Super Standard 100% Whey',
    dosageOrSize: 'Boião • Proteína isolada sabor Chocolate',
    activeIngredient: 'Proteína Isolada de Alta Pureza',
    description:
      'Fórmula proteica de alta digestibilidade desenvolvida para suplementação diária e regeneração das fibras musculares.',
    usage:
      'Dissolver 1 medida em 250 mL de água ou leite após o exercício.',
    inStock: true,
  },
  {
    id: 'nutritech-hulk-gainer',
    name: 'Nutritech Hulk Gainer Chocolate',
    category: 'Suplementos',
    image: '/assets/products/nutritech-hulk-gainer.jpg',
    imageAlt: 'Boião verde néon Nutritech Hulk Gainer Chocolate Milk',
    dosageOrSize: 'Boião • 925 kcal / 169 g hidratos por dose',
    activeIngredient: 'Concentrado Proteico + Matriz Hipercalórica Chocolate Milk',
    description:
      'Anabolic Muscle Builder hipercalórico sabor leite com chocolate para ganho de volume e energia em treinos exigentes.',
    usage:
      'Misturar a dose recomendada em 400–500 mL de água ou leite.',
    inStock: true,
  },
  {
    id: 'usn-isopro-beef-isolate',
    name: 'USN IsoPro Beef Protein Isolate Chocolate',
    category: 'Suplementos',
    image: '/assets/products/usn-isopro-beef-isolate.jpg',
    imageAlt: 'Boião preto e azul USN IsoPro Beef Protein Isolate Chocolate',
    dosageOrSize: 'Boião • Isolado Proteico de Carne Bovina (sem lactose)',
    activeIngredient: 'Proteína Isolada Hidrolisada de Carne Bovina',
    description:
      'Alternativa proteica de alto valor biológico sem derivados lácteos para atletas intolerantes à lactose.',
    usage:
      'Misturar 1 colher-medida em 200–250 mL de água fria após o treino.',
    inStock: true,
  },
  {
    id: 'rna-provita-esteroides-power',
    name: 'RNA Pro-vita Esteroides Power Pinos de Cabinda',
    category: 'Suplementos',
    image: '/assets/products/rna-provita-esteroides-power.jpg',
    imageAlt: 'Frasco escuro RNA Pro-vita Esteroides Power Pinos de Cabinda',
    dosageOrSize: 'Frasco de cápsulas • Via oral',
    activeIngredient: 'Extracto botânico tradicional de Pinos de Cabinda',
    description:
      'Suplemento tradicional à base de Pinos de Cabinda formulado para energia e vigor físico.',
    usage:
      'Utilizar exclusivamente conforme indicação do rótulo e orientação de profissional de saúde.',
    inStock: true,
  },
  {
    id: 'vitauthority-multi-collagen-burn',
    name: 'Vitauthority Multi Collagen Burn 120 Cápsulas',
    category: 'Suplementos',
    image: '/assets/products/vitauthority-multi-collagen-burn.jpg',
    imageAlt: 'Frasco Vitauthority Multi Collagen Burn 120 cápsulas',
    dosageOrSize: 'Frasco com 120 cápsulas',
    activeIngredient: 'Complexo Multicolagénio + Ácido Hialurónico + Matriz Termogénica sem Cafeína',
    description:
      'Suplemento de colagénio múltiplo sem cafeína que apoia a firmeza cutânea, redução da celulite e metabolismo energético.',
    usage:
      'Tomar 2 a 4 cápsulas por dia com água.',
    inStock: true,
  },
  {
    id: 'mustela-oleo-massagem-100ml',
    name: 'Mustela Óleo de Massagem 100mL',
    category: 'Bebé',
    image: '/assets/products/mustela-oleo-massagem-100ml.jpg',
    imageAlt: 'Frasco amarelo Mustela Óleo de Massagem com Abacate Bio 100mL',
    dosageOrSize: 'Frasco • 100 mL (desde o nascimento)',
    activeIngredient: 'Óleo de Abacate Bio + Óleos Vegetais Protectores (99% origem natural)',
    description:
      'Óleo seco hidratante e apaziguante de rápida absorção para massajar, nutrir e suavizar a pele delicada do bebé.',
    usage:
      'Vaporizar na palma da mão e massajar suavemente o corpo do bebé.',
    inStock: true,
  },
  {
    id: 'mustela-lait-solaire-spf50',
    name: 'Mustela Leite Solar SPF 50+ 100mL',
    category: 'Bebé',
    image: '/assets/products/mustela-lait-solaire-spf50.jpg',
    imageAlt: 'Caixa amarela Mustela Leite Solar Muito Alta Protecção SPF 50+ 100mL',
    dosageOrSize: 'Tubo • 100 mL (FPS 50+ UVB/UVA)',
    activeIngredient: 'Sistema Filtrante Orgânico-Mineral + Perséose de Abacate',
    description:
      'Protector solar de muito alta protecção muito resistente à água, sem perfume, para pele sensível e intolerante de bebés e família.',
    usage:
      'Aplicar generosamente antes da exposição solar e renovar de 2 em 2 horas.',
    inStock: true,
  },
  {
    id: 'mustela-sabonete-cold-cream',
    name: 'Mustela Sabonete Cold Cream 100g',
    category: 'Bebé',
    image: '/assets/products/mustela-sabonete-cold-cream.jpg',
    imageAlt: 'Caixa branca Mustela Sabonete Surgras Cold Cream e Cera de Abelha Bio 100g',
    dosageOrSize: 'Barra dermatológica • 100 g',
    activeIngredient: 'Cold Cream Nutritivo + Cera de Abelha Bio + Perséose de Abacate',
    description:
      'Sabonete sobre-engordurado suave para limpeza diária do corpo e rosto de bebés e crianças com pele seca.',
    usage:
      'Ensaboar suavemente sobre a pele molhada e enxaguar com água morna.',
    inStock: true,
  },
  {
    id: 'mustela-leite-cold-cream-200ml',
    name: 'Mustela Leite Nutritivo Cold Cream 200mL',
    category: 'Bebé',
    image: '/assets/products/mustela-leite-cold-cream-200ml.jpg',
    imageAlt: 'Bisnaga branca Mustela Leite Nutritivo com Cold Cream 200mL',
    dosageOrSize: 'Bisnaga • 200 mL (Pele Seca)',
    activeIngredient: 'Cold Cream + Cera de Abelha Bio + Ceramidas (95% ingredientes naturais)',
    description:
      'Loção corporal de hidratação imediata e duradoura que nutre em profundidade e restaura a barreira cutânea da pele seca.',
    usage:
      'Aplicar de manhã e à noite sobre a pele limpa e seca do bebé.',
    inStock: true,
  },
  {
    id: 'mustela-gel-lavante-500ml',
    name: 'Mustela Gel Lavante Suave 500mL',
    category: 'Bebé',
    image: '/assets/products/mustela-gel-lavante-500ml.jpg',
    imageAlt: 'Frasco doseador Mustela Gel Lavante Suave Corpo e Cabelo 500mL',
    dosageOrSize: 'Frasco doseador • 500 mL (Pele Normal)',
    activeIngredient: 'Perséose de Abacate Bio + Vitamina B5 (sem sabão, 93% origem natural)',
    description:
      'Gel de banho suave corpo e cabelo que limpa eficazmente desde o nascimento sem arder os olhos nem ressecar a pele.',
    usage:
      'Aplicar no banho sobre pele e cabelo húmidos, massajar e enxaguar.',
    inStock: true,
  },
  {
    id: 'mustela-hydra-bebe-300ml',
    name: 'Mustela Hydra Bébé Leite Corporal 300mL',
    category: 'Bebé',
    image: '/assets/products/mustela-hydra-bebe-300ml.jpg',
    imageAlt: 'Frasco doseador Mustela Hydra Bébé Leite Corporal 300mL',
    dosageOrSize: 'Frasco doseador • 300 mL (97% origem natural)',
    activeIngredient: 'Perséose de Abacate Bio + Óleo de Jojoba + Manteiga de Karité',
    description:
      'Leite corporal diário fluido e não oleoso que reforça a barreira cutânea e preserva a riqueza celular da pele do bebé.',
    usage:
      'Aplicar de manhã e à noite em todo o corpo após o banho.',
    inStock: true,
  },
  {
    id: 'mustela-maternite-oleo-estrias',
    name: 'Mustela Maternité Óleo Estrias Bio',
    category: 'Beleza',
    image: '/assets/products/mustela-maternite-oleo-estrias.jpg',
    imageAlt: 'Frasco escuro doseador Mustela Maternité Óleo Prevenção Estrias Bio',
    dosageOrSize: 'Frasco doseador • Óleo Biológico Certificado',
    activeIngredient: 'Óleo de Maracujá + Óleo de Abacate + Óleo de Girassol Bio',
    description:
      'Óleo corporal sem perfume para prevenção de estrias durante a gravidez e pós-parto, melhorando a elasticidade e conforto cutâneo.',
    usage:
      'Aplicar de manhã e à noite no abdómen, ancas, coxas e seios.',
    inStock: true,
  },
  {
    id: 'mustela-gel-arnica-100ml',
    name: 'Mustela Gel Arnica & Calêndula Bio 100mL',
    category: 'Bebé',
    image: '/assets/products/mustela-gel-arnica-100ml.jpg',
    imageAlt: 'Frasco doseador Mustela Gel Arnica e Calêndula Bio 100mL',
    dosageOrSize: 'Frasco airless • 100 mL (a partir dos 9 meses)',
    activeIngredient: 'Extracto de Arnica Bio + Calêndula Bio (97% origem natural)',
    description:
      'Gel refrescante calmante indicado após pequenas pancadas, quedas e nódoas negras em crianças.',
    usage:
      'Aplicar na zona afectada com massagem suave 2 a 3 vezes ao dia (não usar em feridas abertas).',
    inStock: true,
  },
  {
    id: 'mustela-linimento-400ml',
    name: 'Mustela Linimento Zona da Fralda 400mL',
    category: 'Bebé',
    image: '/assets/products/mustela-linimento-400ml.jpg',
    imageAlt: 'Frasco doseador Mustela Linimento Higiene Zona da Fralda 400mL',
    dosageOrSize: 'Frasco doseador • 400 mL (99% ingredientes naturais)',
    activeIngredient: 'Azeite Virgem Extra + Hidróxido de Cálcio',
    description:
      'Loção tradicional oleocalcária para limpeza e protecção da zona da fralda desde o nascimento, prevenindo irritações.',
    usage:
      'Agitar antes de usar e aplicar com algodão a cada muda da fralda sem enxaguar.',
    inStock: true,
  },
  {
    id: 'chicco-pop-body-wash',
    name: 'Chicco Pop Bubbly Body Wash Melancia',
    category: 'Bebé',
    image: '/assets/products/chicco-pop-body-wash.jpg',
    imageAlt: 'Frasco verde Chicco Pop Bubbly Body Wash Watermelon Splash',
    dosageOrSize: 'Frasco • Gel de Banho Kids & Teens (Melancia)',
    activeIngredient: 'Fórmula Vegana Suave Testada Dermatologicamente',
    description:
      'Gel de duche e banho aromático a melancia com fórmula vegana concebida para limpar suavemente a pele sensível de crianças e jovens.',
    usage:
      'Aplicar no banho sobre a pele molhada, fazer espuma e enxaguar.',
    inStock: true,
  },
  {
    id: 'chicco-pop-dreamy-mist',
    name: 'Chicco Pop Dreamy Mist Água Perfumada',
    category: 'Bebé',
    image: '/assets/products/chicco-pop-dreamy-mist.jpg',
    imageAlt: 'Spray Chicco Pop Dreamy Mist Água Perfumada Baunilha Kids & Teens',
    dosageOrSize: 'Frasco vaporizador • Água Perfumada Vanille Wrap',
    activeIngredient: 'Água Perfumada Vegana sem Álcool para Pele Sensível',
    description:
      'Bruma corporal suave e envolvente com notas doces de baunilha para perfumar delicadamente crianças e adolescentes.',
    usage:
      'Vaporizar a cerca de 15 cm sobre a pele ou roupa, evitando o contacto com os olhos.',
    inStock: true,
  },
  {
    id: 'chicco-creme-mamilos-30ml',
    name: 'Chicco Creme para Mamilos 30mL',
    category: 'Beleza',
    image: '/assets/products/chicco-creme-mamilos-30ml.jpg',
    imageAlt: 'Caixa rosa Chicco Crema per Capezzolo Nipple Cream 30mL',
    dosageOrSize: 'Bisnaga • 30 mL (sem necessidade de enxaguar)',
    activeIngredient: 'Lanolina Vegetal + Vitamina E + Pantenol',
    description:
      'Creme protector e reparador sem perfume nem enxaguamento para aliviar fissuras e sensibilidade mamilar durante a amamentação.',
    usage:
      'Aplicar uma pequena camada após cada mamada.',
    inStock: true,
  },
  {
    id: 'chicco-pop-comby-shampoo',
    name: 'Chicco Pop Comby Champô & Bálsamo',
    category: 'Bebé',
    image: '/assets/products/chicco-pop-comby-shampoo.jpg',
    imageAlt: 'Frasco branco Chicco Pop Comby Shampoo e Amaciador Melancia',
    dosageOrSize: 'Frasco • Champô 2-em-1 Desembaraçante (Melancia)',
    activeIngredient: 'Fórmula Vegana Desembaraçante para Couro Cabeludo Sensível',
    description:
      'Champô e amaciador num só passo para crianças e jovens, facilitando o pentear sem puxar os fios nem irritar a pele.',
    usage:
      'Aplicar no cabelo molhado, massajar suavemente e enxaguar abundantemente.',
    inStock: true,
  },
  {
    id: 'chicco-baby-moments-creme-fluido',
    name: 'Chicco Baby Moments Creme Fluido Corporal',
    category: 'Bebé',
    image: '/assets/products/chicco-baby-moments-creme-fluido.jpg',
    imageAlt: 'Frasco doseador branco Chicco Baby Moments Crema Corpo Fluida 0m+',
    dosageOrSize: 'Frasco doseador • Desde o nascimento (87% origem natural)',
    activeIngredient: 'Leite de Amêndoas Doces + Manteiga de Illipé',
    description:
      'Loção corporal fluida de rápida absorção para hidratar diariamente e tornar sedosa a pele delicada do recém-nascido.',
    usage:
      'Aplicar sobre a pele limpa e seca com massagens suaves.',
    inStock: true,
  },
  {
    id: 'chicco-naturalz-gel-2m',
    name: 'Chicco NaturalZ Gel Protector 2m+',
    category: 'Bebé',
    image: '/assets/products/chicco-naturalz-gel-2m.jpg',
    imageAlt: 'Frasco doseador Chicco NaturalZ Gel 2m+ Eucalipto e Citronela',
    dosageOrSize: 'Frasco doseador • A partir dos 2 meses (97% origem natural)',
    activeIngredient: 'Óleos Essenciais de Eucalipto, Citronela e Niaouli',
    description:
      'Gel protector refrescante e hidratante com aroma natural repelente para passeios tranquilos ao ar livre desde os 2 meses.',
    usage:
      'Aplicar nas zonas expostas da pele do bebé evitando rosto, mãos e mucosas.',
    inStock: true,
  },
  {
    id: 'chicco-sensitive-amaciador-azul',
    name: 'Chicco Sensitive Amaciador Talco Suave',
    category: 'Bebé',
    image: '/assets/products/chicco-sensitive-amaciador-azul.jpg',
    imageAlt: 'Frasco azul Chicco Sensitive Amaciador Concentrado Talco Doce 30 lavagens',
    dosageOrSize: 'Frasco concentrado • 30 lavagens (0m+)',
    activeIngredient: 'Fórmula Hipoalergénica com Tecnologia Neutralizadora de Odores',
    description:
      'Amaciador concentrado testado dermatologicamente que deixa a roupa do bebé macia, perfumada a talco suave e sem irritar a pele.',
    usage:
      'Adicionar 25 mL no compartimento de amaciador da máquina para uma carga de roupa.',
    inStock: true,
  },
  {
    id: 'chicco-dermo-talco-0m',
    name: 'Chicco Dermo Solution Talco 0m+',
    category: 'Bebé',
    image: '/assets/products/chicco-dermo-talco-0m.jpg',
    imageAlt: 'Frasco branco Chicco Dermo Solution Talco 0m+ para pele delicada',
    dosageOrSize: 'Frasco polvilhador • Desde o nascimento (0m+)',
    activeIngredient: 'Talco Mineral Purificado com Óxido de Zinco',
    description:
      'Pó protector absorvente que mantém as pregas cutâneas e a zona da fralda secas, prevenindo assaduras e atrito.',
    usage:
      'Polvilhar nas mãos longe do rosto do bebé e aplicar suavemente na pele seca.',
    inStock: true,
  },
  {
    id: 'chicco-desinfetante-multiusos',
    name: 'Chicco Desinfectante Multiusos Amplo Espectro',
    category: 'Bebé',
    image: '/assets/products/chicco-desinfetante-multiusos.jpg',
    imageAlt: 'Frasco branco Chicco Disinfettante ad Ampio Spettro para acessórios e superfícies',
    dosageOrSize: 'Frasco líquido desinfectante multiusos • 0m+',
    activeIngredient: 'Agente Desinfectante de Amplo Espectro para Puericultura',
    description:
      'Solução líquida eficaz para desinfecção a frio de biberões, chupetas, brinquedos, louça e superfícies em contacto com o bebé.',
    usage:
      'Diluir em água segundo as proporções recomendadas, mergulhar os artigos e enxaguar após o tempo de actuação.',
    inStock: true,
  },
  {
    id: 'lauroderme-po-cutaneo-100g',
    name: 'Lauroderme Pó Cutâneo 100g',
    category: 'Bebé',
    image: '/assets/products/lauroderme-po-cutaneo-100g.jpg',
    imageAlt: 'Caixa verde e branca Lauroderme Pó Cutâneo 100g Baldacci',
    dosageOrSize: 'Frasco polvilhador em caixa • 100 g',
    activeIngredient: 'Óxido de Zinco + Ácido Bórico + Talco Purificado',
    description:
      'Pó cutâneo dermatológico clássico de acção secante, calmante e antisséptica para irritações, eritema da fralda e sudação.',
    usage:
      'Aplicar sobre a pele limpa e seca 1 a 2 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'lauroderme-shampooing-bebe',
    name: 'Lauroderme Shampooing Bebé Baldacci',
    category: 'Bebé',
    image: '/assets/products/lauroderme-shampooing-bebe.jpg',
    imageAlt: 'Caixa branca Lauroderme Shampooing Infantil Testado Oftalmologicamente',
    dosageOrSize: 'Frasco em caixa • Champô suave lavagens frequentes',
    activeIngredient: 'Base Lavante Extra-Suave Testada Oftalmologicamente',
    description:
      'Champô infantil ultra-suave desenvolvido para limpar o couro cabeludo delicado do bebé sem arder os olhos.',
    usage:
      'Aplicar no cabelo húmido, massajar delicadamente e enxaguar.',
    inStock: true,
  },
  {
    id: 'oleoban-banho-bebe',
    name: 'Oleoban Banho Bebé Pele Sensível',
    category: 'Bebé',
    image: '/assets/products/oleoban-banho-bebe.jpg',
    imageAlt: 'Frasco branco Oleoban Banho Bebé higiene e hidratação pele sensível',
    dosageOrSize: 'Frasco de banho emoliente • Pele sensível e reactiva',
    activeIngredient: 'Lípidos Naturais Emolientes sem Sabão',
    description:
      'Óleo-emulsão de banho que limpa suavemente e restaura a película hidrolipídica da pele sensível ou seca do bebé.',
    usage:
      'Diluir na água da banheira ou aplicar directamente na pele húmida durante o banho.',
    inStock: true,
  },
  {
    id: 'oleoban-composto-derma',
    name: 'Oleoban Composto Derma Emulsão',
    category: 'Beleza',
    image: '/assets/products/oleoban-composto-derma.jpg',
    imageAlt: 'Frasco branco Oleoban Composto Derma adjuvante de pele sensível e atópica',
    dosageOrSize: 'Frasco emulsão de banho dermatológica',
    activeIngredient: 'Complexo Lipídico Protector sem Sabão (pH fisiológico)',
    description:
      'Cuidado lavante relipidante adjuvante em pele atópica, eczema e secura cutânea severa, acalmando o prurido.',
    usage:
      'Aplicar no duche ou banho de imersão e secar com batimentos suaves sem esfregar.',
    inStock: true,
  },
  {
    id: 'chicco-baby-moments-sabonete',
    name: 'Chicco Baby Moments Sabonete Vegetal',
    category: 'Bebé',
    image: '/assets/products/chicco-baby-moments-sabonete.jpg',
    imageAlt: 'Caixa branca e azul Chicco Baby Moments Saponetta Sabonete Vegetal 98% natural',
    dosageOrSize: 'Sabonete em barra • 98% ingredientes de origem natural',
    activeIngredient: 'Glicerina Vegetal + Fórmula Biodegradável Testada Dermatologicamente',
    description:
      'Sabonete vegetal delicado enriquecido com glicerina para respeitar o equilíbrio natural da pele do recém-nascido.',
    usage:
      'Ensaboar nas mãos húmidas, lavar suavemente o bebé e enxaguar.',
    inStock: true,
  },
  {
    id: 'chicco-sensitive-amaciador-rosa',
    name: 'Chicco Sensitive Amaciador Flores Delicadas',
    category: 'Bebé',
    image: '/assets/products/chicco-sensitive-amaciador-rosa.jpg',
    imageAlt: 'Frasco rosa Chicco Sensitive Amaciador Concentrado Flores Delicadas 30 lavagens',
    dosageOrSize: 'Frasco concentrado • 30 lavagens (0m+)',
    activeIngredient: 'Agentes Amaciadores Suaves Hipoalergénicos',
    description:
      'Amaciador de roupa infantil com fragrância floral suave, dermatologicamente testado para peles sensíveis e tecidos delicados.',
    usage:
      'Adicionar uma tampa na máquina de lavar no ciclo de enxaguamento final.',
    inStock: true,
  },
  {
    id: 'oleoban-creme-diario-doseador',
    name: 'Oleoban Skin First Creme Diário Doseador',
    category: 'Beleza',
    image: '/assets/products/oleoban-creme-diario-doseador.jpg',
    imageAlt: 'Frasco doseador branco Oleoban Skin First Creme Diário com faixa vermelha 20% grátis',
    dosageOrSize: 'Frasco doseador grande • Emulsão hidratante diária',
    activeIngredient: 'Lípidos Fisiológicos + Agentes Hidratantes e Reparadores da Barreira Cutânea',
    description:
      'Creme corporal de utilização diária que nutre intensamente e fortalece a barreira natural da pele seca, sensível ou desidratada.',
    usage:
      'Aplicar em todo o corpo após o duche com massagem suave até absorção completa.',
    inStock: true,
  },
  {
    id: 'oleoban-creme-diario-bisnaga',
    name: 'Oleoban Skin First Creme Diário Bisnaga',
    category: 'Beleza',
    image: '/assets/products/oleoban-creme-diario-bisnaga.jpg',
    imageAlt: 'Bisnaga branca Oleoban Skin First Creme Diário com pena azul',
    dosageOrSize: 'Bisnaga prática • Creme corporal hidratante diário',
    activeIngredient: 'Complexo Lipídico Protector + Glicerina Hidratante',
    description:
      'Formato compacto em bisnaga do Creme Diário Oleoban, ideal para hidratação imediata de mãos, rosto e zonas secas fora de casa.',
    usage:
      'Aplicar 1 a 2 vezes por dia nas zonas secas ou após exposição ao vento e sol.',
    inStock: true,
  },
  {
    id: 'oleoban-creme-bebe-bisnaga',
    name: 'Oleoban Skin First Creme Bebé Bisnaga',
    category: 'Bebé',
    image: '/assets/products/oleoban-creme-bebe-bisnaga.jpg',
    imageAlt: 'Bisnaga branca Oleoban Skin First Creme Bebé com estrela-do-mar rosa',
    dosageOrSize: 'Bisnaga • Creme hidratante para pele sensível do bebé',
    activeIngredient: 'Óleos Vegetais Suaves + Agentes Calmantes Hipoalergénicos',
    description:
      'Creme hidratante especificamente formulado para proteger e restaurar a suavidade da pele frágil e sensível de bebés.',
    usage:
      'Aplicar diariamente após o banho ou sempre que a pele necessitar de hidratação.',
    inStock: true,
  },
  {
    id: 'mustela-bain-mousse-750ml',
    name: 'Mustela Bain Mousse Éveil 750mL',
    category: 'Bebé',
    image: '/assets/products/mustela-bain-mousse-750ml.jpg',
    imageAlt: 'Frasco doseador grande Mustela Bain Mousse Éveil 750mL com Abacate Bio',
    dosageOrSize: 'Frasco doseador familiar • 750 mL',
    activeIngredient: 'Perséose de Abacate Bio + Extracto de Centáurea (91% origem natural)',
    description:
      'Espuma de banho multissensorial azul-suave que limpa delicadamente sem arder os olhos e desperta os sentidos do bebé.',
    usage:
      'Verter uma pequena quantidade na água corrente da banheira até formar espuma.',
    inStock: true,
  },
  {
    id: 'oleoban-sabonete-bebe',
    name: 'Oleoban Skin First Sabonete Bebé',
    category: 'Bebé',
    image: '/assets/products/oleoban-sabonete-bebe.jpg',
    imageAlt: 'Caixa branca Oleoban Skin First Sabonete Bebé pele sensível',
    dosageOrSize: 'Sabonete em barra dermatológico • Pele sensível',
    activeIngredient: 'Agentes Lavantes Suaves + Emolientes Cutâneos',
    description:
      'Sabonete dermatológico de alta tolerância para higiene diária suave da pele sensível de bebés e crianças.',
    usage:
      'Aplicar na pele molhada durante o banho e enxaguar com água abundante.',
    inStock: true,
  },
  {
    id: 'oleoban-sabonete-diario',
    name: 'Oleoban Skin First Sabonete Diário',
    category: 'Beleza',
    image: '/assets/products/oleoban-sabonete-diario.jpg',
    imageAlt: 'Caixa branca Oleoban Skin First Sabonete Diário pele seca e desidratada',
    dosageOrSize: 'Sabonete dermatológico • Pele seca e desidratada',
    activeIngredient: 'Base Lavante Sobre-engordurada Respeitadora do pH Cutâneo',
    description:
      'Sabonete hidratante diário concebido para limpar eficazmente sem remover os lípidos naturais da pele seca.',
    usage:
      'Usar diariamente no banho ou na lavagem frequente das mãos.',
    inStock: true,
  },
  {
    id: 'sensodyne-elixir-cool-mint',
    name: 'Sensodyne Elixir Bucal Cool Mint',
    category: 'Beleza',
    image: '/assets/products/sensodyne-elixir-cool-mint.jpg',
    imageAlt: 'Frasco azul Sensodyne Elixir Bucal Cool Mint sem álcool',
    dosageOrSize: 'Frasco • Colutório sem álcool (Cool Mint)',
    activeIngredient: 'Nitrato de Potássio + Fluoreto de Sódio',
    description:
      'Elixir diário sem álcool que cria uma barreira protectora duradoura contra a sensibilidade dentária e fortalece o esmalte.',
    usage:
      'Bochechar 10 mL durante 1 minuto após a escovagem, duas vezes ao dia, sem enxaguar.',
    inStock: true,
  },
  {
    id: 'plaque-agent-miradent',
    name: 'Plaque Agent Miradent Solução Reveladora',
    category: 'Bebé',
    image: '/assets/products/plaque-agent-miradent.jpg',
    imageAlt: 'Frasco escuro Plaque Agent Miradent solução reveladora sabor pastilha elástica',
    dosageOrSize: 'Frasco com tampa doseadora • 500 mL (sabor pastilha elástica)',
    activeIngredient: 'Corante Alimentar Revelador de Biofilme Bacteriano (sem eritrosina)',
    description:
      'Enxaguante educativo para crianças e adultos que tinge de azul a placa bacteriana antes da escovagem, facilitando a aprendizagem da higiene oral.',
    usage:
      'Bochechar 10 mL antes de escovar durante 30 segundos, cuspir e escovar até remover toda a coloração.',
    inStock: true,
  },
  {
    id: 'interapothek-elixir-total',
    name: 'Interapothek Elixir Bucal Acção Total',
    category: 'Beleza',
    image: '/assets/products/interapothek-elixir-total.jpg',
    imageAlt: 'Frasco lilás Interapothek ia Enjuague Bucal Acción Total',
    dosageOrSize: 'Frasco • 500 mL (Acção Total)',
    activeIngredient: 'Fluoreto de Sódio + Cloreto de Cetilpiridínio',
    description:
      'Elixir bucal de farmácia de acção completa que combate a placa bacteriana, protege as gengivas, fortalece os dentes e refresca o hálito.',
    usage:
      'Realizar bochechos com 15 mL de produto puro após cada escovagem.',
    inStock: true,
  },
  {
    id: 'hextril-solucao-bucal-200ml',
    name: 'Hextril 1mg/mL Solução Bucal 200mL',
    category: 'Medicamentos',
    image: '/assets/products/hextril-solucao-bucal-200ml.jpg',
    imageAlt: 'Caixa azul e rosa Hextril 1mg/mL Solução Bucal Hexetidina 200mL',
    dosageOrSize: 'Frasco com copo medida • 200 mL (1 mg/mL)',
    activeIngredient: 'Hexetidina 1 mg / mL',
    description:
      'Solução antisséptica bucofaríngea de amplo espectro indicada em infecções da boca e garganta, gengivites, aftas e halitose.',
    usage:
      'Bochechar ou gargarejar 15 mL sem diluir durante 30 segundos, 2 a 3 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'elgydium-cicalium-gel',
    name: 'Elgydium Clinic Cicalium Gel Bucal',
    category: 'Medicamentos',
    image: '/assets/products/elgydium-cicalium-gel.jpg',
    imageAlt: 'Caixa branca e azul Elgydium Clinic Cicalium Gel para aftas e lesões bucais',
    dosageOrSize: 'Tubo aplicador de precisão • Gel mucoadesivo',
    activeIngredient: 'Ácido Hialurónico + PVP + Gluconato de Zinco e Taurina',
    description:
      'Gel protector cicatrizante que forma uma película isolante sobre aftas, lesões de aparelhos ortodônticos e pequenas feridas da mucosa oral.',
    usage:
      'Aplicar 3 a 4 vezes ao dia directamente sobre a lesão e evitar comer nos 30 minutos seguintes.',
    inStock: true,
  },
  {
    id: 'betussin-bucal-200ml',
    name: 'Betussin Bucal Colutório 200mL',
    category: 'Medicamentos',
    image: '/assets/products/betussin-bucal-200ml.jpg',
    imageAlt: 'Caixa verde Betussin Bucal Colutório Cloridrato de Benzidamina 1,5mg/mL 200mL',
    dosageOrSize: 'Frasco • 200 mL (1,5 mg/mL)',
    activeIngredient: 'Cloridrato de Benzidamina 1,5 mg / mL',
    description:
      'Colutório anti-inflamatório e analgésico tópico para alívio rápido da dor de garganta, aftas, estomatites e pós-operatório dentário.',
    usage:
      'Bochechar ou gargarejar 15 mL 2 a 3 vezes por dia sem engolir (adultos e crianças > 8 anos).',
    inStock: true,
  },
  {
    id: 'sensodyne-pasta-branqueadora',
    name: 'Sensodyne Pasta Dentífrica Branqueadora',
    category: 'Beleza',
    image: '/assets/products/sensodyne-pasta-branqueadora.jpg',
    imageAlt: 'Caixa branca e azul Sensodyne Blanqueante pasta dentífrica sensibilidade',
    dosageOrSize: 'Bisnaga em caixa • 75 mL (Branqueadora)',
    activeIngredient: 'Nitrato de Potássio 5% + Fluoreto de Sódio',
    description:
      'Dentífrico de uso diário recomendado por dentistas para alívio contínuo da sensibilidade dentária enquanto remove manchas superficiais.',
    usage:
      'Escovar os dentes 2 vezes ao dia durante 2 minutos sem engolir.',
    inStock: true,
  },
  {
    id: 'listerine-total-care-95ml',
    name: 'Listerine Total Care 6 em 1 95mL',
    category: 'Beleza',
    image: '/assets/products/listerine-total-care-95ml.jpg',
    imageAlt: 'Frasco pequeno roxo Listerine Total Care 6 benefícios 95mL',
    dosageOrSize: 'Frasco de viagem • 95 mL (Sabor Menta)',
    activeIngredient: 'Óleos Essenciais Antissépticos + Flúor + Cloreto de Zinco',
    description:
      'Elixir oral completo em formato portátil com 6 benefícios: reduz placa, protege gengivas, fortalece dentes, previne tártaro, branqueia e refresca.',
    usage:
      'Bochechar 20 mL durante 30 segundos após a escovagem manhã e noite.',
    inStock: true,
  },
  {
    id: 'listerine-mentol-500ml',
    name: 'Listerine Mentol Sabor Suave 500mL',
    category: 'Beleza',
    image: '/assets/products/listerine-mentol-500ml.jpg',
    imageAlt: 'Frasco verde Listerine Mentol Sabor Suave Zero Álcool 500mL',
    dosageOrSize: 'Frasco familiar • 500 mL (Zero Álcool)',
    activeIngredient: 'Eucaliptol, Timol, Salicilato de Metilo e Mentol + Flúor',
    description:
      'Enxaguante bucal diário sem álcool de sabor mentol suave que elimina até 99% das bactérias causadoras da placa e mau hálito.',
    usage:
      'Bochechar 20 mL puros durante 30 segundos após escovar os dentes.',
    inStock: true,
  },
  {
    id: 'instituto-espanol-avena-creme',
    name: 'Instituto Español Avena Creme Reparador 150mL',
    category: 'Beleza',
    image: '/assets/products/instituto-espanol-avena-creme.jpg',
    imageAlt: 'Bisnaga creme Instituto Español Avena cotovelos joelhos e calcanhares 150mL',
    dosageOrSize: 'Bisnaga • 150 mL (zonas muito secas)',
    activeIngredient: 'Extracto Natural de Aveia + Agentes Reparadores e Emolientes',
    description:
      'Creme reparador intensivo formulado especificamente para zonas ásperas e muito secas como cotovelos, joelhos e calcanhares.',
    usage:
      'Aplicar diariamente nas zonas afectadas massajando até total absorção.',
    inStock: true,
  },
  {
    id: 'dis-chem-niacin-b3-60',
    name: 'Dis-Chem Gold Niacin Vitamin B3 60 Comprimidos',
    category: 'Suplementos',
    image: '/assets/products/dis-chem-niacin-b3-60.jpg',
    imageAlt: 'Frasco âmbar Dis-Chem Gold Niacin Vitamin B3 60 comprimidos',
    dosageOrSize: 'Frasco com 60 comprimidos',
    activeIngredient: 'Niacina (Vitamina B3 / Ácido Nicotínico)',
    description:
      'Suplemento de Vitamina B3 que contribui para o normal metabolismo produtor de energia, função nervosa e manutenção de pele saudável.',
    usage:
      'Tomar 1 comprimido por dia com uma refeição ou conforme indicação clínica.',
    inStock: true,
  },
  {
    id: 'instituto-espanol-aloe-locao',
    name: 'Instituto Español Aloe Vera Loção Corporal 500mL',
    category: 'Beleza',
    image: '/assets/products/instituto-espanol-aloe-locao.jpg',
    imageAlt: 'Frasco verde claro Instituto Español Aloe Vera Loção Hidratante 500mL',
    dosageOrSize: 'Frasco • 500 mL (100% Aloe natural)',
    activeIngredient: 'Aloe Vera Natural Hidratante e Calmante',
    description:
      'Loção corporal de rápida absorção para mãos e corpo com alto teor de Aloe Vera natural, suavizando e regenerando a pele.',
    usage:
      'Aplicar em todo o corpo após o banho ou sempre que desejar sensação de frescura.',
    inStock: true,
  },
  {
    id: 'epiomax-baby-body-wash',
    name: 'Epiomax Baby & Junior Body Wash 450mL',
    category: 'Bebé',
    image: '/assets/products/epiomax-baby-body-wash.jpg',
    imageAlt: 'Frasco lilás com bomba Epiomax Baby & Junior Body Wash 450mL',
    dosageOrSize: 'Frasco doseador • 450 mL (pH equilibrado sem sabão)',
    activeIngredient: 'Emoliente Suave sem Sabão, Sem Fragrância nem Corantes',
    description:
      'Gel de banho dermatológico sem sabão e com pH equilibrado para bebés e crianças com pele seca, sensível ou tendência atópica.',
    usage:
      'Aplicar sobre a pele húmida no banho, ensaboar suavemente e enxaguar.',
    inStock: true,
  },
  {
    id: 'nivea-body-milk-nutritivo',
    name: 'Nivea Body Milk Nutritivo 5 em 1',
    category: 'Beleza',
    image: '/assets/products/nivea-body-milk-nutritivo.jpg',
    imageAlt: 'Frasco azul clássico Nivea Body Milk Nutritivo 5 em 1 48h hidratação',
    dosageOrSize: 'Frasco • 400 mL (Pele Seca a Muito Seca)',
    activeIngredient: 'Óleo de Amêndoas + Vitamina E + Sérum de Hidratação Profunda',
    description:
      'Leite corporal nutritivo clássico Nivea com cuidado completo 5-em-1 que garante hidratação intensiva durante 48 horas.',
    usage:
      'Aplicar diariamente por todo o corpo insistindo nas zonas mais secas.',
    inStock: true,
  },
  {
    id: 'instituto-espanol-aloe-oleo',
    name: 'Instituto Español Aloe Vera Óleo Corporal 400mL',
    category: 'Beleza',
    image: '/assets/products/instituto-espanol-aloe-oleo.jpg',
    imageAlt: 'Frasco transparente Instituto Español Aloe Vera Aceite Corporal 400mL',
    dosageOrSize: 'Frasco • 400 mL (13,6 fl. oz.)',
    activeIngredient: 'Óleo Corporal com Extracto de Aloe Vera 100% Natural',
    description:
      'Óleo corporal nutritivo com Aloe Vera que sela a hidratação natural após o duche e acalma a pele seca ou sensibilizada.',
    usage:
      'Aplicar na pele ainda húmida após o banho ou em massagens corporais.',
    inStock: true,
  },
  {
    id: 'instituto-espanol-rosa-mosqueta',
    name: 'Instituto Español Rosa Mosqueta Óleo Corporal 400mL',
    category: 'Beleza',
    image: '/assets/products/instituto-espanol-rosa-mosqueta.jpg',
    imageAlt: 'Frasco rosado Instituto Español Aceite Corporal Rosa Mosqueta 400mL',
    dosageOrSize: 'Frasco • 400 mL (banho, duche e massagem)',
    activeIngredient: 'Óleo de Rosa Mosqueta + Agentes Acondicionadores Cutâneos',
    description:
      'Óleo corporal regenerador rico em ácidos gordos essenciais de Rosa Mosqueta para melhorar elasticidade, cicatrizes e luminosidade da pele.',
    usage:
      'Massajar na pele húmida ou seca após o banho.',
    inStock: true,
  },
  {
    id: 'instituto-espanol-avena-creme-400ml',
    name: 'Instituto Español Avena Creme Hidratante Mãos e Corpo 400mL',
    category: 'Beleza',
    image: '/assets/products/instituto-espanol-avena-creme-400ml.jpg',
    imageAlt: 'Boião redondo Instituto Español Avena Creme Hidratante Mãos e Corpo 400mL',
    dosageOrSize: 'Boião • 400 mL (100% Aveia natural)',
    activeIngredient: 'Extracto Natural de Aveia + Agentes Emolientes e Humectantes',
    description:
      'Creme hidratante de textura rica com aveia 100% natural para nutrir, suavizar e devolver elasticidade à pele das mãos e corpo.',
    usage:
      'Aplicar diariamente nas mãos e corpo após o banho com massagem suave.',
    inStock: true,
  },
  {
    id: 'instituto-espanol-avena-locao',
    name: 'Instituto Español Avena Loção Hidratante Corporal',
    category: 'Beleza',
    image: '/assets/products/instituto-espanol-avena-locao.jpg',
    imageAlt: 'Frasco bege Instituto Español Avena Loção Hidratante Mãos e Corpo',
    dosageOrSize: 'Frasco • Loção hidratante mãos e corpo',
    activeIngredient: 'Aveia Natural + Lípidos Hidratantes de Absorção Rápida',
    description:
      'Loção corporal fluida à base de aveia natural indicada para hidratação diária de pele seca e sensível sem sensação oleosa.',
    usage:
      'Espalhar por todo o corpo após o duche até absorção completa.',
    inStock: true,
  },
  {
    id: 'instituto-espanol-rosa-mosqueta-creme',
    name: 'Instituto Español Rosa Mosqueta Creme Regenerador 400mL',
    category: 'Beleza',
    image: '/assets/products/instituto-espanol-rosa-mosqueta-creme.jpg',
    imageAlt: 'Boião Instituto Español Rosa Mosqueta Creme Regenerador 400mL',
    dosageOrSize: 'Boião • 400 mL (com Ácido Hialurónico)',
    activeIngredient: 'Óleo de Rosa Mosqueta + Ácido Hialurónico',
    description:
      'Creme corporal regenerador enriquecido com ácido hialurónico para prevenir estrias, melhorar a firmeza e hidratar profundamente.',
    usage:
      'Aplicar de manhã e à noite com massagens circulares nas zonas mais ressequidas ou propensas a estrias.',
    inStock: true,
  },
  {
    id: 'polygynax-12-capsulas',
    name: 'Polygynax 12 Cápsulas Vaginais',
    category: 'Medicamentos',
    image: '/assets/products/polygynax-12-capsulas.jpg',
    imageAlt: 'Caixa cinzenta Polygynax 12 cápsulas vaginais Innotech',
    dosageOrSize: 'Caixa com 12 cápsulas vaginais',
    activeIngredient: 'Sulfato de Neomicina + Sulfato de Polimixina B + Nistatina',
    description:
      'Associação antibacteriana e antifúngica de acção local indicada no tratamento de vaginites infecciosas bacterianas, fúngicas ou mistas.',
    usage:
      'Introduzir 1 cápsula profundamente na vagina ao deitar durante 12 dias consecutivos.',
    inStock: true,
  },
  {
    id: 'microgynon-21-comp',
    name: 'Microgynon 21 Comprimidos Bayer',
    category: 'Medicamentos',
    image: '/assets/products/microgynon-21-comp.jpg',
    imageAlt: 'Caixa branca e verde Microgynon 21 comprimidos revestidos Bayer',
    dosageOrSize: 'Blister com 21 comprimidos revestidos',
    activeIngredient: 'Levonorgestrel 0,15 mg + Etinilestradiol 0,03 mg',
    description:
      'Contraceptivo oral combinado monofásico de referência para prevenção da gravidez e regularização do ciclo menstrual.',
    usage:
      'Tomar 1 comprimido por dia à mesma hora durante 21 dias, seguido de pausa de 7 dias.',
    inStock: true,
  },
  {
    id: 'minipop-75mcg-28',
    name: 'Minipop 75 mcg Desogestrel 28 Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/minipop-75mcg-28.jpg',
    imageAlt: 'Caixa branca e rosa Minipop 75 mcg Desogestrel 28 comprimidos',
    dosageOrSize: 'Caixa com 28 comprimidos revestidos • 75 µg',
    activeIngredient: 'Desogestrel 75 µg',
    description:
      'Contraceptivo oral progestagénico sem estrogénios, adequado durante a amamentação ou para mulheres que não toleram estrogénios.',
    usage:
      'Tomar 1 comprimido diariamente à mesma hora de forma contínua sem intervalos entre embalagens.',
    inStock: true,
  },
  {
    id: 'lutenyl-5mg-10',
    name: 'Lutenyl 5 mg 10 Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/lutenyl-5mg-10.jpg',
    imageAlt: 'Caixa branca Lutenyl 5 mg Acetato de Nomegestrol 10 comprimidos',
    dosageOrSize: 'Caixa com 10 comprimidos sulcados • 5 mg',
    activeIngredient: 'Acetato de Nomegestrol 5 mg',
    description:
      'Progestagénio indicado em distúrbios ginecológicos ligados a insuficiência luteínica, irregularidades menstruais e síndrome pré-menstrual.',
    usage:
      'Tomar conforme esquema e duração do ciclo prescritos pelo médico ginecologista.',
    inStock: true,
  },
  {
    id: 'monogynax-12-ovulos',
    name: 'Monogynax 12 Cápsulas Vaginais',
    category: 'Medicamentos',
    image: '/assets/products/monogynax-12-ovulos.jpg',
    imageAlt: 'Caixa roxa e branca Monogynax 2x6 cápsulas vaginais',
    dosageOrSize: 'Caixa com 12 cápsulas moles vaginais (2 x 6)',
    activeIngredient: 'Sulfato de Neomicina + Sulfato de Polimixina B + Nistatina',
    description:
      'Tratamento tópico vaginal de amplo espectro contra infecções ginecológicas por bactérias sensíveis e Candida albicans.',
    usage:
      'Aplicar 1 cápsula por via vaginal antes de deitar, conforme indicação médica.',
    inStock: true,
  },
  {
    id: 'nalbix-100mg-vaginal',
    name: 'Nalbix 100 mg Comprimidos Vaginais Azevedos',
    category: 'Medicamentos',
    image: '/assets/products/nalbix-100mg-vaginal.jpg',
    imageAlt: 'Caixa amarela e azul Nalbix 100 mg 6 comprimidos vaginais Azevedos',
    dosageOrSize: 'Caixa com 6 comprimidos vaginais • 100 mg',
    activeIngredient: 'Clotrimazol 100 mg',
    description:
      'Antifúngico vaginal indicado no tratamento de candidíase vulvovaginal, aliviando prurido, ardor e corrimento.',
    usage:
      'Introduzir 1 comprimido vaginal profundamente à noite ao deitar durante 6 noites consecutivas.',
    inStock: true,
  },
  {
    id: 'nistatina-vaginal-100000ui',
    name: 'Nistatina Comprimidos Vaginais 100.000 UI 10 Comp.',
    category: 'Medicamentos',
    image: '/assets/products/nistatina-vaginal-100000ui.jpg',
    imageAlt: 'Caixa rosa Nistatina Vaginais Comprimidos BP 100000 UI com aplicador',
    dosageOrSize: 'Caixa com 10 comprimidos vaginais + 1 aplicador • 100.000 UI',
    activeIngredient: 'Nistatina 100.000 UI',
    description:
      'Antimicótico local com aplicador próprio indicado no tratamento da candidíase vaginal.',
    usage:
      'Inserir 1 comprimido vaginal profundamente ao deitar com o aplicador durante 10 a 14 dias.',
    inStock: true,
  },
  {
    id: 'norlevo-1-5mg',
    name: 'NorLevo 1,5 mg Contracepção de Emergência',
    category: 'Medicamentos',
    image: '/assets/products/norlevo-1-5mg.jpg',
    imageAlt: 'Caixa branca e verde NorLevo 1,5 mg 1 comprimido HRA Pharma',
    dosageOrSize: 'Caixa com 1 comprimido dose única • 1,5 mg',
    activeIngredient: 'Levonorgestrel 1,5 mg',
    description:
      'Contracetivo oral de emergência HRA Pharma indicado para prevenção da gravidez até 72 horas após relação sexual desprotegida.',
    usage:
      'Tomar 1 comprimido único com água o mais rapidamente possível após a relação desprotegida.',
    inStock: true,
  },
  {
    id: 'ovulogen-fertilidade',
    name: 'Ovulogen Fertilidade Feminina Cápsulas',
    category: 'Suplementos',
    image: '/assets/products/ovulogen-fertilidade.jpg',
    imageAlt: 'Caixa roxa Ovulogen Fertilidade Feminina New Cesamex',
    dosageOrSize: 'Caixa de cápsulas de apoio à fertilidade',
    activeIngredient: 'Complexo Nutricional Pré-Concepcional e Antioxidante Feminino',
    description:
      'Suplemento concebido para apoiar a ovulação regular, qualidade ovocitária e equilíbrio reprodutivo da mulher em fase pré-concepcional.',
    usage:
      'Tomar a dose diária recomendada com um copo de água às refeições.',
    inStock: true,
  },
  {
    id: 'pilula-72h-1-5mg',
    name: 'Pílula 72 H 1,5 mg New Cesamex',
    category: 'Medicamentos',
    image: '/assets/products/pilula-72h-1-5mg.jpg',
    imageAlt: 'Caixa branca e magenta Pílula 72 H 1 comprimido 1,5 mg New Cesamex',
    dosageOrSize: 'Caixa com 1 comprimido dose única • 1,5 mg',
    activeIngredient: 'Levonorgestrel BP 1,5 mg',
    description:
      'Contracepção de emergência em toma única para prevenir gravidez indesejada dentro de 72 horas após falha ou ausência contraceptiva.',
    usage:
      'Ingerir 1 comprimido único logo que possível, preferencialmente nas primeiras 12 horas.',
    inStock: true,
  },
  {
    id: 'gino-canesten-6-dias',
    name: 'Gino-Canesten 6 Dias Comprimidos Vaginais',
    category: 'Medicamentos',
    image: '/assets/products/gino-canesten-6-dias.jpg',
    imageAlt: 'Caixa rosa Gino-Canesten 6 Dias 6 comprimidos vaginais com aplicador',
    dosageOrSize: 'Caixa com 6 comprimidos vaginais + aplicador • 100 mg',
    activeIngredient: 'Clotrimazol 100 mg',
    description:
      'Esquema terapêutico de 6 dias para infecções vaginais por fungos e candidíase recorrente, aliviando comichão e corrimento.',
    usage:
      'Aplicar 1 comprimido vaginal à noite durante 6 dias consecutivos com ajuda do aplicador.',
    inStock: true,
  },
  {
    id: 'gogynax-trio-7',
    name: 'Gogynax Trio 7 Cápsulas Vaginais',
    category: 'Medicamentos',
    image: '/assets/products/gogynax-trio-7.jpg',
    imageAlt: 'Caixa magenta Gogynax Trio 7 cápsulas vaginais com aplicador',
    dosageOrSize: 'Caixa com 7 cápsulas vaginais + aplicador',
    activeIngredient: 'Clotrimazol 100 mg + Metronidazol 500 mg + Neomicina',
    description:
      'Associação tripla antibacteriana, antiprotozoária e antifúngica para vaginites mistas por Candida, Trichomonas e bactérias.',
    usage:
      'Inserir 1 cápsula vaginal ao deitar durante 7 noites consecutivas.',
    inStock: true,
  },
  {
    id: 'gogynax-1-dia',
    name: 'Gogynax 1 Dia Comprimido Vaginal',
    category: 'Medicamentos',
    image: '/assets/products/gogynax-1-dia.jpg',
    imageAlt: 'Caixa rosa horizontal Gogynax 1 Dia dose única com aplicador',
    dosageOrSize: 'Caixa dose única • 1 comprimido vaginal 500 mg + aplicador',
    activeIngredient: 'Clotrimazol 500 mg',
    description:
      'Tratamento antifúngico em dose única diurna ou nocturna de 1 dia contra candidíase vulvovaginal.',
    usage:
      'Introduzir o comprimido vaginal único profundamente na vagina ao deitar.',
    inStock: true,
  },
  {
    id: 'gravinext-teste-gravidez',
    name: 'Gravinext Teste de Gravidez Rápido',
    category: 'Beleza',
    image: '/assets/products/gravinext-teste-gravidez.jpg',
    imageAlt: 'Caixa branca e laranja Gravinext Teste de Gravidez precisão superior a 99%',
    dosageOrSize: 'Unidade individual • Uso adulto (precisão > 99%)',
    activeIngredient: 'Dispositivo Imunocromatográfico Detector de hCG Urinária',
    description:
      'Teste rápido de autodiagnóstico urinário para detecção precoce e fiável da hormona da gravidez.',
    usage:
      'Colocar a ponta absorvente em contacto com a urina durante alguns segundos e ler o resultado após 3 minutos.',
    inStock: true,
  },
  {
    id: 'nalbix-creme-30g',
    name: 'Nalbix Creme Dermatológico 30g',
    category: 'Medicamentos',
    image: '/assets/products/nalbix-creme-30g.jpg',
    imageAlt: 'Caixa azul e amarela Nalbix 30g creme antifúngico',
    dosageOrSize: 'Bisnaga • 30 g (Uso tópico)',
    activeIngredient: 'Clotrimazol 10 mg / g (1%)',
    description:
      'Creme antifúngico de amplo espectro para micoses cutâneas, pé-de-atleta, frieiras, candidíase externa e pitiríase.',
    usage:
      'Aplicar camada fina nas zonas afectadas 2 a 3 vezes ao dia durante 2 a 4 semanas.',
    inStock: true,
  },
  {
    id: 'mamaway-teste-gravidez',
    name: 'Mamaway Teste de Gravidez de Um Passo',
    category: 'Beleza',
    image: '/assets/products/mamaway-teste-gravidez.jpg',
    imageAlt: 'Caixa azul e amarela Mamaway Teste de Gravidez em caneta 1 unidade',
    dosageOrSize: 'Caixa com 1 teste em caneta • Precisão 99%',
    activeIngredient: 'Dispositivo de Fluxo Lateral Anti-hCG',
    description:
      'Teste de gravidez de um passo em formato caneta higiénico e ergonómico com leitura clara de resultados.',
    usage:
      'Expor a ponta absorvente ao jacto urinário por 5 segundos e aguardar a leitura na janela.',
    inStock: true,
  },
  {
    id: 'manocytis-vias-urinarias',
    name: 'Manocytis Saúde das Vias Urinárias 14 Saquetas',
    category: 'Suplementos',
    image: '/assets/products/manocytis-vias-urinarias.jpg',
    imageAlt: 'Caixa branca Manocytis Saúde e Bem-Estar das Vias Urinárias com arando',
    dosageOrSize: 'Caixa com 14 saquetas • D-Manose + Arando Vermelho',
    activeIngredient: 'D-Manose + Extracto de Arando Vermelho + Vitamina C',
    description:
      'Suplemento alimentar desenvolvido para promover o conforto urinário e ajudar na prevenção de desconfortos recorrentes das vias urinárias.',
    usage:
      'Dissolver 1 saqueta num copo de água por dia, de preferência à noite após esvaziar a bexiga.',
    inStock: true,
  },
  {
    id: 'mamae-perfeita-teste-gravidez',
    name: 'Mamãe Perfeita Teste Rápido de Gravidez',
    category: 'Beleza',
    image: '/assets/products/mamae-perfeita-teste-gravidez.jpg',
    imageAlt: 'Caixa rosa Mamãe Perfeita Melhor Teste de Gravidez Rápido de Uma Etapa',
    dosageOrSize: 'Teste rápido urinário de uma etapa',
    activeIngredient: 'Dispositivo de Diagnóstico In Vitro Detector de hCG',
    description:
      'Teste de gravidez de elevada sensibilidade e leitura simples em poucos minutos a partir do primeiro dia de atraso menstrual.',
    usage:
      'Seguir as instruções do folheto utilizando de preferência a primeira urina da manhã.',
    inStock: true,
  },
  {
    id: 'fusonys-nistatina-14',
    name: 'Fusonys Nistatina Óvulos Vaginais 100.000 UI 14 Óvulos',
    category: 'Medicamentos',
    image: '/assets/products/fusonys-nistatina-14.jpg',
    imageAlt: 'Caixa rosa Fusonys Nistatina Óvulos Vaginais 100000 UI 1x14 óvulos',
    dosageOrSize: 'Caixa com 14 óvulos vaginais • 100.000 UI',
    activeIngredient: 'Nistatina 100.000 UI',
    description:
      'Antifúngico tópico em óvulos indicado para o tratamento completo de 14 dias da candidíase vaginal.',
    usage:
      'Introduzir 1 óvulo vaginal à noite antes de dormir durante 14 dias seguidos.',
    inStock: true,
  },
  {
    id: 'gogynax-6-capsulas',
    name: 'Gogynax 6 Cápsulas Vaginais',
    category: 'Medicamentos',
    image: '/assets/products/gogynax-6-capsulas.jpg',
    imageAlt: 'Caixa magenta Gogynax 6 cápsulas vaginais com aplicador',
    dosageOrSize: 'Caixa com 6 comprimidos/cápsulas vaginais + aplicador',
    activeIngredient: 'Metronidazol 500 mg + Clotrimazol 100 mg',
    description:
      'Terapêutica ginecológica combinada de acção antifúngica e antiprotozoária para vaginites bacterianas, fúngicas e por Trichomonas.',
    usage:
      'Aplicar 1 unidade por via vaginal à noite durante 6 dias consecutivos.',
    inStock: true,
  },
  {
    id: 'androcur-100mg',
    name: 'Androcur 100 mg Bayer',
    category: 'Medicamentos',
    image: '/assets/products/androcur-100mg.jpg',
    imageAlt: 'Caixa cinzenta e castanha Androcur 100 mg Acetato de Ciproterona Bayer',
    dosageOrSize: 'Caixa de comprimidos • 100 mg',
    activeIngredient: 'Acetato de Ciproterona 100 mg',
    description:
      'Antiandrogénio potente utilizado sob prescrição médica especializada em situações dependentes de androgénios.',
    usage:
      'Tomar exactamente segundo prescrição do médico especialista, após as refeições.',
    inStock: true,
  },
  {
    id: 'anestocil-colirio-10ml',
    name: 'Anestocil 4 mg/mL Colírio Edol 10mL',
    category: 'Medicamentos',
    image: '/assets/products/anestocil-colirio-10ml.jpg',
    imageAlt: 'Caixa azul e amarela Anestocil Cloridrato de Oxibuprocaína 4mg/mL colírio 10mL Edol',
    dosageOrSize: 'Frasco conta-gotas • 10 mL (4 mg/mL)',
    activeIngredient: 'Cloridrato de Oxibuprocaína 4 mg / mL',
    description:
      'Colírio anestésico de superfície rápida utilizado em procedimentos oftálmicos, tonometria e remoção de corpos estranhos oculares.',
    usage:
      'Aplicação exclusiva sob orientação e supervisão de profissional de saúde ocular.',
    inStock: true,
  },
  {
    id: 'brexelent-natural-100g',
    name: 'Brexelent Natural Creme Firmeza 100g',
    category: 'Beleza',
    image: '/assets/products/brexelent-natural-100g.jpg',
    imageAlt: 'Caixa rosa Brexelent Natural 100g creme corporal firmeza do busto',
    dosageOrSize: 'Bisnaga em caixa • 100 g',
    activeIngredient: 'Extractos Botânicos Tonificantes e Hidratantes Naturais',
    description:
      'Creme cosmético corporal formulado para hidratar, tonificar e melhorar a firmeza e elasticidade da pele do busto e decote.',
    usage:
      'Aplicar duas vezes ao dia com massagens circulares ascendentes até absorção total.',
    inStock: true,
  },
  {
    id: 'candimilt-200mg-3',
    name: 'Candimilt Clotrimazol 200 mg 3 Cápsulas Vaginais',
    category: 'Medicamentos',
    image: '/assets/products/candimilt-200mg-3.jpg',
    imageAlt: 'Caixa branca e laranja Candimilt Clotrimazol 200 mg 3 cápsulas vaginais',
    dosageOrSize: 'Caixa com 3 cápsulas vaginais • 200 mg',
    activeIngredient: 'Clotrimazol 200 mg',
    description:
      'Tratamento antifúngico prático de 3 dias para infecções vaginais causadas por leveduras e Candida.',
    usage:
      'Introduzir 1 cápsula profundamente na vagina ao deitar durante 3 noites seguidas.',
    inStock: true,
  },
  {
    id: 'candisten-v6-100mg',
    name: 'Candisten-V6 Clotrimazol 100 mg 6 Comprimidos Vaginais',
    category: 'Medicamentos',
    image: '/assets/products/candisten-v6-100mg.jpg',
    imageAlt: 'Caixa salmão Candisten-V6 Clotrimazol 100 mg 6 comprimidos vaginais com aplicador',
    dosageOrSize: 'Caixa com 6 comprimidos vaginais + aplicador • 100 mg',
    activeIngredient: 'Clotrimazol 100 mg',
    description:
      'Comprimidos vaginais antimicóticos de amplo espectro indicados para candidíase vulvovaginal e infecções associadas.',
    usage:
      'Inserir 1 comprimido vaginal à noite com o aplicador durante 6 dias.',
    inStock: true,
  },
  {
    id: 'cerazette-75mcg',
    name: 'Cerazette 75 mcg Desogestrel Organon',
    category: 'Medicamentos',
    image: '/assets/products/cerazette-75mcg.jpg',
    imageAlt: 'Caixa branca e amarela Cerazette 75 microgramas Desogestrel Organon',
    dosageOrSize: 'Blister mensal de 28 comprimidos • 75 µg',
    activeIngredient: 'Desogestrel 75 µg',
    description:
      'Pílula contraceptiva oral exclusiva de progestagénio de referência Organon, segura durante a amamentação.',
    usage:
      'Tomar 1 comprimido todos os dias à mesma hora sem interrupção entre caixas.',
    inStock: true,
  },
  {
    id: 'esmya-5mg-28',
    name: 'Esmya 5 mg 28 Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/esmya-5mg-28.jpg',
    imageAlt: 'Caixa azul Esmya 5 mg Acetato de Ulipristal 28 comprimidos Gedeon Richter',
    dosageOrSize: 'Caixa com 28 comprimidos • 5 mg',
    activeIngredient: 'Acetato de Ulipristal 5 mg',
    description:
      'Modulador selectivo dos receptores da progesterona indicado no tratamento médico especializado de miomas uterinos sintomáticos.',
    usage:
      'Tomar 1 comprimido por dia estritamente sob prescrição e vigilância médica.',
    inStock: true,
  },
  {
    id: 'ferro-gradumet-60',
    name: 'Ferro-Gradumet 329,7 mg 60 Comprimidos',
    category: 'Suplementos',
    image: '/assets/products/ferro-gradumet-60.jpg',
    imageAlt: 'Caixa branca Ferro-Gradumet 329,7 mg Sulfato Ferroso 60 comprimidos libertação prolongada',
    dosageOrSize: 'Caixa com 60 comprimidos libertação prolongada • 329,7 mg',
    activeIngredient: 'Sulfato Ferroso 329,7 mg (equivalente a 105 mg de ferro elementar)',
    description:
      'Suplemento de ferro de libertação controlada concebido para melhorar a tolerância gástrica na prevenção e tratamento de anemias ferropénicas.',
    usage:
      'Tomar 1 comprimido inteiro ao dia com o estômago vazio ou conforme indicação médica.',
    inStock: true,
  },
  {
    id: 'gestacare-lactacao-60',
    name: 'Gestacare Lactação 60 Cápsulas Lifewell',
    category: 'Suplementos',
    image: '/assets/products/gestacare-lactacao-60.jpg',
    imageAlt: 'Caixa branca e rosa Gestacare Lactação 60 cápsulas Lifewell com bebé',
    dosageOrSize: 'Caixa com 60 cápsulas • Pós-parto e Amamentação',
    activeIngredient: 'Ácido Fólico (Quatrefolic) + Ómega-3 Vegetal + Silimarina + Cálcio + Taurina',
    description:
      'Suplemento alimentar específico para a mulher no pós-parto e aleitamento, apoiando a recuperação materna e a qualidade nutricional do leite.',
    usage:
      'Tomar a dose diária recomendada com um copo de água após uma refeição.',
    inStock: true,
  },
  {
    id: 'folemia-5mg-30',
    name: 'Folemia Ácido Fólico 5 mg 30 Comprimidos',
    category: 'Suplementos',
    image: '/assets/products/folemia-5mg-30.jpg',
    imageAlt: 'Caixa branca e rosa Folemia Ácido Fólico 5 mg 30 comprimidos',
    dosageOrSize: 'Caixa com 30 comprimidos • 5 mg',
    activeIngredient: 'Ácido Fólico (Vitamina B9) 5 mg',
    description:
      'Suplemento de ácido fólico de elevada dosagem indicado em anemias megaloblásticas e planeamento pré-concepcional sob recomendação clínica.',
    usage:
      'Tomar 1 comprimido por dia com água, salvo outra prescrição médica.',
    inStock: true,
  },
  {
    id: 'gestacare-gestacao-30',
    name: 'Gestacare Gestação 30 Cápsulas Moles Lifewell',
    category: 'Suplementos',
    image: '/assets/products/gestacare-gestacao-30.jpg',
    imageAlt: 'Caixa branca e rosa Gestacare Gestação 30 cápsulas moles Lifewell',
    dosageOrSize: 'Caixa com 30 cápsulas moles • Pré-concepção e Gravidez',
    activeIngredient: 'Quatrefolic (Ácido Fólico activo) + Ómega-3 DHA + Iodo + Colina + Gengibre + Ferro',
    description:
      'Multivitamínico completo para a gravidez que aporta nutrientes essenciais para o desenvolvimento fetal e bem-estar da grávida.',
    usage:
      'Tomar 1 cápsula mole por dia com um copo de água às refeições.',
    inStock: true,
  },
  {
    id: 'acido-folico-generis-5mg',
    name: 'Ácido Fólico Generis 5 mg 60 Comprimidos',
    category: 'Suplementos',
    image: '/assets/products/acido-folico-generis-5mg.jpg',
    imageAlt: 'Caixa verde Ácido Fólico Generis 5 mg 60 comprimidos',
    dosageOrSize: 'Caixa com 60 comprimidos • 5 mg',
    activeIngredient: 'Ácido Fólico 5 mg',
    description:
      'Comprimidos de Vitamina B9 indicados na prevenção e tratamento de estados carenciais de folatos e apoio hematológico.',
    usage:
      'Tomar 1 comprimido diariamente conforme orientação médica ou farmacêutica.',
    inStock: true,
  },
  {
    id: 'lifestyle-b12-folic-acid',
    name: 'Lifestyle Health B12 + Ácido Fólico 60 Comprimidos Sublinguais',
    category: 'Suplementos',
    image: '/assets/products/lifestyle-b12-folic-acid.jpg',
    imageAlt: 'Frasco branco e azul Lifestyle Health B12 + Folic Acid 60 comprimidos sublinguais',
    dosageOrSize: 'Frasco com 60 comprimidos sublinguais de dissolução lenta',
    activeIngredient: 'Vitamina B12 + Ácido Fólico (Vitamina B9)',
    description:
      'Fórmula sublingual de elevada absorção que apoia a formação normal de glóbulos vermelhos, sistema nervoso e redução do cansaço.',
    usage:
      'Deixar dissolver 1 comprimido sob a língua diariamente.',
    inStock: true,
  },
  {
    id: 'biyode-fertility-gummies',
    name: 'Biyiodé Fertility Gummies 60 Gomas',
    category: 'Suplementos',
    image: '/assets/products/biyode-fertility-gummies.jpg',
    imageAlt: 'Frasco vermelho Biyiodé Fertility Gummies 60 gomas saúde feminina',
    dosageOrSize: 'Frasco com 60 gomas • Apoio ao equilíbrio hormonal feminino',
    activeIngredient: 'Mio-Inositol + Folato + Vitaminas D, B6, B12 e Zinco',
    description:
      'Gomas mastigáveis formuladas para apoiar a regulação do ciclo feminino, equilíbrio hormonal e preparação nutricional da mulher.',
    usage:
      'Mastigar 2 gomas ao dia juntamente com uma refeição.',
    inStock: true,
  },
  {
    id: 'climacare-menopausa-30',
    name: 'Climacare Menopausa 30 Cápsulas Lifewell',
    category: 'Suplementos',
    image: '/assets/products/climacare-menopausa-30.jpg',
    imageAlt: 'Caixa branca Climacare Menopausa 30 cápsulas Lifewell',
    dosageOrSize: 'Caixa com 30 cápsulas • 1 cápsula por dia',
    activeIngredient: 'Isoflavonas + Óleo de Onagra + Vitaminas B6, D3 e E',
    description:
      'Suplemento alimentar desenvolvido para atenuar afrontamentos, suores nocturnos e promover o conforto feminino durante a menopausa.',
    usage:
      'Tomar 1 cápsula por dia com água após o pequeno-almoço.',
    inStock: true,
  },
  {
    id: 'lomexin-creme-20mg',
    name: 'Lomexin 20 mg/g Creme Antifúngico',
    category: 'Medicamentos',
    image: '/assets/products/lomexin-creme-20mg.jpg',
    imageAlt: 'Caixa branca e amarela Lomexin 20 mg/g creme uso externo',
    dosageOrSize: 'Bisnaga de creme • 20 mg/g (2%)',
    activeIngredient: 'Nitrato de Fenticonazol 20 mg / g',
    description:
      'Creme antifúngico e antibacteriano de uso tópico indicado em dermatomicoses, candidíase cutânea e infecções genitais externas.',
    usage:
      'Aplicar 1 a 2 vezes por dia na área afectada limpa e seca.',
    inStock: true,
  },
  {
    id: 'kormesic-minoxidil-5-creme',
    name: 'Kormesic 5% Minoxidil com Biotina Creme Capilar',
    category: 'Beleza',
    image: '/assets/products/kormesic-minoxidil-5-creme.jpg',
    imageAlt: 'Caixa preta e dourada Kormesic 5% Minoxidil with Biotin Massage Cream 100g',
    dosageOrSize: 'Boião em caixa • 100 g (5% Minoxidil + Biotina)',
    activeIngredient: 'Minoxidil 5% + Biotina + Agentes Estimulantes Foliculares',
    description:
      'Creme capilar revitalizante de massagem concebido para estimular os folículos pilosos, fortalecer a raiz e travar a queda capilar.',
    usage:
      'Aplicar pequena quantidade no couro cabeludo ou barba e massajar durante 2 a 3 minutos.',
    inStock: true,
  },
  {
    id: 'moviplus-gel-150g',
    name: 'Moviplus Gel Tópico 150g',
    category: 'Medicamentos',
    image: '/assets/products/moviplus-gel-150g.jpg',
    imageAlt: 'Caixa branca e azul Moviplus Gel 150g anti-inflamatório tópico',
    dosageOrSize: 'Bisnaga familiar de gel • 150 g',
    activeIngredient: 'Etofenamato 50 mg / g (5%)',
    description:
      'Gel analgésico e anti-inflamatório tópico de grande formato para alívio de dores musculares, entorses, contusões e dores reumáticas.',
    usage:
      'Aplicar uma tira de gel na zona dolorosa 3 vezes ao dia com massagem suave.',
    inStock: true,
  },
  {
    id: 'nalbix-creme-20g',
    name: 'Nalbix 10 mg/g Creme 20g Azevedos',
    category: 'Medicamentos',
    image: '/assets/products/nalbix-creme-20g.jpg',
    imageAlt: 'Caixa amarela e azul Nalbix 10 mg/g Creme bisnaga 20g Azevedos',
    dosageOrSize: 'Bisnaga de creme • 20 g (10 mg/g)',
    activeIngredient: 'Clotrimazol 10 mg / g',
    description:
      'Creme antimicótico Azevedos indicado no tratamento tópico de tinhas, candidíases cutâneas e eritrasma.',
    usage:
      'Aplicar 2 a 3 vezes por dia sobre a pele limpa e seca.',
    inStock: true,
  },
  {
    id: 'nizoral-creme-20mg',
    name: 'Nizoral 20 mg/g Creme Cetoconazol Stada',
    category: 'Medicamentos',
    image: '/assets/products/nizoral-creme-20mg.jpg',
    imageAlt: 'Caixa branca e amarela Nizoral 20 mg/g creme Cetoconazol Stada 30g',
    dosageOrSize: 'Bisnaga de creme • 30 g (20 mg/g)',
    activeIngredient: 'Cetoconazol 20 mg / g',
    description:
      'Antifúngico tópico de referência indicado para dermatite seborreica, pé-de-atleta, tinea cruris, tinea corporis e pitiríase versicolor.',
    usage:
      'Aplicar 1 vez ao dia sobre a região afectada e zona circundante.',
    inStock: true,
  },
  {
    id: 'pantelmin-suspensao-30ml',
    name: 'Pantelmin 20 mg/mL Suspensão Oral 30mL',
    category: 'Medicamentos',
    image: '/assets/products/pantelmin-suspensao-30ml.jpg',
    imageAlt: 'Caixa branca Pantelmin 20 mg/mL suspensão oral Mebendazol 30mL',
    dosageOrSize: 'Frasco de suspensão oral • 30 mL (20 mg/mL)',
    activeIngredient: 'Mebendazol 20 mg / mL',
    description:
      'Anti-helmíntico pediátrico e adulto de amplo espectro para infecções por oxiúros, áscaris, tricocéfalos e ancilóstomos.',
    usage:
      'Agitar antes de usar e administrar 5 mL conforme esquema posológico indicado.',
    inStock: true,
  },
  {
    id: 'truvcare-calamina-locao-60ml',
    name: 'Truvcare Calamina Loção Pele 60mL',
    category: 'Beleza',
    image: '/assets/products/truvcare-calamina-locao-60ml.jpg',
    imageAlt: 'Caixa branca e rosa Truvcare Wellness Pele Calamina Loção 60mL',
    dosageOrSize: 'Frasco de loção cutânea • 60 mL',
    activeIngredient: 'Calamina + Óxido de Zinco + Argila Mineral Calmante',
    description:
      'Loção calmante e refrescante para pele irritada, picadas de insectos, queimaduras solares ligeiras e erupções cutâneas.',
    usage:
      'Agitar bem o frasco e aplicar com algodão na pele afectada sempre que necessário.',
    inStock: true,
  },
  {
    id: 'lassadermil-pomada-25g',
    name: 'Lassadermil 250 mg/g Pomada 25g Edol',
    category: 'Medicamentos',
    image: '/assets/products/lassadermil-pomada-25g.jpg',
    imageAlt: 'Caixa branca amarela e azul Lassadermil 250 mg/g Óxido de Zinco Pomada 25g Edol',
    dosageOrSize: 'Bisnaga • 25 g (250 mg/g)',
    activeIngredient: 'Óxido de Zinco 250 mg / g (Pasta de Lassar)',
    description:
      'Pomada protectora, secante e cicatrizante para prevenção e tratamento de assaduras, dermatite da fralda e irritações cutâneas.',
    usage:
      'Aplicar generosamente sobre a pele limpa e seca a cada muda ou 2 a 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'lidonostrum-gel-2-30g',
    name: 'Lidonostrum Gel 2% 30g Lidocaína',
    category: 'Medicamentos',
    image: '/assets/products/lidonostrum-gel-2-30g.jpg',
    imageAlt: 'Caixa azul clara Lidonostrum Gel 2% Cloridrato de Lidocaína 30g',
    dosageOrSize: 'Bisnaga de gel • 30 g (20 mg/g = 2%)',
    activeIngredient: 'Cloridrato de Lidocaína 20 mg / g',
    description:
      'Gel anestésico e lubrificante tópico de rápida actuação para aliviar dor local e facilitar procedimentos urológicos ou cutâneos.',
    usage:
      'Aplicar camada fina na zona pretendida segundo indicação médica.',
    inStock: true,
  },
  {
    id: 'levasol-150-comp',
    name: 'Levasol-150 Levamisole Comprimidos',
    category: 'Medicamentos',
    image: '/assets/products/levasol-150-comp.jpg',
    imageAlt: 'Caixa laranja e castanha Levasol-150 Anti-helmíntico 25x10 comprimidos',
    dosageOrSize: 'Caixa hospitalar 25x10 comprimidos • 150 mg',
    activeIngredient: 'Cloridrato de Levamisole 150 mg',
    description:
      'Anti-helmíntico indicado para erradicação eficaz de ascaridíase e ancilostomíase intestinais em dose única.',
    usage:
      'Administrar dose única conforme peso corporal e prescrição clínica.',
    inStock: true,
  },
  {
    id: 'basiderma-pasta-cutanea',
    name: 'Basiderma Pasta Cutânea Basi',
    category: 'Medicamentos',
    image: '/assets/products/basiderma-pasta-cutanea.jpg',
    imageAlt: 'Caixa verde e branca Basiderma Pasta Cutânea Basi',
    dosageOrSize: 'Bisnaga de pasta cutânea • Uso externo',
    activeIngredient: 'Óxido de Zinco + Agentes Protectores e Emolientes',
    description:
      'Pasta cutânea protectora que forma barreira contra a humidade, aliviando eritemas, macerações e irritações da pele.',
    usage:
      'Aplicar sobre a área afectada limpa e seca 1 a 3 vezes por dia.',
    inStock: true,
  },
  {
    id: 'betnovate-pomada-30g',
    name: 'Betnovate 1 mg/g Pomada 30g',
    category: 'Medicamentos',
    image: '/assets/products/betnovate-pomada-30g.jpg',
    imageAlt: 'Caixa branca e laranja Betnovate 1 mg/g pomada Betametasona 30g',
    dosageOrSize: 'Bisnaga de pomada • 30 g (1 mg/g)',
    activeIngredient: 'Valerato de Betametasona 1 mg / g (0,1%)',
    description:
      'Corticosteroide tópico potente para tratamento de eczemas crónicos, psoríase, neurodermatite e dermatoses inflamatórias secas.',
    usage:
      'Aplicar fina camada 1 a 2 vezes ao dia apenas pelo período prescrito pelo médico.',
    inStock: true,
  },
  {
    id: 'dexametasona-creme-teuto',
    name: 'Acetato de Dexametasona 1 mg/g Creme Teuto 10g',
    category: 'Medicamentos',
    image: '/assets/products/dexametasona-creme-teuto.jpg',
    imageAlt: 'Caixa azul escura e amarela Acetato de Dexametasona 1mg/g Creme Genérico Teuto 10g',
    dosageOrSize: 'Bisnaga • 10 g (1 mg/g)',
    activeIngredient: 'Acetato de Dexametasona 1 mg / g',
    description:
      'Creme corticosteroide tópico genérico indicado no alívio da inflamação, vermelhidão e prurido em dermatites e alergias cutâneas.',
    usage:
      'Aplicar pequena quantidade na região afectada 2 a 3 vezes ao dia sem cobrir oclusivamente.',
    inStock: true,
  },
  {
    id: 'aciclovir-creme-teuto',
    name: 'Aciclovir 50 mg/g Creme Teuto',
    category: 'Medicamentos',
    image: '/assets/products/aciclovir-creme-teuto.jpg',
    imageAlt: 'Caixa azul e amarela Aciclovir 50mg/g Creme Genérico Teuto',
    dosageOrSize: 'Bisnaga de creme • 50 mg/g (5%)',
    activeIngredient: 'Aciclovir 50 mg / g',
    description:
      'Antiviral tópico indicado desde os primeiros sintomas (formigueiro ou ardor) no tratamento do herpes labial e cutâneo.',
    usage:
      'Aplicar 5 vezes ao dia com intervalos aproximados de 4 horas durante 4 a 5 dias.',
    inStock: true,
  },
  {
    id: 'advantan-emulsao-cutanea',
    name: 'Advantan 1 mg/g Emulsão Cutânea LEO',
    category: 'Medicamentos',
    image: '/assets/products/advantan-emulsao-cutanea.jpg',
    imageAlt: 'Caixa branca e verde Advantan 1 mg/g emulsão cutânea Metilprednisolona LEO',
    dosageOrSize: 'Frasco de emulsão fluida • 1 mg/g',
    activeIngredient: 'Aceponato de Metilprednisolona 1 mg / g',
    description:
      'Emulsão corticosteroide de aplicação única diária especialmente adequada para eczema agudo, dermatite atópica e extensas áreas.',
    usage:
      'Aplicar em camada fina 1 vez ao dia na zona afectada conforme recomendação médica.',
    inStock: true,
  },
  {
    id: 'hairlox-capixyl-champo-200ml',
    name: 'Hairlox Capixyl Champô Antiqueda 200mL Edol',
    category: 'Beleza',
    image: '/assets/products/hairlox-capixyl-champo-200ml.jpg',
    imageAlt: 'Caixa preta Hairlox Capixyl Biotina e Cisteína Champô Antiqueda 200mL Edol',
    dosageOrSize: 'Frasco • 200 mL (Capixyl + Biotina + Cisteína)',
    activeIngredient: 'Capixyl + Biotina + Cisteína',
    description:
      'Champô fortificante Edol desenvolvido como complemento cosmético no cuidado antiqueda, revitalizando a densidade e resistência capilar.',
    usage:
      'Aplicar sobre o cabelo molhado, massajar suavemente o couro cabeludo, deixar actuar 2 minutos e enxaguar.',
    inStock: true,
  },
  {
    id: 'albendazole-comfas-400mg',
    name: 'Albendazole Comfas 400 mg 1 Comprimido',
    category: 'Medicamentos',
    image: '/assets/products/albendazole-comfas-400mg.jpg',
    imageAlt: 'Caixa branca e laranja Albendazole Comfas 400 mg 1 comprimido',
    dosageOrSize: 'Caixa com 1 comprimido mastigável • 400 mg',
    activeIngredient: 'Albendazol 400 mg',
    description:
      'Anti-helmíntico oral de dose única indicado para desparasitação intestinal de amplo espectro contra nemátodos e céstodos.',
    usage:
      'Tomar ou mastigar 1 comprimido único durante uma refeição.',
    inStock: true,
  },
  {
    id: 'albendazol-welbury-400mg',
    name: 'Albendazol Welbury 400 mg',
    category: 'Medicamentos',
    image: '/assets/products/albendazol-welbury-400mg.jpg',
    imageAlt: 'Caixa cinzenta e laranja Albendazol Welbury 400 mg',
    dosageOrSize: 'Caixa • Comprimidos 400 mg',
    activeIngredient: 'Albendazol 400 mg',
    description:
      'Antiparasitário oral Welbury UK para tratamento de parasitoses intestinais simples e mistas.',
    usage:
      'Administrar conforme esquema posológico recomendado por médico ou farmacêutico.',
    inStock: true,
  },
  {
    id: 'bacitracina-zimaia-pomada',
    name: 'Bacitracina Zimaia Pomada 10g Generis',
    category: 'Medicamentos',
    image: '/assets/products/bacitracina-zimaia-pomada.jpg',
    imageAlt: 'Caixa branca e vermelha Bacitracina Zimaia Pomada 500 UI/g 10g Generis',
    dosageOrSize: 'Bisnaga • 10 g (500 U.I./g)',
    activeIngredient: 'Bacitracina de Zinco 500 U.I. / g',
    description:
      'Pomada antibiótica tópica indicada na prevenção e tratamento de infecções bacterianas superficiais da pele, cortes e pequenas feridas.',
    usage:
      'Aplicar sobre a zona afectada limpa 2 a 3 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'diclofenaco-comfas-gel-100g',
    name: 'Diclofenaco Comfas 10 mg/g Gel 100g',
    category: 'Medicamentos',
    image: '/assets/products/diclofenaco-comfas-gel-100g.jpg',
    imageAlt: 'Caixa verde e branca Diclofenaco Comfas 10 mg/g Gel 100g',
    dosageOrSize: 'Bisnaga de gel • 100 g (10 mg/g)',
    activeIngredient: 'Diclofenaco de Sódio 10 mg / g (1%)',
    description:
      'Gel anti-inflamatório não esteroide de uso cutâneo para alívio da dor muscular, tendinites, lombalgias e traumatismos articulares.',
    usage:
      'Aplicar suavemente sobre a área dolorosa 3 a 4 vezes por dia sem friccionar em feridas abertas.',
    inStock: true,
  },
  {
    id: 'diclofenaco-sandoz-care-gel',
    name: 'Diclofenaco Sandoz Care 23,2 mg/g Gel',
    category: 'Medicamentos',
    image: '/assets/products/diclofenaco-sandoz-care-gel.jpg',
    imageAlt: 'Caixa branca e azul Diclofenaco Sandoz Care 23,2 mg/g gel uso cutâneo',
    dosageOrSize: 'Bisnaga concentrada • 23,2 mg/g (Forte 12h)',
    activeIngredient: 'Diclofenaco Dietilamónio 23,2 mg / g (equivalente a 20 mg/g diclofenaco sódico)',
    description:
      'Gel tópico de dupla concentração com alívio analgésico e anti-inflamatório prolongado até 12 horas em dores musculares e articulares.',
    usage:
      'Aplicar 2 vezes ao dia (manhã e noite) na zona afectada com massagem ligeira.',
    inStock: true,
  },
  {
    id: 'diproson-solucao-capilar',
    name: 'Diproson Solução Capilar',
    category: 'Medicamentos',
    image: '/assets/products/diproson-solucao-capilar.jpg',
    imageAlt: 'Frasco branco com tampa vermelha Diproson Solução Capilar uso dermatológico',
    dosageOrSize: 'Frasco aplicador de solução capilar • Uso cutâneo',
    activeIngredient: 'Dipropionato de Betametasona 0,5 mg / g',
    description:
      'Loção corticosteroide não oleosa concebida para tratamento da psoríase do couro cabeludo, dermatite seborreica e dermatoses capilares.',
    usage:
      'Aplicar algumas gotas no couro cabeludo 2 vezes ao dia e massajar levemente com os dedos.',
    inStock: true,
  },
  {
    id: 'doliprane-1000mg-saquetas',
    name: 'Doliprane 1000 mg 8 Saquetas Sanofi',
    category: 'Medicamentos',
    image: '/assets/products/doliprane-1000mg-saquetas.jpg',
    imageAlt: 'Caixa amarela e vermelha Doliprane Paracetamol 1000 mg 8 saquetas Sanofi',
    dosageOrSize: 'Caixa com 8 saquetas solução oral • 1000 mg',
    activeIngredient: 'Paracetamol 1000 mg',
    description:
      'Analgésico e antipirético Sanofi em saquetas solúveis de alta dosagem para alívio rápido da febre, cefaleias e dores agudas no adulto.',
    usage:
      'Dissolver o conteúdo de 1 saqueta num copo de água e tomar a cada 6 a 8 horas (máximo 3 a 4 saquetas/dia).',
    inStock: true,
  },
  {
    id: 'duoskin-creme-15g',
    name: 'Duoskin Creme 15g Dafra',
    category: 'Medicamentos',
    image: '/assets/products/duoskin-creme-15g.jpg',
    imageAlt: 'Caixa branca e verde Duoskin Creme 15g Nitrato de Isoconazol + Diflucortolona',
    dosageOrSize: 'Bisnaga de creme • 15 g',
    activeIngredient: 'Nitrato de Isoconazol 1% + Valerato de Diflucortolona 0,1%',
    description:
      'Creme dermatológico de dupla acção antifúngica e anti-inflamatória para micoses cutâneas associadas a inflamação intensa ou prurido.',
    usage:
      'Aplicar 2 vezes ao dia sobre a região afectada até regressão dos sinais inflamatórios.',
    inStock: true,
  },
  {
    id: 'elocom-pomada-1mg',
    name: 'Elocom 1 mg/g Pomada Organon',
    category: 'Medicamentos',
    image: '/assets/products/elocom-pomada-1mg.jpg',
    imageAlt: 'Caixa branca e bordô Elocom 1 mg/g Pomada Furoato de Mometasona Organon',
    dosageOrSize: 'Bisnaga de pomada • 1 mg/g (0,1%)',
    activeIngredient: 'Furoato de Mometasona 1 mg / g',
    description:
      'Corticoide tópico de potência elevada e aplicação diária única indicado na psoríase, dermatite atópica e dermatite de contacto.',
    usage:
      'Aplicar camada fina na zona afectada 1 vez ao dia sob supervisão médica.',
    inStock: true,
  },
  {
    id: 'fastum-gel-25mg',
    name: 'Fastum 25 mg/g Gel Cetoprofeno Menarini',
    category: 'Medicamentos',
    image: '/assets/products/fastum-gel-25mg.jpg',
    imageAlt: 'Caixa branca Fastum 25 mg/g gel Cetoprofeno Menarini',
    dosageOrSize: 'Bisnaga de gel tópico • 25 mg/g (2,5%)',
    activeIngredient: 'Cetoprofeno 25 mg / g',
    description:
      'Gel anti-inflamatório e analgésico de acção localizada para dores musculoesqueléticas, torcicolos, tendinites e traumatismos desportivos.',
    usage:
      'Aplicar 1 a 2 vezes ao dia na área dorida evitando exposição solar directa na região tratada.',
    inStock: true,
  },
  {
    id: 'fenistil-gel-30g',
    name: 'Fenistil 1 mg/g Gel 30g',
    category: 'Medicamentos',
    image: '/assets/products/fenistil-gel-30g.jpg',
    imageAlt: 'Caixa azul e laranja Fenistil Gel 1 mg/g 30g picadas de insectos',
    dosageOrSize: 'Bisnaga de gel refrescante • 30 g (1 mg/g)',
    activeIngredient: 'Maleato de Dimetindeno 1 mg / g',
    description:
      'Anti-histamínico tópico de acção refrescante para alívio rápido da comichão causada por picadas de insectos, urticária e queimaduras solares leves.',
    usage:
      'Aplicar 2 a 4 vezes ao dia nas zonas com prurido.',
    inStock: true,
  },
  {
    id: 'diclodor-gel-100g',
    name: 'Diclodor 100g Gel Anti-Inflamatório',
    category: 'Medicamentos',
    image: '/assets/products/diclodor-gel-100g.jpg',
    imageAlt: 'Caixa laranja e branca Diclodor 100g Gel analgésico e anti-inflamatório',
    dosageOrSize: 'Bisnaga grande • 100 g (10 mg/g)',
    activeIngredient: 'Diclofenaco Sódico 10 mg / g',
    description:
      'Gel analgésico e anti-inflamatório tópico indicado no alívio sintomático de dores musculares, articulares e inflamatórias.',
    usage:
      'Espalhar suavemente na zona afectada 3 a 4 vezes por dia.',
    inStock: true,
  },
  {
    id: 'calicida-indiano-solucao',
    name: 'Calicida Indiano Solução Cutânea',
    category: 'Medicamentos',
    image: '/assets/products/calicida-indiano-solucao.jpg',
    imageAlt: 'Caixa branca e verde Calicida Indiano Solução Cutânea ácido salicílico e láctico',
    dosageOrSize: 'Frasco aplicador de solução cutânea • 193 mg/mL + 232 mg/mL',
    activeIngredient: 'Ácido Salicílico 193 mg/mL + Ácido Láctico 232 mg/mL',
    description:
      'Solução queratolítica tópica concentrada para remoção indolor e progressiva de calos, calosidades e verrugas plantares.',
    usage:
      'Aplicar 1 a 2 gotas directamente sobre o calo protegido em volta por vaselina, uma vez ao dia.',
    inStock: true,
  },
  {
    id: 'cetoconazol-creme-teuto-30g',
    name: 'Cetoconazol 20 mg/g Creme Teuto 30g',
    category: 'Medicamentos',
    image: '/assets/products/cetoconazol-creme-teuto-30g.jpg',
    imageAlt: 'Caixa azul esverdeada Cetoconazol 20mg/g Creme Teuto 30g',
    dosageOrSize: 'Bisnaga • 30 g (20 mg/g)',
    activeIngredient: 'Cetoconazol 20 mg / g',
    description:
      'Creme antifúngico dermatológico indicado no tratamento de micoses superficiais da pele, pano branco e dermatite seborreica.',
    usage:
      'Aplicar sobre a área infectada 1 vez ao dia durante 2 a 4 semanas.',
    inStock: true,
  },
  {
    id: 'clotrimazole-bluepharma-20g',
    name: 'Clotrimazol Bluepharma 10 mg/g Creme 20g',
    category: 'Medicamentos',
    image: '/assets/products/clotrimazole-bluepharma-20g.jpg',
    imageAlt: 'Caixa azul marinho e vermelha Clotrimazole Bluepharma 10mg/g Creme 20g',
    dosageOrSize: 'Bisnaga de creme • 20 g (10 mg/g)',
    activeIngredient: 'Clotrimazol 10 mg / g',
    description:
      'Creme antimicótico Bluepharma de largo espectro eficaz contra dermatófitos, leveduras e fungos responsáveis por infecções da pele.',
    usage:
      'Aplicar em fina camada 2 a 3 vezes por dia massajando suavemente.',
    inStock: true,
  },
  {
    id: 'combarin-125mg-comp',
    name: 'Combarin Pirantel 125 mg Comprimidos New Cesamex',
    category: 'Medicamentos',
    image: '/assets/products/combarin-125mg-comp.jpg',
    imageAlt: 'Caixa azul escura Combarin Pamoato de Pirantel 125 mg comprimidos New Cesamex',
    dosageOrSize: 'Caixa de comprimidos • 125 mg (base)',
    activeIngredient: 'Pamoato de Pirantel 125 mg',
    description:
      'Anti-helmíntico oral clássico bem tolerado indicado no tratamento de enterobíase (oxiúros), ascaridíase e ancilostomíase.',
    usage:
      'Tomar em toma única diária calculada segundo o peso corporal.',
    inStock: true,
  },
  {
    id: 'combavers-suspensao',
    name: 'Combavers Suspensão Oral Pirantel',
    category: 'Medicamentos',
    image: '/assets/products/combavers-suspensao.jpg',
    imageAlt: 'Caixa amarela e azul Combavers Suspensão Oral Pamoato de Pirantel 250mg/5mL',
    dosageOrSize: 'Frasco de suspensão oral • 250 mg / 5 mL',
    activeIngredient: 'Pamoato de Pirantel 250 mg / 5 mL',
    description:
      'Suspensão oral pediátrica e familiar para eliminação rápida de parasitas intestinais em dose única sem necessidade de jejum.',
    usage:
      'Agitar bem antes de administrar conforme tabela posológica por peso ou idade.',
    inStock: true,
  },
  {
    id: 'dagesil-10-gel-100g',
    name: 'Dagesil 10 Diclofenac 10 mg/g Gel 100g Basi',
    category: 'Medicamentos',
    image: '/assets/products/dagesil-10-gel-100g.jpg',
    imageAlt: 'Caixa branca e laranja Dagesil 10 Diclofenac 10 mg/g 100g gel Basi',
    dosageOrSize: 'Bisnaga • 100 g (10 mg/g)',
    activeIngredient: 'Diclofenaco de Sódio 10 mg / g',
    description:
      'Gel anti-inflamatório e analgésico Basi indicado para inflamações pós-traumáticas de tendões, ligamentos, músculos e articulações.',
    usage:
      'Aplicar 3 a 4 vezes ao dia sobre a região dolorosa com fricção leve.',
    inStock: true,
  },
  {
    id: 'dermovate-creme-30g',
    name: 'Dermovate 0,5 mg/g Creme Clobetasol 30g',
    category: 'Medicamentos',
    image: '/assets/products/dermovate-creme-30g.jpg',
    imageAlt: 'Caixa castanha e branca Dermovate 0,5 mg/g Propionato de Clobetasol 30g GSK',
    dosageOrSize: 'Bisnaga de creme • 30 g (0,5 mg/g)',
    activeIngredient: 'Propionato de Clobetasol 0,5 mg / g (0,05%)',
    description:
      'Corticosteroide tópico de potência muito elevada indicado em cursos curtos para psoríase em placas, eczemas recalcitrantes e líquen plano.',
    usage:
      'Aplicar camada fina 1 a 2 vezes ao dia apenas durante o período estrito indicado pelo médico.',
    inStock: true,
  },
  {
    id: 'decloban-pomada-15g',
    name: 'Declobán 500 mcg/g Pomada 15g Teva',
    category: 'Medicamentos',
    image: '/assets/products/decloban-pomada-15g.jpg',
    imageAlt: 'Caixa branca e lilás Declobán 500 microgramas/g Propionato de Clobetasol pomada 15g',
    dosageOrSize: 'Bisnaga de pomada • 15 g (500 µg/g)',
    activeIngredient: 'Propionato de Clobetasol 0,5 mg / g (500 µg/g)',
    description:
      'Pomada corticosteroide muito potente para dermatoses inflamatórias secas e hiperqueratósicas resistentes a corticoides menos potentes.',
    usage:
      'Aplicar pequena quantidade sobre a lesão 1 a 2 vezes por dia por períodos limitados.',
    inStock: true,
  },
  {
    id: 'soframycin-creme-30g',
    name: 'Soframycin Creme Cutâneo Framicetina 30g',
    category: 'Medicamentos',
    image: '/assets/products/soframycin-creme-30g.jpg',
    imageAlt: 'Caixa branca Soframycin Sulfato de Framicetina creme da pele 30g Encube',
    dosageOrSize: 'Bisnaga de creme • 30 g (10 mg/g)',
    activeIngredient: 'Sulfato de Framicetina 10 mg / g (1%)',
    description:
      'Creme antibiótico aminoglicosídeo tópico indicado no tratamento de infecções bacterianas cutâneas, impetigo, foliculite, úlceras e queimaduras.',
    usage:
      'Aplicar 2 a 3 vezes por dia sobre a lesão previamente limpa.',
    inStock: true,
  },
  {
    id: 'forsol-creme-30g',
    name: 'Forsol Creme Tripla Acção 30g Welbury',
    category: 'Medicamentos',
    image: '/assets/products/forsol-creme-30g.jpg',
    imageAlt: 'Caixa branca e vermelha Forsol Cream Betametasona + Clotrimazol + Gentamicina 30g',
    dosageOrSize: 'Bisnaga • 30 g',
    activeIngredient: 'Dipropionato de Betametasona 0,5 mg/g + Clotrimazol 10 mg/g + Gentamicina 1 mg/g',
    description:
      'Creme dermatológico combinado de acção anti-inflamatória, antifúngica e antibacteriana para dermatoses mistas e infectadas.',
    usage:
      'Aplicar fina camada 2 vezes ao dia conforme prescrição clínica.',
    inStock: true,
  },
  {
    id: 'genclobet-creme-30g',
    name: 'Genclobet Creme Tripla Acção 30g Velvetmed',
    category: 'Medicamentos',
    image: '/assets/products/genclobet-creme-30g.jpg',
    imageAlt: 'Caixa branca e bordô Genclobet Triple Action Creme 30g Velvetmed',
    dosageOrSize: 'Bisnaga de creme • 30 g (Triple Action)',
    activeIngredient: 'Dipropionato de Betametasona 0,5 mg/g + Clotrimazol 10 mg/g + Gentamicina 1 mg/g',
    description:
      'Associação dermatológica tríplice indicada em lesões cutâneas inflamatórias com sobre-infecção bacteriana ou fúngica confirmada.',
    usage:
      'Aplicar sobre as áreas afectadas de manhã e à noite segundo indicação médica.',
    inStock: true,
  },
  {
    id: 'hemofissural-pasta-20g',
    name: 'Hemofissural Pasta Cutânea 20g Baldacci',
    category: 'Medicamentos',
    image: '/assets/products/hemofissural-pasta-20g.jpg',
    imageAlt: 'Caixa amarela e branca Hemofissural Pasta Cutânea 20g Óxido de Zinco e Tetracaína Baldacci',
    dosageOrSize: 'Bisnaga com cânula • 20 g',
    activeIngredient: 'Óxido de Zinco + Cloridrato de Tetracaína',
    description:
      'Pasta cutânea de efeito calmante, anestésico local e adstringente para alívio de hemorroidas sintomáticas, fissuras e prurido anal.',
    usage:
      'Aplicar 2 a 3 vezes ao dia na região afectada após higiene cuidada e após cada evacuação.',
    inStock: true,
  },
  {
    id: 'hidrocortisona-comfas-creme-30g',
    name: 'Hidrocortisona Comfas 10 mg/g Creme 30g',
    category: 'Medicamentos',
    image: '/assets/products/hidrocortisona-comfas-creme-30g.jpg',
    imageAlt: 'Caixa branca e azul turquesa Hidrocortisona Comfas 10 mg/g Creme 30g',
    dosageOrSize: 'Bisnaga de creme • 30 g (10 mg/g)',
    activeIngredient: 'Acetato de Hidrocortisona 10 mg / g (1%)',
    description:
      'Corticosteroide tópico suave para alívio rápido da comichão, vermelhidão e inflamação em picadas de insectos, eczemas leves e dermatites.',
    usage:
      'Aplicar 1 a 2 vezes ao dia sobre a zona irritada sem cobrir.',
    inStock: true,
  },
  {
    id: 'hirudoid-d-creme-100g',
    name: 'Hirudoid d Creme 100g',
    category: 'Medicamentos',
    image: '/assets/products/hirudoid-d-creme-100g.jpg',
    imageAlt: 'Caixa branca e roxa Hirudoid d creme 100g polissulfato de mucopolissacarídeos',
    dosageOrSize: 'Bisnaga grande • 100 g de creme',
    activeIngredient: 'Polissulfato de Mucopolissacarídeos 4,45 mg / g',
    description:
      'Creme antitrombótico e anti-inflamatório tópico indicado em hematomas, nódoas negras, flebites superficiais, varizes e pernas pesadas.',
    usage:
      'Aplicar 2 a 3 vezes ao dia com massagem suave até absorção (sem aplicar em feridas abertas).',
    inStock: true,
  },
  {
    id: 'impetine-mupirocina-gel',
    name: 'Impetine Mupirocina Gel Edol',
    category: 'Medicamentos',
    image: '/assets/products/impetine-mupirocina-gel.jpg',
    imageAlt: 'Caixa branca amarela e azul Impetine Mupirocina Gel Edol',
    dosageOrSize: 'Bisnaga de gel transparente homogéneo',
    activeIngredient: 'Mupirocina 20 mg / g (2%)',
    description:
      'Gel antibacteriano tópico Edol de elevada eficácia contra Staphylococcus aureus e Streptococcus pyogenes, indicado em impetigo e piodermites.',
    usage:
      'Aplicar pequena quantidade na área infectada 2 a 3 vezes ao dia durante até 10 dias.',
    inStock: true,
  },
  {
    id: 'lamisil-creme-15g',
    name: 'Lamisil 10 mg/g Creme Terbinafina 15g',
    category: 'Medicamentos',
    image: '/assets/products/lamisil-creme-15g.jpg',
    imageAlt: 'Caixa azul e branca Lamisil 10 mg/g Creme Cloridrato de Terbinafina 15g antifúngico',
    dosageOrSize: 'Bisnaga de creme • 15 g (10 mg/g)',
    activeIngredient: 'Cloridrato de Terbinafina 10 mg / g (1%)',
    description:
      'Antifúngico tópico fungicida de acção rápida indicado no tratamento de pé-de-atleta, tinea cruris, tinea corporis e candidíase cutânea.',
    usage:
      'Aplicar 1 a 2 vezes por dia durante 1 a 2 semanas sobre pele limpa e seca.',
    inStock: true,
  },
  {
    id: 'procto-glyvenol-creme-30g',
    name: 'Procto-Glyvenol Creme Retal 30g Recordati',
    category: 'Medicamentos',
    image: '/assets/products/procto-glyvenol-creme-30g.jpg',
    imageAlt: 'Caixa azul Procto-Glyvenol Creme Retal Recordati 30g',
    dosageOrSize: 'Bisnaga com aplicador • 30 g',
    activeIngredient: 'Tribenosido 50 mg/g + Cloridrato de Lidocaína 20 mg/g',
    description:
      'Creme retal de acção venotónica, anti-inflamatória e anestésica local para alívio rápido de hemorróidas internas e externas.',
    usage:
      'Aplicar localmente de manhã e à noite até diminuição dos sintomas agudos, reduzindo depois para 1 vez ao dia.',
    inStock: true,
  },
  {
    id: 'pulmicort-nasal-aqua-32mcg',
    name: 'Pulmicort Nasal Aqua 32 mcg/dose 120 Doses',
    category: 'Medicamentos',
    image: '/assets/products/pulmicort-nasal-aqua-32mcg.jpg',
    imageAlt: 'Caixa e frasco pulverizador nasal Pulmicort Nasal Aqua 32 microgramas/dose',
    dosageOrSize: 'Frasco pulverizador nasal • 120 doses (32 µg/dose)',
    activeIngredient: 'Budesonida 32 µg / dose',
    description:
      'Suspensão para pulverização nasal corticosteroide indicada no tratamento e profilaxia da rinite alérgica sazonal, perene e pólipos nasais.',
    usage:
      'Agitar suavemente antes de usar; administrar 1 a 2 pulverizações em cada narina 1 a 2 vezes por dia conforme indicação médica.',
    inStock: true,
  },
  {
    id: 'qidazol-albendazol-400mg',
    name: 'Qidazol Albendazol 400 mg Comprimido',
    category: 'Medicamentos',
    image: '/assets/products/qidazol-albendazol-400mg.jpg',
    imageAlt: 'Caixa branca e vermelha Qidazol Albendazol 400 mg 1 comprimido',
    dosageOrSize: 'Caixa com 1 comprimido • 400 mg',
    activeIngredient: 'Albendazol 400 mg',
    description:
      'Anti-helmíntico de largo espectro em dose única indicado para infecções por nemátodos intestinais como Ascaris, Enterobius e Ancylostoma.',
    usage:
      'Tomar 1 comprimido por via oral em dose única, com ou sem alimentos, conforme critério clínico.',
    inStock: true,
  },
  {
    id: 'reumon-creme-100mg',
    name: 'Reumon Creme 100 mg/g Bial Etofenamato',
    category: 'Medicamentos',
    image: '/assets/products/reumon-creme-100mg.jpg',
    imageAlt: 'Caixa azul e branca Reumon Creme 100 mg/g Etofenamato Bial',
    dosageOrSize: 'Bisnaga de creme • 100 mg/g',
    activeIngredient: 'Etofenamato 100 mg / g',
    description:
      'Creme anti-inflamatório e analgésico Bial para situações reumáticas, artroses, entorses, contusões e dores musculares localizadas.',
    usage:
      'Aplicar 3 a 4 vezes por dia sobre a zona afectada massajando suavemente até absorção completa.',
    inStock: true,
  },
  {
    id: 'reumon-locao-bial-200ml',
    name: 'Reumon Loção 100 mg/mL 200mL Bial',
    category: 'Medicamentos',
    image: '/assets/products/reumon-locao-bial-200ml.jpg',
    imageAlt: 'Caixa branca azul e laranja Reumon Loção 100 mg/ml Bial 200 ml',
    dosageOrSize: 'Frasco de loção cutânea • 200 mL (100 mg/mL)',
    activeIngredient: 'Etofenamato 100 mg / mL',
    description:
      'Emulsão cutânea analgésica e anti-inflamatória fluida de fácil espalhamento em áreas musculares extensas como costas, ombros e coxas.',
    usage:
      'Aplicar 3 a 4 vezes ao dia com fricção ligeira sobre a região dolorosa.',
    inStock: true,
  },
  {
    id: 'sperti-preparacao-h',
    name: 'Sperti Preparação H Pomada Retal',
    category: 'Medicamentos',
    image: '/assets/products/sperti-preparacao-h.jpg',
    imageAlt: 'Caixa amarela e azul escura Sperti Preparação H pomada retal hemorróidas',
    dosageOrSize: 'Bisnaga de pomada retal com aplicador',
    activeIngredient: 'Extracto de Levedura Viva + Óleo de Fígado de Tubarão + Fenilefrina',
    description:
      'Pomada calmante e reparadora tradicional para alívio sintomático imediato do prurido, ardor, inflamação e desconforto hemorroidário.',
    usage:
      'Aplicar na zona anorrectal até 4 vezes ao dia, preferencialmente após higiene ou evacuação.',
    inStock: true,
  },
  {
    id: 'neomicina-bacitracina-teuto',
    name: 'Sulfato de Neomicina + Bacitracina Zíncica Pomada Teuto',
    category: 'Medicamentos',
    image: '/assets/products/neomicina-bacitracina-teuto.jpg',
    imageAlt: 'Caixa azul escura Sulfato de Neomicina + Bacitracina Zíncica Pomada Teuto',
    dosageOrSize: 'Bisnaga de pomada dermatológica • 5 mg/g + 250 UI/g',
    activeIngredient: 'Sulfato de Neomicina 5 mg/g + Bacitracina Zíncica 250 UI/g',
    description:
      'Pomada antibiótica tópica de associação sinérgica para prevenção e tratamento de infecções bacterianas em cortes, escoriações, piodermites e pequenas queimaduras.',
    usage:
      'Aplicar camada fina 2 a 5 vezes ao dia sobre a pele limpa com auxílio de gaze ou dedo limpo.',
    inStock: true,
  },
  {
    id: 'tedol-ketoconazole-30g',
    name: 'Tedol Cetoconazol 20 mg/g Creme 30g',
    category: 'Medicamentos',
    image: '/assets/products/tedol-ketoconazole-30g.jpg',
    imageAlt: 'Caixa azul escura e branca Tedol Ketoconazole 20 mg/g Cream 30g',
    dosageOrSize: 'Bisnaga de creme • 30 g (20 mg/g)',
    activeIngredient: 'Cetoconazol 20 mg / g (2%)',
    description:
      'Creme antifúngico tópico indicado no tratamento de pé-de-atleta (tinea pedis), tinha crural, dermatite seborreica e candidíase cutânea.',
    usage:
      'Aplicar 1 vez ao dia na área afectada e pele circundante até alguns dias após desaparecimento das lesões.',
    inStock: true,
  },
  {
    id: 'proctolog-pomada-retal',
    name: 'Proctolog Pomada Retal 30g',
    category: 'Medicamentos',
    image: '/assets/products/proctolog-pomada-retal.jpg',
    imageAlt: 'Caixa azul turquesa Proctolog Pomada Retal Ruscogenina + Trimebutina 30g',
    dosageOrSize: 'Bisnaga de pomada retal • 30 g',
    activeIngredient: 'Ruscogeninas 5 mg/g + Trimebutina 58 mg/g',
    description:
      'Pomada rectotrópica antiespasmódica e venoprotectora indicada em crises hemorroidárias dolorosas, fissuras anais e congestão anorrectal.',
    usage:
      'Realizar 1 a 2 aplicações diárias na região anal ou intra-rectal utilizando a cânula aplicadora.',
    inStock: true,
  },
  {
    id: 'thrombocid-gel-100g',
    name: 'Thrombocid 15 mg/g Gel 100g Bene',
    category: 'Medicamentos',
    image: '/assets/products/thrombocid-gel-100g.jpg',
    imageAlt: 'Caixa branca e vermelha Thrombocid 15 mg/g Gel 100 g Bene',
    dosageOrSize: 'Bisnaga de gel • 100 g (15 mg/g)',
    activeIngredient: 'Polissulfato de Pentosano Sódico 15 mg / g',
    description:
      'Gel fibrinolítico e anti-edematoso tópico indicado para alívio de pernas cansadas, varizes, derrames subcutâneos, hematomas e contusões musculares.',
    usage:
      'Aplicar camada fina 3 a 4 vezes por dia sobre a pele íntegra com massagem suave ascendente.',
    inStock: true,
  },
  {
    id: 'travocort-creme-30g',
    name: 'Travocort 1 mg/g + 10 mg/g Creme 30g LEO',
    category: 'Medicamentos',
    image: '/assets/products/travocort-creme-30g.jpg',
    imageAlt: 'Caixa branca com logótipo verde Travocort 1 mg/g + 10 mg/g creme 30 g LEO',
    dosageOrSize: 'Bisnaga de creme • 30 g',
    activeIngredient: 'Valerato de Diflucortolona 1 mg/g + Nitrato de Isoconazol 10 mg/g',
    description:
      'Creme antimicótico e anti-inflamatório potente para micoses superficiais da pele acompanhadas de eczema intenso, eritema e prurido agudo.',
    usage:
      'Aplicar 2 vezes ao dia em fina camada durante até 2 semanas até resolução da inflamação.',
    inStock: true,
  },
  {
    id: 'tricomfas-creme-15g',
    name: 'Tricomfas Creme Dermatológico 15g',
    category: 'Medicamentos',
    image: '/assets/products/tricomfas-creme-15g.jpg',
    imageAlt: 'Caixa branca e bordeaux Tricomfas Creme dermatológico 15g',
    dosageOrSize: 'Bisnaga de creme • 15 g',
    activeIngredient: 'Dipropionato de Betametasona + Clotrimazol + Sulfato de Gentamicina',
    description:
      'Creme dermatológico de tripla acção (corticoide, antifúngica e antibacteriana) indicado em dermatoses mistas inflamatórias e infecciosas.',
    usage:
      'Aplicar em fina camada 2 vezes ao dia sobre as áreas afectadas segundo orientação médica.',
    inStock: true,
  },
  {
    id: 'triplexil-creme-30g',
    name: 'Triplexil Creme Dermatológico 30g',
    category: 'Medicamentos',
    image: '/assets/products/triplexil-creme-30g.jpg',
    imageAlt: 'Caixa branca e vermelha Triplexil Creme dermatológico 30g',
    dosageOrSize: 'Bisnaga de creme • 30 g',
    activeIngredient: 'Valerato de Betametasona + Sulfato de Gentamicina + Clioquinol + Tolnaftato',
    description:
      'Creme cutâneo polivalente de largo espectro para dermatites infecciosas complicadas por fungos e bactérias sensíveis.',
    usage:
      'Aplicar pequena quantidade 2 a 3 vezes por dia cobrindo toda a lesão limpa e seca.',
    inStock: true,
  },
  {
    id: 'trok-n-pomada-eurofarma',
    name: 'Trok-N Pomada Eurofarma 30g',
    category: 'Medicamentos',
    image: '/assets/products/trok-n-pomada-eurofarma.jpg',
    imageAlt: 'Caixa azul escura vermelha e amarela Trok-N Pomada Eurofarma',
    dosageOrSize: 'Bisnaga de pomada • 30 g',
    activeIngredient: 'Cetoconazol 20 mg/g + Dipropionato de Betametasona 0,64 mg/g + Sulfato de Neomicina 2,5 mg/g',
    description:
      'Pomada dermatológica Eurofarma de tripla acção anti-inflamatória, antimicótica e antibacteriana indicada em dermatites e eczemas infectados.',
    usage:
      'Aplicar camada fina sobre a área afectada 1 vez ao dia (ou até 2 vezes nos casos graves) por curto período.',
    inStock: true,
  },
  {
    id: 'ultraproct-creme-retal-30g',
    name: 'Ultraproct 1 mg/g + 20 mg/g Creme Retal 30g',
    category: 'Medicamentos',
    image: '/assets/products/ultraproct-creme-retal-30g.jpg',
    imageAlt: 'Caixa branca e verde escura Ultraproct 1 mg/g + 20 mg/g Creme retal 30 g',
    dosageOrSize: 'Bisnaga com cânula retal • 30 g',
    activeIngredient: 'Pivalato de Fluocortolona 1 mg/g + Cloridrato de Lidocaína 20 mg/g',
    description:
      'Creme retal corticoide e anestésico local de acção rápida indicado no alívio da dor, prurido e edema em hemorróidas, proctites e fissuras anais.',
    usage:
      'Aplicar 2 vezes ao dia (manhã e noite) após evacuação; na fase inicial aguda pode aplicar-se até 3 vezes no primeiro dia.',
    inStock: true,
  },
  {
    id: 'vaselina-pura-bisnaga',
    name: 'Vaselina Pura Pomada Emoliente',
    category: 'Beleza',
    image: '/assets/products/vaselina-pura-bisnaga.jpg',
    imageAlt: 'Caixa azul vertical Vaselina Pura bisnaga emoliente',
    dosageOrSize: 'Bisnaga de pomada oclusiva • Uso externo',
    activeIngredient: 'Vaselina branca pura (Petrolato 100%)',
    description:
      'Pomada protectora oclusiva em bisnaga prática para prevenir assaduras, fissuras labiais, ressecamento severo e atrito cutâneo.',
    usage:
      'Aplicar sempre que necessário sobre pele limpa para criar película protectora hidratante.',
    inStock: true,
  },
  {
    id: 'voltaren-emulgel-100g',
    name: 'Voltaren Emulgel 3x Gel 100g Haleon',
    category: 'Medicamentos',
    image: '/assets/products/voltaren-emulgel-100g.jpg',
    imageAlt: 'Caixa branca e laranja Voltaren Emulgel 3x 100g gel Haleon',
    dosageOrSize: 'Bisnaga gel • 100 g',
    activeIngredient: 'Diclofenaco Dietilamónio 23,2 mg / g',
    description:
      'Emulsão-gel analgésica e anti-inflamatória de penetração profunda e efeito prolongado até 12 horas para dores musculares, articulares, entorses e lombalgias.',
    usage:
      'Aplicar suavemente sobre a área dolorosa 2 vezes ao dia (de manhã e à noite).',
    inStock: true,
  },
  {
    id: 'zenteverme-mebendazol-100mg',
    name: 'Zenteverme Mebendazol 100 mg Comprimidos Perrigo',
    category: 'Medicamentos',
    image: '/assets/products/zenteverme-mebendazol-100mg.jpg',
    imageAlt: 'Caixa branca e laranja Zenteverme Mebendazol 100 mg comprimidos Perrigo',
    dosageOrSize: 'Caixa de comprimidos • 100 mg',
    activeIngredient: 'Mebendazol 100 mg',
    description:
      'Anti-helmíntico oral clássico Perrigo indicado no tratamento de oxiuríase, ascaridíase, tricuríase e infestações parasitárias mistas.',
    usage:
      'Tomar 1 comprimido 2 vezes por dia durante 3 dias consecutivos (ou dose única na oxiuríase conforme posologia médica).',
    inStock: true,
  },
  {
    id: 'viterra-junior-30-comp',
    name: 'Viterra Júnior Laranja 30 Comprimidos',
    category: 'Suplementos',
    image: '/assets/products/viterra-junior-30-comp.jpg',
    imageAlt: 'Caixa branca azul e laranja Viterra Júnior 4-12 anos sabor a laranja 30 comprimidos',
    dosageOrSize: 'Caixa com 30 comprimidos mastigáveis • 4 a 12 anos',
    activeIngredient: 'Vitaminas A, C, D, E, Complexo B + Ferro, Zinco, Iodo e Magnésio',
    description:
      'Suplemento multivitamínico e mineral infantil sabor a laranja com baixo teor de açúcares formulado para apoiar crescimento, ossos e defesas dos 4 aos 12 anos.',
    usage:
      'Mastigar 1 comprimido por dia, de preferência após uma refeição.',
    inStock: true,
  },
  {
    id: 'uriage-bariederm-cica-creme',
    name: 'Uriage Bariéderm-CICA Creme Cobre-Zinco 40mL',
    category: 'Beleza',
    image: '/assets/products/uriage-bariederm-cica-creme.jpg',
    imageAlt: 'Bisnaga branca com faixa azul Uriage Bariéderm-CICA Creme Reparador Cu-Zn 40ml',
    dosageOrSize: 'Bisnaga dermatológica • 40 mL',
    activeIngredient: 'Água Termal de Uriage + Cobre-Zinco + Poly-2P + Smectite',
    description:
      'Creme reparador isolante sem perfume enriquecido com Cu-Zn para peles fragilizadas, irritadas, gretadas ou após agressões dermatológicas.',
    usage:
      'Aplicar 2 vezes por dia na pele previamente limpa e seca.',
    inStock: true,
  },
  {
    id: 'uriage-cica-daily-serum',
    name: 'Uriage CICA Daily Sérum Reparador 30mL',
    category: 'Beleza',
    image: '/assets/products/uriage-cica-daily-serum.jpg',
    imageAlt: 'Frasco azul com pipeta Uriage CICA Daily Sérum Reparador Intenso 30ml',
    dosageOrSize: 'Frasco com pipeta conta-gotas • 30 mL',
    activeIngredient: 'Complexo Termal-Biótico + Centelha Asiática + Ácido Hialurónico + Vitamina B5',
    description:
      'Sérum concentrado reparador diário que fortalece a barreira cutânea, acalma vermelhidões e devolve luminosidade às peles sensíveis e fatigadas.',
    usage:
      'Aplicar algumas gotas no rosto de manhã e à noite antes do creme hidratante habitual.',
    inStock: true,
  },
  {
    id: 'uriage-bariederm-cica-oleo',
    name: 'Uriage Bariéderm-CICA Óleo Dermatológico 100mL',
    category: 'Beleza',
    image: '/assets/products/uriage-bariederm-cica-oleo.jpg',
    imageAlt: 'Frasco doseador amarelo Uriage Bariéderm-CICA Óleo Dermatológico Estrias e Cicatrizes 100ml',
    dosageOrSize: 'Frasco com doseador • 100 mL',
    activeIngredient: 'Óleo de Tamanu + Esqualano Vegetal + Óleo de Jojoba + Óleo de Rosa Mosqueta',
    description:
      'Óleo dermatológico nutritivo altamente tolerado para prevenção e atenuação de estrias recentes (gravidez, crescimento) e cuidado de cicatrizes.',
    usage:
      'Aplicar 2 vezes ao dia em movimentos circulares sobre estrias recentes ou cicatrizes fechadas.',
    inStock: true,
  },
  {
    id: 'uriage-bariederm-cica-spf50',
    name: 'Uriage Bariéderm-CICA Crème SPF 50+',
    category: 'Beleza',
    image: '/assets/products/uriage-bariederm-cica-spf50.jpg',
    imageAlt: 'Bisnaga branca Uriage Bariéderm-CICA SPF 50+ Creme Reparador Protector Cobre-Zinco',
    dosageOrSize: 'Bisnaga protectora solar reparadora • SPF 50+',
    activeIngredient: 'Complexo Reparador Cobre-Zinco + Filtros UVA/UVB SPF 50+ + Água Termal Uriage',
    description:
      'Creme reparador com protecção solar muito elevada que repara a epiderme irritada enquanto previne manchas pós-cicatriciais e marcas solares.',
    usage:
      'Aplicar 1 a 2 vezes ao dia na pele fragilizada antes da exposição solar e renovar a aplicação regularmente.',
    inStock: true,
  },
  {
    id: 'avene-cleanance-gel-400ml',
    name: 'Avène Cleanance Gel Nettoyant Purificante 400mL',
    category: 'Beleza',
    image: '/assets/products/avene-cleanance-gel-400ml.jpg',
    imageAlt: 'Frasco doseador turquesa Avène Cleanance Gel Nettoyant 400ml pele oleosa',
    dosageOrSize: 'Frasco com doseador • 400 mL',
    activeIngredient: 'Comedoclastin + Água Termal d’Avène + Agentes Limpeza Suaves',
    description:
      'Gel de limpeza purificante sem sabão que reduz o excesso de sebo, desobstrui poros e acalma peles oleosas com tendência acneica.',
    usage:
      'Aplicar de manhã e à noite sobre a pele húmida de rosto e costas, emulsionar e enxaguar abundantemente.',
    inStock: true,
  },
  {
    id: 'avene-cleanance-women-soin',
    name: 'Avène Cleanance Women Cuidado de Dia',
    category: 'Beleza',
    image: '/assets/products/avene-cleanance-women-soin.jpg',
    imageAlt: 'Caixa estreita bege e branca Avène Cleanance Women Soin Jour Dia',
    dosageOrSize: 'Emulsão / Sérum de dia • Pele adulta com imperfeições',
    activeIngredient: 'Synovea HR + P-Refinyl + Água Termal d’Avène',
    description:
      'Cuidado diário matificante e alisador formulado para pele adulta feminina propensa a borbulhas, poros dilatados e textura irregular.',
    usage:
      'Aplicar todas as manhãs sobre o rosto perfeitamente limpo.',
    inStock: true,
  },
  {
    id: 'avene-xeracalm-ad-creme-200ml',
    name: 'Avène XeraCalm A.D Creme Relipidante 200mL',
    category: 'Beleza',
    image: '/assets/products/avene-xeracalm-ad-creme-200ml.jpg',
    imageAlt: 'Bisnaga branca Avène XeraCalm AD Gel/Crème Relipidante 200ml pele atópica',
    dosageOrSize: 'Bisnaga • 200 mL',
    activeIngredient: 'I-Modulia + Cer-Omega + Água Termal d’Avène',
    description:
      'Cuidado relipidante sem conservantes nem perfume que acalma o prurido, reduz crises de secura extrema e restaura a barreira cutânea na dermatite atópica.',
    usage:
      'Aplicar 1 a 2 vezes ao dia nas zonas secas do rosto e corpo após higiene suave.',
    inStock: true,
  },
  {
    id: 'avene-xeracalm-ad-oleo-400ml',
    name: 'Avène XeraCalm A.D Óleo Lavante 400mL',
    category: 'Beleza',
    image: '/assets/products/avene-xeracalm-ad-oleo-400ml.jpg',
    imageAlt: 'Frasco doseador amarelo Avène XeraCalm AD Huile Lavante Relipidante 400ml',
    dosageOrSize: 'Frasco com doseador • 400 mL',
    activeIngredient: 'I-Modulia + Cer-Omega + Base Lavante Suave Sem Sabão',
    description:
      'Óleo de banho relipidante ultrassuave indicado para recém-nascidos, crianças e adultos com pele muito seca, sensível ou com tendência atópica.',
    usage:
      'Emulsionar nas mãos molhadas durante o duche ou verter algumas gotas na água do banho e enxaguar sem esfregar.',
    inStock: true,
  },
  {
    id: 'marnys-vitahelp-a-5000ui',
    name: 'Marnys Vitahelp Vitamina A 5000 UI 120 Cápsulas',
    category: 'Suplementos',
    image: '/assets/products/marnys-vitahelp-a-5000ui.jpg',
    imageAlt: 'Frasco âmbar Marnys Vitahelp Vitamina A 5000 UI 120 cápsulas moles',
    dosageOrSize: 'Frasco com 120 cápsulas moles • 5000 UI',
    activeIngredient: 'Palmitato de Retinol (Vitamina A) 5000 UI (1500 µg ER)',
    description:
      'Suplemento lipossolúvel concentrado de Vitamina A em cápsulas moles para suporte da visão, integridade da pele, mucosas e resposta imunitária.',
    usage:
      'Tomar 1 cápsula por dia com uma refeição principal contendo lípidos.',
    inStock: true,
  },
  {
    id: 'marnys-vitahelp-d-4000ui',
    name: 'Marnys Vitahelp Vitamina D 4000 UI 60 Cápsulas',
    category: 'Suplementos',
    image: '/assets/products/marnys-vitahelp-d-4000ui.jpg',
    imageAlt: 'Caixa branca e dourada Marnys Vitahelp Vitamina D 4000 UI 60 cápsulas',
    dosageOrSize: 'Caixa com 60 cápsulas moles • 4000 UI',
    activeIngredient: 'Colecalciferol (Vitamina D3) 4000 UI (100 µg)',
    description:
      'Suplemento natural de Vitamina D3 de elevada dosagem em azeite virgem para saúde óssea, absorção de cálcio, função muscular e imunidade.',
    usage:
      'Tomar 1 cápsula por dia junto com uma refeição.',
    inStock: true,
  },
  {
    id: 'bioviton-gummy-vitamina-c',
    name: 'Bioviton Gummy Vitamina C 30 Gomas',
    category: 'Suplementos',
    image: '/assets/products/bioviton-gummy-vitamina-c.jpg',
    imageAlt: 'Frasco tampa laranja Bioviton Gummy Vitamina C Zero Açúcar 30 gomas',
    dosageOrSize: 'Frasco com 30 gomas mastigáveis • Zero açúcar',
    activeIngredient: 'Ácido Ascórbico (Vitamina C)',
    description:
      'Gomas mastigáveis sabor laranja sem adição de açúcares concebidas para reforço diário das defesas antioxidantes e síntese de colagénio.',
    usage:
      'Mastigar 1 a 2 gomas por dia.',
    inStock: true,
  },
  {
    id: 'bioviton-gummy-vitamina-d3',
    name: 'Bioviton Gummy Vitamina D3 30 Gomas',
    category: 'Suplementos',
    image: '/assets/products/bioviton-gummy-vitamina-d3.jpg',
    imageAlt: 'Frasco tampa amarela Bioviton Gummy Vitamina D3 Sabor Laranja 30 gomas',
    dosageOrSize: 'Frasco com 30 gomas mastigáveis • Zero açúcar',
    activeIngredient: 'Vitamina D3 (Colecalciferol)',
    description:
      'Gomas mastigáveis sabor laranja zero açúcar para reposição agradável de Vitamina D3, contribuindo para ossos fortes e imunidade equilibrada.',
    usage:
      'Mastigar 1 goma por dia.',
    inStock: true,
  },
  {
    id: 'growth-gummy-vitamina-d3',
    name: 'Growth Gummy Vitamina D3 30 Gomas',
    category: 'Suplementos',
    image: '/assets/products/growth-gummy-vitamina-d3.jpg',
    imageAlt: 'Frasco transparente tampa preta Growth Gummy Vitamina D3 Sabor Laranja 30 unidades',
    dosageOrSize: 'Frasco com 30 gomas • Sabor Laranja',
    activeIngredient: 'Vitamina D3 (Colecalciferol)',
    description:
      'Suplemento de Vitamina D3 em pastilhas de goma sabor laranja para prática manutenção dos níveis plasmáticos de vitamina D e bem-estar muscular.',
    usage:
      'Consumir 1 goma ao dia.',
    inStock: true,
  },
  {
    id: 'bioviton-gummy-methyl-b12',
    name: 'Bioviton Gummy Cobalamina Methyl B12 30 Gomas',
    category: 'Suplementos',
    image: '/assets/products/bioviton-gummy-methyl-b12.jpg',
    imageAlt: 'Frasco tampa amarela Bioviton Gummy Cobalamina Methyl B12 Morango 30 gomas',
    dosageOrSize: 'Frasco com 30 gomas • Sabor Morango • Zero açúcar',
    activeIngredient: 'Metilcobalamina (Vitamina B12)',
    description:
      'Gomas mastigáveis sabor morango contendo a forma activa metilcobalamina de Vitamina B12 para metabolismo energético, memória e sistema nervoso.',
    usage:
      'Mastigar 1 goma por dia.',
    inStock: true,
  },
  {
    id: '3vs-gummy-vitamina-b12',
    name: '3VS Gummy Vitamina B12 30 Gomas',
    category: 'Suplementos',
    image: '/assets/products/3vs-gummy-vitamina-b12.jpg',
    imageAlt: 'Frasco azul 3VS Gummy Vitamina B12 30 gomas',
    dosageOrSize: 'Frasco com 30 gomas (50 g)',
    activeIngredient: 'Cianocobalamina / Vitamina B12',
    description:
      'Suplemento alimentar em gomas mastigáveis para reposição diária de Vitamina B12, ideal para reduzir cansaço e apoiar a formação de glóbulos vermelhos.',
    usage:
      'Mastigar 1 goma ao dia ou conforme recomendação nutricional.',
    inStock: true,
  },
  {
    id: 'ascorvit-c-maxinutri-60',
    name: 'Ascorvit-C Ácido Ascórbico + Zinco 1000 mg 60 Cápsulas',
    category: 'Suplementos',
    image: '/assets/products/ascorvit-c-maxinutri-60.jpg',
    imageAlt: 'Caixa laranja Ascorvit-C Ácido Ascórbico + Zinco 1000mg 60 cápsulas Maxinutri',
    dosageOrSize: 'Caixa com 60 cápsulas • 1000 mg',
    activeIngredient: 'Vitamina C (Ácido Ascórbico) + Zinco',
    description:
      'Suplemento imunoprotector concentrado Maxinutri associando Vitamina C de elevada dosagem ao Zinco para reforço antioxidante e resistência a constipações.',
    usage:
      'Ingerir 1 a 2 cápsulas ao dia com água após as refeições.',
    inStock: true,
  },
  {
    id: 'lavitan-cabelos-e-unhas-60',
    name: 'Lavitan Cabelos e Unhas 60 Cápsulas',
    category: 'Suplementos',
    image: '/assets/products/lavitan-cabelos-e-unhas-60.jpg',
    imageAlt: 'Caixa branca e dourada Lavitan Cabelos e Unhas Suplemento Vitamínico-Mineral 60 cápsulas',
    dosageOrSize: 'Caixa com 60 cápsulas',
    activeIngredient: 'Biotina + Zinco + Selénio + Piridoxina (B6) + Cromo',
    description:
      'Suplemento vitamínico-mineral com acção antioxidante desenvolvido para fortalecer fios capilares, estimular o crescimento e reduzir a quebra das unhas.',
    usage:
      'Tomar 1 cápsula ao dia junto com água.',
    inStock: true,
  },
  {
    id: 'oral-b-pro-expert-elixir-verde',
    name: 'Oral-B Pro-Expert 24H Elixir Bucal Menta 500mL',
    category: 'Beleza',
    image: '/assets/products/oral-b-pro-expert-elixir-verde.jpg',
    imageAlt: 'Frasco verde Oral-B Pro-Expert 24 H/HR Elixir Bucal 500ml',
    dosageOrSize: 'Frasco • 500 mL • Sem álcool',
    activeIngredient: 'Cloreto de Cetilpiridínio + Flúor',
    description:
      'Elixir bucal diário sem álcool que garante 24 horas de protecção contra placa bacteriana, cáries e problemas gengivais com frescura prolongada.',
    usage:
      'Bochechar 20 mL sem diluir durante 30 segundos após a escovagem, manhã e noite.',
    inStock: true,
  },
  {
    id: 'oral-b-pro-expert-elixir-azul',
    name: 'Oral-B Pro-Expert 24H Elixir Bucal Azul 500mL',
    category: 'Beleza',
    image: '/assets/products/oral-b-pro-expert-elixir-azul.jpg',
    imageAlt: 'Frasco azul Oral-B Pro-Expert 24 H/HR Elixir Bucal 500ml',
    dosageOrSize: 'Frasco • 500 mL • Protecção Gengivas',
    activeIngredient: 'Cloreto de Cetilpiridínio + Fluoreto de Sódio',
    description:
      'Colutório antibacteriano diário de sabor refrescante que alcança toda a cavidade oral combatendo o mau hálito e a formação de tártaro.',
    usage:
      'Bochechar 20 mL durante 30 segundos duas vezes por dia após escovar os dentes.',
    inStock: true,
  },
  {
    id: 'oral-b-pro-expert-pasta-75ml',
    name: 'Oral-B Pro-Expert 24 Horas Pasta Dentífrica 75mL',
    category: 'Beleza',
    image: '/assets/products/oral-b-pro-expert-pasta-75ml.jpg',
    imageAlt: 'Caixa e bisnaga azul Oral-B Pro-Expert 24 Horas Protecção Profissional 75ml',
    dosageOrSize: 'Bisnaga de pasta dentífrica • 75 mL',
    activeIngredient: 'Complexo de Fluoreto Estanhoso Estabilizado',
    description:
      'Pasta dentífrica de protecção profissional desenvolvida com dentistas para prevenir cáries, placa, erosão ácida, tártaro e sensibilidade dentária.',
    usage:
      'Escovar cuidadosamente os dentes 2 a 3 vezes por dia durante pelo menos 2 minutos.',
    inStock: true,
  },
  {
    id: 'listerine-advanced-white',
    name: 'Listerine Advanced White Sabor Suave 200mL',
    category: 'Beleza',
    image: '/assets/products/listerine-advanced-white.jpg',
    imageAlt: 'Frasco branco Listerine Advanced White Milder Taste 200ml',
    dosageOrSize: 'Frasco • 200 mL • Hortelã suave',
    activeIngredient: 'Óleos Essenciais + Tecnologia Polifosfatos Branqueadora + Flúor',
    description:
      'Elixir bucal branqueador com fórmula de sabor mais suave e sem álcool que remove manchas superficiais e fortalece o esmalte dentário.',
    usage:
      'Bochechar 10 mL durante 60 segundos duas vezes ao dia após a escovagem.',
    inStock: true,
  },
  {
    id: 'listerine-advanced-gum-expert',
    name: 'Listerine Advanced Gum Expert 500mL',
    category: 'Beleza',
    image: '/assets/products/listerine-advanced-gum-expert.jpg',
    imageAlt: 'Frasco rosa claro Listerine Advanced Gum Expert 500ml',
    dosageOrSize: 'Frasco • 500 mL',
    activeIngredient: 'Lauril Arginato de Etilo (LAE) + Flúor',
    description:
      'Elixir especializado para saúde das gengivas que cria uma camada protectora antibacteriana prevenindo sangramento, inchaço e gengivite.',
    usage:
      'Bochechar 20 mL durante 30 segundos de manhã e à noite sem engolir.',
    inStock: true,
  },
  {
    id: 'listerine-advanced-tartar-control',
    name: 'Listerine Advanced Tartar Control 200mL',
    category: 'Beleza',
    image: '/assets/products/listerine-advanced-tartar-control.jpg',
    imageAlt: 'Frasco verde água claro Listerine Advanced Tartar Control 200ml',
    dosageOrSize: 'Frasco • 200 mL',
    activeIngredient: 'Cloreto de Zinco + Óleos Essenciais + Fluoreto de Sódio',
    description:
      'Elixir antitártaro com zinco activo que ajuda a prevenir a mineralização da placa bacteriana e mantém os dentes naturalmente mais limpos.',
    usage:
      'Bochechar 20 mL durante 30 segundos após escovagem duas vezes ao dia.',
    inStock: true,
  },
  {
    id: 'marnys-propolsaft-xarope-125ml',
    name: 'Marnys Propolsaft Xarope Própoleo 125mL',
    category: 'Medicamentos',
    image: '/assets/products/marnys-propolsaft-xarope-125ml.jpg',
    imageAlt: 'Frasco e caixa amarela Marnys Propolsaft Xarope de Própoleo, Mel, Tomilho e Acerola 125ml',
    dosageOrSize: 'Frasco de xarope • 125 mL',
    activeIngredient: 'Própoleo Purificado + Mel + Tomilho + Mentol + Acerola (Vitamina C)',
    description:
      'Xarope natural calmante e balsâmico para alívio da garganta irritada, tosse seca ou produtiva e reforço das vias respiratórias.',
    usage:
      'Adultos: tomar 10 mL, 2 a 3 vezes por dia; crianças: consultar indicação pediátrica.',
    inStock: true,
  },
  {
    id: 'brufen-suspensao-oral-40mg',
    name: 'Brufen 40 mg/mL Suspensão Oral',
    category: 'Medicamentos',
    image: '/assets/products/brufen-suspensao-oral-40mg.jpg',
    imageAlt: 'Caixa branca e laranja Brufen 40 mg/ml Suspensão Oral Ibuprofeno Mylan',
    dosageOrSize: 'Frasco de suspensão oral • 40 mg/mL',
    activeIngredient: 'Ibuprofeno 40 mg / mL (200 mg / 5 mL)',
    description:
      'Suspensão oral anti-inflamatória, analgésica e antipirética de concentração dupla indicada para redução rápida da febre e dores agudas.',
    usage:
      'Agitar bem antes de usar; administrar dose ajustada ao peso com a seringa ou colher doseadora.',
    inStock: true,
  },
  {
    id: 'stop-acne-sabonete',
    name: 'Stop Acne Sabonete Dermatológico',
    category: 'Beleza',
    image: '/assets/products/stop-acne-sabonete.jpg',
    imageAlt: 'Caixa branca e azul clara Stop Acne Sabonete dermatológico',
    dosageOrSize: 'Sabonete em barra dermatológico',
    activeIngredient: 'Enxofre + Ácido Salicílico + Triclosan / Agentes Purificantes',
    description:
      'Sabonete antisséptico e queratolítico para limpeza profunda da pele seborreica e acneica, auxiliando na redução de comedões e oleosidade excessiva.',
    usage:
      'Lavar as zonas afectadas 1 a 2 vezes ao dia massageando suavemente a espuma e enxaguar com água fria.',
    inStock: true,
  },
  {
    id: 'elgydium-kids-emoji',
    name: 'Elgydium Kids Emoji Pasta Dentífrica',
    category: 'Bebé',
    image: '/assets/products/elgydium-kids-emoji.jpg',
    imageAlt: 'Bisnaga roxa infantil Elgydium Kids Emoji pasta dentífrica',
    dosageOrSize: 'Bisnaga gel dentífrico infantil • Fluorinol',
    activeIngredient: 'Fluorinol (Fluoreto de Nicometanol)',
    description:
      'Gel dentífrico suave formulado para protecção dos dentes de leite das crianças com sabor frutado agradável e rápida fixação do flúor no esmalte.',
    usage:
      'Escovar os dentes 2 a 3 vezes por dia com quantidade do tamanho de uma ervilha sob supervisão adulta.',
    inStock: true,
  },
  {
    id: 'elgydium-dentes-sensiveis',
    name: 'Elgydium Dentes Sensíveis Pasta Dentífrica',
    category: 'Beleza',
    image: '/assets/products/elgydium-dentes-sensiveis.jpg',
    imageAlt: 'Bisnaga branca e azul marinho Elgydium Dentes Sensíveis gel dentífrico',
    dosageOrSize: 'Bisnaga gel dentífrico • Baixa abrasividade',
    activeIngredient: 'Fluorinol 1250 ppm F⁻ + Clorhexidina / Agente Dessensibilizante',
    description:
      'Gel dentífrico pouco abrasivo indicado para reduzir a sensibilidade ao frio, quente e ácidos enquanto protege o esmalte frágil.',
    usage:
      'Escovar suavemente após cada refeição com escova de cerdas macias.',
    inStock: true,
  },
  {
    id: 'sensodyne-sensibilidade-gengivas',
    name: 'Sensodyne Sensibilidade & Gengivas Pasta Dentífrica',
    category: 'Beleza',
    image: '/assets/products/sensodyne-sensibilidade-gengivas.jpg',
    imageAlt: 'Caixa branca Sensodyne Sensibilidade e Gengivas pasta dentífrica',
    dosageOrSize: 'Bisnaga de pasta dentífrica • Dupla acção',
    activeIngredient: 'Fluoreto Estanhoso + Fluoreto de Sódio',
    description:
      'Pasta dentífrica clinicamente comprovada de dupla acção para aliviar a sensibilidade dentária e melhorar simultaneamente a saúde e firmeza das gengivas.',
    usage:
      'Escovar os dentes 2 vezes ao dia (e não mais de 3) evitando engolir.',
    inStock: true,
  },
  {
    id: 'sensodyne-junior-6-12',
    name: 'Sensodyne Júnior 6-12 Anos Pasta Dentífrica',
    category: 'Bebé',
    image: '/assets/products/sensodyne-junior-6-12.jpg',
    imageAlt: 'Caixa verde clara e azul Sensodyne Junior 6-12 anos pasta dentífrica',
    dosageOrSize: 'Bisnaga pasta dentífrica infantil • 6 a 12 anos',
    activeIngredient: 'Fluoreto de Sódio 1450 ppm F⁻',
    description:
      'Pasta dentífrica com sabor menta suave especialmente formulada com dentistas para proteger o esmalte jovem e dentes permanentes recém-erupcionados.',
    usage:
      'Escovar 2 vezes ao dia durante 2 minutos sob orientação dos pais.',
    inStock: true,
  },
  {
    id: 'fenil-v-100mg-supositorios',
    name: 'Fenil-V 100 mg Supositórios Diclofenac',
    category: 'Medicamentos',
    image: '/assets/products/fenil-v-100mg-supositorios.jpg',
    imageAlt: 'Caixa branca e azul clara Fenil-V 100 mg 10 Supositórios Diclofenac',
    dosageOrSize: 'Caixa com 10 supositórios • 100 mg',
    activeIngredient: 'Diclofenaco de Sódio 100 mg',
    description:
      'Anti-inflamatório não esteroide em supositórios rectais de absorção eficaz indicado para dores agudas, cólicas renais, pós-operatório e inflamações reumáticas.',
    usage:
      'Introduzir 1 supositório por via rectal à noite ao deitar, sem exceder a dose máxima diária.',
    inStock: true,
  },
  {
    id: 'urgo-aphtes-6ml',
    name: 'Urgo Aftas e Pequenas Lesões Bucais 6mL',
    category: 'Medicamentos',
    image: '/assets/products/urgo-aphtes-6ml.jpg',
    imageAlt: 'Carteira azul e rosa Urgo Aphtes e Pequenas Lesões Bucais filme líquido 6ml',
    dosageOrSize: 'Frasco aplicador de filme líquido • 6 mL',
    activeIngredient: 'Derivado Celulósico Filmogénico (Tecnologia Filmogel)',
    description:
      'Gel líquido formador de película protectora flexível e resistente que isola aftas e pequenas feridas bucais dos alimentos e saliva, aliviando rapidamente a dor.',
    usage:
      'Aplicar 1 gota directamente sobre a afta com a espátula até 4 vezes por dia antes das refeições.',
    inStock: true,
  },
  {
    id: 'oral-gel-spray-30ml',
    name: 'Oral Gel Spray Bucal 30mL',
    category: 'Medicamentos',
    image: '/assets/products/oral-gel-spray-30ml.jpg',
    imageAlt: 'Frasco spray e caixa branca Oral Gel Spray Bucal 30ml',
    dosageOrSize: 'Frasco spray com cânula oral • 30 mL',
    activeIngredient: 'Ácido Hialurónico + Extractos Calmantes / Antissépticos',
    description:
      'Spray oral calmante de aplicação direccionada para aftas, mucosites, irritações provocadas por aparelhos dentários e pequenas lesões na cavidade bucal.',
    usage:
      'Aplicar 2 a 3 pulverizações directamente sobre a zona afectada 3 vezes por dia após higiene oral.',
    inStock: true,
  },
  {
    id: 'betadine-gargarejo-garganta',
    name: 'Betadine Antiseptic Gargarejo Garganta',
    category: 'Medicamentos',
    image: '/assets/products/betadine-gargarejo-garganta.jpg',
    imageAlt: 'Frasco e caixa azul Betadine Antiseptic Sore Throat Gargle solução gargarejo',
    dosageOrSize: 'Frasco de solução bucofaríngea • Sabor Menta',
    activeIngredient: 'Iodopovidona 10 mg / mL (1%)',
    description:
      'Solução antisséptica iodada para gargarejos no tratamento de dores de garganta, faringites, amigdalites e infecções orofaríngeas causadas por vírus e bactérias.',
    usage:
      'Gargarejar 10 a 15 mL durante 30 segundos (não engolir) até 4 vezes ao dia.',
    inStock: true,
  },
  {
    id: 'primolut-nor-5mg-30',
    name: 'Primolut-Nor 5 mg 30 Comprimidos Bayer',
    category: 'Medicamentos',
    image: '/assets/products/primolut-nor-5mg-30.jpg',
    imageAlt: 'Caixa branca e laranja Primolut-Nor 5 mg 30 comprimidos Bayer',
    dosageOrSize: 'Caixa com 30 comprimidos • 5 mg',
    activeIngredient: 'Acetato de Noretisterona 5 mg',
    description:
      'Progestativo oral Bayer indicado em hemorragias uterinas disfuncionais, amenorreia, endometriose, tensão pré-menstrual e adiamento programado da menstruação.',
    usage:
      'Tomar por via oral seguindo exactamente o esquema e duração prescritos pelo ginecologista.',
    inStock: true,
  },
  {
    id: 'protegin-extra-care-200ml',
    name: 'Protegin Extra Care Iodopovidona 100 mg/mL 200mL',
    category: 'Medicamentos',
    image: '/assets/products/protegin-extra-care-200ml.jpg',
    imageAlt: 'Caixa branca Protegin Extra Care Iodopovidona 100mg/ml Solução Vaginal 200ml com aplicador',
    dosageOrSize: 'Frasco com aplicador vaginal • 200 mL (100 mg/mL)',
    activeIngredient: 'Iodopovidona 100 mg / mL (10%)',
    description:
      'Solução antisséptica vaginal antimicótica e bactericida com cânula aplicadora para higiene terapêutica em vaginites, candidíase e prevenção pré/pós-operatória.',
    usage:
      'Diluir ou aplicar conforme instruções do folheto informativo 1 vez por dia durante o período recomendado.',
    inStock: true,
  },
  {
    id: 'v-firme-gel-50g',
    name: 'V-Firme Gel Natural de Aperto Vaginal 50g',
    category: 'Beleza',
    image: '/assets/products/v-firme-gel-50g.jpg',
    imageAlt: 'Caixa branca com rosa V-Firme Gel Natural de Aperto Vaginal 50g',
    dosageOrSize: 'Bisnaga de gel íntimo • 50 g',
    activeIngredient: 'Extractos Botânicos Tonificantes + Agentes Hidratantes Suaves',
    description:
      'Gel íntimo de textura suave formulado para tonificação, elasticidade e sensação de frescura e firmeza na zona íntima externa.',
    usage:
      'Aplicar pequena quantidade externamente com pele limpa conforme instruções da embalagem.',
    inStock: true,
  },
  {
    id: 'vagiklin-capsulas-vaginais',
    name: 'Vagiklin Cápsulas Vaginais Única',
    category: 'Medicamentos',
    image: '/assets/products/vagiklin-capsulas-vaginais.jpg',
    imageAlt: 'Caixa branca e vermelha Vagiklin Cápsulas Vaginais Clindamicina e Clotrimazol Única',
    dosageOrSize: 'Caixa de cápsulas moles vaginais (10x1x3)',
    activeIngredient: 'Fosfato de Clindamicina 100 mg + Clotrimazol 100 mg',
    description:
      'Associação ginecológica em cápsulas moles vaginais indicada no tratamento de vaginite mista bacteriana e fúngica com corrimento ou prurido.',
    usage:
      'Introduzir profundamente 1 cápsula vaginal à noite ao deitar durante o número de dias prescrito.',
    inStock: true,
  },
  {
    id: 'vaginext-solucao-200ml',
    name: 'Vaginext Solução Vaginal 100 mg/mL 200mL',
    category: 'Medicamentos',
    image: '/assets/products/vaginext-solucao-200ml.jpg',
    imageAlt: 'Caixa azul escura Vaginext Solution vaginale 100mg/ml Povidone iodée 200ml',
    dosageOrSize: 'Frasco de solução vaginal • 200 mL (100 mg/mL)',
    activeIngredient: 'Iodopovidona 100 mg / mL',
    description:
      'Solução vaginal antisséptica bactericida e antimicótica indicada para lavagens ginecológicas no alívio de infecções vaginais mistas.',
    usage:
      'Utilizar em irrigação vaginal diária diluída conforme indicação farmacêutica ou médica.',
    inStock: true,
  },
  {
    id: 'vaginext-forte-capsulas',
    name: 'Vaginext Forte Cápsulas Vaginais Única',
    category: 'Medicamentos',
    image: '/assets/products/vaginext-forte-capsulas.jpg',
    imageAlt: 'Caixa branca e rosa Vaginext Forte Cápsulas Vaginais Única',
    dosageOrSize: 'Caixa de cápsulas moles vaginais',
    activeIngredient: 'Clindamicina + Clotrimazol + Metronidazol',
    description:
      'Fórmula ginecológica sinérgica de amplo espectro indicada para tratamento abrangente de vaginose bacteriana, tricomoníase e candidíase vaginal.',
    usage:
      'Introduzir 1 cápsula profundamente por via vaginal ao deitar durante 7 dias consecutivos.',
    inStock: true,
  },
  {
    id: 'vaginext-forte-aplicador-35',
    name: 'Vaginext Forte 5x1x7 Cápsulas com Aplicador',
    category: 'Medicamentos',
    image: '/assets/products/vaginext-forte-aplicador-35.jpg',
    imageAlt: 'Caixa branca e rosa Vaginext Forte 5x1x7 Cápsulas vaginais com aplicador',
    dosageOrSize: 'Caixa clínica • 5x1x7 cápsulas vaginais com aplicador',
    activeIngredient: 'Fosfato de Clindamicina + Clotrimazol + Metronidazol',
    description:
      'Apresentação completa de cápsulas vaginais em gelatina mole acompanhada de aplicador para conforto e eficácia em infecções ginecológicas mistas.',
    usage:
      'Inserir 1 cápsula por via vaginal antes de dormir utilizando o aplicador fornecido, conforme prescrição.',
    inStock: true,
  },
  {
    id: 'yasmin-21-comp-bayer',
    name: 'Yasmin 3 mg + 0,03 mg 21 Comprimidos Bayer',
    category: 'Medicamentos',
    image: '/assets/products/yasmin-21-comp-bayer.jpg',
    imageAlt: 'Caixa branca e amarela Yasmin 3 mg + 0,03 mg 21 comprimidos revestidos Bayer',
    dosageOrSize: 'Blister de 21 comprimidos revestidos • 3 mg + 0,03 mg',
    activeIngredient: 'Drospirenona 3 mg + Etinilestradiol 0,03 mg',
    description:
      'Contraceptivo oral combinado Bayer de baixa dosagem com propriedade antiandrogénica e antimineralocorticoide, reduzindo retenção hídrica e acne ligeira.',
    usage:
      'Tomar 1 comprimido por dia à mesma hora durante 21 dias seguidos, com pausa de 7 dias antes da embalagem seguinte.',
    inStock: true,
  },
  {
    id: 'clindametfuso-ovulos-7',
    name: 'Clindametfuso Óvulos Vaginais 1x7 FDNPL',
    category: 'Medicamentos',
    image: '/assets/products/clindametfuso-ovulos-7.jpg',
    imageAlt: 'Caixa branca e rosa Clindametfuso Óvulos Vaginais 1x7 FDNPL',
    dosageOrSize: 'Caixa com 7 óvulos vaginais (1x7)',
    activeIngredient: 'Fosfato de Clindamicina + Clotrimazol + Metronidazol',
    description:
      'Óvulos vaginais de tripla acção antibacteriana, antifúngica e antiprotozoária para tratamento completo de corrimentos vaginais de etiologia mista.',
    usage:
      'Introduzir 1 óvulo por via vaginal ao deitar durante 7 noites consecutivas.',
    inStock: true,
  },
  {
    id: 'clomex-50mg-10-comp',
    name: 'Clomex Clomifeno 50 mg 10 Comprimidos New Cesamex',
    category: 'Medicamentos',
    image: '/assets/products/clomex-50mg-10-comp.jpg',
    imageAlt: 'Caixa branca e azul marinho Clomex Citrato de Clomifeno 50 mg 1x10 comprimidos New Cesamex',
    dosageOrSize: 'Caixa 1x10 comprimidos • 50 mg',
    activeIngredient: 'Citrato de Clomifeno 50 mg',
    description:
      'Indutor da ovulação não esteroide New Cesamex utilizado sob controlo médico no tratamento da infertilidade feminina associada a anovulação.',
    usage:
      'Tomar por via oral seguindo rigorosamente a dosagem e dias do ciclo definidos pelo médico.',
    inStock: true,
  },
  {
    id: 'clotrimazol-bluepharma-vaginal-50g',
    name: 'Clotrimazol Bluepharma 10 mg/g Creme Vaginal 50g',
    category: 'Medicamentos',
    image: '/assets/products/clotrimazol-bluepharma-vaginal-50g.jpg',
    imageAlt: 'Caixa vermelha e branca Clotrimazol Bluepharma 10 mg/g Creme Vaginal 50g',
    dosageOrSize: 'Bisnaga com aplicadores • 50 g (10 mg/g)',
    activeIngredient: 'Clotrimazol 10 mg / g (1%)',
    description:
      'Creme vaginal Bluepharma de amplo espectro indicado no tratamento da candidíase vaginal, vulvite e balanite por fungos.',
    usage:
      'Aplicar o conteúdo de 1 aplicador (aprox. 5 g) por via intravaginal profunda ao deitar durante 6 dias.',
    inStock: true,
  },
  {
    id: 'dermofix-ovulo-300mg',
    name: 'Dermofix 300 mg Óvulo Vaginal Ferrer',
    category: 'Medicamentos',
    image: '/assets/products/dermofix-ovulo-300mg.jpg',
    imageAlt: 'Caixa branca Dermofix óvulo 300 mg Nitrato de Sertaconazol Ferrer',
    dosageOrSize: 'Embalagem dose única • 1 óvulo vaginal (300 mg)',
    activeIngredient: 'Nitrato de Sertaconazol 300 mg',
    description:
      'Óvulo vaginal antifúngico de acção prolongada em dose única Ferrer indicado para eliminação rápida da candidíase vulvovaginal.',
    usage:
      'Introduzir 1 óvulo profundamente na vagina antes de dormir em administração única (pode repetir após 7 dias se necessário).',
    inStock: true,
  },
  {
    id: 'dikirogen-d-plus',
    name: 'Dikirogen D Plus Mio-Inositol Cantabria Labs',
    category: 'Suplementos',
    image: '/assets/products/dikirogen-d-plus.jpg',
    imageAlt: 'Caixa branca e bordeaux Dikirogen D Plus Myo-Inositol D-Chiro-Inositol Vitamina D Cantabria Labs',
    dosageOrSize: 'Saquetas orais • Mio-Inositol + D-Chiro-Inositol + Vitamina D',
    activeIngredient: 'Myo-Inositol + D-Chiro-Inositol + Ácido Fólico + Vitamina D + Manganês',
    description:
      'Suplemento alimentar especializado Cantabria Labs formulado para equilibrar o perfil metabólico e ovulatório feminino, incluindo síndrome dos ovários poliquísticos.',
    usage:
      'Dissolver 1 saqueta em água uma vez por dia, preferencialmente afastada das refeições.',
    inStock: true,
  },
  {
    id: 'duphaston-10mg-mylan',
    name: 'Duphaston 10 mg Didrogesterona Mylan',
    category: 'Medicamentos',
    image: '/assets/products/duphaston-10mg-mylan.jpg',
    imageAlt: 'Caixa bege e branca Duphaston 10 mg Didrogesterona Mylan',
    dosageOrSize: 'Caixa • 10 mg',
    activeIngredient: 'Didrogesterona 10 mg',
    description:
      'Progestativo selectivo idêntico à progesterona endógena indicado em insuficiência lútea, ameaça de abortamento, endometriose e regularização do ciclo.',
    usage:
      'Administrar conforme posologia individualizada indicada pelo médico assistente.',
    inStock: true,
  },
  {
    id: 'femigeston-200mg-10',
    name: 'Femigeston 200 mg Progesterona Micronizada 10 Cápsulas',
    category: 'Medicamentos',
    image: '/assets/products/femigeston-200mg-10.jpg',
    imageAlt: 'Caixa bege Femigeston 200 mg Progesterona micronizada natural 10 cápsulas moles',
    dosageOrSize: 'Caixa com 10 cápsulas moles • 200 mg (uso vaginal ou oral)',
    activeIngredient: 'Progesterona Micronizada Natural 200 mg',
    description:
      'Progesterona natural micronizada de uso versátil (vaginal ou oral) indicada no suporte da fase lútea, reprodução assistida e prevenção de parto pré-termo.',
    usage:
      'Utilizar por via vaginal ou oral conforme posologia médica específica.',
    inStock: true,
  },
  {
    id: 'femigeston-300mg-10',
    name: 'Femigeston 300 mg Progesterona Micronizada 10 Cápsulas',
    category: 'Medicamentos',
    image: '/assets/products/femigeston-300mg-10.jpg',
    imageAlt: 'Caixa bege Femigeston 300 mg Progesterona micronizada natural 10 cápsulas moles',
    dosageOrSize: 'Caixa com 10 cápsulas moles • 300 mg (uso vaginal ou oral)',
    activeIngredient: 'Progesterona Micronizada Natural 300 mg',
    description:
      'Apresentação intermédia de progesterona natural micronizada em cápsulas gelatinosas moles para suporte hormonal ginecológico e obstétrico.',
    usage:
      'Administrar conforme prescrição médica por via oral ou intravaginal profunda.',
    inStock: true,
  },
  {
    id: 'femigeston-400mg-10',
    name: 'Femigeston 400 mg Progesterona Micronizada 10 Cápsulas',
    category: 'Medicamentos',
    image: '/assets/products/femigeston-400mg-10.jpg',
    imageAlt: 'Caixa bege Femigeston 400 mg Progesterona micronizada natural 10 cápsulas moles',
    dosageOrSize: 'Caixa com 10 cápsulas moles • 400 mg (uso vaginal ou oral)',
    activeIngredient: 'Progesterona Micronizada Natural 400 mg',
    description:
      'Concentração elevada de progesterona micronizada natural indicada para suporte lúteo intensivo e regimes obstétricos sob vigilância especializada.',
    usage:
      'Administrar exactamente na dose e via prescritas pelo ginecologista/obstetra.',
    inStock: true,
  },
  {
    id: 'flas-gyno-gel-30g',
    name: 'Flas Gyno Clotrimazol + Clindamicina Gel Vaginal 30g',
    category: 'Medicamentos',
    image: '/assets/products/flas-gyno-gel-30g.jpg',
    imageAlt: 'Caixa bege e verde Flas Gyno Clotrimazol + Fosfato de Clindamicina Gel Vaginal 30g New Cesamex',
    dosageOrSize: 'Bisnaga de gel vaginal com aplicador • 30 g',
    activeIngredient: 'Clotrimazol + Fosfato de Clindamicina',
    description:
      'Gel vaginal combinado antifúngico e antibacteriano New Cesamex para tratamento prático e completo das vulvovaginites infecciosas mistas.',
    usage:
      'Aplicar 1 dose medida com aplicador por via intravaginal à noite ao deitar durante o período recomendado.',
    inStock: true,
  },
];

/** Normaliza texto removendo diacríticos para pesquisa tolerante a acentos. */
function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Filtra a lista de produtos em tempo real por termo de pesquisa e categoria.
 */
export function filterProducts(
  products: readonly ProductItem[],
  searchQuery: string,
  selectedCategory: ProductCategory
): ProductItem[] {
  const normalizedQuery = normalizeText(searchQuery);

  return products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'Todos' || product.category === selectedCategory;

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = normalizeText(
      `${product.name} ${product.category} ${product.activeIngredient} ${product.dosageOrSize}`
    );

    return haystack.includes(normalizedQuery);
  });
}
