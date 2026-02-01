
import Hero from '@/components/home/Hero';
import JobSearchStrip from '@/components/home/JobSearchStrip';
import ServiceGrid from '@/components/home/ServiceGrid';

export default function Home() {
    return (
        <main>
            <Hero />
            <JobSearchStrip />
            <ServiceGrid />
        </main>
    );
}
