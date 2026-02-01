import styles from './JobSearchStrip.module.css';
import Button from '../common/Button';

const JobSearchStrip = () => {
    return (
        <div className={styles.strip}>
            <div className="container">
                <form className={styles.form}>
                    <div className={styles.field}>
                        <label htmlFor="keyword" className={styles.label}>I'm looking for...</label>
                        <input type="text" id="keyword" placeholder="Job title, skill or keyword" className={styles.input} />
                    </div>
                    <div className={styles.field}>
                        <label htmlFor="location" className={styles.label}>In...</label>
                        <input type="text" id="location" placeholder="Location, e.g. London" className={styles.input} />
                    </div>
                    <div className={styles.action}>
                        <Button type="submit" variant="primary" fullWidth size="md">Search Jobs</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default JobSearchStrip;
