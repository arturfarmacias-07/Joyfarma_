import { PRODUCTS, ProductItem } from './products';

export const OFFICIAL_CATEGORIES = [
  'VITAMINAS',
  'AFTÁMICOS',
  'ANTI CONCEPCIONAIS',
  'ANTI DIABÉTICOS',
  'ANTI TÚSSICOS',
  'ANTIBIÓTICOS',
  'ÁREA SEXUAL',
  'BRINQUEDOS E ACESSÓRIOS INFANTIS',
  'SAÚDE ORAL',
  'GASTRITE',
  'HIGIENE FEMININA',
  'INJECTÁVEL',
  'HIPERTENSOS',
  'LEITE INFANTIL',
  'SUPLEMENTOS',
  'CUIDADOS DA PELE',
  'ORTOPEDIA',
] as const;

export type OfficialCategoryName = (typeof OFFICIAL_CATEGORIES)[number];

export interface OfficialCategoryDefinition {
  order: number;
  name: OfficialCategoryName;
  subtitle: string;
}

export const OFFICIAL_CATEGORY_DEFINITIONS: readonly OfficialCategoryDefinition[] = [
  {
    order: 1,
    name: 'VITAMINAS',
    subtitle: 'Vitamina C, complexo B, vitaminas A, D, E e K e multivitamínicos',
  },
  {
    order: 2,
    name: 'AFTÁMICOS',
    subtitle: 'Colírios, pomadas oftálmicas e gotas oculares e auriculares',
  },
  {
    order: 3,
    name: 'ANTI CONCEPCIONAIS',
    subtitle: 'Pílulas regulares e contracepção de emergência',
  },
  {
    order: 4,
    name: 'ANTI DIABÉTICOS',
    subtitle: 'Antidiabéticos orais, insulinas e medidores de glicemia',
  },
  {
    order: 5,
    name: 'ANTI TÚSSICOS',
    subtitle: 'Xaropes para tosse, gripe, alergias, dores e lavagem nasal',
  },
  {
    order: 6,
    name: 'ANTIBIÓTICOS',
    subtitle: 'Antibióticos orais, antimaláricos e desparasitantes',
  },
  {
    order: 7,
    name: 'ÁREA SEXUAL',
    subtitle: 'Lubrificantes, géis íntimos e saúde sexual',
  },
  {
    order: 8,
    name: 'BRINQUEDOS E ACESSÓRIOS INFANTIS',
    subtitle: 'Brinquedos, carrinhos, berços, biberões, chupetas e fraldas',
  },
  {
    order: 9,
    name: 'SAÚDE ORAL',
    subtitle: 'Pastas, elixires bucais, aftas, gargarejos e higiene oral infantil',
  },
  {
    order: 10,
    name: 'GASTRITE',
    subtitle: 'Antiácidos, protectores gástricos, digestivos e sais de hidratação',
  },
  {
    order: 11,
    name: 'HIGIENE FEMININA',
    subtitle: 'Sabonetes íntimos, óvulos vaginais, saúde feminina e testes de gravidez',
  },
  {
    order: 12,
    name: 'INJECTÁVEL',
    subtitle: 'Antibióticos, corticoides, soros injetáveis e material clínico',
  },
  {
    order: 13,
    name: 'HIPERTENSOS',
    subtitle: 'Pressão arterial, coração, colesterol e medicação crónica',
  },
  {
    order: 14,
    name: 'LEITE INFANTIL',
    subtitle: 'Leites de fórmula infantil, fórmulas especiais e papas de cereais',
  },
  {
    order: 15,
    name: 'SUPLEMENTOS',
    subtitle: 'Proteínas, creatina, minerais, colagénio e energia',
  },
  {
    order: 16,
    name: 'CUIDADOS DA PELE',
    subtitle: 'Pomadas, cremes dermatológicos, dermocosmética e pele do bebé',
  },
  {
    order: 17,
    name: 'ORTOPEDIA',
    subtitle: 'Joelheiras, talas, cintas lombares, palmilhas e reabilitação',
  },
];

export interface CatalogMappingRule {
  category: OfficialCategoryName;
  subcategory: string;
  needsReview?: boolean;
  reviewReason?: string;
}

export interface CatalogProduct extends ProductItem {
  officialCategory: OfficialCategoryName;
  subcategory: string;
  needsReview: boolean;
  reviewReason?: string;
}

export interface SubcategorySummary {
  name: string;
  count: number;
  reviewCount: number;
}

export interface CategorySummary {
  order: number;
  name: OfficialCategoryName;
  subtitle: string;
  totalCount: number;
  reviewCount: number;
  subcategories: SubcategorySummary[];
}

export interface CatalogAuditResult {
  totalOriginalProducts: number;
  totalCatalogedProducts: number;
  categoryCount: number;
  categoriesInExactOrder: boolean;
  unmappedProductIds: string[];
  duplicateProductIds: string[];
  emptyCategories: OfficialCategoryName[];
  reviewProductsCount: number;
  reviewProductIds: string[];
}

interface SubcategoryBatch {
  category: OfficialCategoryName;
  subcategory: string;
  needsReview?: boolean;
  reviewReason?: string;
  ids: string[];
}

