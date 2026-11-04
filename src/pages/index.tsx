import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { chaseManual } from '@site/src/lib/appManuals';
import { useDelegatorManual } from '@site/src/lib/useDelegatorManual';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, { translate } from '@docusaurus/Translate';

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
          <Translate id="homepage.hero.description">
            Open source software suite for organizing and running Model United Nations conferences.
          </Translate>
          {' '}
          <Translate
            id="homepage.hero.builtBy"
            values={{
              dmunLink: (
                <a href="https://dmun.de" target="_blank" rel="noopener noreferrer">
                  DMUN e.V.
                </a>
              ),
            }}>
            {'Built by {dmunLink}'}
          </Translate>
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/chase">
            <Translate id="homepage.hero.exploreChase">Explore CHASE</Translate>
          </Link>
          <Link
            className="button button--primary button--lg"
            to="/delegator">
            <Translate id="homepage.hero.exploreDelegator">Explore DELEGATOR</Translate>
          </Link>
        </div>
      </div>
    </header>
  );
}

// App Card Component
type AppCardProps = {
  title: ReactNode;
  description: ReactNode;
  features: ReactNode[];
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
            <Translate id="homepage.apps.learnMore">Learn More</Translate>
          </Link>
          <Link className="button button--secondary" to={docsHref}>
            <Translate id="homepage.apps.documentation">Documentation</Translate>
          </Link>
        </div>
      </div>
    </div>
  );
}

