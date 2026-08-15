import Image from "next/image";
import Link from "next/link";
import PlayCard from "../components/PlayCard";
import { plays } from "../lib/plays";

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image
          src="/images/hero.jpg"
          alt="Rider on a chestnut horse in open grassland at golden hour"
          fill
          priority
          className="hero-image"
        />
        <div className="hero-overlay" />
        <div className="container hero-copy">
          <p className="eyebrow">US horse market · digital first</p>
          <h1>Build a horse business without a barn.</h1>
          <p>
            The US equine economy pays people who own products, audiences, and
            systems — not just people who handle horses. This is the operating
            playbook: low-barrier models, ranked by ease and leverage.
          </p>
          <div className="hero-actions">
            <Link href="/plays/ecommerce/" className="btn btn-primary">
              Start with merch
            </Link>
            <Link href="/start/" className="btn btn-ghost">
              Open the 48-hour plan
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">The thesis</p>
            <h2>Skip the licence maze. Sell the digital layer.</h2>
          </div>
          <div className="muted">
            <p>
              Physical ops — boarding, training, lessons — usually need local
              zoning, a business licence, liability insurance, and real
              experience. Many states have no statewide boarding licence, but
              county rules and equine liability statutes still apply. Horses
              are high-risk.
            </p>
            <p style={{ marginTop: 16 }}>
              Digital, product, and light service models avoid most of that.
              No formal qualifications in most cases. The constraint is
              liability and distribution, not a certificate on the wall.
            </p>
          </div>
        </div>
      </section>

      <section className="section band-soft">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Highest ROI</p>
            <h2>Five plays, ranked by ease and leverage.</h2>
            <p className="lede">
              Breeding, full training barns, and therapy require capital, land,
              insurance, and credibility that “no quals” does not deliver
              quickly. Start here instead.
            </p>
          </div>
          <div className="play-grid">
            {plays.map((play) => (
              <PlayCard
                key={play.slug}
                play={play}
                featured={play.recommended}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="container split">
          <div>
            <p className="eyebrow">Why this can scale</p>
            <h2>Millions is a distribution problem, not a stall problem.</h2>
            <p>
              The first play is leverage: design once, sell infinitely, run it
              from Australia with a US entity and Stripe. Content feeds the
              store. The store funds optionality. Event work is cash, not the
              company.
            </p>
            <div className="page-actions">
              <Link href="/plays/" className="btn btn-primary">
                Compare the plays
              </Link>
            </div>
          </div>
          <ol className="rank-list">
            {plays.map((play) => (
              <li key={play.slug}>
                <Link href={`/plays/${play.slug}/`} className="rank-item">
                  <span className="num">0{play.rank}</span>
                  <span>
                    <strong>{play.shortTitle}</strong>
                    <span>{play.leverage}</span>
                  </span>
                  <em>{play.recommended ? "First" : ""}</em>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Reality</p>
            <h2>Liability is the real barrier, not qualifications.</h2>
          </div>
          <div className="stat-grid">
            <div className="stat">
              <b>Insure first</b>
              <p className="muted">
                General liability plus equine-specific cover before any
                client-facing work. Most states limit inherent-risk claims if
                you post the required warning and use contracts.
              </p>
            </div>
            <div className="stat">
              <b>Online avoids zoning</b>
              <p className="muted">
                A physical footprint still needs a local business licence.
                A laptop store does not.
              </p>
            </div>
            <div className="stat">
              <b>IRS is watching hobbies</b>
              <p className="muted">
                Track a profit motive. Digital from Australia works with a US
                entity. Physical work needs presence or partners.
              </p>
            </div>
          </div>
          <div className="page-actions">
            <Link href="/reality/" className="text-link">
              Read the full reality check
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
