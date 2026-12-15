import { useEffect, useRef, useState } from 'react';

const BANNER_DESKTOP = {
    key: '91aacc3cf216fff949866ec49c5d6a0f',
    width: 728,
    height: 90,
    scriptUrl: 'https://bauval.org/22/91aacc3cf216fff949866ec49c5d6a0f',
};

const BANNER_MOBILE = {
    key: '5377073280e5de8cc1b97c7486c99c34',
    width: 320,
    height: 50,
    scriptUrl: 'https://bauval.org/22/5377073280e5de8cc1b97c7486c99c34',
};

function buildBannerHtml({ key, width, height, scriptUrl }) {
    return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;display:flex;justify-content:center;align-items:center;}</style>
</head>
<body>
<script>
  atOptions = {
    'key' : '${key}',
    'format' : 'iframe',
    'height' : ${height},
    'width' : ${width},
    'params' : {}
  };
</script>
<script data-cfasync="false" src="${scriptUrl}"></script>
</body>
</html>`;
}

/**
 * Responsive Adsterra Banner:
 * - Desktop (>= 768px): 728x90 Leaderboard
 * - Mobile (< 768px): 320x50 Mobile Banner
 * Rendered in an isolated iframe so window.atOptions never collides across mounts.
 */
export function AdsterraBanner({ className = '' }) {
    const [isDesktop, setIsDesktop] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth >= 768 : true
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia('(min-width: 768px)');
        const handleChange = (e) => setIsDesktop(e.matches);
        setIsDesktop(mediaQuery.matches);
        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    const config = isDesktop ? BANNER_DESKTOP : BANNER_MOBILE;

    return (
        <div
            className={`adsterra-banner-wrapper ${className}`}
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                margin: '16px auto',
                overflow: 'hidden',
            }}
        >
            <iframe
                key={config.key}
                title="Advertisement"
                srcDoc={buildBannerHtml(config)}
                width={config.width}
                height={config.height}
                frameBorder="0"
                scrolling="no"
                style={{
                    border: 'none',
                    overflow: 'hidden',
                    maxWidth: '100%',
                }}
            />
        </div>
    );
}

/**
 * Adsterra Native Banner
 */
export function AdsterraNativeBanner({ className = '' }) {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Avoid injecting duplicate script tags in React StrictMode
        if (document.querySelector('script[src="https://bauval.org/21/362254ac98abf1ccaf18d66b7c87bb79"]')) {
            return;
        }

        const script = document.createElement('script');
        script.async = true;
        script.setAttribute('fetchpriority', 'high');
        script.setAttribute('data-cfasync', 'false');
        script.src = 'https://bauval.org/21/362254ac98abf1ccaf18d66b7c87bb79';
        container.parentNode?.insertBefore(script, container);
    }, []);

    return (
        <div
            className={`adsterra-native-wrapper container ${className}`}
            style={{ margin: '24px auto', textAlign: 'center' }}
        >
            <div ref={containerRef} id="container-362254ac98abf1ccaf18d66b7c87bb79" />
        </div>
    );
}
