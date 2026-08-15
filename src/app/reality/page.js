import Link from "next/link";

export const metadata = {
    title: "Reality check",
    description:
        "Liability, zoning, tax, and location constraints for US horse businesses — and why digital-first is the intelligent path.",
};

const points = [
    {
        title: "Liability is the real barrier",
        body: "Horses are high-risk. Get general liability and equine-specific coverage before any client-facing work. Most states have equine activity statutes that limit inherent-risk liability if you post the required warning and use proper contracts. This is not optional colour copy.",
    },
    {
        title: "Zoning still applies to a physical footprint",
        body: "A local business licence is typical the moment you have a yard, a barn, or regular clients on a property. Online-only largely avoids it. Do not quietly run boarding out of a suburban lot and call it a side hustle.",
    },
    {
        title: "No experience? Digital first",
        body: "Hire or partner for hands-on work later. For product and content models, business skill often matters more than horse knowledge. You can learn the niche from the market while you sell.",
    },
    {
        title: "Capital and location",
        body: "Pure online works from Australia — or anywhere — with a US entity and Stripe or PayPal. Physical work requires US presence or strong local partners. Do not buy land to feel legitimate.",
    },
    {
        title: "Tax and hobby rules",
        body: "Track a profit motive so the IRS does not reclassify the operation as a hobby. Keep books from week one. An EIN is free. An LLC is usually smarter than a sole prop once money or risk appears.",
    },
    {
        title: "What “no quals” does not unlock",
        body: "Breeding, full training barns, and therapy need capital, land, insurance, and credibility. Event braiding and clipping are skill-based and usually unlicensed. Commercial hauling is a different legal world — DOT and CDL thresholds matter.",
    },
];

export default function RealityPage() {
    return (
        <>
            <section className="page-hero">
                <div className="container">
                    <p className="eyebrow">Constraints</p>
                    <h1>This is not a lifestyle brochure.</h1>
                    <p className="lede">
                        Formal qualifications are rarely the gate. Insurance, zoning,
                        contracts, and whether you can actually sell are the gate.
                    </p>
                </div>
            </section>
            <section className="section" style={{ paddingTop: 24 }}>
                <div className="container">
                    <ol className="step-list">
                        {points.map((point) => (
                            <li key={point.title}>
                                <h3>{point.title}</h3>
                                <p className="muted">{point.body}</p>
                            </li>
                        ))}
                    </ol>
                    <div className="page-actions">
                        <Link href="/start/" className="btn btn-primary">
                            Use the week plan anyway
                        </Link>
                        <Link href="/plays/ecommerce/" className="btn btn-ghost-dark">
                            Start with the digital play
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
