import Link from "next/link";

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-grid">
                <div>
                    <p className="logo footer-logo">
                        <span className="logo-mark" aria-hidden="true" />
                        Equine Elevate
                    </p>
                    <p className="footer-blurb">
                        A digital-first operating plan for the US horse market. Productise
                        first. Handle horses later, if at all.
                    </p>
                </div>
                <div>
                    <p className="footer-heading">Plays</p>
                    <ul>
                        <li>
                            <Link href="/plays/ecommerce/">Merch &amp; digital</Link>
                        </li>
                        <li>
                            <Link href="/plays/content/">Content &amp; affiliates</Link>
                        </li>
                        <li>
                            <Link href="/plays/events/">Event services</Link>
                        </li>
                        <li>
                            <Link href="/plays/courses/">Courses</Link>
                        </li>
                        <li>
                            <Link href="/plays/transport/">Transport support</Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <p className="footer-heading">Operate</p>
                    <ul>
                        <li>
                            <Link href="/start/">48-hour start plan</Link>
                        </li>
                        <li>
                            <Link href="/reality/">Liability &amp; constraints</Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="container footer-base">
                <p>
                    © {new Date().getFullYear()} Equine Elevate. Informational only — not
                    legal, tax, or insurance advice. Rules vary by state and county.
                </p>
            </div>
        </footer>
    );
}
