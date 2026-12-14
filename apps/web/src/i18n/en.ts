import { APP_CONFIG } from '@template/shared';
import type { WebDictionary } from './ja';

export const en: WebDictionary = {
  langLabel: 'English',
  switchLangLabel: '日本語',
  nav: {
    home: 'Home',
    guide: 'Guide',
    support: 'Support',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    accountDeletion: 'Data Deletion',
  },
  meta: {
    siteDescription: `${APP_CONFIG.name.en} — ${APP_CONFIG.tagline.en}`,
  },
  lp: {
    badge: 'Available on iOS & Android',
    heroTitle: APP_CONFIG.name.en,
    heroSubtitle: APP_CONFIG.tagline.en,
    ctaAppStore: 'Download on App Store',
    ctaGooglePlay: 'Get it on Google Play',
    ctaGuide: 'View User Guide',
    previewLabel: 'App screen preview (replace with your app screenshots)',
    featuresTitle: 'Key Features',
    features: [
      {
        title: 'Clean & Intuitive UI',
        description:
          'Designed with a focused layout so you can finish everyday tasks quickly without clutter.',
      },
      {
        title: 'Built for iOS & Android',
        description: 'Consistent experience and native feel across both platforms.',
      },
      {
        title: 'Full Japanese & English Support',
        description:
          'Automatically matches your device language and can be switched anytime in Settings.',
      },
    ],
    bottomCtaTitle: 'Ready to get started?',
    bottomCtaBody: 'Check the user guide and FAQs to learn the basics in under a minute.',
  },
  guide: {
    title: 'User Guide & FAQ',
    description: `Learn how to use ${APP_CONFIG.name.en} and find answers to common questions.`,
    stepsTitle: '3 Simple Steps',
    steps: [
      {
        title: '1. Install and launch the app',
        body: 'Download the app from the App Store or Google Play and open the home screen.',
      },
      {
        title: '2. Add your items',
        body: 'Use the input field on the Items tab to add and manage entries.',
      },
      {
        title: '3. Customize language and policies in Settings',
        body: 'Switch between Japanese and English or review legal and support pages anytime.',
      },
    ],
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'Is the app free to use?',
        a: 'Yes, core features are free to use. Update this section if you add paid plans.',
      },
      {
        q: 'Can I switch the display language?',
        a: 'Yes. Open the Settings tab inside the app to switch between English and Japanese anytime.',
      },
      {
        q: 'How can I contact support?',
        a: 'Please reach out using the email address listed on the Support page.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    description: `Privacy Policy for ${APP_CONFIG.name.en}.`,
    sections: [
      {
        heading: '1. Overview',
        body: [
          `${APP_CONFIG.author.en} ("we", "our") provides the mobile application "${APP_CONFIG.name.en}" and its companion website (collectively, the "Service"). This Privacy Policy explains how we handle user information.`,
        ],
      },
      {
        heading: '2. Information We Collect',
        body: [
          'We may collect the following categories of information:',
          '• Data you explicitly enter within the app (such as saved items and preferences).',
          '• Contact details (such as your email address) when you reach out for support.',
          '• Minimal technical diagnostics (OS version, device model) needed for troubleshooting.',
        ],
      },
      {
        heading: '3. How We Use Information',
        body: [
          'Collected information is used solely to operate, maintain, and improve the Service and to respond to support inquiries.',
        ],
      },
      {
        heading: '4. Third-Party Sharing & SDKs',
        body: [
          'We do not sell or share personal information with third parties except as required by law. If analytics or advertising SDKs are added later, this policy will be updated accordingly.',
        ],
      },
      {
        heading: '5. Data Retention & Deletion',
        body: [
          'You may request deletion of your data at any time. Please see our Data Deletion page for step-by-step instructions.',
        ],
      },
      {
        heading: '6. Contact Us',
        body: [
          `If you have questions about this policy, contact us at ${APP_CONFIG.supportEmail}.`,
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    description: `Terms of Service for ${APP_CONFIG.name.en}.`,
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: [
          `These Terms govern your use of "${APP_CONFIG.name.en}" provided by ${APP_CONFIG.author.en}. By using the Service, you agree to these Terms.`,
        ],
      },
      {
        heading: '2. Prohibited Conduct',
        body: [
          'You agree not to misuse the Service, violate applicable laws, interfere with system integrity, or attempt unauthorized access.',
        ],
      },
      {
        heading: '3. Changes & Availability',
        body: [
          'We reserve the right to modify, suspend, or discontinue any part of the Service without prior notice.',
        ],
      },
      {
        heading: '4. Disclaimer of Warranties',
        body: [
          'The Service is provided "as is" without warranties of any kind. To the fullest extent permitted by law, we are not liable for damages arising from use of the Service.',
        ],
      },
      {
        heading: '5. Governing Law',
        body: ['These Terms are governed by the laws of Japan.'],
      },
    ],
  },
  support: {
    title: 'Support & Contact',
    description: `Support contact and troubleshooting details for ${APP_CONFIG.name.en}.`,
    lead: 'For bug reports, feature requests, or general inquiries, please contact us by email:',
    emailLabel: 'Support Email',
    checklistTitle: 'Helpful details to include in your message',
    checklist: [
      'Your device model (e.g. iPhone 16 / Pixel 9) and OS version',
      'App version (shown in the in-app Settings tab)',
      'Steps to reproduce the issue',
    ],
    faqLinkLabel: 'See also: User Guide & FAQ',
  },
  accountDeletion: {
    title: 'Account & Data Deletion',
    description: `How to delete your account and stored data in ${APP_CONFIG.name.en}.`,
    intro: 'You can delete data stored by the Service using either of the methods below.',
    inAppTitle: 'Option 1: Delete directly in the app',
    inAppBody:
      'You can delete saved items directly on the Items tab. Uninstalling the app also removes local preferences stored on your device.',
    emailTitle: 'Option 2: Request deletion via email',
    emailBody: `To request full deletion of server-side data or account records, send an email to ${APP_CONFIG.supportEmail} with the subject "Data Deletion Request". We typically process requests within 7 business days.`,
  },
  legal: {
    lastUpdatedLabel: 'Last updated',
    backToHome: 'Back to Home',
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} ${APP_CONFIG.author.en}`,
  },
  notFound: {
    title: 'Page Not Found',
    body: 'The page you are looking for may have been moved or deleted.',
    backHome: 'Go to Home',
  },
};