const SUBCATEGORY_BATCHES: SubcategoryBatch[] = [
  // 1. VITAMINAS
  {
    category: 'VITAMINAS',
    subcategory: 'Vitamina C',
    ids: [
      'vitamina-c',
      'cnergil-vitamina-c',
      'cebion-laranja-1g',
      'cebion-para-levar-8',
      'neo-quimica-vitamina-c',
      'cevite-vitamina-c-500',
      'puravida-bio-vit-c',
      'redoxon-dupla-acao',
      'vita-ce-30',
      'marnys-vitahelp-c-zinc',
      'bioviton-gummy-vitamina-c',
      'ascorvit-c-maxinutri-60',
    ],
  },
  {
    category: 'VITAMINAS',
    subcategory: 'Vitaminas do complexo B',
    ids: [
      'complexo-b-forte-velvetmed',
      'fosfoglutina-b6',
      'piridoxal-5-fosfato-b6',
      'becozym-c-plus-30',
      'dis-chem-niacin-b3-60',
      'folemia-5mg-30',
      'acido-folico-generis-5mg',
      'lifestyle-b12-folic-acid',
      'bioviton-gummy-methyl-b12',
      '3vs-gummy-vitamina-b12',
    ],
  },
  {
    category: 'VITAMINAS',
    subcategory: 'Multivitamínicos',
    ids: [
      'centrum-plus-30',
      'viterra-mulher-55plus',
      'viterra-mulher-adulto',
      'vita-supraz-homem',
      'energya-man-mom',
      'velvet-materna-suplemento',
      'gestacare-lactacao-60',
      'gestacare-gestacao-30',
      'viterra-junior-30-comp',
      'lavitan-cabelos-e-unhas-60',
    ],
  },
  {
    category: 'VITAMINAS',
    subcategory: 'Vitaminas A, D, E e K',
    ids: [
      've-150-vitamina-e',
      'vitamin-d3-k2-5000iu',
      'marnys-vitahelp-a-5000ui',
      'marnys-vitahelp-d-4000ui',
      'bioviton-gummy-vitamina-d3',
      'growth-gummy-vitamina-d3',
    ],
  },

  // 2. AFTÁMICOS
  {
    category: 'AFTÁMICOS',
    subcategory: 'Colírios',
    ids: [
      'shaldex-gotas',
      'alphagan-colirio',
      'alphagan-p-colirio',
      'allergodil-colirio',
      'dexaval-o-colirio',
      'oftacilox-colirio',
      'timolol-teuto-0-5',
      'fluoresceina-1-allergan',
      'dorzolol-pf-colirio',
      'bertocil-5mg-edol',
      'anestocil-colirio-10ml',
    ],
  },
  {
    category: 'AFTÁMICOS',
    subcategory: 'Pomadas oftálmicas',
    ids: [
      'maxitrol-pomada',
      'tobrex-pomada-oftalmica',
      'clorocil-pomada-oftalmica',
      'tetraciclina-oftalmico-5g',
    ],
  },
  {
    category: 'AFTÁMICOS',
    subcategory: 'Gotas auriculares',
    needsReview: true,
    reviewReason:
      'Gotas auriculares (otorrinolaringologia) agrupadas em Aftámicos por ausência de secção ORL própria; validar com farmacêutico.',
    ids: ['ottoduo-gotas-5ml'],
  },

  // 3. ANTI CONCEPCIONAIS
  {
    category: 'ANTI CONCEPCIONAIS',
    subcategory: 'Contracepção de emergência',
    ids: [
      'asnaapill-72-levonorgestrel',
      'ronpill-72-emergencia',
      'norlevo-1-5mg',
      'pilula-72h-1-5mg',
    ],
  },
  {
    category: 'ANTI CONCEPCIONAIS',
    subcategory: 'Contraceptivos orais regulares',
    ids: [
      'microgynon-21-comp',
      'minipop-75mcg-28',
      'cerazette-75mcg',
      'yasmin-21-comp-bayer',
    ],
  },

  // 4. ANTI DIABÉTICOS
  {
    category: 'ANTI DIABÉTICOS',
    subcategory: 'Antidiabéticos orais',
    ids: ['dabex-metformina', 'glucophage-1000mg', 'bluecose-100mg'],
  },
  {
    category: 'ANTI DIABÉTICOS',
    subcategory: 'Insulinas',
    needsReview: true,
    reviewReason:
      'Insulina injectável de cadeia de frio mantida em Anti-Diabéticos pela procura clínica do utente; confirmar se também deve ser referenciada em Injectável.',
    ids: ['lantus-insulina-glargina'],
  },
  {
    category: 'ANTI DIABÉTICOS',
    subcategory: 'Medidores de glicemia',
    ids: ['glucometro-element'],
  },

  // 5. ANTI TÚSSICOS
  {
    category: 'ANTI TÚSSICOS',
    subcategory: 'Xaropes para a tosse',
    ids: [
      'shaltoux-4way',
      'shaltoux-herbal',
      'codipront-60ml',
      'simba-kof-xarope',
      'coflix-xarope-holistica',
      'veltuss-adulto-200ml',
      'marnys-propolsaft-xarope-125ml',
    ],
  },
  {
    category: 'ANTI TÚSSICOS',
    subcategory: 'Mucolíticos e expectorantes',
    ids: [
      'fluimucil-xarope',
      'ambroxol-teuto-120ml',
      'ambroxol-generis-200ml',
      'benflux-forte-200ml',
      'flusidon-xarope-200ml',
      'fluditec-20mg-125ml',
      'broncosil-xarope-200ml',
      'basiflux-xarope-basi',
      'bisolvon-linctus-adulto',
    ],
  },
  {
    category: 'ANTI TÚSSICOS',
    subcategory: 'Lavagem nasal e soro fisiológico',
    needsReview: true,
    reviewReason:
      'Soro fisiológico em monodoses para higiene nasal e ocular; confirmar preferência entre Anti-Tússicos ou Acessórios Infantis.',
    ids: ['needs-soro-nasal', 'velderma-baby-soro'],
  },
  {
    category: 'ANTI TÚSSICOS',
    subcategory: 'Constipações e alívio respiratório',
    needsReview: true,
    reviewReason:
      'Bálsamos peitorais tópicos, antigripais, spray nasal e broncodilatadores agrupados por finalidade respiratória para validação.',
    ids: [
      'transpulmina-infantil',
      'transpulmina-adulto',
      'maxilase-xarope',
      'lucaste-montelukast-4mg',
      'filotempo-aminofilina',
      'cegripe-20-comp',
      'sinutab-ii-comp',
      'pulmicort-nasal-aqua-32mcg',
    ],
  },
  {
    category: 'ANTI TÚSSICOS',
    subcategory: 'Antialérgicos e anti-histamínicos',
    needsReview: true,
    reviewReason:
      'Anti-histamínicos orais agrupados temporariamente por ausência de categoria autónoma de Alergias entre as 17 oficiais.',
    ids: [
      'zyrtec-10mg',
      'cetirizina-aurovitas-10mg',
      'desloratadin-sandoz-5mg',
      'desloratadin-beta-5mg',
      'desloratadina-pharmakern',
      'aerius-xarope-120ml',
      'prometazina-teuto-25mg',
      'promethazine-25mg-easymeds',
    ],
  },
  {
    category: 'ANTI TÚSSICOS',
    subcategory: 'Analgésicos, febre e anti-inflamatórios',
    needsReview: true,
    reviewReason:
      'Analgésicos, antipiréticos e AINEs orais/supositórios mantidos neste grupo por ausência de categoria própria de Analgésicos nas 17 oficiais.',
    ids: [
      'paracetamol-500mg',
      'ben-u-ron-125',
      'ben-u-ron-500mg-comp',
      'ben-u-ron-xarope-150ml',
      'parol-suspensao-100ml',
      'paradol-xarope',
      'paracetamol-generis-xarope',
      'amidol-comprimidos',
      'amidol-pediatrico-150ml',
      'paramolan-c-saquetas',
      'paramolan-c-comp',
      'dimidon-200ml',
      'supofen-40mg-basi',
      'ibuqwik-400mg',
      'iburon-400mg-comp',
      'brufen-600-abbott',
      'brufen-liq-400mg',
      'brufen-400-abbott',
      'ibuprofen-sandoz-400-30',
      'ibuprofen-sandoz-400-100',
      'voltaren-25-capsulas',
      'voltaren-retard-100',
      'diclopara-100',
      'diclofenac-paracetamol-325',
      'wasex-p-diclofenac',
      'diclofenac-paracetamol-500mg',
      'diclofenac-medreich-50mg',
      'waser-p-medreich',
      'diclofenac-potassium-strava',
      'diclogesic-50-20',
      'diclofenaco-100mg-pharmalife',
      'zibu-plus-250',
      'socomol-12-comp',
      'relief-tablets-princepharma',
      'naproxeno-250mg-genfar',
      'indocid-25mg',
      'feloxam-20mg',
      'arcoxia-120mg-7',
      'rantudil-90-retard',
      'nolotil-575mg-capsulas',
      'metamizol-vitoria-575mg',
      'tramadol-100mg-dianedics',
      'relmus-4mg-20',
      'migretil-bial-20',
      'doliprane-1000mg-saquetas',
      'brufen-suspensao-oral-40mg',
      'fenil-v-100mg-supositorios',
    ],
  },

  // 6. ANTIBIÓTICOS
  {
    category: 'ANTIBIÓTICOS',
    subcategory: 'Penicilinas e associações',
    ids: [
      'amoxicilina-mk-ninos',
      'amoxicilina-sandoz-500mg',
      'amoxicilina-125-deccaa',
      'bactroless-amoxicilina-500',
      'augmentin-pediatrico',
      'curam-500mg-sandoz',
      'amox-clav-sandoz-500-30',
      'clavamox-250-bial',
      'flucloxacilina-250mg',
      'flucloxacilina-ustis-250',
      'floxapen-500mg-32',
    ],
  },
  {
    category: 'ANTIBIÓTICOS',
    subcategory: 'Cefalosporinas',
    ids: [
      'cefalexina-250-60ml',
      'cefalexina-500mg-terbol',
      'kavlex-125-cefalexina',
      'phexin-redisyp-125',
      'tricef-250-ilko',
      'tricef-20-bial',
      'cefixime-400mg-10',
    ],
  },
  {
    category: 'ANTIBIÓTICOS',
    subcategory: 'Quinolonas',
    ids: [
      'ciprofloxacina-lazar-250',
      'shalcip-500-shalina',
      'ciprofloxacina-if-750',
      'cipro-750-bayer',
      'levofloxacina-500mg-comp',
      'ornilox-comp',
      'normegyl-comp',
    ],
  },
  {
    category: 'ANTIBIÓTICOS',
    subcategory: 'Macrólidos e rifamicinas',
    ids: ['erythrocare-200', 'rifampicina-mk-300mg', 'r-cin-300-rifampicina'],
  },
  {
    category: 'ANTIBIÓTICOS',
    subcategory: 'Sulfonamidas e nitroimidazóis',
    ids: [
      'sulfametoxazol-trimetoprima',
      'bactrim-forte-800-160',
      'metroprin-500mg',
      'metronidazol-xarope-60ml',
      'metrogyl-suspensao',
      'metronidazol-250mg-nq',
      'metronidazol-500mg-brixmedic',
      'flagyl-250mg-40',
    ],
  },
  {
    category: 'ANTIBIÓTICOS',
    subcategory: 'Sulfonamidas e nitroimidazóis',
    needsReview: true,
    reviewReason:
      'ALERTA FARMACÊUTICO: Embalagem e descrição indicam Metronidazol 250 mg de Uso Veterinário; validar permanência ou remoção do catálogo humano.',
    ids: ['metrogyl-250-lvl'],
  },
  {
    category: 'ANTIBIÓTICOS',
    subcategory: 'Antimaláricos e teste de malária',
    needsReview: true,
    reviewReason:
      'Antimaláricos orais e dispositivo de diagnóstico rápido (BinaxNOW) agrupados nos anti-infecciosos por falta de secção própria de Malária.',
    ids: [
      'artemether-lumefantrine',
      'coartem-d-novartis',
      'falcinol-3comp',
      'quineen-300-quinino',
      'binaxnow-malaria',
    ],
  },
  {
    category: 'ANTIBIÓTICOS',
    subcategory: 'Desparasitantes e antifúngicos orais',
    needsReview: true,
    reviewReason:
      'Anti-helmínticos e antifúngico oral (Nistatina) agrupados em Antibióticos por ausência de categoria própria de Anti-Infecciosos/Parasitologia.',
    ids: [
      'zentel-suspensao',
      'albenzol-400',
      'mebendazol-100-ifa',
      'mebendazol-altefar',
      'tanzol-400mg-shalina',
      'nistatina-500000-chile',
      'pantelmin-suspensao-30ml',
      'levasol-150-comp',
      'albendazole-comfas-400mg',
      'albendazol-welbury-400mg',
      'combarin-125mg-comp',
      'combavers-suspensao',
      'qidazol-albendazol-400mg',
      'zenteverme-mebendazol-100mg',
    ],
  },

  // 7. ÁREA SEXUAL
  {
    category: 'ÁREA SEXUAL',
    subcategory: 'Saúde sexual masculina',
    ids: [
      'tadalafil-2-5mg-teva',
      'treforce-plus-100',
      'ronagra-oral-jelly',
      'vegaronak-100',
      'kifaru-100-shalina',
      'malegra-100mg-jelly',
    ],
  },
  {
    category: 'ÁREA SEXUAL',
    subcategory: 'Saúde sexual masculina',
    needsReview: true,
    reviewReason:
      'Androgénio sujeito a receita médica (Mesterolona 25 mg); confirmar enquadramento entre Área Sexual e terapêutica hormonal.',
    ids: ['proviron-25mg-bayer'],
  },
  {
    category: 'ÁREA SEXUAL',
    subcategory: 'Géis íntimos e lubrificantes',
    ids: [
      'developpe-sex-creme',
      'control-thai-passion',
      'sensual-gel-morango',
      'max-man-gel',
    ],
  },

  // 8. BRINQUEDOS E ACESSÓRIOS INFANTIS
  {
    category: 'BRINQUEDOS E ACESSÓRIOS INFANTIS',
    subcategory: 'Brinquedos e mordedores',
    ids: [
      'carro-policia-infantil',
      'infantino-activity-walker',
      'assento-actividades-bebe',
      'chicco-fresh-relax-mordedor',
    ],
  },
  {
    category: 'BRINQUEDOS E ACESSÓRIOS INFANTIS',
    subcategory: 'Carrinhos, berços, cadeiras e marsúpios',
    ids: [
      'berco-portatil-capota',
      'berco-dobravel-preto',
      'tiny-love-bassinet',
      'cadeira-papa-bege',
      'cadeira-refeicao-azul',
      'cadeira-papa-azul-marinho',
      'carrinho-compacto-preto',
      'carrinho-3-rodas-preto',
      'triciclo-dobravel-preto',
      'carrinho-verde-menta',
      'carrinho-luxo-creme',
      'ometa-baby-carrier',
      'flamingo-baby-carrier',
      'chicco-soft-dream',
    ],
  },
  {
    category: 'BRINQUEDOS E ACESSÓRIOS INFANTIS',
    subcategory: 'Biberões, esterilização e refeição',
    ids: [
      'chicco-benessere-vetro',
      'chicco-benessere-angolato',
      'chicco-natural-feeling',
      'chicco-tetina-physio',
      'chicco-step-up-esterilizador',
      'kit-escovas-biberon',
      'kit-alimentacao-silicone',
      'chicco-colher-silicone',
      'chicco-easy-feeding-plate',
      'mamaeasy-fresh-feeder',
    ],
  },
  {
    category: 'BRINQUEDOS E ACESSÓRIOS INFANTIS',
    subcategory: 'Chupetas e prendedores',
    ids: [
      'suavinex-wonder-butterfly',
      'momeasy-pacifier-6m',
      'philips-avent-chupetas',
      'tommee-tippee-chupeta',
      'chicco-physioforma-mini',
      'momeasy-pacifier-pack',
      'suavinex-evolution-0-6m',
      'suavinex-chupetas-18m',
      'chicco-soft-chupeta',
      'suavinex-pacifier-box',
      'chicco-travel-box',
      'suavinex-prendedor-madeira',
      'dr-gym-prendedor',
      'chicco-prendedor-koala',
    ],
  },
  {
    category: 'BRINQUEDOS E ACESSÓRIOS INFANTIS',
    subcategory: 'Amamentação',
    ids: [
      'chicco-bomba-tira-leite',
      'chicco-tiralatte-manual',
      'chicco-extractor-eletrico',
      'chicco-discos-amamentacao',
    ],
  },
  {
    category: 'BRINQUEDOS E ACESSÓRIOS INFANTIS',
    subcategory: 'Fraldas, toalhitas e acessórios de puericultura',
    ids: [
      'fraldas-bebe',
      'dodot-toalhitas',
      'suavinex-aspirador-nasal',
      'baby-care-kit-rosa',
      'chicco-kit-higiene-natural',
      'chicco-baby-powder-box',
      'chicco-sensitive-amaciador-azul',
      'chicco-sensitive-amaciador-rosa',
      'chicco-desinfetante-multiusos',
    ],
  },

  // 9. SAÚDE ORAL
  {
    category: 'SAÚDE ORAL',
    subcategory: 'Higiene oral infantil e reveladores de placa',
    ids: [
      'aquafresh-dentes-de-leite',
      'miradent-mira-2-ton',
      'plaque-agent-miradent',
      'elgydium-kids-emoji',
      'sensodyne-junior-6-12',
    ],
  },
  {
    category: 'SAÚDE ORAL',
    subcategory: 'Pastas dentífricas e elixires diários',
    ids: [
      'sensodyne-elixir-cool-mint',
      'interapothek-elixir-total',
      'sensodyne-pasta-branqueadora',
      'listerine-total-care-95ml',
      'listerine-mentol-500ml',
      'oral-b-pro-expert-elixir-verde',
      'oral-b-pro-expert-elixir-azul',
      'oral-b-pro-expert-pasta-75ml',
      'listerine-advanced-white',
      'listerine-advanced-gum-expert',
      'listerine-advanced-tartar-control',
      'elgydium-dentes-sensiveis',
      'sensodyne-sensibilidade-gengivas',
    ],
  },
  {
    category: 'SAÚDE ORAL',
    subcategory: 'Aftas, antissépticos bucais e gargarejos',
    ids: [
      'tantum-verde-240ml',
      'hextril-solucao-bucal-200ml',
      'elgydium-cicalium-gel',
      'betussin-bucal-200ml',
      'urgo-aphtes-6ml',
      'oral-gel-spray-30ml',
      'betadine-gargarejo-garganta',
    ],
  },

  // 10. GASTRITE
  {
    category: 'GASTRITE',
    subcategory: 'Antiácidos e protectores gástricos',
    ids: [
      'omeprazol-40mg',
      'omeprazol-vitoria-40mg',
      'ranitidina-150mg-phs',
      'ranitidina-150mg-orota',
      'gaviscon-duefet-12',
      'gaviscon-liquido-200ml',
      'maalox-plus-40',
      'eno-limao-10',
      'gastromex-suspensao',
    ],
  },
  {
    category: 'GASTRITE',
    subcategory: 'Digestivos, cólicas e trânsito intestinal',
    ids: [
      'aero-om-42mg-60',
      'metgen-1mg-basi',
      'buscopan-comprimidos',
      'loprade-loperamida',
      'lactulona-ameixa-120ml',
      'lactulose-biolab-120ml',
      'microlax-adulto-6',
      'microlax-bebe-4',
    ],
  },
  {
    category: 'GASTRITE',
    subcategory: 'Sais de reidratação oral',
    ids: ['hidrali-sais', 'hidrarapid-20-saquetas'],
  },

  // 11. HIGIENE FEMININA
  {
    category: 'HIGIENE FEMININA',
    subcategory: 'Higiene íntima e soluções vaginais',
    ids: [
      'ph-sabonete-intimo',
      'betadine-solucao-vaginal',
      'protegin-extra-care-200ml',
      'vaginext-solucao-200ml',
    ],
  },
  {
    category: 'HIGIENE FEMININA',
    subcategory: 'Higiene íntima e soluções vaginais',
    needsReview: true,
    reviewReason:
      'Gel íntimo botânico de uso cosmético/tonificante; confirmar com farmacêutico entre Higiene Feminina e Área Sexual.',
    ids: ['v-firme-gel-50g'],
  },
  {
    category: 'HIGIENE FEMININA',
    subcategory: 'Óvulos e cremes vaginais',
    ids: [
      'gino-canesten-500',
      'gino-canesten-6-dias',
      'gyno-pevaryl-combipack',
      'gyno-pevaryl-150mg-ovulos',
      'candiset-3dias-creme',
      'nitrato-isoconazol-creme',
      'nitrato-miconazol-vaginal',
      'lomexin-200mg-ovulos',
      'polygynax-12-capsulas',
      'monogynax-12-ovulos',
      'nalbix-100mg-vaginal',
      'nistatina-vaginal-100000ui',
      'gogynax-trio-7',
      'gogynax-1-dia',
      'fusonys-nistatina-14',
      'gogynax-6-capsulas',
      'candimilt-200mg-3',
      'candisten-v6-100mg',
      'vagiklin-capsulas-vaginais',
      'vaginext-forte-capsulas',
      'vaginext-forte-aplicador-35',
      'clindametfuso-ovulos-7',
      'clotrimazol-bluepharma-vaginal-50g',
      'dermofix-ovulo-300mg',
      'flas-gyno-gel-30g',
    ],
  },
  {
    category: 'HIGIENE FEMININA',
    subcategory: 'Saúde feminina, hormonas e fertilidade',
    ids: [
      'a-saude-da-mulher',
      'progesterona-100mg-15',
      'clomifeno-invictus',
      'parlodel-2-5mg',
      'lutenyl-5mg-10',
      'ovulogen-fertilidade',
      'manocytis-vias-urinarias',
      'esmya-5mg-28',
      'biyode-fertility-gummies',
      'climacare-menopausa-30',
      'primolut-nor-5mg-30',
      'clomex-50mg-10-comp',
      'dikirogen-d-plus',
      'duphaston-10mg-mylan',
      'femigeston-200mg-10',
      'femigeston-300mg-10',
      'femigeston-400mg-10',
    ],
  },
  {
    category: 'HIGIENE FEMININA',
    subcategory: 'Saúde feminina, hormonas e fertilidade',
    needsReview: true,
    reviewReason:
      'Antifúngico oral sistémico (Fluconazol 150 mg), frequentemente dispensado em ginecologia mas com uso sistémico geral; confirmar secção.',
    ids: ['fluconazol-vitoria-150mg'],
  },
  {
    category: 'HIGIENE FEMININA',
    subcategory: 'Testes de gravidez',
    ids: [
      'gravinext-teste-gravidez',
      'mamaway-teste-gravidez',
      'mamae-perfeita-teste-gravidez',
    ],
  },

  // 12. INJECTÁVEL
  {
    category: 'INJECTÁVEL',
    subcategory: 'Antibióticos injetáveis',
    ids: [
      'levoque-iv',
      'especin-2g',
      'arauclav-1-2g',
      'cefotaxima-brixmedic-1g',
      'cefotaxima-medlink-10u',
      'amoxicilina-clav-sandoz-iv',
      'ciprofloxacino-iv-pisa',
    ],
  },
  {
    category: 'INJECTÁVEL',
    subcategory: 'Corticoides, analgésicos e perfusão hospitalar',
    ids: [
      'betatrinta-eurofarma',
      'kenacort-retard-40mg',
      'nolotil-2g-ampolas',
      'papaverina-ampolas-10',
      'kepilev-100',
    ],
  },
  {
    category: 'INJECTÁVEL',
    subcategory: 'Antimaláricos e neuropsiquiátricos injetáveis',
    ids: [
      'artemether-80mg-ampolas',
      'artesiane-80-ampolas',
      'artesiane-40-ampolas',
      'alpha-beta-next-225',
      'haldol-5mg-ampolas',
    ],
  },
  {
    category: 'INJECTÁVEL',
    subcategory: 'Hormonoterapia injetável',
    ids: ['testosterona-biopharma', 'testosterona-enantato-10ml'],
  },
  {
    category: 'INJECTÁVEL',
    subcategory: 'Material de punção',
    ids: ['cateter-intravenoso'],
  },
  {
    category: 'INJECTÁVEL',
    subcategory: 'Consumíveis clínicos e hospitalares',
    needsReview: true,
    reviewReason:
      'Consumíveis médicos/cirúrgicos e sacos higiénicos (Condor 15L) agrupados nos consumíveis clínicos para confirmação pela equipa.',
    ids: [
      'sonda-foley',
      'frasco-colheita-70ml',
      'vicryl-5-0-ethicon',
      'adesivo-medico',
      'condor-sacos-15l',
    ],
  },

  // 13. HIPERTENSOS
  {
    category: 'HIPERTENSOS',
    subcategory: 'Anti-hipertensores e diuréticos',
    ids: [
      'nifedipina-60mg',
      'captopril-accord-25mg',
      'captopril-50mg-bp',
      'captopril-mcc-25mg',
      'candesartan-basics-8mg',
      'candesartan-if-16mg',
      'canditen-candesartan-16mg',
      'coaprovel-300-12-5',
      'moduretic-50-5',
      'inderal-40mg',
      'lisinopril-hctz-generis',
      'concor-10-plus',
      'amlodipina-lisinopril-bial',
    ],
  },
  {
    category: 'HIPERTENSOS',
    subcategory: 'Colesterol, circulação e coração',
    needsReview: true,
    reviewReason:
      'Hipolipemiantes, antiagregantes e antivertiginosos agrupados por proximidade cardiovascular devido à ausência de categoria autónoma.',
    ids: [
      'atorvastatina-10mg',
      'ezetimiba-sinvastatina',
      'ezetimiba-vitoria-10mg',
      'pravastatina-kern-40mg',
      'clopidogrel-75mg',
      'clodoprin-75mg-60',
      'stugeron-forte',
    ],
  },
  {
    category: 'HIPERTENSOS',
    subcategory: 'Sistema nervoso e terapêutica crónica',
    needsReview: true,
    reviewReason:
      'Medicação sujeita a receita (sistema nervoso, corticoides orais, endocrinologia, urologia) agrupada por uso crónico para confirmação.',
    ids: [
      'xanax-alprazolam',
      'alprazolam-0-5mg-30',
      'haldol-5mg-comp',
      'risperdal-1mg-ml',
      'largactil-100mg',
      'anafranil-75mg',
      'amitriptilina-25mg-30',
      'fluoxetina-cinfa-20mg',
      'artane-2mg',
      'meprobamato-400mg',
      'depakine-xarope',
      'tegretol-2-xarope',
      'piracetam-sorecicon',
      'dexacort-comprimidos',
      'dexason-4mg',
      'levotiroxina-25mcg',
      'acido-ibandronico-150mg',
      'avodart-0-5mg-60',
      'urorec-8mg-30',
      'androcur-100mg',
    ],
  },
  {
    category: 'HIPERTENSOS',
    subcategory: 'Sistema nervoso e terapêutica crónica',
    needsReview: true,
    reviewReason:
      'ALERTA FARMACÊUTICO: Descrição e imagem indicam Prednisolona Provets 5 mg de Uso Veterinário; validar permanência ou remoção do catálogo humano.',
    ids: ['prednisolona-provets-5mg'],
  },

  // 14. LEITE INFANTIL
  {
    category: 'LEITE INFANTIL',
    subcategory: 'Fórmulas infantis e leites especiais',
    ids: [
      'nutriben-sem-lactose',
      'nutriben-aoc-1',
      'nutriben-ar-1',
      'lactogen-1',
    ],
  },
  {
    category: 'LEITE INFANTIL',
    subcategory: 'Papas e cereais infantis',
    ids: [
      'nutriben-maca',
      'nutriben-8-cereais-mel',
      'nutriben-biberon',
      'nutriben-cacau-bolacha',
    ],
  },

  // 15. SUPLEMENTOS
  {
    category: 'SUPLEMENTOS',
    subcategory: 'Ferro, cálcio e minerais',
    ids: [
      'tothema-20-ampolas',
      'ferro-grad-c',
      'ferro-gradumet-60',
      'hemoforce-gravida',
      'mivolis-calcium',
    ],
  },
  {
    category: 'SUPLEMENTOS',
    subcategory: 'Proteínas, creatina e nutrição desportiva',
    ids: [
      'caenche-booster',
      'on-amino-energy-blue-raspberry',
      'self-whey-protein-shake',
      'haliborange-creatine-gummies',
      'usn-super-grow-beast',
      'on-micronised-creatine-powder',
      'pure-gummies-creatine-vegan',
      'usn-creatine-hydrator-orange',
      'usn-spike-energy-drink',
      'npl-hyper-gain-mass-morango',
      'on-amino-energy-grape',
      'usn-fast-grow-anabol-pouch',
      'usn-fast-grow-anabol-tub',
      'nutriplus-vegan-3k-protein',
      'body-builder-creatine-5000mg',
      'npl-anabolic-creatine-675g',
      'npl-anabolic-whey-1-8kg',
      'biyiode-whey-protein-vanilla',
      'biotechusa-creatine-100',
      'usn-isopro-whey-isolate',
      'usn-3in1-creatine-whey',
      'usn-creatine-hydrator-lemon',
      'npl-hyper-gain-mass-chocolate',
      'clicks-pro-mass-gainer',
      'usn-3in1-creatine-grape',
      'usn-bluelab-whey-protein',
      'reavita-tribulus-terrestris',
      'usn-hyperbolic-mass-gh',
      'lifeworth-super-standard-whey',
      'nutritech-hulk-gainer',
      'usn-isopro-beef-isolate',
    ],
  },
  {
    category: 'SUPLEMENTOS',
    subcategory: 'Proteínas, creatina e nutrição desportiva',
    needsReview: true,
    reviewReason:
      'Suplemento tradicional à base de Pinos de Cabinda; confirmar rotulagem e enquadramento regulamentar com o farmacêutico responsável.',
    ids: ['rna-provita-esteroides-power'],
  },
  {
    category: 'SUPLEMENTOS',
    subcategory: 'Colagénio, energia e bem-estar',
    ids: [
      'solgar-omega-369',
      'fortice-ii-eurofarma',
      'cerebrum-energy',
      'propoha-propolis',
      'figado-20-xarope',
      'fortaline-plus-100ml',
      'skin-whitening-gummies-floral',
      'balincer-skin-whitening-gummies',
      'collagen-peptides-3000mg-gummies',
      'vitauthority-multi-collagen-burn',
    ],
  },
  {
    category: 'SUPLEMENTOS',
    subcategory: 'Colagénio, energia e bem-estar',
    needsReview: true,
    reviewReason:
      'Contém Cloridrato de Ciproheptadina (anti-histamínico estimulante do apetite) além de vitaminas; confirmar dispensa farmacêutica.',
    ids: ['mama-tenho-fome-xarope'],
  },

  // 16. CUIDADOS DA PELE
  {
    category: 'CUIDADOS DA PELE',
    subcategory: 'Pomadas e géis para dores e inflamação',
    ids: [
      'flexar-gel',
      'iburon-gel-mentol',
      'remilax-gel-etofenamato',
      'moviplus-gel-100g',
      'moviplus-gel-150g',
      'reumon-gel-novartis',
      'diclofenac-bluepharma-gel',
      'davimov-spray-dor',
      'lidocaina-gel-4',
      'lidonostrum-gel-2-30g',
      'diclofenaco-comfas-gel-100g',
      'diclofenaco-sandoz-care-gel',
      'fastum-gel-25mg',
      'diclodor-gel-100g',
      'dagesil-10-gel-100g',
      'hirudoid-d-creme-100g',
      'reumon-creme-100mg',
      'reumon-locao-bial-200ml',
      'thrombocid-gel-100g',
      'voltaren-emulgel-100g',
    ],
  },
  {
    category: 'CUIDADOS DA PELE',
    subcategory: 'Pomadas e cremes corticoides',
    ids: [
      'dexaval-a-creme',
      'synalar-simple-creme',
      'desdek-mometasona',
      'hidrocortisona-bluepharma',
      'carplexil-pomada-basi',
      'carplexil-10-hidrocortisona',
      'psodermil-solucao-100ml',
      'quadriderm-creme',
      'momex-plus-creme',
      'betnovate-pomada-30g',
      'dexametasona-creme-teuto',
      'advantan-emulsao-cutanea',
      'diproson-solucao-capilar',
      'duoskin-creme-15g',
      'elocom-pomada-1mg',
      'dermovate-creme-30g',
      'decloban-pomada-15g',
      'forsol-creme-30g',
      'genclobet-creme-30g',
      'hidrocortisona-comfas-creme-30g',
      'travocort-creme-30g',
      'tricomfas-creme-15g',
      'triplexil-creme-30g',
      'trok-n-pomada-eurofarma',
    ],
  },
  {
    category: 'CUIDADOS DA PELE',
    subcategory: 'Pomadas proctológicas',
    ids: [
      'ultraproct-creme-retal-30g',
      'procto-glyvenol-creme-30g',
      'sperti-preparacao-h',
      'proctolog-pomada-retal',
      'hemofissural-pasta-20g',
    ],
  },
  {
    category: 'CUIDADOS DA PELE',
    subcategory: 'Antifúngicos, antibióticos e tratamento cutâneo',
    ids: [
      'dafnegil-creme-10mg',
      'clotrimazol-generis-creme',
      'tetraciclina-pomada-30g',
      'nistatina-oxido-zinco',
      'halibut-pomada-original',
      'oxido-zinco-50g',
      'calmidine-creme',
      'creme-fenergan-30g',
      'caladryl-200ml',
      'calicida-indiano',
      'biafine-emulsao',
      'vasemax-vaselina',
      'dermyderm-creme',
      'instituto-espanol-urea',
      'nalbix-creme-30g',
      'lomexin-creme-20mg',
      'nalbix-creme-20g',
      'nizoral-creme-20mg',
      'truvcare-calamina-locao-60ml',
      'lassadermil-pomada-25g',
      'basiderma-pasta-cutanea',
      'aciclovir-creme-teuto',
      'bacitracina-zimaia-pomada',
      'fenistil-gel-30g',
      'calicida-indiano-solucao',
      'cetoconazol-creme-teuto-30g',
      'clotrimazole-bluepharma-20g',
      'soframycin-creme-30g',
      'impetine-mupirocina-gel',
      'lamisil-creme-15g',
      'neomicina-bacitracina-teuto',
      'tedol-ketoconazole-30g',
      'vaselina-pura-bisnaga',
    ],
  },
  {
    category: 'CUIDADOS DA PELE',
    subcategory: 'Antissépticos e limpeza medicinal',
    ids: [
      'germol-sabonete-liquido',
      'germol-liquido-antisseptico',
      'agadine-iodopovidona',
    ],
  },
  {
    category: 'CUIDADOS DA PELE',
    subcategory: 'Antissépticos e limpeza medicinal',
    needsReview: true,
    reviewReason:
      'Sais/pós para preparação tópica ou manipulação galénica; confirmar venda em balcão e rotulagem.',
    ids: ['permanganato-potassio', 'enxofre-puro-1kg'],
  },
  {
    category: 'CUIDADOS DA PELE',
    subcategory: 'Hidratação, rosto e proteção solar',
    ids: [
      'la-roche-posay',
      'avene-cleanance-fps50',
      'avene-comedomed-30ml',
      'avene-cleanance-hydra',
      'avene-eau-micellaire',
      'uriage-bariederm-spray',
      'uriage-bariederm-pomada',
      'uriage-cica-daily-gel',
      'uriage-bariesun-fps50',
      'leite-hidratante-ia',
      'agua-lavanda-puig',
      'mustela-maternite-oleo-estrias',
      'chicco-creme-mamilos-30ml',
      'oleoban-composto-derma',
      'oleoban-creme-diario-doseador',
      'oleoban-creme-diario-bisnaga',
      'oleoban-sabonete-diario',
      'instituto-espanol-avena-creme',
      'instituto-espanol-aloe-locao',
      'nivea-body-milk-nutritivo',
      'instituto-espanol-aloe-oleo',
      'instituto-espanol-rosa-mosqueta',
      'instituto-espanol-avena-creme-400ml',
      'instituto-espanol-avena-locao',
      'instituto-espanol-rosa-mosqueta-creme',
      'brexelent-natural-100g',
      'uriage-bariederm-cica-creme',
      'uriage-cica-daily-serum',
      'uriage-bariederm-cica-oleo',
      'uriage-bariederm-cica-spf50',
      'avene-cleanance-gel-400ml',
      'avene-cleanance-women-soin',
      'avene-xeracalm-ad-creme-200ml',
      'avene-xeracalm-ad-oleo-400ml',
      'stop-acne-sabonete',
    ],
  },
  {
    category: 'CUIDADOS DA PELE',
    subcategory: 'Cabelo e barba',
    ids: ['beard-growth-serum', 'hairlox-capixyl-champo-200ml'],
  },
  {
    category: 'CUIDADOS DA PELE',
    subcategory: 'Cabelo e barba',
    needsReview: true,
    reviewReason:
      'Contém Minoxidil 5% tópico; confirmar enquadramento entre dermocosmético capilar e medicamento tópico.',
    ids: ['kormesic-minoxidil-5-creme'],
  },
  {
    category: 'CUIDADOS DA PELE',
    subcategory: 'Cuidados da pele do bebé',
    ids: [
      'chicco-oleo-banho',
      'mustela-oleo-lavante',
      'lenfance-locao-hidratante',
      'green-kids-colonia',
      'muriel-baby-lavanda',
      'mustela-oleo-massagem-100ml',
      'mustela-lait-solaire-spf50',
      'mustela-sabonete-cold-cream',
      'mustela-leite-cold-cream-200ml',
      'mustela-gel-lavante-500ml',
      'mustela-hydra-bebe-300ml',
      'mustela-gel-arnica-100ml',
      'mustela-linimento-400ml',
      'mustela-bain-mousse-750ml',
      'chicco-pop-body-wash',
      'chicco-pop-dreamy-mist',
      'chicco-pop-comby-shampoo',
      'chicco-baby-moments-creme-fluido',
      'chicco-naturalz-gel-2m',
      'chicco-dermo-talco-0m',
      'chicco-baby-moments-sabonete',
      'lauroderme-po-cutaneo-100g',
      'lauroderme-shampooing-bebe',
      'oleoban-banho-bebe',
      'oleoban-creme-bebe-bisnaga',
      'oleoban-sabonete-bebe',
      'epiomax-baby-body-wash',
    ],
  },

  // 17. ORTOPEDIA
  {
    category: 'ORTOPEDIA',
    subcategory: 'Joelheiras, tornozeleiras e mobilidade',
    ids: [
      'rom-knee-brace',
      'sibote-ankle-sleeve',
      'flamingo-hinged-knee-cap',
      'flamingo-hinged-knee-brace-preta',
      'stoll-knee-brace',
      'flamingo-knee-stabilizer',
      'tynor-cast-shoe',
    ],
  },
  {
    category: 'ORTOPEDIA',
    subcategory: 'Pulso, mão, ombro e clavícula',
    ids: [
      'clavicle-brace',
      'wrist-brace',
      'sport-wrist-support',
      'gel-exercise-ball',
      'elastic-wrist-splint',
      'cuff-collar-sling',
      'shoulder-immobilizer',
      'wrist-forearm-splint',
      'imobilizador-braco-tipoia',
    ],
  },
  {
    category: 'ORTOPEDIA',
    subcategory: 'Coluna, cintas lombares e postura',
    ids: [
      'cervical-collar',
      'dorsolumbar-spinal-brace',
      'lumbar-corset-belt',
      'lumbar-sacro-belt',
      'maternity-belt',
      'posture-brace',
      'hernia-belt',
    ],
  },
  {
    category: 'ORTOPEDIA',
    subcategory: 'Coluna, cintas lombares e postura',
    needsReview: true,
    reviewReason:
      'Cinta Pós-Parto Chicco movida para Ortopedia junto da Cinta Maternal; confirmar se prefere mantê-la em Acessórios Infantis.',
    ids: ['chicco-cinta-pos-parto'],
  },
  {
    category: 'ORTOPEDIA',
    subcategory: 'Coluna, cintas lombares e postura',
    needsReview: true,
    reviewReason:
      'Cintas térmicas de treino em neoprene (Sweat Maker / Waist Trimmer); confirmar se permanecem em Ortopedia ou passam para Suplementos/Bem-Estar.',
    ids: ['sweat-maker', 'waist-trimmer'],
  },
  {
    category: 'ORTOPEDIA',
    subcategory: 'Palmilhas, meias e suportes anatómicos',
    ids: [
      'silicone-foot-insole',
      'silicone-medial-arch-insole',
      'scrotal-support',
    ],
  },
  {
    category: 'ORTOPEDIA',
    subcategory: 'Palmilhas, meias e suportes anatómicos',
    needsReview: true,
    reviewReason:
      'Meias terapêuticas antiderrapantes sem costuras para pé diabético; confirmar entre Ortopedia e Anti-Diabéticos.',
    ids: ['diabetic-socks'],
  },
];

