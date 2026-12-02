/**
 * Mock editorial CMS content: materials, rituals, journal, care, policies.
 * Material sourcing and certifications are deliberately absent until verified.
 */
import type { CareGuide, JournalArticle, Material, PolicyDocument, Ritual } from '@/lib/types';

export const materials: Material[] = [
  {
    slug: 'walnut',
    tone: 'walnut',
    publish: 'published',
    name: { en: 'Walnut', tr: 'Ceviz', de: 'Nussbaum' },
    kicker: { en: 'Deep, quiet, changing', tr: 'Derin, sakin, değişen' },
    characteristics: {
      en: ['Dense, fine-textured hardwood', 'Rich chocolate to grey-brown heartwood', 'Pale sapwood that may appear at edges'],
      tr: ['Yoğun, ince dokulu sert ağaç', 'Çikolata tonundan gri-kahveye uzanan öz odun', 'Kenarlarda görülebilen açık renkli diri odun'],
    },
    appearance: {
      en: 'Walnut carries a straight to gently wavy grain with a natural lustre. Under oil it deepens; in daylight it slowly warms towards honey.',
      tr: 'Ceviz düz ya da hafif dalgalı bir damara ve doğal bir parlaklığa sahiptir. Yağla koyulaşır; gün ışığında yavaşça bal tonuna ısınır.',
    },
    variation: {
      en: 'No two boards share the same figure. Colour, streaks and small mineral marks are part of the material, not defects.',
      tr: 'Hiçbir iki tahta aynı desene sahip değildir. Renk, çizgiler ve küçük mineral izleri malzemenin parçasıdır, kusur değildir.',
    },
    maintenance: {
      en: 'Product-specific care is confirmed with each finished object. See the care guide linked from the product.',
      tr: 'Ürüne özel bakım, her bitmiş obje ile birlikte onaylanır. Ürün sayfasındaki bakım rehberine bakın.',
    },
  },
  {
    slug: 'oak',
    tone: 'oak',
    publish: 'published',
    name: { en: 'Oak', tr: 'Meşe', de: 'Eiche' },
    kicker: { en: 'Open grain, honest strength', tr: 'Açık damar, dürüst sağlamlık' },
    characteristics: {
      en: ['Strong, open-grained hardwood', 'Light straw to warm tan colour', 'Distinct ray figure when quarter-sawn'],
      tr: ['Güçlü, açık damarlı sert ağaç', 'Açık saman renginden sıcak tene', 'Radyal kesimde belirgin öz ışınları'],
    },
    appearance: {
      en: 'Oak has a pronounced, legible grain — the kind of surface that rewards the hand as much as the eye.',
      tr: 'Meşenin belirgin, okunabilir bir damarı vardır — göz kadar eli de ödüllendiren bir yüzey.',
    },
    variation: {
      en: 'Tone shifts between boards and within a single piece. Ray flecks catch light differently through the day.',
      tr: 'Ton, tahtalar arasında ve tek bir parça içinde değişir. Öz ışınları gün boyunca ışığı farklı yakalar.',
    },
    maintenance: { en: 'Confirmed per product. See the linked care guide.', tr: 'Ürüne göre onaylanır. Bağlı bakım rehberine bakın.' },
  },
  {
    slug: 'ash',
    tone: 'ash',
    publish: 'published',
    name: { en: 'Ash', tr: 'Dişbudak', de: 'Esche' },
    kicker: { en: 'Pale, supple, bright', tr: 'Açık, esnek, aydınlık' },
    characteristics: {
      en: ['Light, elastic hardwood', 'Creamy to pale-beige tone', 'Bold, straight grain'],
      tr: ['Hafif, esnek sert ağaç', 'Krem ile açık bej arası ton', 'Belirgin, düz damar'],
    },
    appearance: { en: 'Ash brings brightness to a room: a clean, open surface with energetic grain lines.', tr: 'Dişbudak odaya aydınlık getirir: canlı damar çizgileriyle temiz, açık bir yüzey.' },
    variation: { en: 'Occasional darker heartwood streaks appear naturally.', tr: 'Zaman zaman daha koyu öz odun çizgileri doğal olarak görülür.' },
    maintenance: { en: 'Confirmed per product.', tr: 'Ürüne göre onaylanır.' },
  },
  {
    slug: 'stoneware',
    tone: 'stone',
    publish: 'published',
    name: { en: 'Matte stoneware', tr: 'Mat taş seramik', de: 'Mattes Steinzeug' },
    kicker: { en: 'Fired earth, soft to the touch', tr: 'Pişmiş toprak, dokunuşa yumuşak' },
    characteristics: {
      en: ['High-fired ceramic body', 'Matte, tactile surface', 'Subtle speckle from the clay'],
      tr: ['Yüksek ısıda pişirilmiş seramik gövde', 'Mat, dokunsal yüzey', 'Kilden gelen hafif benekler'],
    },
    appearance: { en: 'A quiet, mineral surface that absorbs light rather than reflecting it.', tr: 'Işığı yansıtmak yerine emen sakin, mineral bir yüzey.' },
    variation: { en: 'Glaze and speckle vary slightly from piece to piece.', tr: 'Sır ve benekler parçadan parçaya hafifçe değişir.' },
    maintenance: { en: 'Dishwasher and microwave suitability will be stated per product once tested.', tr: 'Bulaşık makinesi ve mikrodalga uygunluğu test edildikten sonra ürüne göre belirtilecek.' },
  },
  {
    slug: 'steel',
    tone: 'steel',
    publish: 'published',
    name: { en: 'Brushed stainless steel', tr: 'Fırçalanmış paslanmaz çelik', de: 'Gebürsteter Edelstahl' },
    kicker: { en: 'Precise, cool, enduring', tr: 'Hassas, serin, kalıcı' },
    characteristics: {
      en: ['Directional brushed finish', 'Soft satin reflection', 'Grade to be specified per product'],
      tr: ['Yönlü fırçalanmış yüzey', 'Yumuşak saten yansıma', 'Kalite sınıfı ürüne göre belirtilecek'],
    },
    appearance: { en: 'Brushing turns a mirror into a texture: light runs along the grain of the metal.', tr: 'Fırçalama aynayı dokuya dönüştürür: ışık metalin damarı boyunca akar.' },
    variation: { en: 'Fine marks from use blend into the brushed finish over time.', tr: 'Kullanımdan gelen ince izler zamanla fırçalanmış yüzeye karışır.' },
    maintenance: { en: 'Confirmed per product.', tr: 'Ürüne göre onaylanır.' },
  },
  {
    slug: 'linen',
    tone: 'linen',
    publish: 'published',
    name: { en: 'Linen', tr: 'Keten', de: 'Leinen' },
    kicker: { en: 'Crisp at first, softer with every wash', tr: 'Önce dik, her yıkamada daha yumuşak' },
    characteristics: {
      en: ['Woven from flax fibre', 'Visible slub and texture', 'Naturally crisp hand'],
      tr: ['Keten lifinden dokuma', 'Görünür düğüm ve doku', 'Doğal olarak dik tutum'],
    },
    appearance: { en: 'An irregular, living weave with a matte, dry touch.', tr: 'Mat ve kuru dokunuşlu, düzensiz ve canlı bir dokuma.' },
    variation: { en: 'Slubs and small tonal shifts are characteristic of the fibre.', tr: 'Düğümler ve küçük ton farkları lifin karakteridir.' },
    maintenance: { en: 'Washing instructions are confirmed with each textile.', tr: 'Yıkama talimatları her tekstil ile onaylanır.' },
  },
];

