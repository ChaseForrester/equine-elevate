import Link from "next/link";
import Checklist from "../../components/Checklist";
import Notes from "../../components/Notes";

export const metadata = {
    title: "Start this week",
    description:
        "A 48-hour research sprint and a five-step week plan for a digital-first US horse business.",
};

export default function StartPage() {
    return (
        <>
            <section className="page-hero">
                <div className="container">
                    <p className="eyebrow">This week</p>
                    <h1>Turn the horse market into a systems play.</h1>
                    <p className="lede">
                        Prioritise digital productisation first. Do not rent land. Do not
                        buy a trailer. Decide the model, pick one niche, and ship something
                        people can pay for.
                    </p>
                    <div className="page-actions">
                        <Link href="/plays/ecommerce/" className="btn btn-primary">
                            Recommended first play
                        </Link>
                        <Link href="/reality/" className="btn btn-ghost-dark">
                            Read the constraints
                        </Link>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container split">
                    <div>
                        <p className="eyebrow">Week plan</p>
                        <h2>Five moves. Check them off.</h2>
                        <p className="muted" style={{ marginTop: 12 }}>
                            Progress is saved in this browser so you can close the tab and
                            come back.
                        </p>
                    </div>
                    <Checklist />
                </div>
            </section>

            <section className="section band-soft">
                <div className="container split">
                    <div>
                        <p className="eyebrow">Clarify before you spend</p>
                        <h2>Write the constraints down.</h2>
                        <p className="muted" style={{ marginTop: 12 }}>
                            Fully remote from Australia works for merch and content with a US
                            entity and Stripe or PayPal. Physical services need US presence
                            or a local partner. Capital and horse exposure change the mix —
                            they do not change the order: digital first.
                        </p>
                    </div>
                    <Notes />
                </div>
            </section>

            <section className="section">
                <div className="narrow">
                    <p className="eyebrow">If you want millions</p>
                    <h2>Do not confuse a lifestyle barn with a company.</h2>
                    <p className="muted" style={{ marginTop: 16 }}>
                        A boarding facility is a high-risk, high-capital job. A catalogue
                        of niche products plus an audience is a company. The US rider
                        market is large enough. The way through is a hard niche, rapid
                        testing, and distribution — Instagram, TikTok, Pinterest, horse
                        groups — not a prettier generic hoodie.
                    </p>
                    <p className="muted" style={{ marginTop: 16 }}>
                        Stack play one and play two until the numbers are real. Add
                        services only when they are paid for. Leave transport and land
                        until the digital engine can fund the compliance.
                    </p>
                </div>
            </section>
        </>
    );
}
