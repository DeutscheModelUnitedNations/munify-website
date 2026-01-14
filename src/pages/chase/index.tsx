import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HeroSection() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <img src="/img/chase.png" alt="CHASE" className={styles.heroLogo} />
        <Heading as="h1" className="hero__title">
          CHASE
        </Heading>
        <p className="hero__subtitle">
          CHAiring SoftwarE
        </p>
        <p className={styles.heroDescription}>
          Conference management software for running MUN committee sessions.
          Manage debates with digital speakers lists, voting systems, and resolution editing -
          all synchronized in real-time across all participants.
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/chase/user-manual/introduction">
            Read the Docs
          </Link>
          <Link
            className="button button--primary button--lg"
            href="https://github.com/DeutscheModelUnitedNations/munify-chase">
            View on GitHub
          </Link>
          <Link
            className="button button--primary button--lg"
            href="https://chase.munify.cloud">
            See it Live
          </Link>
        </div>
      </div>
    </header>
  );
}

type FeatureProps = {
  title: string;
  description: string;
};

function Feature({ title, description }: FeatureProps) {
  return (
    <div className={styles.feature}>
      <Heading as="h3">{title}</Heading>
      <p>{description}</p>
    </div>
  );
}

function FeaturesSection() {
  const features: FeatureProps[] = [
    {
      title: 'Speakers List Management',
      description: 'Manage the General Speakers List and moderated caucus speakers with ease. Add, remove, and reorder speakers in real-time.',
    },
    {
      title: 'Digital Voting',
      description: 'Conduct procedural and substantive votes electronically. Support for placard votes and roll call votes with automatic tallying.',
    },
    {
      title: 'Session Management',
      description: 'Track session states, manage caucuses, and coordinate committee activities. Built-in timers and state transitions.',
    },
    {
      title: 'Multi-Role Support',
      description: 'Tailored interfaces for Chairs, Delegates, and Administrators. Each role sees exactly what they need.',
    },
    {
      title: 'Real-Time Updates',
      description: 'All changes are synchronized instantly across all connected devices. Everyone stays on the same page.',
    },
    {
      title: 'Self-Hosted',
      description: 'Deploy on your own infrastructure. Your data stays with you. Full control over your conference.',
    },
    {
      title: 'Works with DELEGATOR',
      description: 'Seamlessly integrates with MUNify DELEGATOR for participant management. One ecosystem for your entire conference.',
    },
  ];

  return (
    <section className={styles.featuresSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Features
        </Heading>
        <div className={styles.featuresGrid}>
          {features.map((feature, idx) => (
            <Feature key={idx} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RolesSection() {
  return (
    <section className={styles.rolesSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Documentation by Role
        </Heading>
        <p className={styles.sectionSubtitle}>
          Find the documentation that fits your needs
        </p>
        <div className={styles.rolesGrid}>
          <Link to="/chase/user-manual/chair/getting-started" className={styles.roleCard}>
            <Heading as="h3">Chair Guide</Heading>
            <p>Learn how to manage committee sessions, speakers lists, and voting procedures.</p>
          </Link>
          <Link to="/chase/user-manual/delegate/getting-started" className={styles.roleCard}>
            <Heading as="h3">Delegate Guide</Heading>
            <p>Learn how to participate in debates, submit motions, and use CHASE effectively.</p>
          </Link>
          <Link to="/chase/user-manual/admin/getting-started" className={styles.roleCard}>
            <Heading as="h3">Admin Guide</Heading>
            <p>Learn how to set up conferences, manage users, and configure CHASE.</p>
          </Link>
        </div>
      </div>
    </section>
  );
}

function TechSection() {
  return (
    <section className={styles.techSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Built with Modern Tech
        </Heading>
        <p className={styles.sectionSubtitle}>
          A robust stack for reliable conference management
        </p>
        <div className={styles.techGrid}>
          <div className={styles.techItem}>Svelte & SvelteKit</div>
          <div className={styles.techItem}>TypeScript</div>
          <div className={styles.techItem}>PostgreSQL</div>
          <div className={styles.techItem}>GraphQL</div>
          <div className={styles.techItem}>Docker</div>
          <div className={styles.techItem}>OIDC Auth</div>
        </div>
      </div>
    </section>
  );
}

function InProductionSection() {
  return (
    <section className={styles.inProductionSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Powering Real Conferences
        </Heading>
        <p className={styles.sectionSubtitle}>
          CHASE is actively used to run committee sessions at DMUN's flagship conferences
        </p>
        <div className={styles.conferencesGrid}>
          <div className={styles.conferenceCard}>
            <Heading as="h3">MUN-SH</Heading>
            <p>Model United Nations Schleswig-Holstein in Kiel</p>
          </div>
          <div className={styles.conferenceCard}>
            <Heading as="h3">MUNBW</Heading>
            <p>Model United Nations Baden-Württemberg in Stuttgart</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <Heading as="h2">Ready to Get Started?</Heading>
        <p>
          CHASE is free, open source, and actively developed. Already tested at DMUN conferences,
          it's ready to power your next MUN event.
        </p>
        <div className={styles.ctaButtons}>
          <Link
            className="button button--primary button--lg"
            to="/chase/user-manual/introduction">
            Read Documentation
          </Link>
          <Link
            className="button button--primary button--lg"
            to="/chase/selfhost/getting-started">
            Self-Host Guide
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/chase/developer/setup">
            Developer Setup
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ChaseLanding(): ReactNode {
  return (
    <Layout
      title="CHASE - Conference Management"
      description="CHASE - Conference Hosting and Session Environment. Digital tools for managing Model United Nations committee sessions.">
      <HeroSection />
      <main>
        <FeaturesSection />
        <TechSection />
        <InProductionSection />
        <RolesSection />
        <CTASection />
      </main>
    </Layout>
  );
}
