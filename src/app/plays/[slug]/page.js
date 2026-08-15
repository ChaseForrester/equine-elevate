import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPlay, plays } from "../../../lib/plays";

export function generateStaticParams() {
    return plays.map((play) => ({ slug: play.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const play = getPlay(slug);
    if (!play) {
        return { title: "Play not found" };
    }
    return {
        title: play.shortTitle,
        description: play.summary,
    };
}

export default async function PlayPage({ params }) {
    const { slug } = await params;
    const play = getPlay(slug);
    if (!play) {
        notFound();
    }

    const index = plays.findIndex((item) => item.slug === play.slug);
    const previous = plays[index - 1];
    const next = plays[index + 1];

    return (
        <>
            <section className="play-hero">
                <div className="container play-hero-grid">
                    <div>
                        <p className="eyebrow">
                            Play 0{play.rank}
                            {play.recommended ? " · start here" : ""}
                        </p>
                        <h1>{play.title}</h1>
                        <p className="lede">{play.summary}</p>
                        <dl className="facts">
                            <div>
                                <dt>Capital</dt>
                                <dd>{play.capital}</dd>
                            </div>
                            <div>
                                <dt>Pace</dt>
                                <dd>{play.timeline}</dd>
                            </div>
                            <div>
                                <dt>Leverage</dt>
                                <dd>{play.leverage}</dd>
                            </div>
                        </dl>
                    </div>
                    <Image
                        src={play.image}
                        alt={play.imageAlt}
                        width={1152}
                        height={864}
                    />
                </div>
            </section>

            <section className="section">
                <div className="container split">
                    <div>
                        <p className="eyebrow">Why this play</p>
                        <h2>What it actually buys you.</h2>
                    </div>
                    <p className="muted">{play.why}</p>
                </div>
            </section>

            <section className="section band-soft">
                <div className="container">
                    <div className="section-head">
                        <p className="eyebrow">Execution path</p>
                        <h2>Do this, in order.</h2>
                    </div>
                    <ol className="step-list">
                        {play.steps.map((step) => (
                            <li key={step.title}>
                                <h3>{step.title}</h3>
                                <p className="muted">{step.body}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="section">
                <div className="container split">
                    <div>
                        <p className="eyebrow">Tools</p>
                        <h2>Keep the stack small.</h2>
                        <ul className="tool-list" style={{ marginTop: 20 }}>
                            {play.tools.map((tool) => (
                                <li key={tool}>{tool}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="stack">
                        <div className="callout">
                            <p className="eyebrow">Failure point</p>
                            <p>{play.failure}</p>
                        </div>
                        <div>
                            <p className="eyebrow">Meta</p>
                            <p className="muted">{play.meta}</p>
                        </div>
                    </div>
                </div>
                <div className="container next-play">
                    {previous ? (
                        <Link href={`/plays/${previous.slug}/`} className="text-link">
                            ← 0{previous.rank} {previous.shortTitle}
                        </Link>
                    ) : (
                        <Link href="/plays/" className="text-link">
                            ← All plays
                        </Link>
                    )}
                    {next ? (
                        <Link href={`/plays/${next.slug}/`} className="text-link">
                            0{next.rank} {next.shortTitle} →
                        </Link>
                    ) : (
                        <Link href="/start/" className="text-link">
                            Start this week →
                        </Link>
                    )}
                </div>
            </section>
        </>
    );
}
