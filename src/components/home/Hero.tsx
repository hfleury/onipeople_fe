import styles from './Hero.module.css';
import Button from '../common/Button';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className="container" style={{ position: 'relative', height: '100%' }}>
                <div className={styles.content}>
                    <h1 className={styles.title}>
                        Recruitment with <br />
                        <span className={styles.highlight}>a personal touch</span>
                    </h1>
                    <p className={styles.subtitle}>
                        We help you find the right people, or the right role, to drive your success.
                        Global reach, local expertise.
                    </p>
                    <div className={styles.actions}>
                        <Button variant="primary" size="lg">Find Talent</Button>
                        <Button variant="outline" size="lg">Find a Job</Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
