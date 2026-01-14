import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, { translate } from '@docusaurus/Translate';

import styles from './legal.module.css';

export default function Privacy(): ReactNode {
  return (
    <Layout
      title={translate({ id: 'privacy.meta.title', message: 'Datenschutzerklärung' })}
      description={translate({
        id: 'privacy.meta.description',
        message: 'Datenschutzerklärung - Privacy Policy for MUNify by Deutsche Model United Nations e.V.',
      })}>
      <main className={styles.legalPage}>
        <div className="container">
          <Heading as="h1">
            <Translate id="privacy.title">Datenschutzerklärung</Translate>
          </Heading>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="privacy.overview.title">1. Datenschutz auf einen Blick</Translate>
            </Heading>

            <Heading as="h3">
              <Translate id="privacy.overview.general.title">Allgemeine Hinweise</Translate>
            </Heading>
            <p>
              <Translate id="privacy.overview.general.description">
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
                personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
                Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </Translate>
            </p>

            <Heading as="h3">
              <Translate id="privacy.overview.collection.title">Datenerfassung auf dieser Website</Translate>
            </Heading>
            <p>
              <Translate
                id="privacy.overview.collection.responsible"
                values={{
                  question: <strong><Translate id="privacy.overview.collection.responsibleQuestion">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</Translate></strong>,
                  imprintLink: <Link to="/imprint"><Translate id="privacy.overview.collection.imprint">Impressum</Translate></Link>,
                }}>
                {'{question} Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem {imprintLink} dieser Website entnehmen.'}
              </Translate>
            </p>

            <p>
              <Translate
                id="privacy.overview.collection.how"
                values={{
                  question: <strong><Translate id="privacy.overview.collection.howQuestion">Wie erfassen wir Ihre Daten?</Translate></strong>,
                }}>
                {'{question} Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben. Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).'}
              </Translate>
            </p>

            <p>
              <Translate
                id="privacy.overview.collection.why"
                values={{
                  question: <strong><Translate id="privacy.overview.collection.whyQuestion">Wofür nutzen wir Ihre Daten?</Translate></strong>,
                }}>
                {'{question} Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.'}
              </Translate>
            </p>

            <p>
              <Translate
                id="privacy.overview.collection.rights"
                values={{
                  question: <strong><Translate id="privacy.overview.collection.rightsQuestion">Welche Rechte haben Sie bezüglich Ihrer Daten?</Translate></strong>,
                }}>
                {'{question} Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese Einwilligung jederzeit für die Zukunft widerrufen. Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.'}
              </Translate>
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="privacy.hosting.title">2. Hosting</Translate>
            </Heading>
            <p>
              <Translate id="privacy.hosting.intro">
                Wir hosten die Inhalte unserer Website bei folgendem Anbieter:
              </Translate>
            </p>

            <Heading as="h3">
              <Translate id="privacy.hosting.external.title">Externes Hosting</Translate>
            </Heading>
            <p>
              <Translate id="privacy.hosting.external.description1">
                Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser
                Website erfasst werden, werden auf den Servern des Hosters gespeichert. Hierbei
                kann es sich v.a. um IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten,
                Vertragsdaten, Kontaktdaten, Namen, Websitezugriffe und sonstige Daten, die über
                eine Website generiert werden, handeln.
              </Translate>
            </p>
            <p>
              <Translate id="privacy.hosting.external.description2">
                Das externe Hosting erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren
                potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse
                einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots
                durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO).
              </Translate>
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="privacy.general.title">3. Allgemeine Hinweise und Pflichtinformationen</Translate>
            </Heading>

            <Heading as="h3">
              <Translate id="privacy.general.privacy.title">Datenschutz</Translate>
            </Heading>
            <p>
              <Translate id="privacy.general.privacy.description1">
                Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst.
                Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den
                gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
              </Translate>
            </p>
            <p>
              <Translate id="privacy.general.privacy.description2">
                Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben.
                Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden
                können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben
                und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.
              </Translate>
            </p>

            <Heading as="h3">
              <Translate id="privacy.general.controller.title">Hinweis zur verantwortlichen Stelle</Translate>
            </Heading>
            <p>
              <Translate id="privacy.general.controller.intro">
                Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
              </Translate>
            </p>
            <div className={styles.contactInfo}>
              <p><strong>Deutsche Model United Nations (DMUN) e.V.</strong></p>
              <p>Birkenweg 1</p>
              <p>24235 Laboe</p>
              <p><Translate id="privacy.general.controller.country">Deutschland</Translate></p>
              <p><strong><Translate id="privacy.general.controller.phone">Telefon:</Translate></strong> +49 4343 4929433</p>
              <p><strong><Translate id="privacy.general.controller.email">E-Mail:</Translate></strong> vorstand@dmun.de</p>
            </div>
            <p>
              <Translate id="privacy.general.controller.definition">
                Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder
                gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen
                Daten (z.B. Namen, E-Mail-Adressen o.ä.) entscheidet.
              </Translate>
            </p>

            <Heading as="h3">
              <Translate id="privacy.general.storage.title">Speicherdauer</Translate>
            </Heading>
            <p>
              <Translate id="privacy.general.storage.description">
                Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt
                wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die
                Datenverarbeitung entfällt. Wenn Sie ein berechtigtes Löschersuchen geltend machen
                oder eine Einwilligung zur Datenverarbeitung widerrufen, werden Ihre Daten gelöscht,
                sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung Ihrer
                personenbezogenen Daten haben.
              </Translate>
            </p>

            <Heading as="h3">
              <Translate id="privacy.general.dpo.title">Datenschutzbeauftragter</Translate>
            </Heading>
            <p>
              <Translate id="privacy.general.dpo.intro">
                Wir haben einen Datenschutzbeauftragten benannt:
              </Translate>
            </p>
            <div className={styles.contactInfo}>
              <p><strong>Dr. Wolfram Konertz</strong></p>
              <p><strong><Translate id="privacy.general.dpo.email">E-Mail:</Translate></strong> datenschutz@dmun.de</p>
            </div>

            <Heading as="h3">
              <Translate id="privacy.general.revocation.title">Widerruf Ihrer Einwilligung zur Datenverarbeitung</Translate>
            </Heading>
            <p>
              <Translate id="privacy.general.revocation.description">
                Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung
                möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die
                Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf
                unberührt.
              </Translate>
            </p>

            <Heading as="h3">
              <Translate id="privacy.general.portability.title">Recht auf Datenübertragbarkeit</Translate>
            </Heading>
            <p>
              <Translate id="privacy.general.portability.description">
                Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in
                Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten
                in einem gängigen, maschinenlesbaren Format aushändigen zu lassen.
              </Translate>
            </p>

            <Heading as="h3">
              <Translate id="privacy.general.access.title">Auskunft, Löschung und Berichtigung</Translate>
            </Heading>
            <p>
              <Translate id="privacy.general.access.description">
                Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf
                unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren
                Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf
                Berichtigung oder Löschung dieser Daten.
              </Translate>
            </p>

            <Heading as="h3">
              <Translate id="privacy.general.restriction.title">Recht auf Einschränkung der Verarbeitung</Translate>
            </Heading>
            <p>
              <Translate id="privacy.general.restriction.description">
                Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen
                Daten zu verlangen. Hierzu können Sie sich jederzeit an uns wenden.
              </Translate>
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="privacy.collection.title">4. Datenerfassung auf dieser Website</Translate>
            </Heading>

            <Heading as="h3">
              <Translate id="privacy.collection.logs.title">Server-Log-Dateien</Translate>
            </Heading>
            <p>
              <Translate id="privacy.collection.logs.description">
                Der Provider der Seiten erhebt und speichert automatisch Informationen in
                so genannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt.
                Dies sind:
              </Translate>
            </p>
            <ul>
              <li><Translate id="privacy.collection.logs.browserType">Browsertyp und Browserversion</Translate></li>
              <li><Translate id="privacy.collection.logs.os">verwendetes Betriebssystem</Translate></li>
              <li><Translate id="privacy.collection.logs.referrer">Referrer URL</Translate></li>
              <li><Translate id="privacy.collection.logs.hostname">Hostname des zugreifenden Rechners</Translate></li>
              <li><Translate id="privacy.collection.logs.time">Uhrzeit der Serveranfrage</Translate></li>
              <li><Translate id="privacy.collection.logs.ip">IP-Adresse</Translate></li>
            </ul>
            <p>
              <Translate id="privacy.collection.logs.noMerge">
                Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.
              </Translate>
            </p>
            <p>
              <Translate id="privacy.collection.logs.legalBasis">
                Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
                Der Websitebetreiber hat ein berechtigtes Interesse an der technisch fehlerfreien
                Darstellung und der Optimierung seiner Website – hierzu müssen die Server-Log-Dateien
                erfasst werden.
              </Translate>
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="privacy.munify.title">5. MUNify Anwendungen</Translate>
            </Heading>
            <p>
              <Translate id="privacy.munify.intro">
                Bei der Nutzung unserer MUNify-Anwendungen (CHASE und DELEGATOR) werden zusätzliche
                personenbezogene Daten verarbeitet, die für den Betrieb der Model United Nations
                Konferenzen erforderlich sind.
              </Translate>
            </p>

            <Heading as="h3">
              <Translate id="privacy.munify.delegator.title">DELEGATOR - Registrierungssystem</Translate>
            </Heading>
            <p>
              <Translate id="privacy.munify.delegator.intro">
                Bei der Registrierung für eine Konferenz werden folgende Daten erhoben:
              </Translate>
            </p>
            <ul>
              <li><Translate id="privacy.munify.delegator.data1">Name und Kontaktdaten</Translate></li>
              <li><Translate id="privacy.munify.delegator.data2">Schulzugehörigkeit / Organisation</Translate></li>
              <li><Translate id="privacy.munify.delegator.data3">Präferenzen für Komitees und Ländervertretungen</Translate></li>
              <li><Translate id="privacy.munify.delegator.data4">Zahlungsinformationen</Translate></li>
            </ul>
            <p>
              <Translate id="privacy.munify.delegator.retention">
                Diese Daten werden ausschließlich für die Durchführung der Konferenz verwendet und
                ein Jahr nach der letzten Anmeldung oder Konferenzteilnahme automatisch gelöscht.
              </Translate>
            </p>

            <Heading as="h3">
              <Translate id="privacy.munify.chase.title">CHASE - Konferenzmanagement</Translate>
            </Heading>
            <p>
              <Translate id="privacy.munify.chase.intro">
                Während der Konferenz werden in CHASE folgende Daten verarbeitet:
              </Translate>
            </p>
            <ul>
              <li><Translate id="privacy.munify.chase.data1">Zuordnung zu Komitees und Ländervertretungen</Translate></li>
              <li><Translate id="privacy.munify.chase.data2">Redebeiträge und Abstimmungsverhalten</Translate></li>
              <li><Translate id="privacy.munify.chase.data3">Eingereichte Dokumente und Resolutionen</Translate></li>
            </ul>
            <p>
              <Translate id="privacy.munify.chase.retention">
                Diese Daten dienen der Durchführung der Simulation und werden nach Konferenzende
                entsprechend unserer Aufbewahrungsrichtlinien behandelt.
              </Translate>
            </p>
          </section>

          <section className={styles.section}>
            <Heading as="h2">
              <Translate id="privacy.contact.title">6. Kontakt</Translate>
            </Heading>
            <p>
              <Translate id="privacy.contact.description">
                Bei Fragen zum Datenschutz wenden Sie sich bitte an unseren Datenschutzbeauftragten:
              </Translate>
            </p>
            <div className={styles.contactInfo}>
              <p><strong>Dr. Wolfram Konertz</strong></p>
              <p><strong><Translate id="privacy.contact.email">E-Mail:</Translate></strong> datenschutz@dmun.de</p>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}
