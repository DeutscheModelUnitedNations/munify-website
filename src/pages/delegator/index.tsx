import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useDelegatorManual } from '@site/src/lib/useDelegatorManual';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, { translate } from '@docusaurus/Translate';

import styles from './index.module.css';

function HeroSection() {
  const manual = useDelegatorManual();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <img src="/img/delegator.png" alt="DELEGATOR" className={styles.heroLogo} />
        <Heading as="h1" className="hero__title">
          DELEGATOR
        </Heading>
        <p className="hero__subtitle">
          <Translate id="delegator.hero.subtitle">Registration and Delegation Management</Translate>
        </p>
        <p className={styles.heroDescription}>
          <Translate id="delegator.hero.description">
            Unified registration platform for MUN conferences. Participants can register
            individually or as groups, track their progress through a personal dashboard,
            and stay informed throughout the entire process.
          </Translate>
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            href={manual()}>
            <Translate id="delegator.hero.readDocs">Read the Docs</Translate>
          </Link>
          <Link
            className="button button--primary button--lg"
            href="https://github.com/DeutscheModelUnitedNations/munify-delegator">
            <Translate id="delegator.hero.viewGithub">View on GitHub</Translate>
          </Link>
          <Link
            className="button button--primary button--lg"
            href="https://delegator.munify.cloud">
            <Translate id="delegator.hero.seeItLive">See it Live</Translate>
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
      title: <Translate id="delegator.features.registration.title">Online Registration</Translate>,
      description: <Translate id="delegator.features.registration.description">Accept applications from individuals and delegations through a user-friendly online form. Customizable fields and document uploads.</Translate>,
    },
    {
      title: <Translate id="delegator.features.delegation.title">Delegation Management</Translate>,
      description: <Translate id="delegator.features.delegation.description">Supervisors can create delegations, invite members, and track their group's registration progress.</Translate>,
    },
    {
      title: <Translate id="delegator.features.review.title">Application Review</Translate>,
      description: <Translate id="delegator.features.review.description">Streamlined review workflow for your team. Score applications, add notes, and make decisions efficiently.</Translate>,
    },
    {
      title: <Translate id="delegator.features.payment.title">Payment Tracking</Translate>,
      description: <Translate id="delegator.features.payment.description">Track registration fees and payment status. Integration-ready for payment processors.</Translate>,
    },
    {
      title: <Translate id="delegator.features.communications.title">Automated Communications</Translate>,
      description: <Translate id="delegator.features.communications.description">Customizable email templates for confirmations, reminders, and status updates. Keep participants informed.</Translate>,
    },
    {
      title: <Translate id="delegator.features.reporting.title">Reporting & Analytics</Translate>,
      description: <Translate id="delegator.features.reporting.description">Generate reports on registration progress, demographics, and more. Export data for further analysis.</Translate>,
    },
    {
      title: <Translate id="delegator.features.chase.title">Works with CHASE</Translate>,
      description: <Translate id="delegator.features.chase.description">Seamlessly integrates with MUNify CHASE for session management. One ecosystem for your entire conference.</Translate>,
    },
  ];

  return (
    <section className={styles.featuresSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <Translate id="delegator.features.title">Features</Translate>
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
          <Translate id="delegator.tech.title">Built with Modern Tech</Translate>
        </Heading>
        <p className={styles.sectionSubtitle}>
          <Translate id="delegator.tech.subtitle">A robust stack for reliable registration management</Translate>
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
  const manual = useDelegatorManual();
  return (
    <section className={styles.rolesSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <Translate id="delegator.roles.title">Documentation by Role</Translate>
        </Heading>
        <p className={styles.sectionSubtitle}>
          <Translate id="delegator.roles.subtitle">Find the documentation that fits your needs</Translate>
        </p>
        <div className={styles.rolesGrid}>
          <Link href={manual('user-manual/participant/registration')} className={styles.roleCard}>
            <Heading as="h3">
              <Translate id="delegator.roles.participant.title">Participant Guide</Translate>
            </Heading>
            <p>
              <Translate id="delegator.roles.participant.description">
                Register for a conference and track your application status.
              </Translate>
            </p>
          </Link>
          <Link href={manual('user-manual/participant/dashboard#supervisors')} className={styles.roleCard}>
            <Heading as="h3">
              <Translate id="delegator.roles.supervisor.title">Supervisor Guide</Translate>
            </Heading>
            <p>
              <Translate id="delegator.roles.supervisor.description">
                Manage your school or group delegation's registration.
              </Translate>
            </p>
          </Link>
          <Link href={manual('user-manual/team/assignment#sighting')} className={styles.roleCard}>
            <Heading as="h3">
              <Translate id="delegator.roles.reviewer.title">Reviewer Guide</Translate>
            </Heading>
            <p>
              <Translate id="delegator.roles.reviewer.description">
                Evaluate applications and manage the review queue.
              </Translate>
            </p>
          </Link>
          <Link href={manual('user-manual/team/assignment')} className={styles.roleCard}>
            <Heading as="h3">
              <Translate id="delegator.roles.pc.title">PC / PM Guide</Translate>
            </Heading>
            <p>
              <Translate id="delegator.roles.pc.description">
                Handle participant communications and project logistics.
              </Translate>
            </p>
          </Link>
          <Link href={manual('user-manual/team/configuration')} className={styles.roleCard}>
            <Heading as="h3">
              <Translate id="delegator.roles.admin.title">Admin Guide</Translate>
            </Heading>
            <p>
              <Translate id="delegator.roles.admin.description">
                Configure the system and manage the conference.
              </Translate>
            </p>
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
          <Translate id="delegator.production.title">Powering Real Conferences</Translate>
        </Heading>
        <p className={styles.sectionSubtitle}>
          <Translate id="delegator.production.subtitle">
            DELEGATOR is actively used to manage registration for DMUN's flagship conferences
          </Translate>
        </p>
        <div className={styles.conferencesGrid}>
          <div className={styles.conferenceCard}>
            <Heading as="h3">MUN-SH</Heading>
            <p>
              <Translate id="delegator.production.munsh">
                Model United Nations Schleswig-Holstein in Kiel
              </Translate>
            </p>
          </div>
          <div className={styles.conferenceCard}>
            <Heading as="h3">MUNBW</Heading>
            <p>
              <Translate id="delegator.production.munbw">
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
  const manual = useDelegatorManual();
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <Heading as="h2">
          <Translate id="delegator.cta.title">Ready to Get Started?</Translate>
        </Heading>
        <p>
          <Translate id="delegator.cta.description">
            DELEGATOR is free, open source, and battle-tested at real conferences.
            Start managing your registrations today.
          </Translate>
        </p>
        <div className={styles.ctaButtons}>
          <Link
            className="button button--primary button--lg"
            href={manual()}>
            <Translate id="delegator.cta.readDocs">Read Documentation</Translate>
          </Link>
          <Link
            className="button button--primary button--lg"
            to="/delegator/selfhost/getting-started">
            <Translate id="delegator.cta.selfHost">Self-Host Guide</Translate>
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/delegator/developer/setup">
            <Translate id="delegator.cta.devSetup">Developer Setup</Translate>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function DelegatorLanding(): ReactNode {
  return (
    <Layout
      title={translate({ id: 'delegator.meta.title', message: 'DELEGATOR - Registration Management' })}
      description={translate({
        id: 'delegator.meta.description',
        message: 'DELEGATOR - Registration and Delegation Management for Model United Nations conferences.',
      })}>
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