export const PRODUCT_CATALOG_MAPPING: Record<string, CatalogMappingRule> = {};
export const DUPLICATE_MAPPING_IDS: string[] = [];

for (const batch of SUBCATEGORY_BATCHES) {
  for (const id of batch.ids) {
    if (PRODUCT_CATALOG_MAPPING[id]) {
      DUPLICATE_MAPPING_IDS.push(id);
    } else {
      PRODUCT_CATALOG_MAPPING[id] = {
        category: batch.category,
        subcategory: batch.subcategory,
        needsReview: Boolean(batch.needsReview),
        reviewReason: batch.reviewReason,
      };
    }
  }
}

export const CATALOG_PRODUCTS: CatalogProduct[] = PRODUCTS.map((product) => {
  const mapped = PRODUCT_CATALOG_MAPPING[product.id];
  if (!mapped) {
    return {
      ...product,
      officialCategory: 'SUPLEMENTOS',
      subcategory: 'Classificação pendente',
      needsReview: true,
      reviewReason: 'Produto sem mapeamento explícito; requer revisão.',
    };
  }
  return {
    ...product,
    officialCategory: mapped.category,
    subcategory: mapped.subcategory,
    needsReview: Boolean(mapped.needsReview),
    reviewReason: mapped.reviewReason,
  };
});

