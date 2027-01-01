import { APP_CONFIG } from '../../../config/appConfig';
import { buildGmailComposeUrl } from '../../../utils/mail';
import type { LegalMeta, PolicySection } from '../types/legal.types';

export const TERMS_META: LegalMeta = {
  title: 'Terms & Conditions',
  company: APP_CONFIG.developer,
  cin: APP_CONFIG.cin,
  website: APP_CONFIG.website,
  supportEmail: APP_CONFIG.supportEmail,
  registeredOffice: APP_CONFIG.registeredOffice,
};

export const TERMS_SECTIONS: PolicySection[] = [
  {
    id: 'terms-introduction',
    number: '1',
    title: 'Introduction',
    blocks: [
      { type: 'paragraph', text: 'Welcome to Convico.' },
      {
        type: 'paragraph',
        text: 'These Terms & Conditions ("Terms") govern your access to and use of Convico, including our website, mobile application, interactive storytelling experiences, AI-powered features, and related services (collectively, the "Services").',
      },
      {
        type: 'paragraph',
        text: `Convico is operated by ${APP_CONFIG.developer} ("Convico", "we", "us", or "our").`,
      },
      {
        type: 'paragraph',
        text: 'By accessing or using our Services, you agree to these Terms. If you do not agree with these Terms, you must not use the Services.',
      },
      {
        type: 'paragraph',
        text: 'Please read these Terms carefully before using Convico.',
      },
    ],
  },
  {
    id: 'about-convico',
    number: '2',
    title: 'About Convico',
    blocks: [
      {
        type: 'paragraph',
        text: 'Convico is an interactive AI storytelling and roleplay platform that allows users to participate in fictional stories, influence narrative developments, interact with characters, and create their own storytelling experiences.',
      },
      { type: 'paragraph', text: 'Our Services may include:' },
      {
        type: 'bullets',
        items: [
          { text: 'Interactive AI-generated stories and roleplay experiences.' },
          { text: 'Convico Originals and other serialized stories.' },
          { text: 'Vico AI Studio for creating stories, characters, and fictional worlds.' },
          { text: 'Story Journal and saved playthroughs.' },
          { text: 'Persistent Story Memory and personalized storytelling experiences.' },
          { text: 'Moments and other available in-app digital features.' },
        ],
      },
      {
        type: 'paragraph',
        text: 'Features may change, expand, or become unavailable as we develop the platform.',
      },
    ],
  },
  {
    id: 'eligibility-and-accounts',
    number: '3',
    title: 'Eligibility and Accounts',
    subsections: [
      {
        id: 'eligibility',
        number: '3.1',
        title: 'Eligibility',
        blocks: [
          {
            type: 'paragraph',
            text: 'You must meet the minimum age requirement applicable to your location and the eligibility requirements communicated by Convico to use the Services.',
          },
          {
            type: 'placeholder',
            label: 'TEAM REVIEW',
            text: 'Confirm the minimum permitted age and whether parental consent is accepted for younger users.',
          },
          {
            type: 'paragraph',
            text: 'If you are under the applicable minimum age, you must not create an account or use the Services.',
          },
        ],
      },
      {
        id: 'account-registration',
        number: '3.2',
        title: 'Account Registration',
        blocks: [
          {
            type: 'paragraph',
            text: 'Certain features may require you to create an account. When registering, you agree to:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Provide accurate and current information.' },
              { text: 'Maintain the confidentiality of your account credentials.' },
              { text: 'Keep your account information updated.' },
              { text: 'Notify us if you suspect unauthorized access to your account.' },
              {
                text: 'Take responsibility for activities carried out through your account, subject to applicable law.',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'You must not impersonate another person or create an account using information you are not authorized to use.',
          },
        ],
      },
      {
        id: 'account-security',
        number: '3.3',
        title: 'Account Security',
        blocks: [
          {
            type: 'paragraph',
            text: 'You are responsible for maintaining reasonable security over your account and devices.',
          },
          {
            type: 'paragraph',
            text: 'Convico may restrict access or take appropriate action if we identify suspected account compromise, misuse, fraud, or violations of these Terms.',
          },
        ],
      },
    ],
  },
  {
    id: 'acceptable-use',
    number: '4',
    title: 'Acceptable Use',
    blocks: [
      {
        type: 'paragraph',
        text: 'You agree to use Convico responsibly and lawfully. You must not use the Services to:',
      },
      {
        type: 'bullets',
        items: [
          { text: 'Violate applicable laws or regulations.' },
          { text: 'Harass, threaten, exploit, or abuse other individuals.' },
          { text: 'Promote violence, exploitation, or illegal activities.' },
          { text: 'Create or distribute content involving the sexual exploitation of minors.' },
          { text: 'Impersonate real individuals in a deceptive or harmful manner.' },
          {
            text: "Infringe another person's intellectual property, privacy, or other legal rights.",
          },
          { text: 'Distribute malware, malicious code, or harmful software.' },
          {
            text: 'Attempt to access restricted systems, accounts, or data without authorization.',
          },
          { text: 'Interfere with the operation, security, or availability of Convico.' },
          {
            text: 'Reverse engineer, copy, scrape, or exploit the Services beyond what applicable law permits.',
          },
          { text: 'Use automated systems to abuse, manipulate, or disrupt the platform.' },
          {
            text: 'Circumvent payment systems, usage restrictions, or technical safeguards.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'We may investigate suspected violations and take proportionate action where appropriate.',
      },
    ],
  },
  {
    id: 'ai-generated-content',
    number: '5',
    title: 'AI-Generated Content and Interactive Stories',
    subsections: [
      {
        id: 'nature-of-ai-content',
        number: '5.1',
        title: 'Nature of AI Content',
        blocks: [
          {
            type: 'paragraph',
            text: 'Convico uses artificial intelligence to generate and facilitate interactive storytelling experiences.',
          },
          {
            type: 'paragraph',
            text: 'AI-generated responses, dialogue, characters, events, and narrative developments may be unpredictable, fictional, incomplete, or inaccurate. You understand that:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'AI-generated content is not guaranteed to be factually accurate.' },
              {
                text: 'Characters and their statements are fictional unless explicitly identified otherwise.',
              },
              { text: 'Story developments may vary between sessions.' },
              {
                text: 'AI-generated responses may occasionally be inappropriate, inconsistent, or unexpected.',
              },
              { text: 'Similar prompts may produce different results.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Convico does not guarantee that every AI-generated response will meet your expectations.',
          },
        ],
      },
      {
        id: 'fictional-content',
        number: '5.2',
        title: 'Fictional Content',
        blocks: [
          {
            type: 'paragraph',
            text: 'Stories and roleplay experiences are intended for entertainment and creative expression.',
          },
          {
            type: 'paragraph',
            text: 'Unless explicitly stated otherwise, fictional characters, events, locations, organizations, and situations should not be interpreted as real-world facts or endorsements.',
          },
        ],
      },
      {
        id: 'no-professional-advice',
        number: '5.3',
        title: 'No Professional Advice',
        blocks: [
          {
            type: 'paragraph',
            text: 'AI-generated content is not a substitute for professional medical, legal, financial, psychological, or other professional advice.',
          },
          {
            type: 'paragraph',
            text: 'You should not rely on AI-generated storytelling responses when making important real-world decisions.',
          },
        ],
      },
      {
        id: 'ai-availability',
        number: '5.4',
        title: 'AI Availability',
        blocks: [
          {
            type: 'paragraph',
            text: 'AI-powered features may depend on external technology providers and infrastructure.',
          },
          {
            type: 'paragraph',
            text: 'We do not guarantee uninterrupted availability, response speed, or continuous access to every AI feature.',
          },
        ],
      },
    ],
  },
  {
    id: 'user-content-and-ip',
    number: '6',
    title: 'User Content and Intellectual Property',
    subsections: [
      {
        id: 'user-submitted-content',
        number: '6.1',
        title: 'User-Submitted Content',
        blocks: [
          {
            type: 'paragraph',
            text: 'You may submit or create content through Convico, including:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Story prompts and premises.' },
              { text: 'Character descriptions.' },
              { text: 'Custom fictional worlds.' },
              { text: 'Roleplay messages and dialogue.' },
              { text: 'Story titles and creative ideas.' },
              { text: 'Story Journal entries.' },
              { text: 'Other text or materials submitted through the Services.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Collectively, this is referred to as "User Content".',
          },
        ],
      },
      {
        id: 'ownership-of-user-content',
        number: '6.2',
        title: 'Ownership of User Content',
        blocks: [
          {
            type: 'paragraph',
            text: 'As between you and Convico, you retain ownership of the original User Content that you create, to the extent you have rights to that content.',
          },
          {
            type: 'paragraph',
            text: "You are responsible for ensuring that your submissions do not violate another person's rights or applicable laws.",
          },
        ],
      },
      {
        id: 'licence-to-operate',
        number: '6.3',
        title: 'Licence to Operate the Services',
        blocks: [
          {
            type: 'paragraph',
            text: 'By submitting User Content, you grant Convico a non-exclusive, worldwide, royalty-free licence to host, store, reproduce, process, transmit, and use that content as reasonably necessary to:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Operate the Services.' },
              { text: 'Generate and deliver interactive storytelling experiences.' },
              { text: 'Maintain story continuity and memory features.' },
              { text: 'Save and retrieve your playthroughs.' },
              { text: 'Provide customer support.' },
              { text: 'Maintain security and prevent misuse.' },
              {
                text: 'Improve and maintain the technical operation of the Services, subject to our Privacy Policy and applicable law.',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'This licence is limited to the purposes described above and does not transfer ownership of your original User Content to Convico.',
          },
          {
            type: 'placeholder',
            label: 'TEAM REVIEW',
            text: 'Confirm the exact scope of content use, including whether any User Content is used for AI model training or broader product improvement.',
          },
        ],
      },
      {
        id: 'ai-generated-content-rights',
        number: '6.4',
        title: 'AI-Generated Content',
        blocks: [
          {
            type: 'paragraph',
            text: 'Ownership and permitted use of AI-generated content may depend on applicable law, the nature of the content, and the rights of third parties.',
          },
          {
            type: 'paragraph',
            text: 'Convico does not guarantee that AI-generated content is unique or that similar content will not be generated for other users.',
          },
          {
            type: 'paragraph',
            text: 'You are responsible for reviewing AI-generated content before publishing, distributing, or using it outside Convico.',
          },
        ],
      },
      {
        id: 'convico-ip',
        number: '6.5',
        title: 'Convico Intellectual Property',
        blocks: [
          {
            type: 'paragraph',
            text: 'The Convico name, branding, logos, website design, software, original platform materials, and other proprietary elements are owned by or licensed to Convico.',
          },
          {
            type: 'paragraph',
            text: 'You may not copy, reproduce, distribute, modify, or commercially exploit these materials without prior written permission, except where expressly permitted by law or by Convico.',
          },
        ],
      },
    ],
  },
  {
    id: 'moments-payments-and-digital-purchases',
    number: '7',
    title: 'Moments, Payments and Digital Purchases',
    subsections: [
      {
        id: 'paid-features',
        number: '7.1',
        title: 'Paid Features',
        blocks: [
          {
            type: 'paragraph',
            text: 'Convico may offer paid digital features, including Moments and other in-app purchases.',
          },
          {
            type: 'paragraph',
            text: 'The available products, quantities, prices, and purchase conditions will be displayed before a transaction.',
          },
        ],
      },
      {
        id: 'moments-credits',
        number: '7.2',
        title: 'Moments',
        blocks: [
          {
            type: 'paragraph',
            text: 'Moments are digital in-app credits that may be used to access or save supported storytelling experiences.',
          },
          {
            type: 'paragraph',
            text: 'The number of Moments required for a particular action will be communicated within the application.',
          },
          {
            type: 'paragraph',
            text: 'Moments are not cash, currency, or a financial instrument. They cannot be exchanged for money or transferred unless expressly supported by Convico.',
          },
        ],
      },
      {
        id: 'payment-processing',
        number: '7.3',
        title: 'Payment Processing',
        blocks: [
          {
            type: 'paragraph',
            text: 'Purchases may be processed through Google Play Billing or other payment providers made available by Convico.',
          },
          {
            type: 'paragraph',
            text: "Your purchase may also be subject to the relevant payment provider's terms and conditions.",
          },
          {
            type: 'paragraph',
            text: 'Convico does not directly collect or store complete payment card or bank account credentials where those details are handled by an external payment provider.',
          },
        ],
      },
      {
        id: 'pricing-and-changes',
        number: '7.4',
        title: 'Pricing and Changes',
        blocks: [
          {
            type: 'paragraph',
            text: 'Prices and available purchase options may change. Any applicable price will be presented before you confirm a purchase.',
          },
          {
            type: 'paragraph',
            text: 'Changes to future pricing will not automatically change the amount already paid for a completed purchase.',
          },
        ],
      },
      {
        id: 'refunds-and-cancellations',
        number: '7.5',
        title: 'Refunds and Cancellations',
        blocks: [
          {
            type: 'paragraph',
            text: 'Refund requests will be handled in accordance with applicable law and the policies of the relevant payment provider.',
          },
          {
            type: 'paragraph',
            text: 'For purchases made through Google Play, you may need to submit a refund request through Google Play.',
          },
          {
            type: 'paragraph',
            text: 'Nothing in these Terms limits any mandatory consumer rights or refund entitlements available under applicable law.',
          },
          {
            type: 'placeholder',
            label: 'TEAM REVIEW',
            text: 'Confirm the official refund and cancellation policy, including accidental purchases, failed transactions, unused Moments, duplicate charges, and purchase restoration.',
          },
        ],
      },
      {
        id: 'non-transferability',
        number: '7.6',
        title: 'Non-Transferability',
        blocks: [
          {
            type: 'paragraph',
            text: 'Unless expressly stated otherwise, digital purchases and Moments are associated with the purchasing account and cannot be transferred, resold, or exchanged between accounts.',
          },
        ],
      },
      {
        id: 'availability-of-purchased-features',
        number: '7.7',
        title: 'Availability of Purchased Features',
        blocks: [
          {
            type: 'paragraph',
            text: 'We will make reasonable efforts to provide purchased digital features.',
          },
          {
            type: 'paragraph',
            text: 'If a purchased feature becomes permanently unavailable, we will consider appropriate remedies in accordance with applicable law and the circumstances of the purchase.',
          },
        ],
      },
    ],
  },
  {
    id: 'story-memory-and-saved-experiences',
    number: '8',
    title: 'Story Memory and Saved Experiences',
    blocks: [
      {
        type: 'paragraph',
        text: 'Convico may provide features that preserve story progress, choices, character interactions, and other information to support continuity across storytelling sessions. These features may include Story Journal, saved playthroughs, and Persistent Story Memory.',
      },
      { type: 'paragraph', text: 'You understand that:' },
      {
        type: 'bullets',
        items: [
          { text: 'Story memory may depend on information saved or processed by Convico.' },
          { text: 'Saved experiences may be subject to technical limitations.' },
          {
            text: 'Some information may be lost due to account deletion, technical failures, or changes to the Services.',
          },
          {
            text: 'You should not treat Convico as your only permanent storage location for important personal or creative materials.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'The handling, storage, and retention of this information are described in our Privacy Policy.',
      },
    ],
  },
  {
    id: 'third-party-services',
    number: '9',
    title: 'Third-Party Services',
    blocks: [
      {
        type: 'paragraph',
        text: 'Convico may integrate or rely on third-party services, including:',
      },
      {
        type: 'bullets',
        items: [
          { text: 'App distribution platforms.' },
          { text: 'Payment processing providers.' },
          { text: 'AI technology providers.' },
          { text: 'Hosting and infrastructure providers.' },
          { text: 'Analytics and notification services.' },
        ],
      },
      {
        type: 'paragraph',
        text: 'Your use of third-party services may be subject to their own terms and privacy policies.',
      },
      {
        type: 'paragraph',
        text: 'Convico is not responsible for the independent practices or availability of third-party services, except where applicable law provides otherwise.',
      },
    ],
  },
  {
    id: 'service-availability-and-changes',
    number: '10',
    title: 'Service Availability and Changes',
    blocks: [
      {
        type: 'paragraph',
        text: 'We aim to maintain a reliable and useful platform, but we do not guarantee that the Services will always be available without interruption. We may:',
      },
      {
        type: 'bullets',
        items: [
          { text: 'Add, modify, or remove features.' },
          { text: 'Update the application or website.' },
          { text: 'Temporarily suspend features for maintenance.' },
          { text: 'Change technical requirements.' },
          {
            text: 'Restrict access to certain features where necessary for security, compliance, or operational reasons.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: "Where a change materially affects users' rights or paid features, we will handle it in accordance with applicable law.",
      },
    ],
  },
  {
    id: 'suspension-and-termination',
    number: '11',
    title: 'Suspension and Termination',
    subsections: [
      {
        id: 'termination-by-you',
        number: '11.1',
        title: 'Termination by You',
        blocks: [
          { type: 'paragraph', text: 'You may stop using Convico at any time.' },
          {
            type: 'paragraph',
            text: 'You may request account deletion through the available in-app account deletion process or by contacting our support team.',
          },
          {
            type: 'paragraph',
            text: 'Account deletion and associated data handling are explained in our Privacy Policy.',
          },
        ],
      },
      {
        id: 'action-by-convico',
        number: '11.2',
        title: 'Action by Convico',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may suspend, restrict, or terminate access to an account where reasonably necessary if:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'You materially violate these Terms.' },
              { text: 'Your account is involved in fraudulent or unlawful activity.' },
              { text: 'You compromise the security of the platform.' },
              {
                text: 'Your activity creates a significant risk to other users or Convico.',
              },
              { text: 'We are legally required to do so.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Where reasonably possible and legally permitted, we will provide an explanation of significant account restrictions.',
          },
        ],
      },
      {
        id: 'effect-of-termination',
        number: '11.3',
        title: 'Effect of Termination',
        blocks: [
          {
            type: 'paragraph',
            text: 'After account termination, you may lose access to your saved stories, playthroughs, account information, and associated features.',
          },
          {
            type: 'paragraph',
            text: 'Any treatment of remaining paid balances or purchased digital content will be subject to applicable law and the relevant purchase terms.',
          },
        ],
      },
    ],
  },
  {
    id: 'privacy-and-data-protection',
    number: '12',
    title: 'Privacy and Data Protection',
    blocks: [
      {
        type: 'paragraph',
        text: 'Your use of Convico is also governed by our Privacy Policy, which explains how we collect, use, store, share, and protect personal information.',
      },
      {
        type: 'keyValue',
        items: [
          {
            label: 'Privacy Policy',
            value: 'convico.in/privacy-policy',
            href: '/privacy-policy',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'By using Convico, you acknowledge that you have had the opportunity to review our Privacy Policy.',
      },
    ],
  },
  {
    id: 'disclaimers',
    number: '13',
    title: 'Disclaimers',
    blocks: [
      {
        type: 'paragraph',
        text: 'To the maximum extent permitted by applicable law:',
      },
      {
        type: 'bullets',
        items: [
          { text: 'The Services are provided on an "as available" basis.' },
          { text: 'We do not guarantee uninterrupted or error-free operation.' },
          {
            text: 'We do not guarantee that AI-generated content will always be accurate, suitable, or consistent.',
          },
          {
            text: 'We do not guarantee that saved content will always be available without interruption or technical loss.',
          },
          {
            text: "We do not guarantee that the Services will meet every individual user's expectations.",
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'Nothing in this section excludes warranties, rights, or protections that cannot legally be excluded under applicable law.',
      },
    ],
  },
  {
    id: 'limitation-of-liability',
    number: '14',
    title: 'Limitation of Liability',
    blocks: [
      {
        type: 'paragraph',
        text: 'To the maximum extent permitted by applicable law, Convico will not be liable for indirect, incidental, special, exemplary, or consequential losses arising from your use of the Services, including loss of anticipated profits, data, or business opportunities.',
      },
      {
        type: 'paragraph',
        text: 'Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law.',
      },
      {
        type: 'placeholder',
        label: 'TEAM / LEGAL REVIEW',
        text: 'Confirm an appropriate liability framework and any legally permitted monetary cap before publication.',
      },
    ],
  },
  {
    id: 'indemnification',
    number: '15',
    title: 'Indemnification',
    blocks: [
      {
        type: 'paragraph',
        text: 'To the extent permitted by applicable law, you agree to be responsible for losses, claims, and reasonable expenses arising from your unlawful use of the Services, infringement of third-party rights, or material violation of these Terms.',
      },
      {
        type: 'paragraph',
        text: "This provision does not apply to the extent that the relevant loss results from Convico's own unlawful conduct or where applicable law prohibits such an obligation.",
      },
    ],
  },
  {
    id: 'changes-to-these-terms',
    number: '16',
    title: 'Changes to These Terms',
    blocks: [
      {
        type: 'paragraph',
        text: 'We may update these Terms from time to time to reflect changes in our Services, business practices, legal requirements, or other operational needs.',
      },
      {
        type: 'paragraph',
        text: 'When we make material changes, we will take reasonable steps to communicate them through the website, application, or other appropriate channels.',
      },
      {
        type: 'paragraph',
        text: 'Your continued use of the Services after updated Terms become effective will be subject to the revised Terms, to the extent permitted by applicable law.',
      },
    ],
  },
  {
    id: 'governing-law-and-dispute-resolution',
    number: '17',
    title: 'Governing Law and Dispute Resolution',
    blocks: [
      {
        type: 'paragraph',
        text: 'These Terms are governed by the laws of India, subject to applicable consumer protection and other mandatory legal requirements.',
      },
      {
        type: 'paragraph',
        text: 'Any disputes arising from these Terms or your use of the Services will be handled by the courts having appropriate jurisdiction in India.',
      },
      {
        type: 'placeholder',
        label: 'LEGAL REVIEW',
        text: 'Confirm the appropriate exclusive territorial jurisdiction and whether an internal complaint or dispute-resolution procedure should be included.',
      },
    ],
  },
  {
    id: 'severability',
    number: '18',
    title: 'Severability',
    blocks: [
      {
        type: 'paragraph',
        text: 'If any provision of these Terms is determined to be invalid or unenforceable, the remaining provisions will continue to apply to the extent permitted by applicable law.',
      },
    ],
  },
  {
    id: 'entire-agreement',
    number: '19',
    title: 'Entire Agreement',
    blocks: [
      {
        type: 'paragraph',
        text: 'These Terms, together with our Privacy Policy and any additional terms presented for specific features or purchases, form the agreement between you and Convico concerning your use of the Services.',
      },
      {
        type: 'paragraph',
        text: 'Where additional terms apply to a particular feature or transaction, those terms will apply alongside these Terms.',
      },
    ],
  },
  {
    id: 'terms-contact-us',
    number: '20',
    title: 'Contact Us',
    blocks: [
      {
        type: 'paragraph',
        text: 'If you have questions, concerns, or requests relating to these Terms, you can contact Convico through:',
      },
      {
        type: 'keyValue',
        items: [
          { label: 'Company', value: APP_CONFIG.developer },
          { label: 'CIN', value: APP_CONFIG.cin },
          { label: 'Website', value: APP_CONFIG.website, href: APP_CONFIG.website },
          {
            label: 'Customer support',
            value: APP_CONFIG.supportEmail,
            href: buildGmailComposeUrl(APP_CONFIG.supportEmail),
          },
          { label: 'Registered office', value: APP_CONFIG.registeredOffice },
        ],
      },
      {
        type: 'paragraph',
        text: 'For privacy-related questions, please refer to the contact details provided in our Privacy Policy.',
      },
    ],
  },
];
