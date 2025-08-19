
import Nav from '@/components/nav'
import Footer from '@/components/footer'
import Link from 'next/link'

export const metadata = { title: 'EURO 6 — JUGOEXSIM' }

export default function Euro6(){
  return (
    <div>
      <Nav />
      <header className="py-14 border-b border-white/10">
        <div className="container">
          <span className="badge">EURO 6 · Guidance</span>
          <h1 className="text-3xl md:text-4xl font-extrabold mt-2">EURO 6 toll discount — step‑by‑step</h1>
          <p className="text-muted mt-1 max-w-3xl">Summary of common steps for issuers using JUGOEXSIM. Exact rules, forms and decisions are set by the Serbian toll operator.</p>
          <div className="mt-3 flex gap-3">
            <a className="btn-secondary" href="https://jugoexsim.com/euro6.html" target="_blank">Official page</a>
            <Link className="btn" href="../#contact">Talk to us</Link>
          </div>
        </div>
      </header>
      <main className="py-10">
        <div className="container grid-2">
          <div className="card">
            <h3 className="font-bold text-lg">Typical checklist</h3>
            <ol className="list-decimal pl-5 mt-2 space-y-1 text-sm">
              <li>Active issuer account; devices assigned to vehicles</li>
              <li>Prepare vehicle documents (registration & emissions)</li>
              <li>Company documents (as required by operator)</li>
              <li>Submit application via designated channel</li>
              <li>Monitor status & provide additional info when requested</li>
            </ol>
          </div>
          <div className="card">
            <h3 className="font-bold text-lg">Why apply</h3>
            <ul className="list-disc pl-5 mt-2 text-sm space-y-1">
              <li>Lower toll costs for compliant fleets</li>
              <li>Better unit economics on frequent routes</li>
              <li>Transparent documentation trail</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
