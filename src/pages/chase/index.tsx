import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { chaseManual } from '@site/src/lib/appManuals';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, { translate } from '@docusaurus/Translate';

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
          <Translate id="chase.hero.subtitle">CHAiring SoftwarE</Translate>
        </p>
        <p className={styles.heroDescription}>
          <Translate id="chase.hero.description">
            Conference management software for running MUN committee sessions.
            Manage debates with digital speakers lists, voting systems, and resolution editing -
            all synchronized in real-time across all participants.
          </Translate>
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            href={chaseManual()}>
            <Translate id="chase.hero.readDocs">Read the Docs</Translate>
          </Link>
          <Link
            className="button button--primary button--lg"
            href="https://github.com/DeutscheModelUnitedNations/munify-chase">
            <Translate id="chase.hero.viewGithub">View on GitHub</Translate>
          </Link>
          <Link
            className="button button--primary button--lg"
            href="https://chase.munify.cloud">
            <Translate id="chase.hero.seeItLive">See it Live</Translate>
          </Link>
        </div>
      </div>
    </header>
  );
}

type FeatureProps = {
  title: ReactNode;
  description: ReactNode;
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
      title: <Translate id="chase.features.speakersList.title">Speakers List Management</Translate>,
      description: <Translate id="chase.features.speakersList.description">Run the General Speakers List and Points of Information queues with live timers. Add, remove, and reorder speakers in real time.</Translate>,
    },
    {
      title: <Translate id="chase.features.voting.title">Digital Voting</Translate>,
      description: <Translate id="chase.features.voting.description">Show-of-hands, roll-call, and device-based voting, with automatic tallying against simple, absolute, and two-thirds majorities.</Translate>,
    },
    {
      title: <Translate id="chase.features.resolutions.title">Collaborative Resolutions</Translate>,
      description: <Translate id="chase.features.resolutions.description">Draft, sponsor, and amend resolutions together in a real-time editor, with clause-by-clause voting and full version history.</Translate>,
    },
    {
      title: <Translate id="chase.features.attendance.title">Attendance & NSA Tracking</Translate>,
      description: <Translate id="chase.features.attendance.description">Digital roll call and quorum tracking, plus QR-badge check-in for non-state actors moving between committees.</Translate>,
    },
    {
      title: <Translate id="chase.features.multiRole.title">Multi-Role Support</Translate>,
      description: <Translate id="chase.features.multiRole.description">Tailored interfaces for Participants, Chairs, and Admins. Each role sees exactly what they need.</Translate>,
    },
    {
      title: <Translate id="chase.features.realtime.title">Real-Time & Offline-First</Translate>,
      description: <Translate id="chase.features.realtime.description">Changes sync instantly across every connected device, and the app keeps working through a dropped connection.</Translate>,
    },
    {
      title: <Translate id="chase.features.selfHosted.title">Self-Hosted or Native Desktop</Translate>,
      description: <Translate id="chase.features.selfHosted.description">Deploy on your own infrastructure, or install the native desktop app for Windows, macOS, and Linux.</Translate>,
    },
    {
      title: <Translate id="chase.features.delegator.title">Works with DELEGATOR</Translate>,
      description: <Translate id="chase.features.delegator.description">Seamlessly integrates with MUNify DELEGATOR for participant management. One ecosystem for your entire conference.</Translate>,
    },
  ];

  return (
    <section className={styles.featuresSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <Translate id="chase.features.title">Features</Translate>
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
          <Translate id="chase.roles.title">Documentation by Role</Translate>
        </Heading>
        <p className={styles.sectionSubtitle}>
          <Translate id="chase.roles.subtitle">Find the documentation that fits your needs</Translate>
        </p>
        <div className={styles.rolesGrid}>
          <Link href={chaseManual('user-manual/chair/getting-started')} className={styles.roleCard}>
            <Heading as="h3">
              <Translate id="chase.roles.chair.title">Chair Guide</Translate>
            </Heading>
            <p>
              <Translate id="chase.roles.chair.description">
                Learn how to manage committee sessions, speakers lists, and voting procedures.
              </Translate>
            </p>
          </Link>
          <Link href={chaseManual('user-manual/participant/getting-started')} className={styles.roleCard}>
            <Heading as="h3">
              <Translate id="chase.roles.participant.title">Participant Guide</Translate>
            </Heading>
            <p>
              <Translate id="chase.roles.participant.description">
                Learn how to participate in debates, vote, and use CHASE effectively as a delegate, spectator, or NSA.
              </Translate>
            </p>
          </Link>
          <Link href={chaseManual('user-manual/admin/getting-started')} className={styles.roleCard}>
            <Heading as="h3">
              <Translate id="chase.roles.admin.title">Admin Guide</Translate>
            </Heading>
            <p>
              <Translate id="chase.roles.admin.description">
                Learn how to set up conferences, manage users, and configure CHASE.
              </Translate>
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}

function HostingSection() {
  return (
    <section className={styles.hostingSection}>
      <div className="container">
        <div className={styles.hostingCard}>
          <div className={styles.hostingText}>
            <Heading as="h2">
              <Translate id="chase.hosting.title">Can't self-host? We've got you covered.</Translate>
            </Heading>
            <p>
              <Translate id="chase.hosting.description">
                If setting up your own server isn't an option, we may be able to host and operate
                CHASE for your conference. This is especially practical for smaller conferences.
                Depending on the scope, a service fee may apply.
              </Translate>
            </p>
            <Link
              className="button button--primary button--lg"
              href="mailto:vorstand@dmun.de">
              <Translate id="chase.hosting.cta">Get in touch → vorstand@dmun.de</Translate>
            </Link>
          </div>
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
          <Translate id="chase.tech.title">Built with Modern Tech</Translate>
        </Heading>
        <p className={styles.sectionSubtitle}>
          <Translate id="chase.tech.subtitle">A robust stack for reliable conference management</Translate>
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
          <Translate id="chase.production.title">Powering Real Conferences</Translate>
        </Heading>
        <p className={styles.sectionSubtitle}>
          <Translate id="chase.production.subtitle">
            CHASE is actively used to run committee sessions at DMUN's flagship conferences
          </Translate>
        </p>
        <div className={styles.conferencesGrid}>
          <div className={styles.conferenceCard}>
            <Heading as="h3">MUN-SH</Heading>
            <p>
              <Translate id="chase.production.munsh">
                Model United Nations Schleswig-Holstein in Kiel
              </Translate>
            </p>
          </div>
          <div className={styles.conferenceCard}>
            <Heading as="h3">MUNBW</Heading>
            <p>
              <Translate id="chase.production.munbw">
                Model United Nations Baden-Württemberg in Stuttgart
              </Translate>
            </p>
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
        <Heading as="h2">
          <Translate id="chase.cta.title">Ready to Get Started?</Translate>
        </Heading>
        <p>
          <Translate id="chase.cta.description">
            CHASE is free, open source, and actively developed. Already tested at DMUN conferences,
            it's ready to power your next MUN event.
          </Translate>
        </p>
        <div className={styles.ctaButtons}>
          <Link
            className="button button--primary button--lg"
            href={chaseManual()}>
            <Translate id="chase.cta.readDocs">Read Documentation</Translate>
          </Link>
          <Link
            className="button button--primary button--lg"
            to="/chase/selfhost/getting-started">
            <Translate id="chase.cta.selfHost">Self-Host Guide</Translate>
          </Link>
          <Link
            className="button button--secondary button--lg"
            href="https://github.com/DeutscheModelUnitedNations/munify-chase">
            <Translate id="chase.cta.github">View on GitHub</Translate>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ChaseLanding(): ReactNode {
  return (
    <Layout
      title={translate({ id: 'chase.meta.title', message: 'CHASE - Conference Management' })}
      description={translate({
        id: 'chase.meta.description',
        message: 'CHASE - CHAiring SoftwarE. Digital tools for managing Model United Nations committee sessions.',
      })}>
      <HeroSection />
      <RolesSection />
      <main>
        <HostingSection />
        <FeaturesSection />
        <TechSection />
        <InProductionSection />
        <CTASection />
      </main>
    </Layout>
  );
}