export const rituals: Ritual[] = [
  {
    slug: 'morning-table',
    publish: 'published',
    title: { en: 'The Morning Table', tr: 'Sabah Sofrası' },
    moment: { en: '07:10', tr: '07:10' },
    description: {
      en: 'Bread still warm, a single cup, the first light across the counter.',
      tr: 'Henüz sıcak ekmek, tek bir fincan, tezgâhın üzerine düşen ilk ışık.',
    },
    media: { kind: 'placeholder', shotId: 'RIT-01', tone: 'linen', aspect: '4/5', brief: 'Quiet breakfast for one: bread, butter, stoneware cup on a walnut board. Early cool light.' },
    hotspots: [],
  },
  {
    slug: 'quiet-kitchen',
    publish: 'published',
    title: { en: 'The Quiet Kitchen', tr: 'Sessiz Mutfak' },
    moment: { en: '11:40' },
    description: {
      en: 'Seasonal vegetables, a sharp knife, nowhere else to be.',
      tr: 'Mevsim sebzeleri, keskin bir bıçak, başka hiçbir yere yetişmek yok.',
    },
    media: { kind: 'placeholder', shotId: 'RIT-02', tone: 'oak', aspect: '3/4', brief: 'Hands cutting seasonal vegetables on an oak surface. Real produce, unstyled offcuts.' },
    hotspots: [],
  },
  {
    slug: 'coffee-ritual',
    publish: 'published',
    title: { en: 'The Coffee Ritual', tr: 'Kahve Ritüeli' },
    moment: { en: '15:00' },
    description: {
      en: 'The pause that makes the afternoon possible.',
      tr: 'Öğleden sonrayı mümkün kılan mola.',
    },
    media: { kind: 'placeholder', shotId: 'RIT-03', tone: 'clay', aspect: '1/1', brief: 'Coffee being poured, steam visible, stoneware and brushed steel, side light.' },
    hotspots: [],
  },
  {
    slug: 'sunday-gathering',
    publish: 'published',
    title: { en: 'The Sunday Gathering', tr: 'Pazar Buluşması' },
    moment: { en: '13:30' },
    description: {
      en: 'More chairs than planned. Bread passed hand to hand.',
      tr: 'Planlanandan fazla sandalye. Elden ele dolaşan ekmek.',
    },
    media: { kind: 'placeholder', shotId: 'RIT-04', tone: 'walnut', aspect: '16/9', brief: 'Shared table, several people partially in frame, FOLD elevated at the centre with bread.' },
    hotspots: [],
  },
  {
    slug: 'everyday-preparation',
    publish: 'published',
    title: { en: 'The Everyday Preparation', tr: 'Gündelik Hazırlık' },
    moment: { en: '19:15' },
    description: {
      en: 'Dinner beginning, one board at a time.',
      tr: 'Akşam yemeği başlıyor, her seferinde bir tahta.',
    },
    media: { kind: 'placeholder', shotId: 'RIT-05', tone: 'espresso', aspect: '4/5', brief: 'Evening kitchen, warm practical light, preparation in progress, FOLD folded flat as a board.' },
    hotspots: [],
  },
];

