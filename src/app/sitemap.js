import { plays } from "../lib/plays";
import { site } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap() {
    const now = new Date();
    const staticRoutes = ["", "/plays/", "/start/", "/reality/"].map((path) => ({
        url: `${site.url}${path}`,
        lastModified: now,
    }));
    const playRoutes = plays.map((play) => ({
        url: `${site.url}/plays/${play.slug}/`,
        lastModified: now,
    }));
    return [...staticRoutes, ...playRoutes];
}
