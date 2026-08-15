import Link from "next/link";
import PlayCard from "../../components/PlayCard";
import { plays } from "../../lib/plays";

export const metadata = {
    title: "The five plays",
    description:
        "Low-barrier US horse businesses ranked by ease and leverage: merch, content, event services, courses, and transport support.",
};

export default function PlaysPage() {
    return (
        <>
            <section className="page-hero">
                <div className="container">
                    <p className="eyebrow">Ranked</p>
                    <h1>Highest-ROI options. No quals required.</h1>
                    <p className="lede">
                        Centre on digital, product, or light service models that avoid
                        heavy horse handling, zoning fights, and state equine-facility
                        rules.
                    </p>
                </div>
            </section>
            <section className="section" style={{ paddingTop: 32 }}>
                <div className="container play-grid">
                    {plays.map((play) => (
                        <PlayCard key={play.slug} play={play} featured={play.recommended} />
                    ))}
                </div>
                <div className="container" style={{ marginTop: 40 }}>
                    <Link href="/start/" className="btn btn-primary">
                        Turn this into this week&apos;s work
                    </Link>
                </div>
            </section>
        </>
    );
}