const article = (
  slug: string,
  category: JournalArticle['category'],
  tone: JournalArticle['hero']['tone'],
  minutes: number,
  title: JournalArticle['title'],
  dek: JournalArticle['dek'],
  body: JournalArticle['body'],
  related: string[],
  productRefs: string[] = [],
): JournalArticle => ({
  slug,
  category,
  readingMinutes: minutes,
  title,
  dek,
  body,
  related,
  productRefs,
  publish: 'published',
  hero: { kind: 'placeholder', shotId: `JRN-${slug.toUpperCase().slice(0, 12)}`, tone, aspect: '3/2', brief: `Journal hero for “${title.en}”.` },
});

export const journal: JournalArticle[] = [
  article(
    'reimagining-the-anatolian-table',
    'design',
    'walnut',
    6,
    { en: 'Reimagining the traditional Anatolian table', tr: 'Geleneksel Anadolu sofrasını yeniden düşünmek' },
    {
      en: 'What a folding floor table teaches about space, hospitality and the intelligence of simple things.',
      tr: 'Katlanır bir yer sofrasının alan, misafirperverlik ve basit şeylerin zekâsı üzerine öğrettikleri.',
    },
    {
      en: [
        { type: 'p', text: 'Some objects are designed. Others are refined over generations by the people who use them. The folding floor table belongs to the second kind.' },
        { type: 'p', text: 'It appears when it is needed and disappears when it is not. It turns a room into a dining room, a kitchen into a bakery, a quiet afternoon into a gathering.' },
        { type: 'quote', text: 'The most intelligent objects are the ones that ask the least of the room around them.' },
        { type: 'h2', text: 'Function before form' },
        { type: 'p', text: 'We did not set out to reproduce the table. We set out to understand why it works — and to carry that reasoning into an object for contemporary kitchens.' },
        { type: 'image', media: { kind: 'placeholder', shotId: 'JRN-ANA-02', tone: 'stone', aspect: '16/9', brief: 'Sketchbook and early wooden study on a workbench.' }, caption: 'Early studies. Concept imagery.' },
        { type: 'p', text: 'The result, still in development, is ROOTS — FOLD: a surface for preparation that rises to become a place to serve.' },
      ],
      tr: [
        { type: 'p', text: 'Bazı objeler tasarlanır. Diğerleri ise onları kullanan insanlar tarafından kuşaklar boyunca incelikle geliştirilir. Katlanır yer sofrası ikinci türe aittir.' },
        { type: 'p', text: 'İhtiyaç olduğunda ortaya çıkar, olmadığında kaybolur. Bir odayı yemek odasına, bir mutfağı fırına, sakin bir öğleden sonrayı buluşmaya dönüştürür.' },
        { type: 'quote', text: 'En akıllı objeler, etrafındaki odadan en az şeyi isteyenlerdir.' },
        { type: 'h2', text: 'Biçimden önce işlev' },
        { type: 'p', text: 'Sofrayı yeniden üretmeye değil, neden işe yaradığını anlamaya ve bu mantığı çağdaş mutfaklar için bir objeye taşımaya çalıştık.' },
        { type: 'p', text: 'Sonuç, hâlâ geliştirilmekte olan ROOTS — FOLD: servis yeri olmak üzere yükselen bir hazırlık yüzeyi.' },
      ],
    },
    ['understanding-walnut-and-oak', 'the-art-of-gathering'],
    ['cg-rt-fold'],
  ),
  article(
    'the-beauty-of-wood-grain',
    'materials',
    'oak',
    4,
    { en: 'The beauty of natural wood grain', tr: 'Doğal ahşap damarının güzelliği' },
    { en: 'Why no two surfaces are the same — and why that matters.', tr: 'Neden hiçbir iki yüzey aynı değildir — ve bu neden önemlidir.' },
    {
      en: [
        { type: 'p', text: 'Grain is a record. Every line on a wooden surface marks a season of growth, a dry summer, a change of light in the forest.' },
        { type: 'quote', text: 'A surface that tells you where it came from is never just a surface.' },
        { type: 'p', text: 'We choose and orient each piece with that record in mind, so the figure of the wood becomes part of the object’s character.' },
      ],
    },
    ['understanding-walnut-and-oak'],
  ),
  article(
    'a-more-considered-kitchen',
    'design',
    'stone',
    5,
    { en: 'A more considered kitchen', tr: 'Daha düşünülmüş bir mutfak' },
    { en: 'Fewer objects, chosen better, used every day.', tr: 'Daha az obje, daha iyi seçilmiş, her gün kullanılan.' },
    {
      en: [
        { type: 'p', text: 'A considered kitchen is not an empty one. It is a room where each object has earned its place through use.' },
        { type: 'p', text: 'Start with the surfaces you reach for most. Ask what they could do if they were designed a little more intelligently.' },
      ],
    },
    ['objects-that-adapt'],
  ),
  article(
    'objects-that-adapt',
    'design',
    'linen',
    4,
    { en: 'Objects that adapt to everyday life', tr: 'Gündelik hayata uyum sağlayan objeler' },
    { en: 'On flexibility as a design principle.', tr: 'Bir tasarım ilkesi olarak esneklik üzerine.' },
    { en: [{ type: 'p', text: 'Homes change shape through the day. The objects in them should be able to follow.' }] },
    ['a-more-considered-kitchen'],
  ),
  article(
    'understanding-walnut-and-oak',
    'materials',
    'walnut',
    7,
    { en: 'Understanding walnut and oak', tr: 'Ceviz ve meşeyi anlamak' },
    { en: 'Two woods, two temperaments.', tr: 'İki ağaç, iki mizaç.' },
    {
      en: [
        { type: 'p', text: 'Walnut is quiet and deep. Oak is open and direct. Both are hardwoods; both age beautifully; they ask for slightly different care.' },
        { type: 'h2', text: 'Walnut' },
        { type: 'p', text: 'Fine-textured, dense, with heartwood that runs from chocolate to grey-brown.' },
        { type: 'h2', text: 'Oak' },
        { type: 'p', text: 'Open-grained and strong, with a straw-to-tan tone and characteristic ray figure.' },
      ],
    },
    ['the-beauty-of-wood-grain'],
  ),
  article(
    'the-art-of-gathering',
    'rituals',
    'clay',
    5,
    { en: 'The art of gathering', tr: 'Bir araya gelme sanatı' },
    { en: 'Notes on long tables and shared bread.', tr: 'Uzun masalar ve paylaşılan ekmek üzerine notlar.' },
    { en: [{ type: 'p', text: 'The best gatherings are rarely planned to the minute. They need room, bread and a surface everyone can reach.' }] },
    ['reimagining-the-anatolian-table'],
  ),
  article(
    'caring-for-wooden-kitchen-objects',
    'care',
    'ash',
    3,
    { en: 'Caring for wooden kitchen objects', tr: 'Ahşap mutfak objelerinin bakımı' },
    { en: 'A short introduction. Always follow the guide for your specific product.', tr: 'Kısa bir giriş. Her zaman ürününüze özel rehberi izleyin.' },
    {
      en: [
        { type: 'p', text: 'Wood responds to how it is used and kept. Care is less a chore than a habit.' },
        { type: 'p', text: 'Because finishes differ, the steps for each CROW & GRAIN object are published with that object once they have been tested and approved.' },
      ],
    },
    ['understanding-walnut-and-oak'],
  ),
];

