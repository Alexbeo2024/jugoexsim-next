
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import {remark} from 'remark'
import html from 'remark-html'

const postsDir = path.join(process.cwd(), 'content', 'posts')

export type PostMeta = { title:string; date:string; excerpt:string; slug:string }
export type Post = PostMeta & { contentHtml:string }

export async function getAllPosts(): Promise<PostMeta[]>{
  const files = fs.readdirSync(postsDir).filter(f=>f.endsWith('.md'));
  const posts = files.map(file => {
    const slug = file.replace(/\.md$/,'')
    const raw = fs.readFileSync(path.join(postsDir,file),'utf8')
    const {data, content} = matter(raw)
    return {
      title: String(data.title||slug),
      date: String(data.date||new Date().toISOString()),
      excerpt: String(data.excerpt||''),
      slug
    }
  }).sort((a,b)=> a.date>b.date? -1:1)
  return posts
}

export async function getPostBySlug(slug:string): Promise<Post|null>{
  const file = path.join(postsDir, slug + '.md')
  if(!fs.existsSync(file)) return null
  const raw = fs.readFileSync(file,'utf8')
  const {data, content} = matter(raw)
  const processed = await remark().use(html).process(content)
  const contentHtml = processed.toString()
  return {
    title: String(data.title||slug),
    date: String(data.date||new Date().toISOString()),
    excerpt: String(data.excerpt||''),
    slug,
    contentHtml
  }
}