// Apps Showcase Section
function AppsShowcase() {
  const delegatorManual = useDelegatorManual();
  const apps: AppCardProps[] = [
    {
      title: 'CHASE',
      description: (
        <Translate id="homepage.apps.chase.description">
          Conference management software for running MUN committee sessions.
        </Translate>
      ),
      features: [
        <Translate key="1" id="homepage.apps.chase.feature1">Digital speakers lists</Translate>,
        <Translate key="2" id="homepage.apps.chase.feature2">Voting procedures</Translate>,
        <Translate key="3" id="homepage.apps.chase.feature3">Resolution editing</Translate>,
        <Translate key="4" id="homepage.apps.chase.feature4">Session management</Translate>,
      ],
      href: '/chase',
      docsHref: chaseManual(),
      accentClass: styles.chaseAccent,
    },
    {
      title: 'DELEGATOR',
      description: (
        <Translate id="homepage.apps.delegator.description">
          Registration and delegation management for MUN conferences.
        </Translate>
      ),
      features: [
        <Translate key="1" id="homepage.apps.delegator.feature1">Online registration</Translate>,
        <Translate key="2" id="homepage.apps.delegator.feature2">Delegation management</Translate>,
        <Translate key="3" id="homepage.apps.delegator.feature3">Application review</Translate>,
        <Translate key="4" id="homepage.apps.delegator.feature4">Payment tracking</Translate>,
      ],
      href: '/delegator',
      docsHref: delegatorManual(),
      accentClass: styles.delegatorAccent,
    },
    {
      title: <Translate id="homepage.apps.tools.title">Tools</Translate>,
      description: (
        <Translate id="homepage.apps.tools.description">
          Utility tools for conference organization and management.
        </Translate>
      ),
      features: [
        <Translate key="1" id="homepage.apps.tools.feature1">Badge Generator</Translate>,
        <Translate key="2" id="homepage.apps.tools.feature2">Streamline orchestration</Translate>,
        <Translate key="3" id="homepage.apps.tools.feature3">And more coming soon</Translate>,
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
          <Translate id="homepage.apps.title">The MUNify Suite</Translate>
        </Heading>
        <p className={styles.sectionSubtitle}>
          <Translate id="homepage.apps.subtitle">
            Everything you need to run a successful Model United Nations conference
          </Translate>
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
          <Heading as="h2">
            <Translate id="homepage.mission.title">Our Mission</Translate>
          </Heading>
          <p>
            <Translate id="homepage.mission.paragraph1">
              MUNify aims to democratize access to professional conference management tools
              for Model United Nations events worldwide. By providing free, open-source software,
              we enable organizers to focus on what matters most: creating transformative
              educational experiences for young people interested in international politics
              and diplomacy.
            </Translate>
          </p>
          <p>
            <Translate
              id="homepage.mission.paragraph2"
              values={{
                dmun: <strong>Deutsche Model United Nations e.V.</strong>,
              }}>
              {'Developed by {dmun}, a German non-profit organization with NGO status at the United Nations, MUNify represents our commitment to sharing our expertise with the global MUN community.'}
            </Translate>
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
        <Heading as="h2">
          <Translate id="homepage.oss.title">Open Source Spirit</Translate>
        </Heading>
        <p className={styles.sectionSubtitle}>
          <Translate id="homepage.oss.subtitle">
            MUNify is built in the open, for the community, by the community
          </Translate>
        </p>
        <div className={styles.ossGrid}>
          <div className={styles.ossCard}>
            <Heading as="h3">
              <Translate id="homepage.oss.freeForever.title">Free Forever</Translate>
            </Heading>
            <p>
              <Translate id="homepage.oss.freeForever.description">
                MUNify is and will always be free to use. No hidden costs,
                no premium tiers, no vendor lock-in.
              </Translate>
            </p>
          </div>
          <div className={styles.ossCard}>
            <Heading as="h3">
              <Translate id="homepage.oss.openSource.title">Open Source</Translate>
            </Heading>
            <p>
              <Translate id="homepage.oss.openSource.description">
                All our code is available on GitHub under the AGPL-3.0 license.
                Inspect, modify, and contribute.
              </Translate>
            </p>
          </div>
          <div className={styles.ossCard}>
            <Heading as="h3">
              <Translate id="homepage.oss.selfHosted.title">Self-Hosted</Translate>
            </Heading>
            <p>
              <Translate id="homepage.oss.selfHosted.description">
                Run MUNify on your own infrastructure. Your data stays with you,
                and you have full control over your deployment.
              </Translate>
            </p>
          </div>
          <div className={styles.ossCard}>
            <Heading as="h3">
              <Translate id="homepage.oss.communityDriven.title">Community Driven</Translate>
            </Heading>
            <p>
              <Translate id="homepage.oss.communityDriven.description">
                Built by MUN organizers, for MUN organizers. Your feedback
                shapes the future of MUNify.
              </Translate>
            </p>
          </div>
        </div>
        <div className={styles.ossActions}>
          <Link
            className="button button--primary button--lg"
            href="https://github.com/DeutscheModelUnitedNations">
            <Translate id="homepage.oss.viewOnGithub">View on GitHub</Translate>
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
        <Heading as="h2">
          <Translate id="homepage.about.title">About DMUN</Translate>
        </Heading>
        <p>
          <Translate
            id="homepage.about.paragraph1"
            values={{
              dmun: <strong>Deutsche Model United Nations e.V.</strong>,
            }}>
            {'{dmun} is a German non-profit organization founded in 2003. We organize three major Model UN conferences annually, each attracting approximately 400 participants aged 15-21.'}
          </Translate>
        </p>
        <p>
          <Translate id="homepage.about.paragraph2">
            Since 2012, we hold NGO status with the United Nations Economic and Social Council,
            enabling us to advocate for youth political engagement at the international level.
          </Translate>
        </p>
        <div className={styles.aboutActions}>
          <Link
            className="button button--secondary"
            href="https://dmun.de"
            target="_blank"
            rel="noopener noreferrer">
            <Translate id="homepage.about.learnMore">Learn More About DMUN</Translate>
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
      title={translate({ id: 'homepage.meta.title', message: 'Home' })}
      description={translate({
        id: 'homepage.meta.description',
        message: 'MUNify - Modern tools for Model United Nations conferences. Open source software suite by DMUN e.V.',
      })}>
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
