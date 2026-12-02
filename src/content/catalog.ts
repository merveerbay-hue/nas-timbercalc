/**
 * Mock CMS + commerce content. Every record here is editable seed content that
 * will be replaced by the CMS / commerce backend. Nothing in this file is a
 * claim of available inventory: see `lifecycle`, `purchaseApproved`, `fixture`.
 */
import type { BrandSettings, Collection, Family, Product } from '@/lib/types';

export const brand: BrandSettings = {
  name: 'CROW & GRAIN',
  wordmark: 'crow & grain',
  tagline: 'clever by nature.',
  positioning: {
    en: 'Intelligent objects for natural living.',
    tr: 'Doğal yaşam için akıllı objeler.',
    de: 'Intelligente Objekte für natürliches Leben.',
  },
  // Handles not yet confirmed — links render only when set.
  social: {},
};

export const families: Family[] = [
  {
    key: 'grain',
    name: 'GRAIN',
    accent: 'oak',
    status: 'active',
    description: {
      en: 'Preparation surfaces, boards and wooden utensils — the working ground of the kitchen.',
      tr: 'Hazırlık yüzeyleri, kesme tahtaları ve ahşap mutfak gereçleri.',
      de: 'Arbeitsflächen, Bretter und Holzutensilien — der Arbeitsgrund der Küche.',
    },
  },
  {
    key: 'nest',
    name: 'NEST',
    accent: 'olive',
    status: 'planned',
    description: {
      en: 'Organisation and storage that give every object a considered place.',
      tr: 'Her objeye düşünülmüş bir yer veren düzen ve saklama.',
    },
  },
  {
    key: 'forage',
    name: 'FORAGE',
    accent: 'olive',
    status: 'planned',
    description: {
      en: 'Spice mills, jars and pantry objects for the ingredients we keep close.',
      tr: 'Baharat değirmenleri, kavanozlar ve kiler objeleri.',
    },
  },
  {
    key: 'feast',
    name: 'FEAST',
    accent: 'oak',
    status: 'planned',
    description: {
      en: 'Serving boards, trays and table objects made for gathering.',
      tr: 'Bir araya gelmek için servis tahtaları, tepsiler ve masa objeleri.',
    },
  },
  {
    key: 'ritual',
    name: 'RITUAL',
    accent: 'clay',
    status: 'planned',
    description: {
      en: 'Coffee and tea objects for the small ceremonies of the day.',
      tr: 'Günün küçük törenleri için kahve ve çay objeleri.',
    },
  },
  {
    key: 'pure',
    name: 'PURE',
    accent: 'olive',
    status: 'planned',
    description: {
      en: 'Sink organisation and cleaning tools, designed as carefully as everything else.',
      tr: 'Evye düzeni ve temizlik gereçleri, diğer her şey kadar özenle.',
    },
  },
  {
    key: 'studio',
    name: 'STUDIO',
    accent: 'clay',
    status: 'planned',
    description: {
      en: 'Linen aprons, kitchen textiles and objects from the studio.',
      tr: 'Keten önlükler, mutfak tekstilleri ve stüdyodan objeler.',
    },
  },
];

export const collections: Collection[] = [
  {
    slug: 'roots',
    publish: 'published',
    accent: 'oak',
    title: { en: 'ROOTS' },
    statement: {
      en: 'Rooted in nature. Refined for everyday life.',
      tr: 'Doğadan köklenen. Gündelik hayat için incelikle.',
      de: 'In der Natur verwurzelt. Für den Alltag verfeinert.',
    },
    intro: {
      en: [
        'ROOTS is our first collection: a study of what happens when natural materials, traditional wisdom and contemporary living share the same table.',
        'Solid walnut, oak and ash. Matte stoneware. Brushed steel. Linen and cotton. Materials chosen for how they feel in the hand and how they age with use.',
      ],
      tr: [
        'ROOTS ilk koleksiyonumuz: doğal malzemeler, geleneksel bilgelik ve çağdaş yaşam aynı masayı paylaştığında ne olduğuna dair bir çalışma.',
        'Masif ceviz, meşe ve dişbudak. Mat taş seramik. Fırçalanmış çelik. Keten ve pamuk. Elde nasıl hissettirdiği ve kullanımla nasıl yaşlandığı için seçilen malzemeler.',
      ],
    },
    hero: {
      kind: 'placeholder',
      shotId: 'COL-ROOTS-01',
      tone: 'walnut',
      aspect: '21/9',
      brief: 'Collection hero: walnut, oak and stoneware arranged on a stone counter, low raking window light from the left, deep soft shadow.',
    },
  },
];

