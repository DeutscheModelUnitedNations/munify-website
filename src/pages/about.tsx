import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, { translate } from '@docusaurus/Translate';

import styles from './about.module.css';

export default function About(): ReactNode {
  return (
    <Layout
      title={translate({ id: 'about.meta.title', message: 'About' })}
      description={translate({
        id: 'about.meta.description',
        message: 'About MUNify and Deutsche Model United Nations e.V.',
      })}>
      <main className={styles.aboutPage}>
        <div className="container">
          <Heading as="h1">
            <Translate id="about.title">About MUNify</Translate>
          </Heading>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="about.mission.title">Our Mission</Translate>
            </Heading>
            <p>
              <Translate id="about.mission.paragraph1">
                MUNify is an open-source software suite designed to make organizing
                Model United Nations conferences easier and more accessible. By providing
                free, professional-grade tools, we enable organizers worldwide to focus on
                what matters most: creating transformative educational experiences.
              </Translate>
            </p>
            <p>
              <Translate id="about.mission.paragraph2">
                Our software handles the technical aspects of conference management—from
                registration and delegation assignment to committee session management and
                voting—so organizers can concentrate on content and participant experience.
              </Translate>
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="about.dmun.title">About DMUN e.V.</Translate>
            </Heading>
            <p>
              <Translate
                id="about.dmun.intro"
                values={{
                  dmun: <strong>Deutsche Model United Nations e.V.</strong>,
                }}>
                {'{dmun} (DMUN) is a German non-profit organization founded in 2003. Our mission is "Politisches Handeln durch politische Bildung" (Political action through civic education).'}
              </Translate>
            </p>
            <p>
              <Translate id="about.dmun.conferences">
                We organize two major Model UN conferences annually in Germany:
              </Translate>
            </p>
            <ul>
              <li>
                <Translate
                  id="about.dmun.munsh"
                  values={{ munsh: <strong>Model United Nations Schleswig-Holstein</strong> }}>
                  {'{munsh} (MUN-SH) in Kiel'}
                </Translate>
              </li>
              <li>
                <Translate
                  id="about.dmun.munbw"
                  values={{ munbw: <strong>Model United Nations Baden-Württemberg</strong> }}>
                  {'{munbw} (MUNBW) in Stuttgart'}
                </Translate>
              </li>
            </ul>
            <p>
              <Translate id="about.dmun.participants">
                Each conference attracts approximately 400 participants aged 15-21,
                who engage in simulations of UN bodies while representing member states
                and NGOs.
              </Translate>
            </p>
            <p>
              <Translate
                id="about.dmun.special"
                values={{ icj: <em>International Court of Justice</em> }}>
                {'We also provide unique learning opportunities through special simulations like the {icj}, one of the few Moot Courts for high school students or exclusive crisis committees.'}
              </Translate>
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="about.ngo.title">UN NGO Status</Translate>
            </Heading>
            <p>
              <Translate id="about.ngo.description">
                Since 2012, DMUN has held NGO status with special consultative status
                at the United Nations Economic and Social Council (ECOSOC). This
                recognition enables us to participate in UN-level advocacy for youth
                political engagement and civic education.
              </Translate>
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="about.oss.title">Open Source Commitment</Translate>
            </Heading>
            <p>
              <Translate id="about.oss.intro">
                MUNify is released under the AGPL-3.0 license, ensuring it remains
                free and open for the entire MUN community. We believe that:
              </Translate>
            </p>
            <ul>
              <li><Translate id="about.oss.belief1">Quality conference tools should be accessible to all organizers</Translate></li>
              <li><Translate id="about.oss.belief2">Participants should not be charged extra for conference tooling</Translate></li>
              <li><Translate id="about.oss.belief3">Open source enables collaboration and improvement</Translate></li>
              <li><Translate id="about.oss.belief4">Transparency builds trust in the tools we use</Translate></li>
              <li><Translate id="about.oss.belief5">Community contributions make software better for everyone</Translate></li>
            </ul>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="about.involved.title">Get Involved</Translate>
            </Heading>
            <p>
              <Translate id="about.involved.intro">
                There are many ways to contribute to MUNify:
              </Translate>
            </p>
            <ul>
              <li>
                <Translate
                  id="about.involved.use"
                  values={{ action: <strong><Translate id="about.involved.use.action">Use it</Translate></strong> }}>
                  {'{action} - Deploy MUNify for your conference'}
                </Translate>
              </li>
              <li>
                <Translate
                  id="about.involved.report"
                  values={{ action: <strong><Translate id="about.involved.report.action">Report issues</Translate></strong> }}>
                  {'{action} - Help us identify and fix bugs'}
                </Translate>
              </li>
              <li>
                <Translate
                  id="about.involved.contribute"
                  values={{ action: <strong><Translate id="about.involved.contribute.action">Contribute code</Translate></strong> }}>
                  {'{action} - Submit pull requests'}
                </Translate>
              </li>
              <li>
                <Translate
                  id="about.involved.docs"
                  values={{ action: <strong><Translate id="about.involved.docs.action">Improve documentation</Translate></strong> }}>
                  {'{action} - Help others learn'}
                </Translate>
              </li>
              <li>
                <Translate
                  id="about.involved.spread"
                  values={{ action: <strong><Translate id="about.involved.spread.action">Spread the word</Translate></strong> }}>
                  {'{action} - Tell other organizers'}
                </Translate>
              </li>
            </ul>
            <div className={styles.actions}>
              <Link
                className="button button--primary"
                href="https://github.com/DeutscheModelUnitedNations">
                <Translate id="about.involved.github">GitHub Organization</Translate>
              </Link>
              <Link
                className="button button--secondary"
                href="https://dmun.de">
                <Translate id="about.involved.dmun">DMUN Website</Translate>
              </Link>
            </div>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="about.contact.title">Contact</Translate>
            </Heading>
            <p>
              <Translate
                id="about.contact.description"
                values={{
                  dmunLink: <Link href="https://dmun.de">dmun.de</Link>,
                }}>
                {'For questions about MUNify or DMUN, please visit {dmunLink} for contact information.'}
              </Translate>
            </p>
          </section>
        </div>
      </main>
    </Layout>
  );
}
