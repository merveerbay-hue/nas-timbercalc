/**
 * Homepage content, structured as editable CMS sections (brief §14, §36).
 * Order and visibility are data, not code.
 */
import type { Localized } from '@/i18n/config';
import type { MediaPlaceholder } from '@/lib/types';

type HomeContent = {
  hero: { headline: Localized; support: Localized; primary: Localized; secondary: Localized; caption: Localized; media: MediaPlaceholder };
  statement: { kicker: Localized; text: Localized; media: MediaPlaceholder };
  roots: { kicker: Localized; statement: Localized; body: Localized; oversized: MediaPlaceholder; supporting: MediaPlaceholder[] };
  signature: { kicker: Localized; headline: Localized; body: Localized<string[]>; hero: MediaPlaceholder; details: { media: MediaPlaceholder; caption: Localized }[] };
  materials: { kicker: Localized; headline: Localized; body: Localized; slugs: string[] };
  rituals: { kicker: Localized; headline: Localized; body: Localized };
  philosophy: { kicker: Localized; headline: Localized; body: Localized<string[]>; principles: { title: Localized; text: Localized }[]; media: MediaPlaceholder };
  journal: { kicker: Localized; headline: Localized };
  newsletter: { kicker: Localized };
};

export const home: HomeContent = {
  hero: {
    headline: {
      en: 'Objects for a more thoughtful everyday.',
      tr: 'Daha düşünülmüş bir gündelik hayat için objeler.',
      de: 'Objekte für einen bewussteren Alltag.',
    },
    support: {
      en: 'Natural materials. Intelligent design. Everyday rituals, reimagined.',
      tr: 'Doğal malzemeler. Akıllı tasarım. Yeniden düşünülmüş gündelik ritüeller.',
      de: 'Natürliche Materialien. Intelligentes Design. Alltägliche Rituale, neu gedacht.',
    },
    primary: { en: 'Explore ROOTS', tr: 'ROOTS’u keşfet', de: 'ROOTS entdecken' },
    secondary: { en: 'Our Philosophy', tr: 'Felsefemiz', de: 'Unsere Philosophie' },
    caption: { en: 'ROOTS — FOLD, in development', tr: 'ROOTS — FOLD, geliştiriliyor', de: 'ROOTS — FOLD, in Entwicklung' },
    media: {
      kind: 'placeholder',
      shotId: 'HOME-HERO',
      tone: 'walnut',
      aspect: '16/9',
      brief: 'Silent film still, 6–15 s loop: contemporary kitchen at morning, side window light across a stone counter, FOLD elevated with bread. Slow lateral camera move. Mobile crop centred on the object.',
    },
  },
  statement: {
    kicker: { en: 'A note on intention', tr: 'Niyet üzerine bir not', de: 'Eine Notiz zur Absicht' },
    text: {
      en: 'We believe the objects we live with should make life feel simpler, slower and more considered.',
      tr: 'Birlikte yaşadığımız objelerin hayatı daha sade, daha yavaş ve daha düşünülmüş hissettirmesi gerektiğine inanıyoruz.',
      de: 'Wir glauben, dass die Dinge, mit denen wir leben, das Leben einfacher, langsamer und bewusster machen sollten.',
    },
    media: { kind: 'placeholder', shotId: 'HOME-02', tone: 'oak', aspect: '3/4', brief: 'Craft detail: a hand drawing a finger along an oak edge, shallow depth of field.' },
  },
  roots: {
    kicker: { en: 'Collection 01', tr: 'Koleksiyon 01', de: 'Kollektion 01' },
    statement: {
      en: 'Rooted in nature. Refined for everyday life.',
      tr: 'Doğadan köklenen. Gündelik hayat için incelikle.',
      de: 'In der Natur verwurzelt. Für den Alltag verfeinert.',
    },
    body: {
      en: 'A first study in walnut, oak, ash, stoneware, steel and linen — and in the everyday wisdom of the Anatolian and Mediterranean table.',
      tr: 'Ceviz, meşe, dişbudak, taş seramik, çelik ve keten üzerine; Anadolu ve Akdeniz sofrasının gündelik bilgeliği üzerine ilk çalışma.',
    },
    oversized: { kind: 'placeholder', shotId: 'HOME-03A', tone: 'walnut', aspect: '4/5', brief: 'Oversized: ROOTS still life on a long table, walnut and stoneware, deep shadow pool.' },
    supporting: [
      { kind: 'placeholder', shotId: 'HOME-03B', tone: 'stone', aspect: '1/1', brief: 'Matte stoneware against limewash, top-down.' },
      { kind: 'placeholder', shotId: 'HOME-03C', tone: 'linen', aspect: '3/4', brief: 'Folded linen, natural creases, window light.' },
    ],
  },
  signature: {
    kicker: { en: 'The signature object', tr: 'İmza obje', de: 'Das Signaturobjekt' },
    headline: { en: 'One object. More possibilities.', tr: 'Tek obje. Daha fazla olasılık.', de: 'Ein Objekt. Mehr Möglichkeiten.' },
    body: {
      en: [
        'Flat, it is a solid walnut preparation surface. Lifted on its two folding supports, it becomes an elevated place to serve — bread at the centre of the table, a board that brings everyone in.',
        'ROOTS — FOLD is in development. Dimensions and mechanism are provisional until the prototype is approved.',
      ],
      tr: [
        'Düzken masif ceviz bir hazırlık yüzeyidir. İki katlanır ayağı üzerinde yükseldiğinde servis için yükseltilmiş bir yere dönüşür — masanın ortasında ekmek, herkesi bir araya getiren bir tahta.',
        'ROOTS — FOLD geliştirme aşamasındadır. Ölçüler ve mekanizma prototip onaylanana kadar geçicidir.',
      ],
    },
    hero: { kind: 'placeholder', shotId: 'HOME-04A', tone: 'espresso', aspect: '21/9', brief: 'Full-width: FOLD side profile on a dark oak floor, single window, long shadow. Real prototype only.' },
    details: [
      { media: { kind: 'placeholder', shotId: 'HOME-04B', tone: 'walnut', aspect: '3/4', brief: 'Walnut grain macro at the softened edge.' }, caption: { en: 'Solid walnut, softened outline', tr: 'Masif ceviz, yumuşatılmış hat' } },
      { media: { kind: 'placeholder', shotId: 'HOME-04C', tone: 'oak', aspect: '3/4', brief: 'Engraved monogram on underside — real engraving.' }, caption: { en: 'Engraved C&G monogram', tr: 'Kazınmış C&G monogram' } },
      { media: { kind: 'placeholder', shotId: 'HOME-04D', tone: 'stone', aspect: '3/4', brief: 'Folded thickness, edge-on.' }, caption: { en: 'Compact folded profile', tr: 'Kompakt katlı profil' } },
    ],
  },
  materials: {
    kicker: { en: 'Material library', tr: 'Malzeme kütüphanesi', de: 'Materialbibliothek' },
    headline: { en: 'Nature, in every detail.', tr: 'Her ayrıntıda doğa.', de: 'Natur in jedem Detail.' },
    body: {
      en: 'Chosen for how they feel in the hand and how they age with use.',
      tr: 'Elde nasıl hissettirdikleri ve kullanımla nasıl yaşlandıkları için seçildi.',
    },
    slugs: ['walnut', 'oak', 'linen', 'stoneware', 'steel'],
  },
  rituals: {
    kicker: { en: 'Everyday rituals', tr: 'Gündelik ritüeller', de: 'Alltagsrituale' },
    headline: { en: 'Made for the moments in between.', tr: 'Aradaki anlar için.', de: 'Für die Momente dazwischen.' },
    body: {
      en: 'Breakfast for one. Vegetables from the market. Bread passed around a crowded table.',
      tr: 'Tek kişilik kahvaltı. Pazardan sebzeler. Kalabalık bir masada elden ele dolaşan ekmek.',
    },
  },
  philosophy: {
    kicker: { en: 'Design philosophy', tr: 'Tasarım felsefesi', de: 'Designphilosophie' },
    headline: { en: 'The intelligence of nature.', tr: 'Doğanın zekâsı.', de: 'Die Intelligenz der Natur.' },
    body: {
      en: [
        'The crow is one of nature’s quiet inventors: curious, resourceful, always finding a better way to use what is already there.',
        'Grain is the opposite and the complement — patient, unrepeatable, honest about where it came from. Our work sits between the two.',
      ],
      tr: [
        'Karga doğanın sessiz mucitlerinden biridir: meraklı, becerikli, zaten var olanı kullanmanın her zaman daha iyi bir yolunu bulan.',
        'Damar ise onun karşıtı ve tamamlayıcısı — sabırlı, tekrarlanamaz, nereden geldiği konusunda dürüst. İşimiz bu ikisinin arasında duruyor.',
      ],
    },
    principles: [
      { title: { en: 'Considered form', tr: 'Düşünülmüş biçim' }, text: { en: 'Nothing added that the object does not need.', tr: 'Objenin ihtiyaç duymadığı hiçbir şey eklenmez.' } },
      { title: { en: 'Honest materials', tr: 'Dürüst malzemeler' }, text: { en: 'Wood that looks like wood. Stone that feels like stone.', tr: 'Ahşap gibi görünen ahşap. Taş gibi hissettiren taş.' } },
      { title: { en: 'Intelligent function', tr: 'Akıllı işlev' }, text: { en: 'One object, used in more than one way.', tr: 'Birden fazla şekilde kullanılan tek bir obje.' } },
      { title: { en: 'Everyday relevance', tr: 'Gündelik anlam' }, text: { en: 'Made to be reached for, not kept for best.', tr: 'Özel günler için saklanmak değil, her gün uzanılmak için.' } },
    ],
    media: { kind: 'placeholder', shotId: 'HOME-07', tone: 'olive', aspect: '2/3', brief: 'Architectural interior: limewashed wall, single branch shadow, worn wooden stool. No props beyond what is there.' },
  },
  journal: {
    kicker: { en: 'The Journal', tr: 'Journal', de: 'Das Journal' },
    headline: { en: 'Notes from the studio', tr: 'Stüdyodan notlar', de: 'Notizen aus dem Studio' },
  },
  newsletter: { kicker: { en: 'Correspondence', tr: 'Yazışma', de: 'Korrespondenz' } },
};
