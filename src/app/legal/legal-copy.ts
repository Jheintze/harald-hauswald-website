import type { Locale } from "../../i18n/config";

export const legalContact = {
  name: "Harald Hauswald",
  email: "haraldhauswald@yahoo.de",
  phone: "+49 (0) 171 5311419",
  phoneHref: "tel:+491715311419",
};

type LegalSection = {
  heading: string;
  paragraphs: string[];
  link?: { label: string; href: string };
};

type LegalCopy = {
  imprint: { notice: string; operator: string; profession: string; address: string; contact: string };
  privacy: { notice: string; sections: LegalSection[] };
};

// Publication requires the operator to replace the address and confirm the
// hosting, retention and provider arrangements described in the draft.
export const legalCopy: Record<Locale, LegalCopy> = {
  de: {
    imprint: {
      notice: "Entwicklungsstand: Die vollständige Geschäftsanschrift muss vor der Veröffentlichung ergänzt werden.",
      operator: "Angaben gemäß § 5 DDG",
      profession: "Selbstständiger Fotograf (Einzelunternehmer)",
      address: "[Vollständige Geschäftsanschrift ergänzen]",
      contact: "Kontakt",
    },
    privacy: {
      notice: "Entwurf zur Prüfung: Angaben zum Hosting, zu Speicherfristen und zur Einbindung von Dienstleistern müssen vor der Veröffentlichung bestätigt und ergänzt werden.",
      sections: [
        {
          heading: "Verantwortlicher",
          paragraphs: ["Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist Harald Hauswald, selbstständiger Fotograf. [Vollständige Geschäftsanschrift ergänzen] Bei Fragen zum Datenschutz erreichen Sie ihn unter haraldhauswald@yahoo.de oder telefonisch unter +49 (0) 171 5311419."],
        },
        {
          heading: "Aufruf der Website und Hosting",
          paragraphs: ["Beim Abruf einer Website werden technische Verbindungsdaten wie die IP-Adresse und die angeforderte Seite an den Webserver übertragen. Sie werden benötigt, um die Seite bereitzustellen. Welche Daten der Hostinganbieter darüber hinaus protokolliert und wie lange sie gespeichert werden, ist noch zu bestätigen.", "Der Betrieb einer erreichbaren Website kann auf berechtigte Interessen nach Art. 6 Abs. 1 lit. f DSGVO gestützt werden. [Hostinganbieter, Speicherfristen, Rechtsgrundlage und gegebenenfalls Drittlandübermittlungen vor Veröffentlichung prüfen und ergänzen.]"],
        },
        {
          heading: "Kontaktaufnahme",
          paragraphs: ["Wenn Sie das Kontaktformular verwenden, werden Ihr Name, Ihre E-Mail-Adresse und Ihre Nachricht über Web3Forms an den Websitebetreiber übermittelt. Die Angaben dienen dazu, Ihre Anfrage zu beantworten. Bei Anfragen zu einem möglichen Vertrag kommt Art. 6 Abs. 1 lit. b DSGVO als Rechtsgrundlage in Betracht, bei sonstigen Anfragen Art. 6 Abs. 1 lit. f DSGVO für das berechtigte Interesse an der Beantwortung.", "Web3Forms verarbeitet Formulardaten zur Übermittlung. Speicherfristen, vertragliche Regelungen und etwaige Übermittlungen in Drittländer sind vor Veröffentlichung zu bestätigen. Angaben werden für die Bearbeitung der Anfrage benötigt. [Konkrete Löschfristen und gegebenenfalls gesetzliche Aufbewahrungspflichten ergänzen.]"],
          link: { label: "Datenschutzhinweise von Web3Forms", href: "https://web3forms.com/privacy" },
        },
        {
          heading: "Warenkorb und lokale Speicherung",
          paragraphs: ["Der Warenkorb speichert Produktkennungen, gewählte Ausführungen und Mengen im lokalen Speicher Ihres Browsers. Dadurch bleibt Ihre Auswahl beim Seitenwechsel und nach dem Neuladen erhalten. Sie können die Einträge im Warenkorb entfernen oder die Website-Daten in Ihrem Browser löschen.", "Die Speicherung dient dem von Ihnen angeforderten Warenkorb. [Rechtsgrundlage und Anwendbarkeit von § 25 Abs. 2 TDDDG vor Veröffentlichung bestätigen.]"],
        },
        {
          heading: "Externe Links",
          paragraphs: ["Links zu anderen Websites, etwa zu sozialen Netzwerken, führen zu den jeweiligen Anbietern. Wenn Sie einen solchen Link öffnen, gelten dort die Datenschutzhinweise des jeweiligen Anbieters."],
        },
        {
          heading: "Ihre Rechte",
          paragraphs: ["Nach Maßgabe der DSGVO können Sie Auskunft über Ihre Daten sowie deren Berichtigung oder Löschung verlangen. Unter den gesetzlichen Voraussetzungen haben Sie außerdem das Recht auf Einschränkung der Verarbeitung und Datenübertragbarkeit. Einer Verarbeitung auf Grundlage berechtigter Interessen können Sie aus Gründen Ihrer besonderen Situation widersprechen. Bei einer Einwilligung können Sie diese jederzeit mit Wirkung für die Zukunft widerrufen.", "Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere in dem Mitgliedstaat Ihres gewöhnlichen Aufenthalts, Ihres Arbeitsplatzes oder des vermuteten Verstoßes. Für Datenschutzfragen nutzen Sie bitte die oben genannten Kontaktdaten."],
        },
      ],
    },
  },
  en: {
    imprint: {
      notice: "Development draft: The full business address must be added before publication.",
      operator: "Information pursuant to section 5 DDG",
      profession: "Self-employed photographer (sole proprietor)",
      address: "[Add full business address]",
      contact: "Contact",
    },
    privacy: {
      notice: "Draft for review: Hosting, retention periods and service-provider arrangements must be confirmed and completed before publication.",
      sections: [
        {
          heading: "Data controller",
          paragraphs: ["Harald Hauswald, a self-employed photographer, is responsible for processing personal data on this website. [Add full business address] For privacy enquiries, contact him at haraldhauswald@yahoo.de or +49 (0) 171 5311419."],
        },
        {
          heading: "Website access and hosting",
          paragraphs: ["When you access a website, technical connection data such as your IP address and the requested page is transmitted to the web server to deliver the page. The hosting provider’s additional logging and retention practices remain to be confirmed.", "Operating an accessible website may be based on legitimate interests under Article 6(1)(f) GDPR. [Confirm the hosting provider, retention periods, legal basis and any international transfers before publication.]"],
        },
        {
          heading: "Contact enquiries",
          paragraphs: ["If you use the contact form, your name, email address and message are sent via Web3Forms to the website operator to respond to your enquiry. Article 6(1)(b) GDPR may apply to enquiries about a potential contract. For other enquiries, Article 6(1)(f) GDPR may apply based on the legitimate interest in responding.", "Web3Forms processes form data for delivery. Retention periods, contractual arrangements and any transfers to third countries must be confirmed before publication. [Add specific deletion periods and any applicable statutory retention duties.]"],
          link: { label: "Web3Forms privacy policy", href: "https://web3forms.com/privacy" },
        },
        {
          heading: "Cart and local storage",
          paragraphs: ["The cart stores product identifiers, selected options and quantities in your browser’s local storage. This preserves your selection when you navigate or reload the page. You can remove items from the cart or clear the website data in your browser.", "This storage supports the cart you requested. [Confirm the legal basis and applicability of section 25(2) TDDDG before publication.]"],
        },
        {
          heading: "External links",
          paragraphs: ["Links to other websites, including social networks, take you to the respective providers. Their privacy policies apply when you visit those sites."],
        },
        {
          heading: "Your rights",
          paragraphs: ["Subject to the GDPR, you may request access to, correction or erasure of your data. Where the relevant conditions apply, you may also request restriction of processing or data portability. You may object to processing based on legitimate interests on grounds relating to your particular situation. If processing is based on consent, you may withdraw it at any time with future effect.", "You may lodge a complaint with a data protection supervisory authority, particularly in the country of your habitual residence, place of work or the alleged infringement. For privacy enquiries, please use the contact details above."],
        },
      ],
    },
  },
};
