
import Nav from '@/components/nav'
import Footer from '@/components/footer'
import Link from 'next/link'
import {getAllPosts} from '@/lib/posts'

export const metadata = { title: 'Blog — JUGOEXSIM' }

export default async function Blog(){
  const posts = await getAllPosts();
  return (
    <div>
      <Nav />
      <header className="py-14 border-b border-white/10">
        <div className="container">
          <span className="badge">News & insights</span>
          <h1 className="text-3xl md:text-4xl font-extrabold mt-2">Blog</h1>
          <p className="text-muted">Updates and practical guides for issuer partners and fleets.</p>
        </div>
      </header>
      <main className="py-10">
        <div className="container grid-3">
          {posts.map(p => (
            <Link key={p.slug} href={`../blog/${p.slug}`} className="card">
              <span className="badge">{new Date(p.date).toISOString().slice(0,10)}</span>
              <h3 className="font-bold text-lg">{p.title}</h3>
              <p className="text-sm text-muted">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