export function getCategorySummaries(
  items: CatalogProduct[] = CATALOG_PRODUCTS
): CategorySummary[] {
  return OFFICIAL_CATEGORY_DEFINITIONS.map((def) => {
    const categoryItems = items.filter((item) => item.officialCategory === def.name);
    const orderedBatchNames = SUBCATEGORY_BATCHES.filter(
      (b) => b.category === def.name
    ).map((b) => b.subcategory);

    const subMap = new Map<string, { count: number; reviewCount: number }>();
    for (const name of orderedBatchNames) {
      subMap.set(name, { count: 0, reviewCount: 0 });
    }

    for (const item of categoryItems) {
      const current = subMap.get(item.subcategory) ?? { count: 0, reviewCount: 0 };
      current.count += 1;
      if (item.needsReview) current.reviewCount += 1;
      subMap.set(item.subcategory, current);
    }

    const subcategories: SubcategorySummary[] = Array.from(subMap.entries())
      .filter(([, stats]) => stats.count > 0)
      .map(([name, stats]) => ({
        name,
        count: stats.count,
        reviewCount: stats.reviewCount,
      }));

    return {
      order: def.order,
      name: def.name,
      subtitle: def.subtitle,
      totalCount: categoryItems.length,
      reviewCount: categoryItems.filter((item) => item.needsReview).length,
      subcategories,
    };
  });
}

