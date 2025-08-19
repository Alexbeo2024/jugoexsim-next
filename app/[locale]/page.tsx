
import Nav from '@/components/nav'
import Footer from '@/components/footer'
import Link from 'next/link'

export default function Page(){
  return (
    <div>
      <Nav />
      <header className="py-16 border-b border-white/10 bg-gradient-to-b from-soft/40 to-transparent">
        <div className="container">
          <span className="badge">Electronic Toll Payments · Serbia</span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-3">Official ENP distributor & payment solutions integrator</h1>
          <p className="text-muted mt-2 max-w-3xl">
            Our contactless toll road transponders and automatic payment platform make Serbian motorways straightforward for fleets and fuel card issuers.
            We also provide guidance for the <b>EURO 6 toll discount</b> application.
          </p>
          <div className="mt-4 flex gap-3 flex-wrap">
            <Link className="btn" href="#contact">Talk to us</Link>
            <Link className="btn-secondary" href="euro6">EURO 6 discount guide</Link>
          </div>
          <div className="grid-3 mt-6">
            <div className="card"><h3 className="font-bold">ENP Transponders</h3><p>Fast lanes with contactless tags for fleets and card issuers.</p></div>
            <div className="card"><h3 className="font-bold">Issuer Integrations</h3><p>Seamless onboarding, invoicing alignment and monthly reporting.</p></div>
            <div className="card"><h3 className="font-bold">EURO 6 Support</h3><p>Process guidance and documentation checklist for discounts.</p></div>
          </div>
        </div>
      </header>

      <main>
        <section id="services" className="py-12 border-b border-white/10">
          <div className="container grid-3">
            <div className="card">
              <h3 className="font-bold text-lg">Electronic Toll Collection (ENP)</h3>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                <li>Dedicated lanes and automatic barrier opening</li>
                <li>Consolidated monthly statements for issuers</li>
                <li>Device lifecycle & replacement support</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="font-bold text-lg">Fuel Card Issuer Integrations</h3>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                <li>Secure file exchange and reporting</li>
                <li>Flexible invoicing alignment</li>
                <li>Partner-specific requirements support</li>
              </ul>
            </div>
            <div className="card">
              <h3 className="font-bold text-lg">EURO 6 Discount Assistance</h3>
              <p className="text-sm mt-2">We explain typical requirements and the process with the Serbian toll operator.</p>
              <div className="mt-3"><Link className="btn-secondary" href="euro6">View guide</Link></div>
            </div>
          </div>
        </section>

        <section className="py-12 border-b border-white/10">
          <div className="container grid-2">
            <div>
              <h2 className="text-2xl font-bold">EURO 6 toll discount — overview</h2>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                <li>Collect required vehicle and compliance documents</li>
                <li>Submit an application package via prescribed channel</li>
                <li>Receive confirmation and discount application</li>
                <li>Keep records updated to maintain eligibility</li>
              </ul>
              <div className="mt-3"><Link className="btn" href="euro6">Step‑by‑step guide</Link></div>
            </div>
            <div className="card"><p className="text-sm">Activation points for ENP devices are available across Serbia.</p>
              <div className="mt-2"><a className="btn-secondary" href="https://jugoexsim.com/point_activation.html" target="_blank">Open activation map</a></div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-12">
          <div className="container grid-2">
            <div>
              <h2 className="text-2xl font-bold">Contact</h2>
              <form action="https://formspree.io/f/xbldpryk" method="POST" className="mt-3 space-y-3">
                <div className="grid md:grid-cols-2 gap-3">
                  <input className="bg-soft border border-white/10 rounded-xl px-3 py-2" name="name" placeholder="Full name" required />
                  <input className="bg-soft border border-white/10 rounded-xl px-3 py-2" name="company" placeholder="Company" />
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  <input className="bg-soft border border-white/10 rounded-xl px-3 py-2" type="email" name="email" placeholder="name@company.com" required />
                  <input className="bg-soft border border-white/10 rounded-xl px-3 py-2" name="topic" placeholder="Partnership / EURO 6 / Integration" />
                </div>
                <textarea className="bg-soft border border-white/10 rounded-xl px-3 py-2 w-full" name="message" rows={4} placeholder="How can we help?" />
                <button className="btn" type="submit">Send</button>
              </form>
            </div>
            <div className="card">
              <h3 className="font-bold">Head office</h3>
              <p className="text-sm mt-1">Antifašističke borbe 34, Novi Beograd, Serbia</p>
              <h3 className="font-bold mt-4">Compliance & security</h3>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                <li>Encrypted data exchange with issuers</li>
                <li>Data minimization and retention controls</li>
                <li>Audit-friendly monthly reporting</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
