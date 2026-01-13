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
          MUNify Tools
        </Heading>
        <p className="hero__subtitle">
          Utility Tools for Conference Organization
        </p>
        <p className={styles.heroDescription}>
          A collection of helpful tools for organizing and running
          Model United Nations conferences.
        </p>
      </div>
    </header>
  );
}

type ToolCardProps = {
  title: string;
  description: string;
  docsHref: string;
  githubHref: string;
};

function ToolCard({ title, description, docsHref, githubHref }: ToolCardProps) {
  return (
    <div className={styles.toolCard}>
      <Heading as="h3">{title}</Heading>
      <p>{description}</p>
      <div className={styles.toolCardActions}>
        <Link className="button button--primary button--sm" to={docsHref}>
          Documentation
        </Link>
        <Link className="button button--secondary button--sm" href={githubHref}>
          GitHub
        </Link>
      </div>
    </div>
  );
}

function ToolsSection() {
  const tools: ToolCardProps[] = [
    {
      title: 'Badge Generator',
      description: 'Create professional conference badges and country placards. Supports custom templates, bulk generation, and various output formats.',
      docsHref: '/tools/badge-generator/getting-started',
      githubHref: 'https://github.com/DeutscheModelUnitedNations/badgeGenerator',
    },
    {
      title: 'Streamline',
      description: 'Orchestration and synchronization service for coordinating multiple MUNify applications. Keeps your services in sync.',
      docsHref: '/tools/streamline/getting-started',
      githubHref: 'https://github.com/DeutscheModelUnitedNations/munify-streamline',
    },
  ];

  return (
    <section className={styles.toolsSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Available Tools
        </Heading>
        <div className={styles.toolsGrid}>
          {tools.map((tool, idx) => (
            <ToolCard key={idx} {...tool} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OtherToolsSection() {
  return (
    <section className={styles.otherSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Other Tools
        </Heading>
        <p className={styles.sectionSubtitle}>
          Additional utilities available in the DMUN organization
        </p>
        <div className={styles.otherGrid}>
          <div className={styles.otherCard}>
            <Heading as="h4">Masterplan Slack</Heading>
            <p>Convert masterplans from Google Sheets into Slack calendar messages.</p>
            <Link href="https://github.com/DeutscheModelUnitedNations/masterplan-slack">
              View on GitHub
            </Link>
          </div>
          <div className={styles.otherCard}>
            <Heading as="h4">MUNify Quest</Heading>
            <p>Conference gamification tool (in development).</p>
            <Link href="https://github.com/DeutscheModelUnitedNations/munify-quest">
              View on GitHub
            </Link>
          </div>
          <div className={styles.otherCard}>
            <Heading as="h4">MUNify Stock</Heading>
            <p>Inventory management for conference materials (planned).</p>
            <Link href="https://github.com/DeutscheModelUnitedNations/munify-stock">
              View on GitHub
            </Link>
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
        <Heading as="h2">Want to Contribute?</Heading>
        <p>
          All MUNify tools are open source. Contribute features, report bugs, or build your own tools.
        </p>
        <div className={styles.ctaButtons}>
          <Link
            className="button button--primary button--lg"
            href="https://github.com/DeutscheModelUnitedNations">
            View All Repositories
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/tools/developer/contributing">
            Contributing Guide
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ToolsLanding(): ReactNode {
  return (
    <Layout
      title="MUNify Tools"
      description="Utility tools for organizing and running Model United Nations conferences.">
      <HeroSection />
      <main>
        <ToolsSection />
        <OtherToolsSection />
        <CTASection />
      </main>
    </Layout>
  );
}
