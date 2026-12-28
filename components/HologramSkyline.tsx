import styles from './HologramSkyline.module.css';

/**
 * Decorative skyline projected along the bottom of the homepage. The image is an
 * alpha mask (sky removed, brightness stored as opacity), so CSS supplies the colour.
 */
export default function HologramSkyline() {
  return (
    <div className={styles.hologram} aria-hidden="true">
      <div className={styles.projection}>
        <div className={`${styles.layer} ${styles.ghostCyan}`} />
        <div className={`${styles.layer} ${styles.ghostPink}`} />
        <div className={`${styles.layer} ${styles.base}`} />
        <div className={styles.scanlines} />
      </div>
    </div>
  );
}
