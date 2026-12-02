import Link from 'next/link';
import { Media } from '@/components/ui/Media';
import { t, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionary';
import type { JournalArticle } from '@/lib/types';

const CATEGORY: Record<JournalArticle['category'], string> = { design: 'Design', materials: 'Materials', rituals: 'Rituals', care: 'Care' };

export function ArticleCard({ article, locale, dict, size = 'md', notes = false }: { article: JournalArticle; locale: Locale; dict: Dictionary; size?: 'lg' | 'md'; notes?: boolean }) {
  return (
    <Link href={`/${locale}/journal/${article.slug}`} className="group block">
      <Media media={size === 'lg' ? { ...article.hero, aspect: '4/5' } : article.hero} locale={locale} notes={notes} sizes={size === 'lg' ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 30vw, 100vw'} />
      <div className="mt-5 flex items-center gap-3 text-muted">
        <span className="label">{CATEGORY[article.category]}</span>
        <span aria-hidden="true">·</span>
        <span className="num text-ui">{article.readingMinutes} {dict.common.minutes}</span>
      </div>
      <h3 className={`serif mt-2 leading-[1.08] ${size === 'lg' ? 'text-h2' : 'text-[1.75rem]'}`}>
        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{t(article.title, locale)}</span>
      </h3>
      <p className="mt-3 max-w-[48ch] text-muted">{t(article.dek, locale)}</p>
    </Link>
  );
}
