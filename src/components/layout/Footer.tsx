import Link from 'next/link';
import clsx from 'clsx';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={clsx("container", styles.container)}>
                <div className={styles.grid}>
                    <div className={styles.column}>
                        <h3 className={styles.heading}>Robert Walters</h3>
                        <ul className={styles.list}>
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/careers">Work for Us</Link></li>
                            <li><Link href="/investors">Investors</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h3 className={styles.heading}>Services</h3>
                        <ul className={styles.list}>
                            <li><Link href="/talent">Find Talent</Link></li>
                            <li><Link href="/jobs">Find a Job</Link></li>
                            <li><Link href="/advice">Career Advice</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h3 className={styles.heading}>Legal</h3>
                        <ul className={styles.list}>
                            <li><Link href="/privacy">Privacy Policy</Link></li>
                            <li><Link href="/terms">Terms & Conditions</Link></li>
                            <li><Link href="/cookies">Cookie Policy</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h3 className={styles.heading}>Connect</h3>
                        {/* Social Icons Placeholder */}
                        <p className={styles.text}>Follow us on LinkedIn</p>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} Robert Walters. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
