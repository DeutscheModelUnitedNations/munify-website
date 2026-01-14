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
        <img src="/img/delegator.png" alt="DELEGATOR" className={styles.heroLogo} />
        <Heading as="h1" className="hero__title">
          DELEGATOR
        </Heading>
        <p className="hero__subtitle">
          Registration and Delegation Management
        </p>
        <p className={styles.heroDescription}>
          Unified registration platform for MUN conferences. Participants can register
          individually or as groups, track their progress through a personal dashboard,
          and stay informed throughout the entire process.
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/delegator/user-manual/introduction">
            Read the Docs
          </Link>
          <Link
            className="button button--primary button--lg"
            href="https://github.com/DeutscheModelUnitedNations/munify-delegator">
            View on GitHub
          </Link>
          <Link
            className="button button--primary button--lg"
            href="https://delegator.munify.cloud">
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
      title: 'Online Registration',
      description: 'Accept applications from individuals and delegations through a user-friendly online form. Customizable fields and document uploads.',
    },
    {
      title: 'Delegation Management',
      description: 'Supervisors can create delegations, invite members, and track their group\'s registration progress.',
    },
    {
      title: 'Application Review',
      description: 'Streamlined review workflow for your team. Score applications, add notes, and make decisions efficiently.',
    },
    {
      title: 'Payment Tracking',
      description: 'Track registration fees and payment status. Integration-ready for payment processors.',
    },
    {
      title: 'Automated Communications',
      description: 'Customizable email templates for confirmations, reminders, and status updates. Keep participants informed.',
    },
    {
      title: 'Reporting & Analytics',
      description: 'Generate reports on registration progress, demographics, and more. Export data for further analysis.',
    },
    {
      title: 'Works with CHASE',
      description: 'Seamlessly integrates with MUNify CHASE for session management. One ecosystem for your entire conference.',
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

function TechSection() {
  return (
    <section className={styles.techSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Built with Modern Tech
        </Heading>
        <p className={styles.sectionSubtitle}>
          A robust stack for reliable registration management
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
          <Link to="/delegator/user-manual/participant/getting-started" className={styles.roleCard}>
            <Heading as="h3">Participant Guide</Heading>
            <p>Register for a conference and track your application status.</p>
          </Link>
          <Link to="/delegator/user-manual/supervisor/getting-started" className={styles.roleCard}>
            <Heading as="h3">Supervisor Guide</Heading>
            <p>Manage your school or group delegation's registration.</p>
          </Link>
          <Link to="/delegator/user-manual/reviewer/getting-started" className={styles.roleCard}>
            <Heading as="h3">Reviewer Guide</Heading>
            <p>Evaluate applications and manage the review queue.</p>
          </Link>
          <Link to="/delegator/user-manual/participant-care/getting-started" className={styles.roleCard}>
            <Heading as="h3">PC / PM Guide</Heading>
            <p>Handle participant communications and project logistics.</p>
          </Link>
          <Link to="/delegator/user-manual/admin/getting-started" className={styles.roleCard}>
            <Heading as="h3">Admin Guide</Heading>
            <p>Configure the system and manage the conference.</p>
          </Link>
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
          DELEGATOR is actively used to manage registration for DMUN's flagship conferences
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
          DELEGATOR is free, open source, and battle-tested at real conferences.
          Start managing your registrations today.
        </p>
        <div className={styles.ctaButtons}>
          <Link
            className="button button--primary button--lg"
            to="/delegator/user-manual/introduction">
            Read Documentation
          </Link>
          <Link
            className="button button--primary button--lg"
            to="/delegator/selfhost/getting-started">
            Self-Host Guide
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/delegator/developer/setup">
            Developer Setup
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function DelegatorLanding(): ReactNode {
  return (
    <Layout
      title="DELEGATOR - Registration Management"
      description="DELEGATOR - Registration and Delegation Management for Model United Nations conferences.">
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
