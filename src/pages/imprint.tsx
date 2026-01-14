import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, { translate } from '@docusaurus/Translate';

import styles from './legal.module.css';

export default function Imprint(): ReactNode {
  return (
    <Layout
      title={translate({ id: 'imprint.meta.title', message: 'Impressum' })}
      description={translate({
        id: 'imprint.meta.description',
        message: 'Impressum - Legal Notice for MUNify by Deutsche Model United Nations e.V.',
      })}>
      <main className={styles.legalPage}>
        <div className="container">
          <Heading as="h1">
            <Translate id="imprint.title">Impressum</Translate>
          </Heading>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="imprint.legal.title">Angaben gemäß § 5 TMG</Translate>
            </Heading>
            <div className={styles.contactInfo}>
              <p><strong>Deutsche Model United Nations (DMUN) e.V.</strong></p>
              <p>Birkenweg 1</p>
              <p>24235 Laboe</p>
              <p><Translate id="imprint.legal.country">Deutschland</Translate></p>
            </div>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="imprint.represented.title">Vertreten durch</Translate>
            </Heading>
            <p>
              <Translate
                id="imprint.represented.board"
                values={{ label: <strong><Translate id="imprint.represented.boardLabel">Vorstand:</Translate></strong> }}>
                {'{label} Tade Strehk (Vorsitzender), Jasper Dannenbaum, Emilia Hummel, Maximilian Ilzhöfer, Joshua Mayer, Frederik Schissler, Emily Siegel, Wiebke Wacker'}
              </Translate>
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="imprint.contact.title">Kontakt</Translate>
            </Heading>
            <div className={styles.contactInfo}>
              <p><strong><Translate id="imprint.contact.phone">Telefon:</Translate></strong> +49 4343 4929433</p>
              <p><strong><Translate id="imprint.contact.email">E-Mail:</Translate></strong> vorstand@dmun.de</p>
              <p><strong><Translate id="imprint.contact.website">Website:</Translate></strong> <Link href="https://www.dmun.de">www.dmun.de</Link></p>
            </div>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="imprint.registry.title">Registereintrag</Translate>
            </Heading>
            <div className={styles.contactInfo}>
              <p><strong><Translate id="imprint.registry.court">Registergericht:</Translate></strong> Amtsgericht Stuttgart</p>
              <p><strong><Translate id="imprint.registry.number">Registernummer:</Translate></strong> VR 6921</p>
              <p><strong><Translate id="imprint.registry.vatId">Umsatzsteuer-ID:</Translate></strong> DE238582245</p>
            </div>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="imprint.responsible.title">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</Translate>
            </Heading>
            <p>
              <Translate id="imprint.responsible.person">Tade Strehk (Vorstandsvorsitzender)</Translate><br />
              <Translate id="imprint.responsible.address">Anschrift wie oben</Translate>
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="imprint.dpo.title">Datenschutzbeauftragter</Translate>
            </Heading>
            <div className={styles.contactInfo}>
              <p><strong>Dr. Wolfram Konertz</strong></p>
              <p><strong><Translate id="imprint.dpo.email">E-Mail:</Translate></strong> datenschutz@dmun.de</p>
            </div>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="imprint.odr.title">EU-Streitschlichtung</Translate>
            </Heading>
            <p>
              <Translate
                id="imprint.odr.description"
                values={{
                  link: <Link href="https://ec.europa.eu/consumers/odr/">https://ec.europa.eu/consumers/odr/</Link>,
                }}>
                {'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: {link}'}
              </Translate>
            </p>
            <p>
              <Translate id="imprint.odr.email">
                Unsere E-Mail-Adresse finden Sie oben im Impressum.
              </Translate>
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="imprint.dispute.title">Verbraucherstreitbeilegung / Universalschlichtungsstelle</Translate>
            </Heading>
            <p>
              <Translate id="imprint.dispute.description">
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
              </Translate>
            </p>
          </section>
        </div>
      </main>
    </Layout>
  );
}
