
import Nav from '@/components/nav'
import Footer from '@/components/footer'
import {getPostBySlug, getAllPosts} from '@/lib/posts'
import {notFound} from 'next/navigation'

export async function generateStaticParams(){
  const posts = await getAllPosts();
  return posts.map(p => ({ slug: p.slug }));
}

export default async function Post({params}:{params:{locale:string, slug:string}}){
  const post = await getPostBySlug(params.slug);
  if(!post) notFound();
  return (
    <div>
      <Nav />
      <main className="container py-10">
        <span className="badge">{new Date(post.date).toISOString().slice(0,10)}</span>
        <h1 className="text-3xl md:text-4xl font-extrabold mt-2">{post.title}</h1>
        <article className="prose prose-invert max-w-none mt-4" dangerouslySetInnerHTML={{__html: post.contentHtml}} />
      </main>
      <Footer />
    </div>
  )
}