const foldStory = {
  en: [
    'Across Anatolia, the folding floor table has long been the quiet centre of the home: opened for bread-making, for meals, for guests — then folded away, leaving the room free again.',
    'ROOTS — FOLD begins with that intelligence rather than its appearance. A solid walnut surface for preparation; two folding supports that lift it into an elevated serving piece when the table fills with people.',
    'We are designing it to move between counter, table and floor without asking for more space than it needs.',
  ],
  tr: [
    'Anadolu’da katlanır yer sofrası uzun zamandır evin sessiz merkezi oldu: hamur için, yemek için, misafir için açılır — sonra katlanıp kaldırılır ve oda yeniden boşalır.',
    'ROOTS — FOLD bu objenin görüntüsünden değil, zekâsından yola çıkıyor. Hazırlık için masif ceviz bir yüzey; masa kalabalıklaştığında onu yükseltilmiş bir servis objesine dönüştüren iki katlanır ayak.',
    'Tezgâh, masa ve zemin arasında, ihtiyaç duyduğundan fazla yer istemeden dolaşabilmesi için tasarlıyoruz.',
  ],
};

export const products: Product[] = [
  {
    id: 'cg-rt-fold',
    slug: 'roots-fold',
    reference: 'CG-RT-FOLD',
    title: { en: 'ROOTS — FOLD' },
    subtitle: {
      en: 'Preparation surface & elevated server',
      tr: 'Hazırlık yüzeyi ve yükseltilmiş servis',
      de: 'Arbeitsfläche & erhöhte Servierplatte',
    },
    family: 'grain',
    collection: 'roots',
    lifecycle: 'prototype',
    publish: 'published',
    purchaseApproved: false,
    materials: ['walnut'],
    functions: {
      en: ['Preparation', 'Serving', 'Gathering', 'Occasional surface'],
      tr: ['Hazırlık', 'Servis', 'Bir araya gelme', 'Yardımcı yüzey'],
    },
    summary: {
      en: 'Inspired by the Anatolian folding floor table, reimagined as one object that moves from preparation to serving.',
      tr: 'Anadolu’nun katlanır yer sofrasından ilham alan; hazırlıktan servise geçen tek bir obje.',
      de: 'Inspiriert vom anatolischen Klapptisch — ein Objekt, das von der Zubereitung zum Servieren wechselt.',
    },
    story: foldStory,
    media: [
      { role: 'primary', media: { kind: 'placeholder', shotId: 'FOLD-01', tone: 'walnut', aspect: '4/5', brief: 'Front three-quarter, elevated configuration, on a pale stone counter. Window light from left.' } },
      { role: 'secondary', media: { kind: 'placeholder', shotId: 'FOLD-10', tone: 'linen', aspect: '4/5', brief: 'In use: bread being served on the elevated surface at a shared table, hands entering frame.' } },
      { role: 'detail', media: { kind: 'placeholder', shotId: 'FOLD-04', tone: 'espresso', aspect: '1/1', brief: 'Side profile, folded configuration, showing closed thickness against a neutral wall.' } },
      { role: 'detail', media: { kind: 'placeholder', shotId: 'FOLD-06', tone: 'walnut', aspect: '1/1', brief: 'Macro: walnut end grain and softened edge, raking light.' } },
      { role: 'detail', media: { kind: 'placeholder', shotId: 'FOLD-07', tone: 'oak', aspect: '1/1', brief: 'Engraved C&G monogram on the underside, real engraving only.' } },
      { role: 'mechanism', media: { kind: 'placeholder', shotId: 'FOLD-08', tone: 'stone', aspect: '3/2', brief: 'Concealed pivot detail — to be shot on the validated prototype only.' } },
    ],
    variants: [
      {
        id: 'cg-rt-fold-walnut',
        sku: 'CG-RT-FOLD-WAL',
        title: { en: 'Signature walnut', tr: 'İmza ceviz', de: 'Signature Nussbaum' },
        swatch: '#5a3b24',
        materialSlug: 'walnut',
        prices: {},
        marketAvailability: {},
      },
    ],
    specifications: [
      { label: { en: 'Surface', tr: 'Yüzey' }, value: { en: '440 × 300 mm (nominal)' }, verified: false },
      { label: { en: 'Top thickness', tr: 'Tabla kalınlığı' }, value: { en: '35 mm solid wood' , tr: '35 mm masif ahşap' }, verified: false },
      { label: { en: 'Folded thickness', tr: 'Katlı kalınlık' }, value: { en: '≈ 45 mm (target)', tr: '≈ 45 mm (hedef)' }, verified: false },
      { label: { en: 'Elevated height', tr: 'Yükseltilmiş yükseklik' }, value: { en: '≈ 155 mm (target)', tr: '≈ 155 mm (hedef)' }, verified: false },
      { label: { en: 'Supports', tr: 'Ayaklar' }, value: { en: 'Two folding frames, concealed pivot', tr: 'İki katlanır çerçeve, gizli pivot' }, verified: false },
      { label: { en: 'Finish', tr: 'Yüzey işlemi' }, value: { en: 'To be confirmed after food-contact testing', tr: 'Gıda teması testlerinden sonra netleşecek' }, verified: false },
      { label: { en: 'Load capacity', tr: 'Taşıma kapasitesi' }, value: { en: 'To be confirmed after prototype testing', tr: 'Prototip testlerinden sonra netleşecek' }, verified: false },
      { label: { en: 'Cutting use', tr: 'Kesim kullanımı' }, value: { en: 'Subject to mechanical safety validation', tr: 'Mekanik güvenlik doğrulamasına bağlı' }, verified: false },
    ],
    careGuide: 'wooden-boards',
    accessories: [],
    related: [],
    signatureTemplate: 'fold',
    createdAt: '2026-11-01',
  },

  // ── Template fixtures (mode A only) ─────────────────────────────────────
  // Exist solely to review grid, filter, sort, quick view and cart layouts.
  // They are hidden in modes B and C and can never be purchased.
  ...(
    [
      ['fx-grain-board', 'grain', 'oak', 'Preparation board', 'GRAIN fixture', 89, 'oak', '2026-10-01', 'in-stock'],
      ['fx-feast-tray', 'feast', 'walnut', 'Serving tray', 'FEAST fixture', 145, 'walnut', '2026-10-12', 'preorder'],
      ['fx-forage-mill', 'forage', 'ash', 'Spice mill', 'FORAGE fixture', 68, 'stone', '2026-09-20', 'out-of-stock'],
      ['fx-ritual-cup', 'ritual', 'stoneware', 'Stoneware cup', 'RITUAL fixture', 34, 'clay', '2026-10-20', 'in-stock'],
      ['fx-studio-apron', 'studio', 'linen', 'Linen apron', 'STUDIO fixture', 72, 'linen', '2026-08-30', 'in-stock'],
      ['fx-pure-rack', 'pure', 'steel', 'Drying rack', 'PURE fixture', 120, 'steel', '2026-07-15', 'preorder'],
    ] as const
  ).map(([id, family, material, title, ref, price, tone, created, avail]): Product => ({
    id,
    slug: id,
    reference: ref,
    title: { en: `${title}` },
    subtitle: { en: 'Template fixture — not a real product' },
    family,
    collection: 'roots',
    lifecycle: 'concept',
    publish: 'draft',
    fixture: true,
    purchaseApproved: false,
    materials: [material],
    functions: { en: ['Template'] },
    summary: { en: 'Layout fixture used to review templates in private development. Not a product.' },
    media: [
      { role: 'primary', media: { kind: 'placeholder', shotId: `${id.toUpperCase()}-01`, tone, aspect: '4/5', brief: 'Fixture image slot — primary packshot.' } },
      { role: 'secondary', media: { kind: 'placeholder', shotId: `${id.toUpperCase()}-02`, tone: 'paper', aspect: '4/5', brief: 'Fixture image slot — lifestyle on hover.' } },
    ],
    variants: [
      {
        id: `${id}-v1`,
        sku: `${id.toUpperCase()}-V1`,
        title: { en: 'Fixture variant' },
        materialSlug: material,
        prices: { EUR: price },
        marketAvailability: { DE: avail, TR: avail },
      },
    ],
    specifications: [],
    accessories: [],
    related: [],
    createdAt: created,
  })),
];
