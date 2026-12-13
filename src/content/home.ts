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
  /** Hairline-grid scene: one object, three moments (scroll-driven). */
  scenes: { kicker: Localized; headline: Localized; card: Localized; text: Localized; media: MediaPlaceholder }[];
  /** Stacked cards over the signature film. */
  steps: { step: Localized; title: Localized; meta: Localized; body: Localized; visual: 'folded' | 'elevated' | MediaPlaceholder }[];
  faq: { kicker: Localized; headline: Localized; media: MediaPlaceholder; items: { q: Localized; a: Localized; link?: { href: string; label: Localized } }[] };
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
  scenes: [
    {
      kicker: { en: 'Folded', tr: 'Katlı', de: 'Gefaltet' },
      headline: { en: 'Prepare on it', tr: 'Üzerinde hazırla', de: 'Darauf vorbereiten' },
      card: { en: 'Flat on the counter', tr: 'Tezgâhta düz', de: 'Flach auf der Arbeitsplatte' },
      text: { en: 'A solid walnut board for bread, herbs and vegetables.', tr: 'Ekmek, yeşillik ve sebze için masif ceviz bir tahta.', de: 'Ein Brett aus massivem Nussbaum für Brot, Kräuter und Gemüse.' },
      media: { kind: 'placeholder', shotId: 'FOLD-CFG-F', tone: 'walnut', aspect: '4/5', brief: 'Folded: flat on the counter as a preparation board. Real prototype.' },
    },
    {
      kicker: { en: 'Elevated', tr: 'Yükseltilmiş', de: 'Erhöht' },
      headline: { en: 'Lift it to serve', tr: 'Servis için yükselt', de: 'Zum Servieren anheben' },
      card: { en: 'On its supports', tr: 'Ayakları üzerinde', de: 'Auf seinen Stützen' },
      text: { en: 'The same surface, raised to the centre of the table.', tr: 'Aynı yüzey, masanın ortasına yükseltilmiş.', de: 'Dieselbe Fläche, erhoben in die Mitte des Tisches.' },
      media: { kind: 'placeholder', shotId: 'FOLD-CFG-E', tone: 'oak', aspect: '4/5', brief: 'Elevated: on its supports at the centre of a set table. Real prototype.' },
    },
    {
      kicker: { en: 'Shared', tr: 'Paylaşılan', de: 'Geteilt' },
      headline: { en: 'Gather around it', tr: 'Etrafında buluş', de: 'Darum versammeln' },
      card: { en: 'Within everyone’s reach', tr: 'Herkesin uzanabileceği yerde', de: 'In aller Reichweite' },
      text: { en: 'Bread in the middle, hands from every side.', tr: 'Ortada ekmek, her yandan uzanan eller.', de: 'Brot in der Mitte, Hände von allen Seiten.' },
      media: { kind: 'placeholder', shotId: 'FOLD-10', tone: 'linen', aspect: '4/5', brief: 'In use: bread being served on the elevated surface at a shared table, hands entering frame.' },
    },
  ],
  steps: [
    {
      step: { en: 'Step 01', tr: 'Adım 01', de: 'Schritt 01' },
      title: { en: 'Prepare', tr: 'Hazırla', de: 'Vorbereiten' },
      meta: { en: 'Solid walnut · 35 mm top', tr: 'Masif ceviz · 35 mm tabla', de: 'Massiver Nussbaum · 35 mm Platte' },
      body: {
        en: 'Folded flat, FOLD is a broad walnut board that lives on the counter: bread, vegetables, herbs.',
        tr: 'Katlıyken FOLD, tezgâhta yaşayan geniş bir ceviz tahtadır: ekmek, sebze, yeşillik.',
        de: 'Flach gefaltet ist FOLD ein breites Nussbaumbrett, das auf der Arbeitsplatte lebt: Brot, Gemüse, Kräuter.',
      },
      visual: 'folded',
    },
    {
      step: { en: 'Step 02', tr: 'Adım 02', de: 'Schritt 02' },
      title: { en: 'Serve', tr: 'Servis et', de: 'Servieren' },
      meta: { en: '≈ 155 mm elevated · target', tr: '≈ 155 mm yükseklik · hedef', de: '≈ 155 mm erhöht · Zielwert' },
      body: {
        en: 'Two folding supports lift the same surface into a serving piece at the centre of the table.',
        tr: 'İki katlanır ayak, aynı yüzeyi masanın ortasında bir servis objesine dönüştürür.',
        de: 'Zwei klappbare Stützen heben dieselbe Fläche zu einem Servierstück in der Tischmitte.',
      },
      visual: 'elevated',
    },
    {
      step: { en: 'Step 03', tr: 'Adım 03', de: 'Schritt 03' },
      title: { en: 'Fold away', tr: 'Katla, kaldır', de: 'Wegklappen' },
      meta: { en: '≈ 45 mm folded · target', tr: '≈ 45 mm katlı · hedef', de: '≈ 45 mm gefaltet · Zielwert' },
      body: {
        en: 'Folded again, it slides onto a shelf — the way the floor table once leaned against the wall.',
        tr: 'Yeniden katlandığında bir rafa kayar — tıpkı yer sofrasının bir zamanlar duvara yaslanması gibi.',
        de: 'Wieder gefaltet, gleitet es ins Regal — so wie der Bodentisch einst an der Wand lehnte.',
      },
      visual: { kind: 'placeholder', shotId: 'FOLD-04', tone: 'espresso', aspect: '4/5', brief: 'Side profile, folded configuration, showing closed thickness against a neutral wall.' },
    },
  ],
  faq: {
    kicker: { en: 'Questions', tr: 'Sorular', de: 'Fragen' },
    headline: { en: 'Questions, answered', tr: 'Sorular, yanıtlar', de: 'Fragen, beantwortet' },
    media: { kind: 'placeholder', shotId: 'HOME-FAQ', tone: 'oak', aspect: '3/4', brief: 'Late-afternoon shadow of a hand and a folding table on a limewashed wall. Real light, no props.' },
    items: [
      {
        q: { en: 'When can I buy?', tr: 'Ne zaman satın alabilirim?', de: 'Wann kann ich kaufen?' },
        a: {
          en: 'Not yet. Our first objects are in design and prototyping. Join the waiting list and we will write when the first pieces are ready.',
          tr: 'Henüz değil. İlk objelerimiz tasarım ve prototip aşamasında. Bekleme listesine katılın; ilk parçalar hazır olduğunda size yazalım.',
          de: 'Noch nicht. Unsere ersten Objekte sind in Gestaltung und Prototyping. Tragen Sie sich in die Warteliste ein — wir schreiben, sobald die ersten Stücke bereit sind.',
        },
      },
      {
        q: { en: 'Where will you deliver?', tr: 'Nerelere gönderim yapacaksınız?', de: 'Wohin liefern Sie?' },
        a: {
          en: 'Delivery countries, costs and times will be published before launch. We do not ship yet.',
          tr: 'Gönderim yapılacak ülkeler, ücretler ve süreler lansmandan önce yayımlanacak. Şu anda gönderim yapmıyoruz.',
          de: 'Lieferländer, Kosten und Zeiten veröffentlichen wir vor dem Start. Derzeit versenden wir noch nicht.',
        },
      },
      {
        q: { en: 'What are the objects made of?', tr: 'Objeler neyden yapılıyor?', de: 'Woraus sind die Objekte?' },
        a: {
          en: 'Solid walnut, oak and ash, matte stoneware, brushed stainless steel and linen. Each product page lists its materials; specifications are confirmed after prototyping.',
          tr: 'Masif ceviz, meşe ve dişbudak, mat taş seramik, fırçalanmış paslanmaz çelik ve keten. Her ürün sayfası malzemelerini listeler; teknik özellikler prototipten sonra netleşir.',
          de: 'Massiver Nussbaum, Eiche und Esche, mattes Steinzeug, gebürsteter Edelstahl und Leinen. Jede Produktseite nennt ihre Materialien; Spezifikationen werden nach dem Prototyping bestätigt.',
        },
        link: { href: '/materials', label: { en: 'Explore materials', tr: 'Malzemeleri keşfet', de: 'Materialien entdecken' } },
      },
      {
        q: { en: 'How do I look after natural materials?', tr: 'Doğal malzemelere nasıl bakarım?', de: 'Wie pflege ich natürliche Materialien?' },
        a: {
          en: 'Gently, and not very often. Our care guides explain each material, step by step.',
          tr: 'Nazikçe ve çok sık değil. Bakım rehberlerimiz her malzemeyi adım adım anlatır.',
          de: 'Sanft und nicht allzu oft. Unsere Pflegeanleitungen erklären jedes Material Schritt für Schritt.',
        },
        link: { href: '/care', label: { en: 'Read the care guides', tr: 'Bakım rehberlerini oku', de: 'Pflegeanleitungen lesen' } },
      },
      {
        q: { en: 'Do you work with hotels and restaurants?', tr: 'Otel ve restoranlarla çalışıyor musunuz?', de: 'Arbeiten Sie mit Hotels und Restaurants?' },
        a: {
          en: 'We are building a trade programme for hospitality, interior and retail partners. You can introduce your project through the trade page.',
          tr: 'Konaklama, iç mimarlık ve perakende iş ortakları için bir profesyonel program hazırlıyoruz. Projenizi profesyonel sayfası üzerinden iletebilirsiniz.',
          de: 'Wir bauen ein Trade-Programm für Hotellerie, Innenarchitektur und Handel auf. Stellen Sie Ihr Projekt über die Trade-Seite vor.',
        },
        link: { href: '/trade', label: { en: 'Trade', tr: 'Profesyonel', de: 'Trade' } },
      },
    ],
  },
};