function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function editDistanceAtMostOne(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;

  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
    } else {
      edits += 1;
      if (edits > 1) return false;
      if (a.length > b.length) {
        i += 1;
      } else if (b.length > a.length) {
        j += 1;
      } else {
        i += 1;
        j += 1;
      }
    }
  }
  if (i < a.length || j < b.length) edits += 1;
  return edits <= 1;
}

function tokenMatchesHaystack(token: string, haystack: string, words: string[]): boolean {
  if (haystack.includes(token)) return true;
  if (token.length < 6) return false;
  return words.some(
    (word) =>
      word.length >= 5 &&
      Math.abs(word.length - token.length) <= 1 &&
      editDistanceAtMostOne(token, word)
  );
}

export function filterCatalogProducts(
  items: CatalogProduct[],
  options: {
    query?: string;
    category?: OfficialCategoryName | null;
    subcategory?: string | null;
    onlyReview?: boolean;
  }
): CatalogProduct[] {
  const { query = '', category = null, subcategory = null, onlyReview = false } = options;
  const normalizedQuery = normalizeSearch(query);
  const queryTokens = normalizedQuery.split(/\s+/).filter(Boolean);

  return items.filter((item) => {
    if (category && item.officialCategory !== category) {
      return false;
    }
    if (subcategory && item.subcategory !== subcategory) {
      return false;
    }
    if (onlyReview && !item.needsReview) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const categoryAlias =
      item.officialCategory === 'SAÚDE ORAL' ? 'dentario bucal' : '';
    const haystack = normalizeSearch(
      `${item.name} ${item.activeIngredient} ${item.dosageOrSize} ${item.description} ${item.officialCategory} ${item.subcategory} ${categoryAlias}`
    );
    if (haystack.includes(normalizedQuery)) {
      return true;
    }
    const words = haystack.split(/[^a-z0-9]+/).filter(Boolean);
    return queryTokens.every((token) => tokenMatchesHaystack(token, haystack, words));
  });
}