export const careGuides: CareGuide[] = [
  {
    slug: 'wooden-boards',
    publish: 'published',
    approved: false,
    title: { en: 'Caring for wooden preparation boards', tr: 'Ahşap hazırlık tahtalarının bakımı' },
    appliesTo: { en: 'GRAIN and FEAST wooden surfaces, including ROOTS — FOLD', tr: 'ROOTS — FOLD dahil GRAIN ve FEAST ahşap yüzeyler' },
    steps: { en: [] },
    avoid: { en: [] },
  },
  {
    slug: 'stoneware',
    publish: 'published',
    approved: false,
    title: { en: 'Cleaning stoneware', tr: 'Taş seramiğin temizliği' },
    appliesTo: { en: 'RITUAL and FORAGE ceramics', tr: 'RITUAL ve FORAGE seramikleri' },
    steps: { en: [] },
    avoid: { en: [] },
  },
  {
    slug: 'stainless-steel',
    publish: 'published',
    approved: false,
    title: { en: 'Caring for stainless steel', tr: 'Paslanmaz çeliğin bakımı' },
    appliesTo: { en: 'PURE and brushed-steel components', tr: 'PURE ve fırçalanmış çelik parçalar' },
    steps: { en: [] },
    avoid: { en: [] },
  },
  {
    slug: 'linen',
    publish: 'published',
    approved: false,
    title: { en: 'Washing linen', tr: 'Ketenin yıkanması' },
    appliesTo: { en: 'STUDIO textiles', tr: 'STUDIO tekstilleri' },
    steps: { en: [] },
    avoid: { en: [] },
  },
  {
    slug: 'folding-mechanisms',
    publish: 'published',
    approved: false,
    title: { en: 'Caring for folding mechanisms', tr: 'Katlanır mekanizmaların bakımı' },
    appliesTo: { en: 'ROOTS — FOLD supports and pivot', tr: 'ROOTS — FOLD ayakları ve pivotu' },
    steps: { en: [] },
    avoid: { en: [] },
  },
];

