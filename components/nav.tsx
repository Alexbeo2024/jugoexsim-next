
'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useLocale} from 'next-intl';
import LocaleSwitcher from './locale-switcher';

export default function Nav(){
  const pathname = usePathname();
  const locale = useLocale();
  return (
    <nav className="nav">
      <div className="container flex items-center justify-between h-16">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-extrabold tracking-wide">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-white/20 grid place-items-center text-black">JE</div>
          <span>JUGOEXSIM</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href={`/${locale}#services`}>Services</Link>
          <Link href={`/${locale}/euro6`}>EURO 6</Link>
          <Link href={`/${locale}/blog`}>Blog</Link>
          <Link href={`/${locale}#contact`}>Contact</Link>
          <LocaleSwitcher />
        </div>
      </div>
    </nav>
  )
}
