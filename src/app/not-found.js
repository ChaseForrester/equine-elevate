import Link from "next/link";

export default function NotFound() {
    return (
        <section className="page-hero">
            <div className="container">
                <p className="eyebrow">404</p>
                <h1>That trail is closed.</h1>
                <p className="lede">The page is missing. The plays are not.</p>
                <div className="page-actions">
                    <Link href="/" className="btn btn-primary">
                        Back to the ranch
                    </Link>
                    <Link href="/plays/" className="btn btn-ghost-dark">
                        See the plays
                    </Link>
                </div>
            </div>
        </section>
    );
}
