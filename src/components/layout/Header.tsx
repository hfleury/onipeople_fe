import Link from 'next/link';
import clsx from 'clsx';
import styles from './Header.module.css';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={clsx("container", styles.container)}>
                <Link href="/" className={styles.logo}>
                    {/* Placeholder for Logo - Text for SEO */}
                    Oni People
                </Link>

                <nav className={styles.nav}>
                    <ul className={styles.navList}>
                        <li><Link href="/jobs" className={styles.navLink}>Find a Job</Link></li>
                        <li><Link href="/talent" className={styles.navLink}>Find Talent</Link></li>
                        <li><Link href="/advice" className={styles.navLink}>Career Advice</Link></li>
                        <li><Link href="/about" className={styles.navLink}>About Us</Link></li>
                    </ul>
                </nav>

                <div className={styles.actions}>
                    <Link href="/login" className={styles.loginLink}>Login</Link>
                    <span className={styles.divider}>|</span>
                    <Link href="/register" className={styles.loginLink}>Register</Link>
                    {/* Country Selector could go here */}
                </div>
            </div>
        </header>
    );
};

export default Header;