const legalPlaceholder = (en: string, tr: string) => ({
  en: [en, 'This page is a placeholder awaiting legal review. It is not a legal document and creates no obligations.'],
  tr: [tr, 'Bu sayfa hukuki inceleme bekleyen bir yer tutucudur. Hukuki bir belge değildir ve herhangi bir yükümlülük doğurmaz.'],
});

export const policies: PolicyDocument[] = [
  { slug: 'shipping-returns', kind: 'shipping', legalReviewed: false, title: { en: 'Shipping & returns', tr: 'Kargo ve iade', de: 'Versand & Rückgabe' }, body: legalPlaceholder('Shipping zones, delivery estimates, duties and return conditions will be published per market before launch. We do not currently ship.', 'Kargo bölgeleri, teslimat süreleri, gümrük ve iade koşulları lansmandan önce pazar bazında yayımlanacaktır. Şu anda gönderim yapmıyoruz.') },
  { slug: 'privacy', kind: 'privacy', legalReviewed: false, title: { en: 'Privacy policy', tr: 'Gizlilik politikası', de: 'Datenschutz' }, body: legalPlaceholder('How we collect, use and protect personal data will be described here after legal review.', 'Kişisel verileri nasıl topladığımız, kullandığımız ve koruduğumuz hukuki incelemeden sonra burada açıklanacaktır.') },
  { slug: 'terms', kind: 'terms', legalReviewed: false, title: { en: 'Terms & conditions', tr: 'Kullanım koşulları', de: 'AGB' }, body: legalPlaceholder('Terms of sale and use will be published after legal review.', 'Satış ve kullanım koşulları hukuki incelemeden sonra yayımlanacaktır.') },
  { slug: 'cookies', kind: 'cookies', legalReviewed: false, title: { en: 'Cookies', tr: 'Çerezler', de: 'Cookies' }, body: legalPlaceholder('This preview sets only strictly necessary storage (bag, wishlist, language). No analytics or advertising cookies are active.', 'Bu önizleme yalnızca zorunlu depolama kullanır (sepet, favoriler, dil). Analiz veya reklam çerezi etkin değildir.') },
];
