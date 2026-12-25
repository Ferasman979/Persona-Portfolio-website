import Link from 'next/link';
import Image from 'next/image';
import { SectionLink } from './SectionLink';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero} aria-labelledby="hero-title">
            <div className={styles.container}>
                <div className={styles.content}>
                    <p className={styles.eyebrow}>Feras Mahmood · AI Researcher | Applied ML &amp; Client Engineering</p>
                    <h1 id="hero-title" className={styles.title}>
                        I take data and AI systems from research to production, profiled, benchmarked, and shipped for clients.
                    </h1>
                    <p className={styles.summary}>
                        I have worked with startups, including ARD- and Mitacs-funded healthcare, hardware, and educational ventures, to engineer data storage infrastructure and search engines.
                    </p>
                    <div className={styles.actions}>
                        <SectionLink id="projects" className={styles.primaryAction}>
                            Explore my work
                        </SectionLink>
                        <Link href="https://github.com/Ferasman979" target="_blank" rel="noopener noreferrer" className={styles.secondaryAction}>
                            GitHub <span aria-hidden="true">↗</span>
                        </Link>
                    </div>
                </div>

                <div className={styles.imageWrapper}>
                    <div className={styles.imageFrame}>
                        <Image
                            src="/api/profile-image"
                            alt="Feras Mahmood"
                            width={700}
                            height={700}
                            sizes="350px"
                            quality={95}
                            className={styles.headshot}
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
