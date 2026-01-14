import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, { translate } from '@docusaurus/Translate';

import styles from './index.module.css';

function HeroSection() {
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          <Translate id="tools.hero.title">MUNify Tools</Translate>
        </Heading>
        <p className="hero__subtitle">
          <Translate id="tools.hero.subtitle">Utility Tools for Conference Organization</Translate>
        </p>
        <p className={styles.heroDescription}>
          <Translate id="tools.hero.description">
            A collection of helpful tools for organizing and running
            Model United Nations conferences.
          </Translate>
        </p>
      </div>
    </header>
  );
}

type ToolCardProps = {
  title: ReactNode;
  description: ReactNode;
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
          <Translate id="tools.toolCard.documentation">Documentation</Translate>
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
      title: <Translate id="tools.badgeGenerator.title">Badge Generator</Translate>,
      description: <Translate id="tools.badgeGenerator.description">Create professional conference badges and country placards. Supports custom templates, bulk generation, and various output formats.</Translate>,
      docsHref: '/tools/badge-generator/getting-started',
      githubHref: 'https://github.com/DeutscheModelUnitedNations/badgeGenerator',
    },
    {
      title: <Translate id="tools.streamline.title">Streamline</Translate>,
      description: <Translate id="tools.streamline.description">Orchestration and synchronization service for coordinating multiple MUNify applications. Keeps your services in sync.</Translate>,
      docsHref: '/tools/streamline/getting-started',
      githubHref: 'https://github.com/DeutscheModelUnitedNations/munify-streamline',
    },
  ];

  return (
    <section className={styles.toolsSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          <Translate id="tools.available.title">Available Tools</Translate>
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
          <Translate id="tools.other.title">Other Tools</Translate>
        </Heading>
        <p className={styles.sectionSubtitle}>
          <Translate id="tools.other.subtitle">Additional utilities available in the DMUN organization</Translate>
        </p>
        <div className={styles.otherGrid}>
          <div className={styles.otherCard}>
            <Heading as="h4">Masterplan Slack</Heading>
            <p>
              <Translate id="tools.other.masterplan.description">
                Convert masterplans from Google Sheets into Slack calendar messages.
              </Translate>
            </p>
            <Link href="https://github.com/DeutscheModelUnitedNations/masterplan-slack">
              <Translate id="tools.other.viewOnGithub">View on GitHub</Translate>
            </Link>
          </div>
          <div className={styles.otherCard}>
            <Heading as="h4">MUNify Quest</Heading>
            <p>
              <Translate id="tools.other.quest.description">
                Conference gamification tool (in development).
              </Translate>
            </p>
            <Link href="https://github.com/DeutscheModelUnitedNations/munify-quest">
              <Translate id="tools.other.viewOnGithub">View on GitHub</Translate>
            </Link>
          </div>
          <div className={styles.otherCard}>
            <Heading as="h4">MUNify Stock</Heading>
            <p>
              <Translate id="tools.other.stock.description">
                Inventory management for conference materials (planned).
              </Translate>
            </p>
            <Link href="https://github.com/DeutscheModelUnitedNations/munify-stock">
              <Translate id="tools.other.viewOnGithub">View on GitHub</Translate>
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
        <Heading as="h2">
          <Translate id="tools.cta.title">Want to Contribute?</Translate>
        </Heading>
        <p>
          <Translate id="tools.cta.description">
            All MUNify tools are open source. Contribute features, report bugs, or build your own tools.
          </Translate>
        </p>
        <div className={styles.ctaButtons}>
          <Link
            className="button button--primary button--lg"
            href="https://github.com/DeutscheModelUnitedNations">
            <Translate id="tools.cta.viewRepos">View All Repositories</Translate>
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/tools/developer/contributing">
            <Translate id="tools.cta.contributing">Contributing Guide</Translate>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ToolsLanding(): ReactNode {
  return (
    <Layout
      title={translate({ id: 'tools.meta.title', message: 'MUNify Tools' })}
      description={translate({
        id: 'tools.meta.description',
        message: 'Utility tools for organizing and running Model United Nations conferences.',
      })}>
      <HeroSection />
      <main>
        <ToolsSection />
        <OtherToolsSection />
        <CTASection />
      </main>
    </Layout>
  );
}
