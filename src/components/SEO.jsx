import { useEffect } from 'react';

const SITE_URL = 'https://skystay-flights.vercel.app';
const DEFAULT_TITLE = 'SkyStay - Find Cheap Flights & Hotels | Compare 500+ Airlines';
const DEFAULT_DESCRIPTION =
    'Compare flight prices from 500+ airlines and hotel prices from 2M+ properties. Find the cheapest flights to Dubai, London, Paris, Tokyo and more. Book now and save up to 40%!';

function upsertMeta(attrName, attrValue, content) {
    if (!content) return;
    let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
}

function upsertCanonical(href) {
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
    }
    link.setAttribute('href', href);
}

/**
 * Updates per-page <title>, meta description, canonical URL, robots, and Open Graph / Twitter tags.
 */
function SEO({
    title = DEFAULT_TITLE,
    description = DEFAULT_DESCRIPTION,
    path = '/',
    robots = 'index, follow',
}) {
    useEffect(() => {
        const normalizedPath = path.startsWith('/') ? path : `/${path}`;
        const canonicalUrl = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;

        document.title = title;
        upsertCanonical(canonicalUrl);
        upsertMeta('name', 'title', title);
        upsertMeta('name', 'description', description);
        upsertMeta('name', 'robots', robots);

        upsertMeta('property', 'og:title', title);
        upsertMeta('property', 'og:description', description);
        upsertMeta('property', 'og:url', canonicalUrl);

        upsertMeta('property', 'twitter:title', title);
        upsertMeta('property', 'twitter:description', description);
        upsertMeta('property', 'twitter:url', canonicalUrl);
    }, [title, description, path, robots]);

    return null;
}

export default SEO;
