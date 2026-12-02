/**
 * ROOTS range — named concept objects across the seven families.
 *
 * Names, subtitles and stories are DRAFT copy for brand approval. Every object
 * is a concept: no prices, no availability, no verified dimensions. Photography
 * is a placeholder per shot ID and is swapped later without code changes
 * (replace `media` entries with `kind: 'image'`).
 */
import type { Localized } from '@/i18n/config';
import type { FamilyKey, MediaPlaceholder, Product, ProductSpecification } from '@/lib/types';

type Tone = MediaPlaceholder['tone'];

type ConceptInput = {
  code: string; // e.g. LEVEL → slug roots-level, reference CG-RT-LEVEL
  family: FamilyKey;
  materials: string[];
  tone: Tone;
  swatch: string;
  variant: Localized;
  subtitle: Localized;
  functions: Localized<string[]>;
  summary: Localized;
  story: Localized<string[]>;
  materialSpec: Localized;
  careGuide: string;
  related: string[];
  shots: [primary: string, inUse: string, detail: string];
  createdAt: string;
};

const pending = (label: Localized, value: Localized): ProductSpecification => ({ label, value, verified: false });

const DIMENSIONS = pending(
  { en: 'Dimensions', tr: 'Ölçüler', de: 'Maße' },
  { en: 'To be defined during prototyping', tr: 'Prototip aşamasında belirlenecek', de: 'Wird im Prototyping festgelegt' },
);
const FINISH_FOOD = pending(
  { en: 'Finish', tr: 'Yüzey işlemi', de: 'Oberfläche' },
  { en: 'To be confirmed after food-contact testing', tr: 'Gıda teması testlerinden sonra netleşecek', de: 'Wird nach Lebensmittelkontakt-Prüfung bestätigt' },
);
const ORIGIN = pending(
  { en: 'Origin', tr: 'Üretim yeri', de: 'Herkunft' },
  { en: 'To be confirmed with the production partner', tr: 'Üretim ortağıyla netleşecek', de: 'Wird mit dem Produktionspartner bestätigt' },
);

const concept = (c: ConceptInput, extraSpecs: ProductSpecification[] = []): Product => {
  const slug = `roots-${c.code.toLowerCase()}`;
  return {
    id: `cg-rt-${c.code.toLowerCase()}`,
    slug,
    reference: `CG-RT-${c.code}`,
    title: { en: `ROOTS — ${c.code}` },
    subtitle: c.subtitle,
    family: c.family,
    collection: 'roots',
    lifecycle: 'concept',
    publish: 'published',
    purchaseApproved: false,
    materials: c.materials,
    functions: c.functions,
    summary: c.summary,
    story: c.story,
    media: [
      { role: 'primary', media: { kind: 'placeholder', shotId: `${c.code}-01`, tone: c.tone, aspect: '4/5', brief: c.shots[0] } },
      { role: 'secondary', media: { kind: 'placeholder', shotId: `${c.code}-02`, tone: 'linen', aspect: '4/5', brief: c.shots[1] } },
      { role: 'detail', media: { kind: 'placeholder', shotId: `${c.code}-03`, tone: c.tone, aspect: '1/1', brief: c.shots[2] } },
    ],
    variants: [
      {
        id: `cg-rt-${c.code.toLowerCase()}-1`,
        sku: `CG-RT-${c.code}-01`,
        title: c.variant,
        swatch: c.swatch,
        materialSlug: c.materials[0],
        prices: {},
        marketAvailability: {},
      },
    ],
    specifications: [pending({ en: 'Material', tr: 'Malzeme', de: 'Material' }, c.materialSpec), DIMENSIONS, ...extraSpecs, ORIGIN],
    careGuide: c.careGuide,
    accessories: [],
    related: c.related.map((code) => `cg-rt-${code.toLowerCase()}`),
    createdAt: c.createdAt,
  };
};

const WALNUT = '#5a3b24';
const OAK = '#a47b52';
const ASH = '#d9c7a6';
const STONEWARE = '#cfc6b8';
const STEEL = '#9a9a96';
const LINEN = '#d8cbb5';

