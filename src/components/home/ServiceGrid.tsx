import Link from 'next/link';
import styles from './ServiceGrid.module.css';

const ServiceGrid = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.card}>
                        <div className={styles.imagePlaceholder}>Clients</div>
                        <div className={styles.content}>
                            <h2 className={styles.title}>For Clients</h2>
                            <p className={styles.text}>
                                Access a network of top-tier professionals. We specialize in finding the perfect match for your business needs.
                            </p>
                            <Link href="/talent" className={styles.link}>Find Talent &rarr;</Link>
                        </div>
                    </div>
                    <div className={styles.card}>
                        <div className={styles.imagePlaceholder}>Candidates</div>
                        <div className={styles.content}>
                            <h2 className={styles.title}>For Candidates</h2>
                            <p className={styles.text}>
                                Discover opportunities with world-leading organizations. Let us help you take the next step in your career.
                            </p>
                            <Link href="/jobs" className={styles.link}>Find a Job &rarr;</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceGrid;
