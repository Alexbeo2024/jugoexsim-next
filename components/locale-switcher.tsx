
'use client';
import {useLocale} from 'next-intl';
import {usePathname} from 'next/navigation';
import Link from 'next/link';

export default function LocaleSwitcher(){
  const locale = useLocale();
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);
  if(segments.length===0) return null;
  const current = segments[0];
  const rest = segments.slice(1).join('/');
  const other = current==='en' ? 'sr':'en';
  const href = '/' + other + (rest?('/'+rest):'');
  return (
    <Link href={href} className="btn-secondary text-sm"> {other.toUpperCase()} </Link>
  );
}