export const rootsRange: Product[] = [
  // ── GRAIN ────────────────────────────────────────────────────────────────
  concept(
    {
      code: 'LEVEL',
      family: 'grain',
      materials: ['oak'],
      tone: 'oak',
      swatch: OAK,
      variant: { en: 'Solid oak', tr: 'Masif meşe', de: 'Massive Eiche' },
      subtitle: { en: 'Preparation board', tr: 'Hazırlık tahtası', de: 'Schneidebrett' },
      functions: {
        en: ['Preparation', 'Cutting', 'Serving'],
        tr: ['Hazırlık', 'Kesme', 'Servis'],
        de: ['Zubereitung', 'Schneiden', 'Servieren'],
      },
      summary: {
        en: 'A broad oak board with a gently recessed field, designed to keep juices and crumbs on the board and off the counter.',
        tr: 'Hafifçe içe çökertilmiş yüzeyiyle meyve sularını ve kırıntıları tezgâhta değil tahtada tutmak için tasarlanmış geniş bir meşe tahta.',
        de: 'Ein breites Eichenbrett mit leicht vertiefter Fläche — damit Saft und Krümel auf dem Brett bleiben, nicht auf der Arbeitsplatte.',
      },
      story: {
        en: [
          'Every kitchen has one surface that does most of the work. LEVEL is designed to be that surface: wide enough for a whole loaf or an armful of herbs, heavy enough to stay where it is put.',
          'Its working field sits a few millimetres lower than the rim, so what is cut stays on the board. The edge is left full and softened, the way a hand expects to find it.',
          'In oak it will darken slowly and collect the marks of use. We think that is the point of a board.',
        ],
        tr: [
          'Her mutfakta işin çoğunu üstlenen bir yüzey vardır. LEVEL o yüzey olmak için tasarlandı: bütün bir somun ya da bir kucak dolusu yeşillik için yeterince geniş, konduğu yerde kalacak kadar ağır.',
          'Çalışma alanı kenarından birkaç milimetre aşağıda durur; kesilen ne varsa tahtanın üzerinde kalır. Kenar dolgun ve yumuşatılmış bırakıldı — elin onu bulmayı beklediği gibi.',
          'Meşe zamanla yavaşça koyulaşacak, kullanımın izlerini taşıyacak. Bize göre bir tahtanın anlamı da bu.',
        ],
        de: [
          'Jede Küche hat eine Fläche, die den Großteil der Arbeit trägt. LEVEL soll diese Fläche sein: breit genug für einen ganzen Laib oder einen Arm voll Kräuter, schwer genug, um dort zu bleiben, wo es liegt.',
          'Die Arbeitsfläche liegt einige Millimeter tiefer als der Rand, damit Geschnittenes auf dem Brett bleibt. Die Kante ist voll und weich gerundet — so, wie die Hand sie erwartet.',
          'Eiche dunkelt langsam nach und sammelt die Spuren des Gebrauchs. Genau darum geht es bei einem Brett.',
        ],
      },
      materialSpec: { en: 'Solid oak', tr: 'Masif meşe', de: 'Massive Eiche' },
      careGuide: 'wooden-boards',
      related: ['STIR', 'PASS'],
      shots: [
        'Packshot: three-quarter view on paper sweep, recessed field visible, window light from left.',
        'In use: herbs being chopped, juices held in the field, hands entering frame.',
        'Detail: softened rim and the step down into the field, raking light.',
      ],
      createdAt: '2026-11-10',
    },
    [FINISH_FOOD],
  ),
  concept(
    {
      code: 'STIR',
      family: 'grain',
      materials: ['ash'],
      tone: 'ash',
      swatch: ASH,
      variant: { en: 'Ash, set of three', tr: 'Dişbudak, üçlü set', de: 'Esche, 3er-Set' },
      subtitle: { en: 'Wooden utensil set', tr: 'Ahşap mutfak gereçleri seti', de: 'Holzutensilien-Set' },
      functions: {
        en: ['Stirring', 'Turning', 'Serving'],
        tr: ['Karıştırma', 'Çevirme', 'Servis'],
        de: ['Rühren', 'Wenden', 'Servieren'],
      },
      summary: {
        en: 'A spoon, a spatula and a server in pale ash — three tools that cover almost everything that happens at the stove.',
        tr: 'Açık renk dişbudaktan bir kaşık, bir spatula ve bir servis kaşığı — ocağın başında olan neredeyse her şeyi karşılayan üç gereç.',
        de: 'Ein Löffel, ein Pfannenwender und ein Vorlegebesteck aus heller Esche — drei Werkzeuge für fast alles, was am Herd passiert.',
      },
      story: {
        en: [
          'Most drawers hold twelve wooden spoons and use two. STIR starts from the opposite direction: the fewest tools that do the most.',
          'Ash has long been chosen for tool handles because it is light and resilient. Each piece is shaped so the hand finds its balance point without looking, and so the three nest together when they rest.',
          'They are meant to live in a jar beside the hob, not hidden away.',
        ],
        tr: [
          'Çoğu çekmecede on iki tahta kaşık bulunur ama ikisi kullanılır. STIR tersinden başlar: en çok işi gören en az gereç.',
          'Dişbudak hafif ve esnek olduğu için uzun zamandır alet sapları için tercih edilir. Her parça, elin bakmadan denge noktasını bulacağı ve üçünün dinlenirken iç içe oturacağı biçimde şekillendirildi.',
          'Saklanmak için değil, ocağın yanındaki bir kavanozda durmak için yapıldılar.',
        ],
        de: [
          'Die meisten Schubladen enthalten zwölf Holzlöffel, benutzt werden zwei. STIR beginnt von der anderen Seite: so wenige Werkzeuge wie möglich, die so viel wie möglich können.',
          'Esche wird seit Langem für Werkzeuggriffe gewählt, weil sie leicht und belastbar ist. Jedes Teil ist so geformt, dass die Hand den Schwerpunkt ohne Hinsehen findet und die drei in Ruhe ineinanderliegen.',
          'Sie gehören in ein Gefäß neben den Herd, nicht in eine Schublade.',
        ],
      },
      materialSpec: { en: 'Solid ash', tr: 'Masif dişbudak', de: 'Massive Esche' },
      careGuide: 'wooden-boards',
      related: ['LEVEL', 'CELLAR'],
      shots: [
        'Packshot: the three utensils laid side by side on paper sweep, overhead.',
        'In use: stirring a pot on the hob, steam, warm practical light.',
        'Detail: the three pieces nested together, grain direction visible.',
      ],
      createdAt: '2026-11-10',
    },
    [FINISH_FOOD],
  ),

  // ── NEST ─────────────────────────────────────────────────────────────────
  concept({
    code: 'NICHE',
    family: 'nest',
    materials: ['walnut'],
    tone: 'walnut',
    swatch: WALNUT,
    variant: { en: 'Solid walnut', tr: 'Masif ceviz', de: 'Massiver Nussbaum' },
    subtitle: { en: 'Knife & tool keeper', tr: 'Bıçak ve gereç düzenleyici', de: 'Messer- & Werkzeughalter' },
    functions: {
      en: ['Storage', 'Organisation'],
      tr: ['Saklama', 'Düzen'],
      de: ['Aufbewahrung', 'Ordnung'],
    },
    summary: {
      en: 'A walnut block that keeps knives and everyday tools upright, visible and within reach of the board.',
      tr: 'Bıçakları ve gündelik gereçleri dik, görünür ve tahtanın hemen yanında tutan bir ceviz blok.',
      de: 'Ein Nussbaumblock, der Messer und Alltagswerkzeuge aufrecht, sichtbar und griffbereit neben dem Brett hält.',
    },
    story: {
      en: [
      'Good tools lose their edge in a drawer. NICHE gives them a place of their own, beside the surface where they are used.',
        'A single walnut form with a slotted field for blades and an open well for spoons and whisks. Nothing on the counter that does not earn its space.',
        'The slot sizes and spacing will be set on the prototype, with real knives, before anything is fixed.',
      ],
      tr: [
        'İyi gereçler çekmecede körelir. NICHE onlara, kullanıldıkları yüzeyin hemen yanında kendilerine ait bir yer verir.',
        'Bıçaklar için yarıklı bir alan, kaşıklar ve çırpıcılar için açık bir hazne taşıyan tek parça bir ceviz form. Tezgâhta yerini hak etmeyen hiçbir şey yok.',
        'Yarıkların ölçüsü ve aralıkları, hiçbir şey kesinleşmeden önce prototip üzerinde gerçek bıçaklarla belirlenecek.',
      ],
      de: [
        'Gute Werkzeuge werden in der Schublade stumpf. NICHE gibt ihnen einen eigenen Platz, direkt neben der Fläche, auf der sie arbeiten.',
        'Eine einzige Nussbaumform mit geschlitztem Feld für Klingen und einer offenen Mulde für Löffel und Schneebesen. Nichts auf der Arbeitsplatte, das seinen Platz nicht verdient.',
        'Schlitzbreiten und Abstände werden am Prototyp mit echten Messern festgelegt, bevor etwas endgültig ist.',
      ],
    },
    materialSpec: { en: 'Solid walnut', tr: 'Masif ceviz', de: 'Massiver Nussbaum' },
    careGuide: 'wooden-boards',
    related: ['LEVEL', 'STACK'],
    shots: [
      'Packshot: NICHE with knives and two utensils, three-quarter view, paper sweep.',
      'In use: on the counter beside a board, a hand drawing out a knife.',
      'Detail: blade slots and walnut end grain, raking light.',
    ],
    createdAt: '2026-11-12',
  }),
  concept({
    code: 'STACK',
    family: 'nest',
    materials: ['oak'],
    tone: 'oak',
    swatch: OAK,
    variant: { en: 'Oak, set of three', tr: 'Meşe, üçlü set', de: 'Eiche, 3er-Set' },
    subtitle: { en: 'Stacking storage boxes', tr: 'Üst üste dizilen saklama kutuları', de: 'Stapelbare Aufbewahrungsboxen' },
    functions: {
      en: ['Storage', 'Organisation', 'Serving'],
      tr: ['Saklama', 'Düzen', 'Servis'],
      de: ['Aufbewahrung', 'Ordnung', 'Servieren'],
    },
    summary: {
      en: 'Three open oak boxes in graduated sizes that stack, nest, or come to the table as they are.',
      tr: 'Kademeli boylarda, üst üste dizilen, iç içe geçen ya da olduğu gibi masaya gelen üç açık meşe kutu.',
      de: 'Drei offene Eichenboxen in abgestuften Größen — gestapelt, ineinandergestellt oder direkt auf dem Tisch.',
    },
    story: {
      en: [
        'Order in a kitchen is less about hiding things than about knowing where they are. STACK is a set of open boxes for what is used every day: bread, fruit, cloths, small tools.',
        'Stacked, they take the footprint of one. Nested, they put themselves away. Lifted out, any one of them is a tray.',
        'One shape, three sizes, as many arrangements as the shelf needs.',
      ],
      tr: [
        'Mutfakta düzen, eşyaları saklamaktan çok nerede olduklarını bilmekle ilgilidir. STACK her gün kullanılanlar için açık kutulardan oluşan bir set: ekmek, meyve, bezler, küçük gereçler.',
        'Üst üste konduklarında tek bir kutunun yerini kaplarlar. İç içe geçtiklerinde kendilerini toplarlar. Çıkarıldığında her biri bir tepsidir.',
        'Tek biçim, üç boy, raf ne kadar gerektiriyorsa o kadar düzen.',
      ],
      de: [
        'Ordnung in der Küche heißt weniger, Dinge zu verstecken, als zu wissen, wo sie sind. STACK ist ein Set offener Boxen für das Tägliche: Brot, Obst, Tücher, kleine Werkzeuge.',
        'Gestapelt brauchen sie die Fläche einer einzigen. Ineinandergestellt räumen sie sich selbst auf. Herausgenommen wird jede zum Tablett.',
        'Eine Form, drei Größen, so viele Anordnungen, wie das Regal braucht.',
      ],
    },
    materialSpec: { en: 'Solid oak', tr: 'Masif meşe', de: 'Massive Eiche' },
    careGuide: 'wooden-boards',
    related: ['NICHE', 'CELLAR'],
    shots: [
      'Packshot: three boxes stacked, three-quarter view, paper sweep.',
      'In use: on an open shelf holding bread and folded linen, morning light.',
      'Detail: the three boxes nested, corner joint visible.',
    ],
    createdAt: '2026-11-12',
  }),

  // ── FORAGE ───────────────────────────────────────────────────────────────
  concept({
    code: 'MILL',
    family: 'forage',
    materials: ['ash', 'steel'],
    tone: 'ash',
    swatch: ASH,
    variant: { en: 'Ash & brushed steel', tr: 'Dişbudak ve fırçalanmış çelik', de: 'Esche & gebürsteter Stahl' },
    subtitle: { en: 'Spice mill', tr: 'Baharat değirmeni', de: 'Gewürzmühle' },
    functions: {
      en: ['Grinding', 'Seasoning'],
      tr: ['Öğütme', 'Tatlandırma'],
      de: ['Mahlen', 'Würzen'],
    },
    summary: {
      en: 'A tall ash mill with a brushed steel cap, designed to be turned with one hand while the other keeps cooking.',
      tr: 'Fırçalanmış çelik başlıklı, uzun bir dişbudak değirmen; bir el yemeğe devam ederken diğeriyle çevrilmek için tasarlandı.',
      de: 'Eine hohe Eschenmühle mit Kappe aus gebürstetem Stahl — mit einer Hand zu drehen, während die andere weiterkocht.',
    },
    story: {
      en: [
        'Pepper, cumin, pul biber, coriander — the spices we reach for most deserve to be ground at the moment they are used.',
        'MILL is a plain column of ash that sits comfortably in the palm, topped with brushed steel where the hand turns it. The coarseness adjusts at the base.',
        'The grinding mechanism will be chosen and tested on the prototype; we will name it only once it has proved itself.',
      ],
      tr: [
        'Karabiber, kimyon, pul biber, kişniş — en sık uzandığımız baharatlar, kullanıldıkları anda öğütülmeyi hak eder.',
        'MILL avuca rahatça oturan yalın bir dişbudak sütun; elin çevirdiği üst kısmı fırçalanmış çelik. İnceliği tabandan ayarlanır.',
        'Öğütme mekanizması prototip üzerinde seçilip test edilecek; adını ancak kendini kanıtladığında vereceğiz.',
      ],
      de: [
        'Pfeffer, Kreuzkümmel, Pul Biber, Koriander — die Gewürze, nach denen wir am häufigsten greifen, verdienen es, im Moment des Gebrauchs gemahlen zu werden.',
        'MILL ist eine schlichte Säule aus Esche, die gut in der Hand liegt, mit gebürstetem Stahl dort, wo die Hand dreht. Der Mahlgrad wird am Boden eingestellt.',
        'Das Mahlwerk wird am Prototyp ausgewählt und getestet; wir nennen es erst, wenn es sich bewährt hat.',
      ],
    },
    materialSpec: { en: 'Solid ash, brushed stainless steel', tr: 'Masif dişbudak, fırçalanmış paslanmaz çelik', de: 'Massive Esche, gebürsteter Edelstahl' },
    careGuide: 'stainless-steel',
    related: ['CELLAR', 'STIR'],
    shots: [
      'Packshot: MILL standing, front view, paper sweep, soft shadow.',
      'In use: one hand grinding over a pan, the other holding a spoon.',
      'Detail: junction of ash body and brushed steel cap.',
    ],
    createdAt: '2026-11-14',
  }),
  concept({
    code: 'CELLAR',
    family: 'forage',
    materials: ['stoneware', 'oak'],
    tone: 'stone',
    swatch: STONEWARE,
    variant: { en: 'Matte stoneware, oak lid', tr: 'Mat taş seramik, meşe kapak', de: 'Matte Steinzeug, Eichendeckel' },
    subtitle: { en: 'Pantry jar', tr: 'Kiler kavanozu', de: 'Vorratsgefäß' },
    functions: {
      en: ['Storage', 'Pantry'],
      tr: ['Saklama', 'Kiler'],
      de: ['Aufbewahrung', 'Vorrat'],
    },
    summary: {
      en: 'A matte stoneware jar with a solid oak lid, for the dry goods that live on the counter rather than in the cupboard.',
      tr: 'Dolapta değil tezgâhta yaşayan kuru gıdalar için masif meşe kapaklı, mat taş seramik bir kavanoz.',
      de: 'Ein mattes Steinzeuggefäß mit Deckel aus massiver Eiche — für Vorräte, die auf der Arbeitsplatte statt im Schrank wohnen.',
    },
    story: {
      en: [
        'Salt, bulgur, coffee beans, dried beans. Some ingredients are reached for so often that they never really get put away.',
        'CELLAR gives them a vessel worth leaving out: thick, matte stoneware that keeps light off what is inside, closed with a lid turned from solid oak.',
        'How closely the lid seals will be tested on the prototype before we say anything about freshness.',
      ],
      tr: [
        'Tuz, bulgur, kahve çekirdeği, kuru fasulye. Bazı malzemelere o kadar sık uzanılır ki aslında hiç kaldırılmazlar.',
        'CELLAR onlara dışarıda bırakılmaya değer bir kap verir: içindekini ışıktan koruyan kalın, mat taş seramik; masif meşeden tornalanmış bir kapakla kapanır.',
        'Kapağın ne kadar sıkı kapandığı, tazelik hakkında bir şey söylemeden önce prototip üzerinde test edilecek.',
      ],
      de: [
        'Salz, Bulgur, Kaffeebohnen, getrocknete Bohnen. Manche Zutaten braucht man so oft, dass sie nie wirklich weggeräumt werden.',
        'CELLAR gibt ihnen ein Gefäß, das man gern stehen lässt: dickes, mattes Steinzeug, das den Inhalt vor Licht schützt, verschlossen mit einem gedrechselten Deckel aus massiver Eiche.',
        'Wie dicht der Deckel schließt, wird am Prototyp geprüft, bevor wir etwas über Frische sagen.',
      ],
    },
    materialSpec: { en: 'Stoneware, solid oak lid', tr: 'Taş seramik, masif meşe kapak', de: 'Steinzeug, Deckel aus massiver Eiche' },
    careGuide: 'stoneware',
    related: ['MILL', 'STACK'],
    shots: [
      'Packshot: two jars of different heights, lids on, paper sweep.',
      'In use: on the counter, lid lifted, a scoop of bulgur.',
      'Detail: oak lid meeting the stoneware rim.',
    ],
    createdAt: '2026-11-14',
  }),

  // ── FEAST ────────────────────────────────────────────────────────────────
  concept({
    code: 'SOFRA',
    family: 'feast',
    materials: ['walnut'],
    tone: 'walnut',
    swatch: WALNUT,
    variant: { en: 'Solid walnut', tr: 'Masif ceviz', de: 'Massiver Nussbaum' },
    subtitle: { en: 'Round serving tray', tr: 'Yuvarlak servis tepsisi', de: 'Rundes Serviertablett' },
    functions: {
      en: ['Serving', 'Gathering', 'Carrying'],
      tr: ['Servis', 'Bir araya gelme', 'Taşıma'],
      de: ['Servieren', 'Zusammenkommen', 'Tragen'],
    },
    summary: {
      en: 'A round walnut tray with a low lip, named after the shared table at the centre of Anatolian homes.',
      tr: 'Alçak kenarlı, yuvarlak bir ceviz tepsi; adını Anadolu evlerinin ortasındaki paylaşılan sofradan alıyor.',
      de: 'Ein rundes Nussbaumtablett mit niedrigem Rand, benannt nach dem gemeinsamen Tisch im Zentrum anatolischer Häuser.',
    },
    story: {
      en: [
        'A sofra is less a piece of furniture than a moment: a round surface, everyone within reach of the middle, no head of the table.',
        'SOFRA brings that geometry to any table. A single walnut disc with a low raised lip, so glasses and small bowls can be carried from kitchen to table and set down as they are.',
        'It sits naturally beside FOLD — one prepares and lifts, the other gathers.',
      ],
      tr: [
        'Sofra bir mobilyadan çok bir andır: yuvarlak bir yüzey, herkesin ortaya uzanabildiği, başköşesi olmayan bir masa.',
        'SOFRA bu geometriyi her masaya taşır. Alçak, hafif yükseltilmiş kenarlı tek parça bir ceviz disk; bardaklar ve küçük kâseler mutfaktan masaya taşınıp olduğu gibi bırakılabilir.',
        'FOLD’un yanında doğal olarak yer alır — biri hazırlar ve yükseltir, diğeri bir araya getirir.',
      ],
      de: [
        'Eine Sofra ist weniger ein Möbel als ein Moment: eine runde Fläche, alle erreichen die Mitte, niemand sitzt am Kopfende.',
        'SOFRA bringt diese Geometrie auf jeden Tisch. Eine Scheibe aus Nussbaum mit niedrigem Rand, damit Gläser und kleine Schalen von der Küche zum Tisch getragen und so abgestellt werden können.',
        'Es gehört ganz natürlich neben FOLD — das eine bereitet vor und hebt an, das andere bringt zusammen.',
      ],
    },
    materialSpec: { en: 'Solid walnut', tr: 'Masif ceviz', de: 'Massiver Nussbaum' },
    careGuide: 'wooden-boards',
    related: ['PASS', 'PAUSE'],
    shots: [
      'Packshot: overhead on paper sweep, low lip catching window light.',
      'In use: carried by two hands with tea glasses and small bowls, moving toward a table.',
      'Detail: profile of the raised lip, walnut figure.',
    ],
    createdAt: '2026-11-16',
  }),
  concept(
    {
      code: 'PASS',
      family: 'feast',
      materials: ['oak'],
      tone: 'oak',
      swatch: OAK,
      variant: { en: 'Solid oak', tr: 'Masif meşe', de: 'Massive Eiche' },
      subtitle: { en: 'Long serving board', tr: 'Uzun servis tahtası', de: 'Langes Servierbrett' },
      functions: {
        en: ['Serving', 'Sharing', 'Bread'],
        tr: ['Servis', 'Paylaşım', 'Ekmek'],
        de: ['Servieren', 'Teilen', 'Brot'],
      },
      summary: {
        en: 'A long, narrow oak board made to run down the middle of a table — for bread, meze, and everything passed hand to hand.',
        tr: 'Masanın ortası boyunca uzanmak için yapılmış uzun, dar bir meşe tahta — ekmek, meze ve elden ele dolaşan her şey için.',
        de: 'Ein langes, schmales Eichenbrett für die Mitte des Tisches — für Brot, Meze und alles, was von Hand zu Hand geht.',
      },
      story: {
        en: [
          'At a full table, the best dishes are the ones that travel. PASS is shaped for that: long enough to cross the table, narrow enough to leave room for every plate.',
          'A handle cut into each end, so it can be lifted from either side and handed on.',
          'Bread at one end, olives at the other, and a conversation in between.',
        ],
        tr: [
          'Kalabalık bir masada en güzel tabaklar dolaşanlardır. PASS bunun için biçimlendi: masayı boydan boya geçecek kadar uzun, her tabağa yer bırakacak kadar dar.',
          'Her iki ucuna oyulmuş birer tutamak; böylece iki taraftan da kaldırılıp bir sonrakine uzatılabilir.',
          'Bir ucunda ekmek, diğerinde zeytin, arada bir sohbet.',
        ],
        de: [
          'An einem vollen Tisch sind die besten Gerichte die, die wandern. PASS ist dafür geformt: lang genug, um den Tisch zu überqueren, schmal genug, um jedem Teller Platz zu lassen.',
          'An beiden Enden ist ein Griff eingearbeitet, damit man es von jeder Seite anheben und weiterreichen kann.',
          'Brot an einem Ende, Oliven am anderen, und dazwischen ein Gespräch.',
        ],
      },
      materialSpec: { en: 'Solid oak', tr: 'Masif meşe', de: 'Massive Eiche' },
      careGuide: 'wooden-boards',
      related: ['SOFRA', 'LEVEL'],
      shots: [
        'Packshot: full length, three-quarter view on paper sweep.',
        'In use: down the centre of a shared table with bread and meze, several hands reaching.',
        'Detail: the cut handle at one end, end grain.',
      ],
      createdAt: '2026-11-16',
    },
    [FINISH_FOOD],
  ),

  // ── RITUAL ───────────────────────────────────────────────────────────────
  concept({
    code: 'EMBER',
    family: 'ritual',
    materials: ['steel', 'walnut'],
    tone: 'steel',
    swatch: STEEL,
    variant: { en: 'Brushed steel, walnut handle', tr: 'Fırçalanmış çelik, ceviz sap', de: 'Gebürsteter Stahl, Nussbaumgriff' },
    subtitle: { en: 'Coffee pot (cezve)', tr: 'Cezve', de: 'Mokkakännchen (Cezve)' },
    functions: {
      en: ['Coffee', 'Brewing', 'Serving'],
      tr: ['Kahve', 'Demleme', 'Servis'],
      de: ['Kaffee', 'Zubereitung', 'Servieren'],
    },
    summary: {
      en: 'A brushed steel cezve with a walnut handle, for coffee made slowly, the old way, a cup or two at a time.',
      tr: 'Ceviz saplı, fırçalanmış çelik bir cezve; eski usulle, yavaşça, bir iki fincanlık pişirilen kahve için.',
      de: 'Eine Cezve aus gebürstetem Stahl mit Nussbaumgriff — für Kaffee, der langsam und auf die alte Art zubereitet wird, ein bis zwei Tassen auf einmal.',
    },
    story: {
      en: [
        'Turkish coffee was once brewed in the embers — köz — and it still rewards that patience: low heat, a watchful eye, the foam rising just once.',
        'EMBER keeps the cezve’s essential shape — a wide base, a narrowing neck, a pouring lip — and gives it a long walnut handle that stays cool in the hand.',
        'Which hobs it works on will be confirmed on the prototype and stated on this page.',
      ],
      tr: [
        'Türk kahvesi bir zamanlar közde pişerdi ve hâlâ o sabrın karşılığını verir: kısık ateş, dikkatli bir göz, köpüğün bir kez kabarması.',
        'EMBER cezvenin özündeki biçimi korur — geniş taban, daralan boyun, döküm ağzı — ve ona elde serin kalan uzun bir ceviz sap verir.',
        'Hangi ocaklarda kullanılabileceği prototip üzerinde netleşecek ve bu sayfada belirtilecek.',
      ],
      de: [
        'Türkischer Kaffee wurde einst in der Glut gebrüht — köz — und er belohnt diese Geduld noch immer: niedrige Hitze, ein wachsames Auge, der Schaum, der nur einmal steigt.',
        'EMBER bewahrt die wesentliche Form der Cezve — breiter Boden, schmaler werdender Hals, Ausgießlippe — und gibt ihr einen langen Nussbaumgriff, der in der Hand kühl bleibt.',
        'Für welche Kochfelder sie geeignet ist, wird am Prototyp bestätigt und hier angegeben.',
      ],
    },
    materialSpec: { en: 'Brushed stainless steel, solid walnut', tr: 'Fırçalanmış paslanmaz çelik, masif ceviz', de: 'Gebürsteter Edelstahl, massiver Nussbaum' },
    careGuide: 'stainless-steel',
    related: ['PAUSE', 'SOFRA'],
    shots: [
      'Packshot: side profile showing base, neck and lip, walnut handle extended, paper sweep.',
      'In use: coffee poured into a stoneware cup, foam visible, side light.',
      'Detail: walnut handle meeting the steel collar.',
    ],
    createdAt: '2026-11-18',
  }),
  concept({
    code: 'PAUSE',
    family: 'ritual',
    materials: ['stoneware'],
    tone: 'clay',
    swatch: STONEWARE,
    variant: { en: 'Matte stoneware, set of two', tr: 'Mat taş seramik, ikili set', de: 'Matte Steinzeug, 2er-Set' },
    subtitle: { en: 'Cup & saucer', tr: 'Fincan ve tabak', de: 'Tasse & Untertasse' },
    functions: {
      en: ['Coffee', 'Tea', 'Pause'],
      tr: ['Kahve', 'Çay', 'Mola'],
      de: ['Kaffee', 'Tee', 'Pause'],
    },
    summary: {
      en: 'A small handleless cup and a wide saucer in matte stoneware, sized for a short coffee and a long moment.',
      tr: 'Mat taş seramikten küçük, kulpsuz bir fincan ve geniş bir tabak; kısa bir kahve ve uzun bir an için.',
      de: 'Eine kleine henkellose Tasse und eine breite Untertasse aus mattem Steinzeug — für einen kurzen Kaffee und einen langen Moment.',
    },
    story: {
      en: [
        'The afternoon pause is one of the smallest rituals of the day, and one of the most important. PAUSE is made for it.',
        'A cup held in both hands, without a handle, so its warmth is felt before it is tasted. A saucer wide enough for a square of lokum, a date or a biscuit.',
        'Glazed inside, left matte outside — smooth where the lip touches, tactile where the fingers rest.',
      ],
      tr: [
        'Öğleden sonra molası günün en küçük ritüellerinden biridir ve en önemlilerinden. PAUSE onun için yapıldı.',
        'Kulpsuz, iki elle tutulan bir fincan; sıcaklığı tadından önce hissedilsin diye. Bir parça lokum, bir hurma ya da bir bisküvi sığacak kadar geniş bir tabak.',
        'İçi sırlı, dışı mat — dudağın değdiği yerde pürüzsüz, parmakların durduğu yerde dokulu.',
      ],
      de: [
        'Die Nachmittagspause ist eines der kleinsten Rituale des Tages — und eines der wichtigsten. PAUSE ist dafür gemacht.',
        'Eine Tasse ohne Henkel, mit beiden Händen gehalten, damit man ihre Wärme spürt, bevor man sie schmeckt. Eine Untertasse, breit genug für ein Stück Lokum, eine Dattel oder einen Keks.',
        'Innen glasiert, außen matt — glatt, wo die Lippe ansetzt, griffig, wo die Finger liegen.',
      ],
    },
    materialSpec: { en: 'Stoneware, glazed interior', tr: 'Taş seramik, sırlı iç yüzey', de: 'Steinzeug, innen glasiert' },
    careGuide: 'stoneware',
    related: ['EMBER', 'SOFRA'],
    shots: [
      'Packshot: cup on saucer, three-quarter view, paper sweep.',
      'In use: held in two hands, steam rising, afternoon light.',
      'Detail: glazed lip against matte exterior.',
    ],
    createdAt: '2026-11-18',
  }),

  // ── PURE ─────────────────────────────────────────────────────────────────
  concept({
    code: 'REST',
    family: 'pure',
    materials: ['steel', 'oak'],
    tone: 'steel',
    swatch: STEEL,
    variant: { en: 'Brushed steel & oak', tr: 'Fırçalanmış çelik ve meşe', de: 'Gebürsteter Stahl & Eiche' },
    subtitle: { en: 'Dish rack', tr: 'Bulaşık süzgeci', de: 'Abtropfgestell' },
    functions: {
      en: ['Drying', 'Organisation'],
      tr: ['Kurutma', 'Düzen'],
      de: ['Trocknen', 'Ordnung'],
    },
    summary: {
      en: 'A brushed steel rack on oak feet — a quiet place for plates, glasses and boards to dry beside the sink.',
      tr: 'Meşe ayaklar üzerinde fırçalanmış çelik bir süzgeç — tabaklar, bardaklar ve tahtalar için evyenin yanında sakin bir kuruma yeri.',
      de: 'Ein Gestell aus gebürstetem Stahl auf Eichenfüßen — ein ruhiger Platz für Teller, Gläser und Bretter neben der Spüle.',
    },
    story: {
      en: [
        'The sink is the one corner of the kitchen nobody designs for. PURE begins there, and REST is its first object.',
        'A frame of brushed steel holds plates upright and glasses inverted, with a wider slot for wooden boards so they dry standing on edge, as wood prefers.',
        'Oak feet lift it off the counter so air moves underneath.',
      ],
      tr: [
        'Evye, mutfakta kimsenin tasarlamadığı tek köşedir. PURE oradan başlıyor ve REST onun ilk objesi.',
        'Fırçalanmış çelik bir çerçeve tabakları dik, bardakları ters tutar; ahşap tahtalar için daha geniş bir yuva vardır, böylece ahşabın sevdiği gibi kenarı üzerinde dik kururlar.',
        'Meşe ayaklar onu tezgâhtan kaldırır, altında hava dolaşır.',
      ],
      de: [
        'Die Spüle ist die eine Ecke der Küche, für die niemand gestaltet. PURE beginnt dort, und REST ist sein erstes Objekt.',
        'Ein Rahmen aus gebürstetem Stahl hält Teller aufrecht und Gläser kopfüber, mit einem breiteren Schlitz für Holzbretter, damit sie hochkant trocknen — so, wie Holz es mag.',
        'Füße aus Eiche heben es von der Arbeitsplatte ab, damit darunter Luft zirkuliert.',
      ],
    },
    materialSpec: { en: 'Brushed stainless steel, solid oak feet', tr: 'Fırçalanmış paslanmaz çelik, masif meşe ayaklar', de: 'Gebürsteter Edelstahl, Füße aus massiver Eiche' },
    careGuide: 'stainless-steel',
    related: ['SWEEP', 'LEVEL'],
    shots: [
      'Packshot: rack loaded with plates, two glasses and a board, three-quarter view.',
      'In use: beside a stone sink, water droplets, morning light.',
      'Detail: oak foot meeting the steel frame.',
    ],
    createdAt: '2026-11-20',
  }),
  concept({
    code: 'SWEEP',
    family: 'pure',
    materials: ['ash'],
    tone: 'ash',
    swatch: ASH,
    variant: { en: 'Ash handle, replaceable head', tr: 'Dişbudak sap, değiştirilebilir başlık', de: 'Eschengriff, austauschbarer Kopf' },
    subtitle: { en: 'Dish brush', tr: 'Bulaşık fırçası', de: 'Spülbürste' },
    functions: {
      en: ['Cleaning', 'Care'],
      tr: ['Temizlik', 'Bakım'],
      de: ['Reinigen', 'Pflege'],
    },
    summary: {
      en: 'An ash-handled dish brush with a head designed to be replaced, so the handle can last for years.',
      tr: 'Başlığı değiştirilebilecek şekilde tasarlanmış, dişbudak saplı bir bulaşık fırçası; sap yıllarca kullanılsın diye.',
      de: 'Eine Spülbürste mit Eschengriff und austauschbarem Kopf — damit der Griff jahrelang hält.',
    },
    story: {
      en: [
        'A brush is used every day and usually thrown away whole. SWEEP separates what wears out from what does not.',
        'The ash handle is shaped to hang from a hook or stand upright to dry. The head is designed to be changed in a moment, without tools.',
        'Bristle material will be chosen after testing on boards, stoneware and steel — the objects it is made to look after.',
      ],
      tr: [
        'Fırça her gün kullanılır ve genellikle bütünüyle atılır. SWEEP aşınanla aşınmayanı birbirinden ayırır.',
        'Dişbudak sap bir kancaya asılacak ya da dik durup kuruyacak şekilde biçimlendi. Başlık, alet gerektirmeden bir anda değiştirilecek şekilde tasarlandı.',
        'Kıl malzemesi tahtalar, taş seramik ve çelik üzerinde — bakımı için yapıldığı objeler üzerinde — test edildikten sonra seçilecek.',
      ],
      de: [
        'Eine Bürste wird jeden Tag benutzt und meist komplett weggeworfen. SWEEP trennt, was sich abnutzt, von dem, was bleibt.',
        'Der Eschengriff ist so geformt, dass er an einem Haken hängen oder aufrecht trocknen kann. Der Kopf soll sich in einem Moment und ohne Werkzeug wechseln lassen.',
        'Das Borstenmaterial wird nach Tests an Brettern, Steinzeug und Stahl gewählt — den Objekten, für deren Pflege sie gemacht ist.',
      ],
    },
    materialSpec: { en: 'Solid ash handle; bristles to be confirmed', tr: 'Masif dişbudak sap; kıl malzemesi netleşecek', de: 'Griff aus massiver Esche; Borsten werden bestätigt' },
    careGuide: 'wooden-boards',
    related: ['REST', 'CLOTH'],
    shots: [
      'Packshot: brush standing on its head end, front view, paper sweep.',
      'In use: scrubbing a wooden board under running water.',
      'Detail: the join between handle and replaceable head.',
    ],
    createdAt: '2026-11-20',
  }),

  // ── STUDIO ───────────────────────────────────────────────────────────────
  concept({
    code: 'WORK',
    family: 'studio',
    materials: ['linen'],
    tone: 'linen',
    swatch: LINEN,
    variant: { en: 'Washed linen, natural', tr: 'Yıkanmış keten, doğal', de: 'Gewaschenes Leinen, natur' },
    subtitle: { en: 'Linen apron', tr: 'Keten önlük', de: 'Leinenschürze' },
    functions: {
      en: ['Cooking', 'Preparation', 'Hosting'],
      tr: ['Yemek yapma', 'Hazırlık', 'Ağırlama'],
      de: ['Kochen', 'Zubereitung', 'Gastgeben'],
    },
    summary: {
      en: 'A full-length apron in washed linen with crossed straps and one deep pocket — for long days in the kitchen.',
      tr: 'Çapraz askılı ve tek derin cepli, yıkanmış keten uzun bir önlük — mutfakta geçen uzun günler için.',
      de: 'Eine lange Schürze aus gewaschenem Leinen mit gekreuzten Trägern und einer tiefen Tasche — für lange Tage in der Küche.',
    },
    story: {
      en: [
        'An apron is a working garment first. WORK is cut long, with straps that cross at the back so the weight sits on the shoulders, not the neck.',
        'One deep pocket for a cloth and a spoon; nothing else to catch on a handle.',
        'Washed linen softens with every wash and creases honestly. It is meant to look used.',
      ],
      tr: [
        'Önlük her şeyden önce bir iş giysisidir. WORK uzun kesildi; askıları arkada çaprazlanır, böylece ağırlık boyna değil omuzlara biner.',
        'Bir bez ve bir kaşık için tek derin cep; bir sapa takılacak başka hiçbir şey yok.',
        'Yıkanmış keten her yıkamada yumuşar ve dürüstçe kırışır. Kullanılmış görünmesi için yapıldı.',
      ],
      de: [
        'Eine Schürze ist zuerst ein Arbeitskleidungsstück. WORK ist lang geschnitten, mit Trägern, die sich am Rücken kreuzen, damit das Gewicht auf den Schultern liegt, nicht im Nacken.',
        'Eine tiefe Tasche für ein Tuch und einen Löffel; sonst nichts, was an einem Griff hängen bleibt.',
        'Gewaschenes Leinen wird mit jeder Wäsche weicher und knittert ehrlich. Sie soll benutzt aussehen.',
      ],
    },
    materialSpec: { en: 'Linen; composition and weight to be confirmed', tr: 'Keten; içerik ve gramaj netleşecek', de: 'Leinen; Zusammensetzung und Gewicht werden bestätigt' },
    careGuide: 'linen',
    related: ['CLOTH', 'LEVEL'],
    shots: [
      'Packshot: apron hung flat on a wall hook, front view, natural creases.',
      'In use: worn while kneading dough, flour on the linen, side light.',
      'Detail: crossed straps at the back and stitched pocket edge.',
    ],
    createdAt: '2026-11-22',
  }),
  concept({
    code: 'CLOTH',
    family: 'studio',
    materials: ['linen'],
    tone: 'linen',
    swatch: LINEN,
    variant: { en: 'Linen, set of two', tr: 'Keten, ikili set', de: 'Leinen, 2er-Set' },
    subtitle: { en: 'Kitchen cloths', tr: 'Mutfak bezleri', de: 'Küchentücher' },
    functions: {
      en: ['Drying', 'Covering bread', 'Serving'],
      tr: ['Kurulama', 'Ekmek örtme', 'Servis'],
      de: ['Abtrocknen', 'Brot abdecken', 'Servieren'],
    },
    summary: {
      en: 'Two linen cloths with a hanging loop — for drying glasses, covering rising dough and lining a bread basket.',
      tr: 'Asma halkalı iki keten bez — bardak kurulamak, mayalanan hamuru örtmek ve ekmek sepetini döşemek için.',
      de: 'Zwei Leinentücher mit Aufhängeschlaufe — zum Abtrocknen von Gläsern, Abdecken von Teig und Auslegen des Brotkorbs.',
    },
    story: {
      en: [
        'Linen has been the kitchen cloth of choice for generations, because it leaves glass clear and dries quickly itself afterwards.',
        'CLOTH is a pair: one for the sink, one for the bread. Each has a loop at the corner, so it hangs where it is needed rather than over the oven door.',
        'Plain, unprinted, and better with every year of use.',
      ],
      tr: [
        'Keten, kuşaklardır mutfak bezi olarak tercih edilir; çünkü camı pırıl pırıl kurular ve ardından kendisi de çabuk kurur.',
        'CLOTH bir çift: biri evye için, biri ekmek için. Her birinin köşesinde bir halka var; böylece fırın kapağına değil, ihtiyaç duyulan yere asılır.',
        'Yalın, baskısız ve her kullanım yılıyla daha iyi.',
      ],
      de: [
        'Leinen ist seit Generationen das Küchentuch der Wahl, weil es Glas klar trocknet und danach selbst schnell trocknet.',
        'CLOTH ist ein Paar: eines für die Spüle, eines für das Brot. Jedes hat eine Schlaufe an der Ecke, damit es dort hängt, wo es gebraucht wird — nicht über der Ofentür.',
        'Schlicht, unbedruckt und mit jedem Jahr des Gebrauchs besser.',
      ],
    },
    materialSpec: { en: 'Linen; composition and weight to be confirmed', tr: 'Keten; içerik ve gramaj netleşecek', de: 'Leinen; Zusammensetzung und Gewicht werden bestätigt' },
    careGuide: 'linen',
    related: ['WORK', 'REST'],
    shots: [
      'Packshot: two cloths folded and stacked, loops visible, paper sweep.',
      'In use: covering a bowl of rising dough on the counter.',
      'Detail: corner loop and hem stitching, macro.',
    ],
    createdAt: '2026-11-22',
  }),
];
