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
        <Heading as="h1" className="hero__title">
          CHASE
        </Heading>
        <p className="hero__subtitle">
          Conference Hosting and Session Environment
        </p>
        <p className={styles.heroDescription}>
          Digital tools for managing Model United Nations committee sessions.
          Speakers lists, voting, and session management in one place.
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/chase/user-manual/introduction">
            Read the Docs
          </Link>
          <Link
            className="button button--secondary button--lg"
            href="https://github.com/DeutscheModelUnitedNations/munify-chase">
            View on GitHub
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

function CTASection() {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <Heading as="h2">Ready to Get Started?</Heading>
        <p>
          CHASE is free, open source, and ready to power your next MUN conference.
        </p>
        <div className={styles.ctaButtons}>
          <Link
            className="button button--primary button--lg"
            to="/chase/user-manual/introduction">
            Read Documentation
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
        <RolesSection />
        <CTASection />
      </main>
    </Layout>
  );
}