export function auditCatalog(
  items: CatalogProduct[] = CATALOG_PRODUCTS
): CatalogAuditResult {
  const productIds = new Set(PRODUCTS.map((p) => p.id));
  const unmappedProductIds = PRODUCTS.filter(
    (p) => !PRODUCT_CATALOG_MAPPING[p.id]
  ).map((p) => p.id);

  const seen = new Set<string>();
  const duplicateProductIds: string[] = [];
  for (const id of DUPLICATE_MAPPING_IDS) {
    duplicateProductIds.push(id);
  }
  for (const item of items) {
    if (seen.has(item.id)) {
      duplicateProductIds.push(item.id);
    }
    seen.add(item.id);
  }

  const summaries = getCategorySummaries(items);
  const emptyCategories = summaries
    .filter((s) => s.totalCount === 0 || s.subcategories.length === 0)
    .map((s) => s.name);

  const reviewItems = items.filter((item) => item.needsReview);
  const categoriesInExactOrder =
    summaries.length === 17 &&
    summaries.every((s, idx) => s.name === OFFICIAL_CATEGORIES[idx]);

  return {
    totalOriginalProducts: productIds.size,
    totalCatalogedProducts: items.length,
    categoryCount: summaries.length,
    categoriesInExactOrder,
    unmappedProductIds,
    duplicateProductIds,
    emptyCategories,
    reviewProductsCount: reviewItems.length,
    reviewProductIds: reviewItems.map((i) => i.id),
  };
}

