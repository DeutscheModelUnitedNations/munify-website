import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './legal.module.css';

export default function Imprint(): ReactNode {
  return (
    <Layout
      title="Impressum"
      description="Impressum - Legal Notice for MUNify by Deutsche Model United Nations e.V.">
      <main className={styles.legalPage}>
        <div className="container">
          <Heading as="h1">Impressum</Heading>

          <section className={styles.section}>
            <Heading as="h2">Angaben gemäß § 5 TMG</Heading>
            <div className={styles.contactInfo}>
              <p><strong>Deutsche Model United Nations (DMUN) e.V.</strong></p>
              <p>Birkenweg 1</p>
              <p>24235 Laboe</p>
              <p>Deutschland</p>
            </div>
          </section>

          <section className={styles.section}>
            <Heading as="h2">Vertreten durch</Heading>
            <p>
              <strong>Vorstand:</strong> Tade Strehk (Vorsitzender), Jasper Dannenbaum,
              Emilia Hummel, Maximilian Ilzhöfer, Joshua Mayer, Frederik Schissler,
              Emily Siegel, Wiebke Wacker
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">Kontakt</Heading>
            <div className={styles.contactInfo}>
              <p><strong>Telefon:</strong> +49 4343 4929433</p>
              <p><strong>E-Mail:</strong> vorstand@dmun.de</p>
              <p><strong>Website:</strong> <Link href="https://www.dmun.de">www.dmun.de</Link></p>
            </div>
          </section>

          <section className={styles.section}>
            <Heading as="h2">Registereintrag</Heading>
            <div className={styles.contactInfo}>
              <p><strong>Registergericht:</strong> Amtsgericht Stuttgart</p>
              <p><strong>Registernummer:</strong> VR 6921</p>
              <p><strong>Umsatzsteuer-ID:</strong> DE238582245</p>
            </div>
          </section>

          <section className={styles.section}>
            <Heading as="h2">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</Heading>
            <p>
              Tade Strehk (Vorstandsvorsitzender)<br />
              Anschrift wie oben
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">Datenschutzbeauftragter</Heading>
            <div className={styles.contactInfo}>
              <p><strong>Dr. Wolfram Konertz</strong></p>
              <p><strong>E-Mail:</strong> datenschutz@dmun.de</p>
            </div>
          </section>

          <section className={styles.section}>
            <Heading as="h2">EU-Streitschlichtung</Heading>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS)
              bereit: <Link href="https://ec.europa.eu/consumers/odr/">https://ec.europa.eu/consumers/odr/</Link>
            </p>
            <p>
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">Verbraucherstreitbeilegung / Universalschlichtungsstelle</Heading>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </main>
    </Layout>
  );
}
