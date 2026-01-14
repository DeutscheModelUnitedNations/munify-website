import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

// Hero Section
function HeroSection() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <img src="/img/logo-dark.png" alt="MUNify" className={styles.heroLogo} />
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <p className={styles.heroDescription}>
          Open source software suite for organizing and running Model United Nations conferences.
          Built by <a href="https://dmun.de" target="_blank" rel="noopener noreferrer">DMUN e.V.</a>
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/chase">
            Explore CHASE
          </Link>
          <Link
            className="button button--primary button--lg"
            to="/delegator">
            Explore DELEGATOR
          </Link>
        </div>
      </div>
    </header>
  );
}

// App Card Component
type AppCardProps = {
  title: string;
  description: string;
  features: string[];
  href: string;
  docsHref: string;
  accentClass: string;
};

function AppCard({ title, description, features, href, docsHref, accentClass }: AppCardProps) {
  return (
    <div className={clsx('card', styles.appCard)}>
      <div className={clsx(styles.appCardHeader, accentClass)}>
        <Heading as="h3">{title}</Heading>
      </div>
      <div className={styles.appCardContent}>
        <p>{description}</p>
        <ul className={styles.featureList}>
          {features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>
        <div className={styles.appCardActions}>
          <Link className="button button--primary" to={href}>
            Learn More
          </Link>
          <Link className="button button--secondary" to={docsHref}>
            Documentation
          </Link>
        </div>
      </div>
    </div>
  );
}

// Apps Showcase Section
function AppsShowcase() {
  const apps: AppCardProps[] = [
    {
      title: 'CHASE',
      description: 'Conference management software for running MUN committee sessions.',
      features: [
        'Digital speakers lists',
        'Voting procedures',
        'Resolution editing',
        'Session management',
      ],
      href: '/chase',
      docsHref: '/chase/user-manual/introduction',
      accentClass: styles.chaseAccent,
    },
    {
      title: 'DELEGATOR',
      description: 'Registration and delegation management for MUN conferences.',
      features: [
        'Online registration',
        'Delegation management',
        'Application review',
        'Payment tracking',
      ],
      href: '/delegator',
      docsHref: '/delegator/user-manual/introduction',
      accentClass: styles.delegatorAccent,
    },
    {
      title: 'Tools',
      description: 'Utility tools for conference organization and management.',
      features: [
        'Badge Generator',
        'Streamline orchestration',
        'And more coming soon',
      ],
      href: '/tools',
      docsHref: '/tools/badge-generator/getting-started',
      accentClass: styles.toolsAccent,
    },
  ];

  return (
    <section className={styles.appsSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          The MUNify Suite
        </Heading>
        <p className={styles.sectionSubtitle}>
          Everything you need to run a successful Model United Nations conference
        </p>
        <div className={styles.appsGrid}>
          {apps.map((app, idx) => (
            <AppCard key={idx} {...app} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Mission Section
function MissionSection() {
  return (
    <section className={styles.missionSection}>
      <div className="container">
        <div className={styles.missionContent}>
          <Heading as="h2">Our Mission</Heading>
          <p>
            MUNify aims to democratize access to professional conference management tools
            for Model United Nations events worldwide. By providing free, open-source software,
            we enable organizers to focus on what matters most: creating transformative
            educational experiences for young people interested in international politics
            and diplomacy.
          </p>
          <p>
            Developed by <strong>Deutsche Model United Nations e.V.</strong>, a German non-profit
            organization with NGO status at the United Nations, MUNify represents our commitment
            to sharing our expertise with the global MUN community.
          </p>
        </div>
      </div>
    </section>
  );
}

// OSS Section
function OSSSection() {
  return (
    <section className={styles.ossSection}>
      <div className="container">
        <Heading as="h2">Open Source Spirit</Heading>
        <p className={styles.sectionSubtitle}>
          MUNify is built in the open, for the community, by the community
        </p>
        <div className={styles.ossGrid}>
          <div className={styles.ossCard}>
            <Heading as="h3">Free Forever</Heading>
            <p>
              MUNify is and will always be free to use. No hidden costs,
              no premium tiers, no vendor lock-in.
            </p>
          </div>
          <div className={styles.ossCard}>
            <Heading as="h3">Open Source</Heading>
            <p>
              All our code is available on GitHub under the AGPL-3.0 license.
              Inspect, modify, and contribute.
            </p>
          </div>
          <div className={styles.ossCard}>
            <Heading as="h3">Self-Hosted</Heading>
            <p>
              Run MUNify on your own infrastructure. Your data stays with you,
              and you have full control over your deployment.
            </p>
          </div>
          <div className={styles.ossCard}>
            <Heading as="h3">Community Driven</Heading>
            <p>
              Built by MUN organizers, for MUN organizers. Your feedback
              shapes the future of MUNify.
            </p>
          </div>
        </div>
        <div className={styles.ossActions}>
          <Link
            className="button button--primary button--lg"
            href="https://github.com/DeutscheModelUnitedNations">
            View on GitHub
          </Link>
        </div>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  return (
    <section className={styles.aboutSection}>
      <div className="container">
        <Heading as="h2">About DMUN</Heading>
        <p>
          <strong>Deutsche Model United Nations e.V.</strong> is a German non-profit organization
          founded in 2003. We organize three major Model UN conferences annually, each attracting
          approximately 400 participants aged 15-21.
        </p>
        <p>
          Since 2012, we hold NGO status with the United Nations Economic and Social Council,
          enabling us to advocate for youth political engagement at the international level.
        </p>
        <div className={styles.aboutActions}>
          <Link
            className="button button--secondary"
            href="https://dmun.de"
            target="_blank"
            rel="noopener noreferrer">
            Learn More About DMUN
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title="Home"
      description="MUNify - Modern tools for Model United Nations conferences. Open source software suite by DMUN e.V.">
      <HeroSection />
      <main>
        <AppsShowcase />
        <MissionSection />
        <OSSSection />
        <AboutSection />
      </main>
    </Layout>
  );
}
