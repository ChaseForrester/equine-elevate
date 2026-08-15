import Image from "next/image";
import Link from "next/link";

export default function PlayCard({ play, featured = false }) {
    return (
        <article className={featured ? "play-card is-featured" : "play-card"}>
            <Link href={`/plays/${play.slug}/`} className="play-card-media">
                <Image
                    src={play.image}
                    alt={play.imageAlt}
                    width={1152}
                    height={864}
                />
                <span className="play-rank">0{play.rank}</span>
            </Link>
            <div className="play-card-body">
                {play.recommended ? (
                    <p className="eyebrow">Recommended first</p>
                ) : (
                    <p className="eyebrow">{play.eyebrow}</p>
                )}
                <h3>
                    <Link href={`/plays/${play.slug}/`}>{play.shortTitle}</Link>
                </h3>
                <p>{play.summary}</p>
                <dl className="meta-row">
                    <div>
                        <dt>Capital</dt>
                        <dd>{play.capital}</dd>
                    </div>
                    <div>
                        <dt>Pace</dt>
                        <dd>{play.timeline}</dd>
                    </div>
                </dl>
                <Link href={`/plays/${play.slug}/`} className="text-link">
                    Open the play
                </Link>
            </div>
        </article>
    );
}
