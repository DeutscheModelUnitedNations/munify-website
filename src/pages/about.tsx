import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './about.module.css';

export default function About(): ReactNode {
  return (
    <Layout
      title="About"
      description="About MUNify and Deutsche Model United Nations e.V.">
      <main className={styles.aboutPage}>
        <div className="container">
          <Heading as="h1">About MUNify</Heading>

          <section className={styles.section}>
            <Heading as="h2">Our Mission</Heading>
            <p>
              MUNify is an open-source software suite designed to make organizing
              Model United Nations conferences easier and more accessible. By providing
              free, professional-grade tools, we enable organizers worldwide to focus on
              what matters most: creating transformative educational experiences.
            </p>
            <p>
              Our software handles the technical aspects of conference management—from
              registration and delegation assignment to committee session management and
              voting—so organizers can concentrate on content and participant experience.
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">About DMUN e.V.</Heading>
            <p>
              <strong>Deutsche Model United Nations e.V.</strong> (DMUN) is a German
              non-profit organization founded in 2003. Our mission is "Politisches
              Handeln durch politische Bildung" (Political action through civic education).
            </p>
            <p>
              We organize two major Model UN conferences annually in Germany:
            </p>
            <ul>
              <li><strong>Model United Nations Schleswig-Holstein</strong> (MUN-SH) in Kiel</li>
              <li><strong>Model United Nations Baden-Württemberg</strong> (MUNBW) in Stuttgart</li>
            </ul>
            <p>
              Each conference attracts approximately 400 participants aged 15-21,
              who engage in simulations of UN bodies while representing member states
              and NGOs.
            </p>
            <p>
              We also provide unique learning opportunities through special simulations
              like the <em>International Court of Justice</em>, one of the few Moot Courts
              for high school students or exclusive crisis committees.
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">UN NGO Status</Heading>
            <p>
              Since 2012, DMUN has held NGO status with special consultative status
              at the United Nations Economic and Social Council (ECOSOC). This
              recognition enables us to participate in UN-level advocacy for youth
              political engagement and civic education.
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">Open Source Commitment</Heading>
            <p>
              MUNify is released under the AGPL-3.0 license, ensuring it remains
              free and open for the entire MUN community. We believe that:
            </p>
            <ul>
              <li>Quality conference tools should be accessible to all organizers</li>
              <li>Participants should not be charged extra for conference tooling</li>
              <li>Open source enables collaboration and improvement</li>
              <li>Transparency builds trust in the tools we use</li>
              <li>Community contributions make software better for everyone</li>
            </ul>
          </section>

          <section className={styles.section}>
            <Heading as="h2">Get Involved</Heading>
            <p>
              There are many ways to contribute to MUNify:
            </p>
            <ul>
              <li><strong>Use it</strong> - Deploy MUNify for your conference</li>
              <li><strong>Report issues</strong> - Help us identify and fix bugs</li>
              <li><strong>Contribute code</strong> - Submit pull requests</li>
              <li><strong>Improve documentation</strong> - Help others learn</li>
              <li><strong>Spread the word</strong> - Tell other organizers</li>
            </ul>
            <div className={styles.actions}>
              <Link
                className="button button--primary"
                href="https://github.com/DeutscheModelUnitedNations">
                GitHub Organization
              </Link>
              <Link
                className="button button--secondary"
                href="https://dmun.de">
                DMUN Website
              </Link>
            </div>
          </section>

          <section className={styles.section}>
            <Heading as="h2">Contact</Heading>
            <p>
              For questions about MUNify or DMUN, please visit{' '}
              <Link href="https://dmun.de">dmun.de</Link> for contact information.
            </p>
          </section>
        </div>
      </main>
    </Layout>
  );
}