export type CategoryGroupFilterId =
  | 'all'
  | 'prescription'
  | 'otc'
  | 'supplements'
  | 'infant';

export interface CategoryGroupFilter {
  id: CategoryGroupFilterId;
  label: string;
  categories: readonly OfficialCategoryName[];
}

export const CATEGORY_GROUP_FILTERS: readonly CategoryGroupFilter[] = [
  {
    id: 'all',
    label: 'Todas as Categorias (17)',
    categories: OFFICIAL_CATEGORIES,
  },
  {
    id: 'prescription',
    label: 'Medicamentos Receita',
    categories: [
      'AFTÁMICOS',
      'ANTI CONCEPCIONAIS',
      'ANTI DIABÉTICOS',
      'ANTIBIÓTICOS',
      'INJECTÁVEL',
      'HIPERTENSOS',
    ],
  },
  {
    id: 'otc',
    label: 'Venda Livre & Cuidados',
    categories: [
      'ANTI TÚSSICOS',
      'ÁREA SEXUAL',
      'SAÚDE ORAL',
      'GASTRITE',
      'HIGIENE FEMININA',
      'CUIDADOS DA PELE',
    ],
  },
  {
    id: 'supplements',
    label: 'Suplementos & Ortopedia',
    categories: ['VITAMINAS', 'SUPLEMENTOS', 'ORTOPEDIA'],
  },
  {
    id: 'infant',
    label: 'Infantil & Bebé',
    categories: ['BRINQUEDOS E ACESSÓRIOS INFANTIS', 'LEITE INFANTIL'],
  },
];

export function filterCategorySummariesByGroup(
  summaries: CategorySummary[],
  groupId: CategoryGroupFilterId
): CategorySummary[] {
  if (groupId === 'all') {
    return summaries;
  }
  const group = CATEGORY_GROUP_FILTERS.find((g) => g.id === groupId);
  if (!group) {
    return summaries;
  }
  const allowed = new Set<OfficialCategoryName>(group.categories);
  return summaries.filter((s) => allowed.has(s.name));
}
