/**
 * CROW & GRAIN data model (brief §37). These are the frontend-facing shapes;
 * CMS and commerce adapters map their own schemas onto them.
 */
import type { Locale, Localized } from '@/i18n/config';

export type PublishState = 'draft' | 'preview' | 'published';

export type ProductLifecycle =
  | 'concept'
  | 'prototype'
  | 'sample-approved'
  | 'production'
  | 'coming-soon'
  | 'available'
  | 'archived';

export type FamilyKey = 'grain' | 'nest' | 'forage' | 'feast' | 'ritual' | 'pure' | 'studio';

export type CurrencyCode = 'EUR' | 'GBP' | 'USD' | 'TRY';

export type Money = { amount: number; currency: CurrencyCode };

/** Visual brief used until approved photography exists. */
export type MediaPlaceholder = {
  kind: 'placeholder';
  shotId: string;
  brief: string;
  tone: 'walnut' | 'oak' | 'ash' | 'linen' | 'stone' | 'steel' | 'espresso' | 'olive' | 'clay' | 'paper';
  aspect: '16/9' | '21/9' | '4/5' | '3/4' | '1/1' | '3/2' | '2/3';
};

export type MediaImage = {
  kind: 'image';
  src: string;
  alt: Localized;
  width: number;
  height: number;
  approved: boolean;
};

export type MediaVideo = {
  kind: 'video';
  src: string;
  poster: string;
  alt: Localized;
  approved: boolean;
};

export type Media = MediaPlaceholder | MediaImage | MediaVideo;

export type ProductMedia = { role: 'primary' | 'secondary' | 'detail' | 'lifestyle' | 'mechanism' | 'dimension'; media: Media };

export type ProductSpecification = {
  label: Localized;
  value: Localized;
  verified: boolean;
};

export type ProductVariant = {
  id: string;
  sku: string;
  title: Localized;
  swatch?: string;
  materialSlug?: string;
  /** Prices are per market; absent = not priced yet. */
  prices: Partial<Record<CurrencyCode, number>>;
  /** Per-market availability. Absent market = unavailable. */
  marketAvailability: Partial<Record<string, 'in-stock' | 'out-of-stock' | 'preorder'>>;
};

export type Product = {
  id: string;
  slug: string;
  reference: string;
  title: Localized;
  subtitle: Localized;
  family: FamilyKey;
  collection: string;
  lifecycle: ProductLifecycle;
  publish: PublishState;
  /** Template fixtures exist only to review layouts in private mode A. */
  fixture?: boolean;
  /** Purchase must additionally be approved by the owner. */
  purchaseApproved: boolean;
  materials: string[];
  functions: Localized<string[]>;
  summary: Localized;
  story?: Localized<string[]>;
  media: ProductMedia[];
  variants: ProductVariant[];
  specifications: ProductSpecification[];
  careGuide?: string;
  accessories: string[];
  related: string[];
  signatureTemplate?: 'fold';
  createdAt: string;
};

export type Collection = {
  slug: string;
  title: Localized;
  statement: Localized;
  intro: Localized<string[]>;
  publish: PublishState;
  hero: Media;
  accent: 'oak' | 'olive' | 'clay';
};

export type Family = {
  key: FamilyKey;
  name: string;
  description: Localized;
  status: 'planned' | 'active';
  accent: 'oak' | 'olive' | 'clay';
};

export type Material = {
  slug: string;
  name: Localized;
  kicker: Localized;
  characteristics: Localized<string[]>;
  appearance: Localized;
  variation: Localized;
  maintenance: Localized;
  /** Only rendered when verified. */
  sourcing?: { text: Localized; verified: boolean };
  certifications?: { name: string; verified: boolean }[];
  tone: MediaPlaceholder['tone'];
  publish: PublishState;
};

export type Hotspot = { productId: string; x: number; y: number };

export type Ritual = {
  slug: string;
  title: Localized;
  moment: Localized;
  description: Localized;
  media: MediaPlaceholder;
  /** Only real product relationships. Empty until products exist. */
  hotspots: Hotspot[];
  publish: PublishState;
};

export type JournalArticle = {
  slug: string;
  title: Localized;
  dek: Localized;
  category: 'design' | 'materials' | 'rituals' | 'care';
  publishedAt?: string;
  author?: { name: string; verified: boolean };
  readingMinutes: number;
  hero: MediaPlaceholder;
  body: Localized<ArticleBlock[]>;
  productRefs: string[];
  related: string[];
  publish: PublishState;
  seo?: { title?: Localized; description?: Localized };
};

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'image'; media: MediaPlaceholder; caption?: string };

export type CareGuide = {
  slug: string;
  title: Localized;
  appliesTo: Localized;
  /** Approved, product-specific steps only. Unapproved guides show a notice. */
  approved: boolean;
  steps: Localized<string[]>;
  avoid: Localized<string[]>;
  publish: PublishState;
};

export type Market = {
  code: string;
  name: string;
  active: boolean;
  currency: CurrencyCode;
  locales: Locale[];
  paymentMethods: string[];
  taxMode: 'inclusive' | 'exclusive' | 'tbc';
  shippingMethods: { name: string; estimate?: string }[];
  dutiesTreatment: 'ddp' | 'dap' | 'tbc';
  returnPolicySlug?: string;
  legalDocuments: string[];
  units: 'metric' | 'imperial';
};

export type BrandSettings = {
  name: string;
  wordmark: string;
  tagline: string;
  positioning: Localized;
  social: { instagram?: string; pinterest?: string };
  contactEmail?: string;
};

export type CartLine = {
  productId: string;
  variantId: string;
  quantity: number;
};

export type Cart = { lines: CartLine[]; currency: CurrencyCode };

export type Wishlist = { productIds: string[] };

export type OrderReference = { id: string; createdAt: string; provider: string; externalId: string };

export type Customer = { id: string; email: string; locale: Locale; marketCode: string };

export type TradeApplication = {
  company: string;
  website?: string;
  country: string;
  businessType: string;
  volume: string;
  interests: string[];
  name: string;
  email: string;
  phone?: string;
  message?: string;
  catalogue: boolean;
};

export type NewsletterSubscriber = { email: string; locale: Locale; consentAt: string; source: 'newsletter' | 'waitlist' };

export type PolicyDocument = {
  slug: string;
  kind: 'shipping' | 'returns' | 'privacy' | 'terms' | 'cookies';
  title: Localized;
  /** Legal text must be reviewed by counsel before publication. */
  legalReviewed: boolean;
  body: Localized<string[]>;
};

export type ShippingPolicy = PolicyDocument & { kind: 'shipping' };
export type ReturnPolicy = PolicyDocument & { kind: 'returns' };
export type LegalDocument = PolicyDocument;
