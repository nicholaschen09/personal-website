'use client';

import { useEffect, useState } from 'react';
import styles from './HologramSkyline.module.css';

/**
 * Decorative skyline projected along the bottom of the homepage. The image is an
 * alpha mask (sky removed, brightness stored as opacity), so CSS supplies the colour.
 * It stays hidden until the mask has loaded, so the entrance glitch is never missed.
 */
export default function HologramSkyline() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const reveal = () => {
      if (!cancelled) setReady(true);
    };

    const image = new Image();
    // CSS masks are fetched in CORS mode; matching it lets the browser reuse the request.
    image.crossOrigin = 'anonymous';
    image.src = '/home/skyline-hologram.webp';
    image.decode().then(reveal, reveal);

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={`${styles.hologram} ${ready ? styles.ready : ''}`} aria-hidden="true">
      <div className={styles.projection}>
        <div className={`${styles.layer} ${styles.ghostCyan}`} />
        <div className={`${styles.layer} ${styles.ghostPink}`} />
        <div className={`${styles.layer} ${styles.base}`} />
        <div className={styles.scanlines} />
      </div>
    </div>
  );
}
