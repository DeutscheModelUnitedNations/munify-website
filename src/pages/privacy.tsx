import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './legal.module.css';

export default function Privacy(): ReactNode {
  return (
    <Layout
      title="Datenschutzerklärung"
      description="Datenschutzerklärung - Privacy Policy for MUNify by Deutsche Model United Nations e.V.">
      <main className={styles.legalPage}>
        <div className="container">
          <Heading as="h1">Datenschutzerklärung</Heading>

          <section className={styles.section}>
            <Heading as="h2">1. Datenschutz auf einen Blick</Heading>

            <Heading as="h3">Allgemeine Hinweise</Heading>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
              personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
              Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
            </p>

            <Heading as="h3">Datenerfassung auf dieser Website</Heading>
            <p>
              <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong><br />
              Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen
              Kontaktdaten können Sie dem <Link to="/imprint">Impressum</Link> dieser Website entnehmen.
            </p>

            <p>
              <strong>Wie erfassen wir Ihre Daten?</strong><br />
              Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei
              kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben. Andere
              Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch
              unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser,
              Betriebssystem oder Uhrzeit des Seitenaufrufs).
            </p>

            <p>
              <strong>Wofür nutzen wir Ihre Daten?</strong><br />
              Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu
              gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.
            </p>

            <p>
              <strong>Welche Rechte haben Sie bezüglich Ihrer Daten?</strong><br />
              Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und
              Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem
              ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine
              Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung
              jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten
              Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">2. Hosting</Heading>
            <p>
              Wir hosten die Inhalte unserer Website bei folgendem Anbieter:
            </p>

            <Heading as="h3">Externes Hosting</Heading>
            <p>
              Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser
              Website erfasst werden, werden auf den Servern des Hosters gespeichert. Hierbei
              kann es sich v.a. um IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten,
              Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige Daten, die über
              eine Website generiert werden, handeln.
            </p>
            <p>
              Das externe Hosting erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren
              potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse
              einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots
              durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO).
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">3. Allgemeine Hinweise und Pflichtinformationen</Heading>

            <Heading as="h3">Datenschutz</Heading>
            <p>
              Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst.
              Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den
              gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
            </p>
            <p>
              Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben.
              Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden
              können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben
              und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.
            </p>

            <Heading as="h3">Hinweis zur verantwortlichen Stelle</Heading>
            <p>
              Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
            </p>
            <div className={styles.contactInfo}>
              <p><strong>Deutsche Model United Nations (DMUN) e.V.</strong></p>
              <p>Birkenweg 1</p>
              <p>24235 Laboe</p>
              <p>Deutschland</p>
              <p><strong>Telefon:</strong> +49 4343 4929433</p>
              <p><strong>E-Mail:</strong> vorstand@dmun.de</p>
            </div>
            <p>
              Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder
              gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen
              Daten (z.B. Namen, E-Mail-Adressen o.ä.) entscheidet.
            </p>

            <Heading as="h3">Speicherdauer</Heading>
            <p>
              Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt
              wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die
              Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen
              oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht,
              sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer
              personenbezogenen Daten haben.
            </p>

            <Heading as="h3">Datenschutzbeauftragter</Heading>
            <p>
              Wir haben einen Datenschutzbeauftragten benannt:
            </p>
            <div className={styles.contactInfo}>
              <p><strong>Dr. Wolfram Konertz</strong></p>
              <p><strong>E-Mail:</strong> datenschutz@dmun.de</p>
            </div>

            <Heading as="h3">Widerruf Ihrer Einwilligung zur Datenverarbeitung</Heading>
            <p>
              Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung
              möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die
              Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf
              unberührt.
            </p>

            <Heading as="h3">Recht auf Datenübertragbarkeit</Heading>
            <p>
              Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in
              Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten
              in einem gängigen, maschinenlesbaren Format aushändigen zu lassen.
            </p>

            <Heading as="h3">Auskunft, Löschung und Berichtigung</Heading>
            <p>
              Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf
              unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren
              Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf
              Berichtigung oder Löschung dieser Daten.
            </p>

            <Heading as="h3">Recht auf Einschränkung der Verarbeitung</Heading>
            <p>
              Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen
              Daten zu verlangen. Hierzu können Sie sich jederzeit an uns wenden.
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">4. Datenerfassung auf dieser Website</Heading>

            <Heading as="h3">Server-Log-Dateien</Heading>
            <p>
              Der Provider der Seiten erhebt und speichert automatisch Informationen in
              so genannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt.
              Dies sind:
            </p>
            <ul>
              <li>Browsertyp und Browserversion</li>
              <li>verwendetes Betriebssystem</li>
              <li>Referrer URL</li>
              <li>Hostname des zugreifenden Rechners</li>
              <li>Uhrzeit der Serveranfrage</li>
              <li>IP-Adresse</li>
            </ul>
            <p>
              Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.
            </p>
            <p>
              Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
              Der Websitebetreiber hat ein berechtigtes Interesse an der technisch fehlerfreien
              Darstellung und der Optimierung seiner Website – hierzu müssen die Server-Log-Dateien
              erfasst werden.
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">5. MUNify Anwendungen</Heading>
            <p>
              Bei der Nutzung unserer MUNify-Anwendungen (CHASE und DELEGATOR) werden zusätzliche
              personenbezogene Daten verarbeitet, die für den Betrieb der Model United Nations
              Konferenzen erforderlich sind.
            </p>

            <Heading as="h3">DELEGATOR - Registrierungssystem</Heading>
            <p>
              Bei der Registrierung für eine Konferenz werden folgende Daten erhoben:
            </p>
            <ul>
              <li>Name und Kontaktdaten</li>
              <li>Schulzugehörigkeit / Organisation</li>
              <li>Präferenzen für Komitees und Ländervertretungen</li>
              <li>Zahlungsinformationen</li>
            </ul>
            <p>
              Diese Daten werden ausschließlich für die Durchführung der Konferenz verwendet und
              ein Jahr nach der letzten Anmeldung oder Konferenzteilnahme automatisch gelöscht.
            </p>

            <Heading as="h3">CHASE - Konferenzmanagement</Heading>
            <p>
              Während der Konferenz werden in CHASE folgende Daten verarbeitet:
            </p>
            <ul>
              <li>Zuordnung zu Komitees und Ländervertretungen</li>
              <li>Redebeiträge und Abstimmungsverhalten</li>
              <li>Eingereichte Dokumente und Resolutionen</li>
            </ul>
            <p>
              Diese Daten dienen der Durchführung der Simulation und werden nach Konferenzende
              entsprechend unserer Aufbewahrungsrichtlinien behandelt.
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">6. Kontakt</Heading>
            <p>
              Bei Fragen zum Datenschutz wenden Sie sich bitte an unseren Datenschutzbeauftragten:
            </p>
            <div className={styles.contactInfo}>
              <p><strong>Dr. Wolfram Konertz</strong></p>
              <p><strong>E-Mail:</strong> datenschutz@dmun.de</p>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}
