export type PolicyBlock =
  | { type: 'paragraph'; text: string; emphasis?: 'normal' | 'lead' | 'strong' }
  | { type: 'bullets'; items: Array<{ label?: string; text: string }> }
  | { type: 'numbered'; items: string[] }
  | { type: 'keyValue'; items: Array<{ label: string; value: string; href?: string; isPlaceholder?: boolean }> }
  | { type: 'placeholder'; label?: string; text: string };

export interface PolicySubsection {
  id: string;
  number: string;
  title: string;
  blocks: PolicyBlock[];
}

export interface PolicySection {
  id: string;
  number: string;
  title: string;
  blocks?: PolicyBlock[];
  subsections?: PolicySubsection[];
}

export const PRIVACY_POLICY_META = {
  title: 'Privacy Policy',
  lastUpdated: '1 January 2027',
  company: 'Convico.ai Nexus Labs Private Limited',
  cin: 'U62011OD2025PTC051911',
  registeredOffice: 'G. Udayagiri, Kandhamal, Odisha, 762100',
  website: 'https://www.convico.in/',
  email: 'support@convico.in',
  supportEmail: 'support@convico.in',
};

export const PRIVACY_POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    number: '1',
    title: 'Introduction',
    blocks: [
      {
        type: 'paragraph',
        text: 'Convico.ai Nexus Labs Private Limited ("Convico", "Company", "we", "us", or "our") values your privacy and is committed to protecting your personal information.',
      },
      {
        type: 'paragraph',
        text: 'This Privacy Policy explains how we collect, use, store, process, disclose, and protect your personal information when you access or use our website, mobile application, AI-powered storytelling services, and associated features (collectively referred to as the "Services").',
      },
      {
        type: 'paragraph',
        text: 'Convico is an interactive AI storytelling platform that allows users to explore stories, interact with characters, create personalised story experiences, and maintain continuity through persistent story memories.',
      },
      {
        type: 'paragraph',
        text: 'Our Services include:',
      },
      {
        type: 'bullets',
        items: [
          { label: 'Convico Originals', text: 'Interactive stories and experiences created by Convico.' },
          { label: 'Vico AI Studio', text: 'Tools that allow users to create personalised stories and story worlds using AI.' },
          { label: 'Story Journal', text: 'Features that help users revisit and maintain their story experiences.' },
          { label: 'Persistent Story Memory', text: 'Features that preserve relevant story events, conversations, and choices to maintain continuity.' },
          { label: 'Moments', text: 'Digital credits that can be purchased and used within the application.' },
        ],
      },
      {
        type: 'paragraph',
        text: 'This Privacy Policy applies to our website and mobile application, including associated services and features.',
      },
      {
        type: 'paragraph',
        text: 'By accessing or using our Services, you acknowledge that you have read this Privacy Policy.',
      },
      {
        type: 'paragraph',
        text: 'This policy should be read together with our Terms and Conditions and other applicable policies.',
      },
    ],
  },
  {
    id: 'information-we-collect',
    number: '2',
    title: 'Information We Collect',
    blocks: [
      {
        type: 'paragraph',
        text: 'We may collect different categories of information depending on how you interact with our Services.',
      },
    ],
    subsections: [
      {
        id: 'personal-and-account-information',
        number: '2.1',
        title: 'Personal and Account Information',
        blocks: [
          {
            type: 'paragraph',
            text: 'When you register for or use Convico, we may collect information such as:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Name or display name.' },
              { text: 'Email address.' },
              { text: 'Phone number, where applicable.' },
              { text: 'Profile picture or avatar, where provided.' },
              { text: 'Account credentials and authentication information.' },
              { text: 'Language preferences and account settings.' },
              { text: 'Other information voluntarily provided by you.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'The exact information collected depends on the registration method and features you use.',
          },
        ],
      },
      {
        id: 'ai-conversations-and-ugc',
        number: '2.2',
        title: 'AI Conversations and User-Generated Content',
        blocks: [
          {
            type: 'paragraph',
            text: 'Convico provides interactive storytelling and AI-powered creative experiences. When you interact with these features, we may process:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Prompts and story premises submitted through Vico AI Studio.' },
              { text: 'Custom replies and messages entered during interactive stories.' },
              { text: 'Story choices and interaction history.' },
              { text: 'AI-generated scenes, dialogue, and responses.' },
              { text: 'Story titles, genres, language preferences, and character selections.' },
              { text: 'Saved stories and Story Journal entries.' },
              { text: 'Story summaries and information used to maintain persistent story memory.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'We process this information to generate relevant responses, personalise storytelling experiences, maintain narrative continuity, and provide the features you request.',
          },
          {
            type: 'paragraph',
            text: 'Your conversations and creative inputs are part of your interaction with Convico. They may contain personal information if you voluntarily include it in your messages.',
            emphasis: 'strong',
          },
          {
            type: 'paragraph',
            text: 'We encourage users not to share sensitive personal information unless necessary.',
          },
        ],
      },
      {
        id: 'technical-and-device-information',
        number: '2.3',
        title: 'Technical and Device Information',
        blocks: [
          {
            type: 'paragraph',
            text: 'When you access our website or application, certain technical information may be collected automatically by us or our service providers.',
          },
          {
            type: 'paragraph',
            text: 'Depending on the platform and integrations, this may include:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'IP address.' },
              { text: 'Device model and manufacturer.' },
              { text: 'Operating system and application version.' },
              { text: 'Browser type and version.' },
              { text: 'Device identifiers and application instance identifiers.' },
              { text: 'Session information and usage activity.' },
              { text: 'Diagnostic information and crash reports.' },
              { text: 'Network and connectivity information.' },
              { text: 'Application performance information.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'This information helps us maintain application functionality, identify technical issues, improve performance, and protect our Services.',
          },
        ],
      },
      {
        id: 'payment-and-billing-information',
        number: '2.4',
        title: 'Payment and Billing Information',
        blocks: [
          {
            type: 'paragraph',
            text: 'Convico offers optional digital purchases, including Moments packs.',
          },
          {
            type: 'paragraph',
            text: 'When you make a purchase, payment processing may be handled through Google Play Billing or other supported payment service providers.',
          },
          {
            type: 'paragraph',
            text: 'Depending on the transaction, we may receive or maintain information such as:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Purchase status.' },
              { text: 'Transaction identifiers.' },
              { text: 'Product or Moments pack purchased.' },
              { text: 'Purchase date and time.' },
              { text: 'Payment confirmation information.' },
              { text: 'Refund and transaction history.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Your complete payment card, banking, or other financial credentials are handled by the relevant payment provider where applicable and are not necessarily accessible to Convico.',
          },
        ],
      },
      {
        id: 'customer-support-information',
        number: '2.5',
        title: 'Customer Support Information',
        blocks: [
          {
            type: 'paragraph',
            text: 'When you contact our support team, we may collect:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Your name and contact information.' },
              { text: 'The subject and description of your enquiry.' },
              { text: 'Support requests and complaints.' },
              { text: 'Communication history.' },
              { text: 'Relevant technical information voluntarily provided to help resolve your issue.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'We use this information to respond to enquiries, investigate problems, and improve customer support.',
          },
        ],
      },
    ],
  },
  {
    id: 'how-we-collect',
    number: '3',
    title: 'How We Collect Your Information',
    blocks: [
      {
        type: 'paragraph',
        text: 'We may collect information through the following methods:',
      },
    ],
    subsections: [
      {
        id: 'directly-from-you',
        number: '3.1',
        title: 'Directly From You',
        blocks: [
          {
            type: 'paragraph',
            text: 'We collect information when you:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Create or manage an account.' },
              { text: 'Interact with AI-powered stories.' },
              { text: 'Submit prompts or custom messages.' },
              { text: 'Create personalised story experiences.' },
              { text: 'Save stories or use Story Journal.' },
              { text: 'Purchase Moments.' },
              { text: 'Contact our support team.' },
              { text: 'Communicate with us through official channels.' },
            ],
          },
        ],
      },
      {
        id: 'automatically',
        number: '3.2',
        title: 'Automatically',
        blocks: [
          {
            type: 'paragraph',
            text: 'Certain technical and usage information may be collected automatically when you use our website or mobile application.',
          },
          {
            type: 'paragraph',
            text: 'This may include device information, application activity, session information, diagnostics, and other technical information.',
          },
        ],
      },
      {
        id: 'through-third-party-services',
        number: '3.3',
        title: 'Through Third-Party Services',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may receive information from third-party providers that support our Services, including authentication providers, payment processors, cloud infrastructure providers, analytics services, and AI service providers.',
          },
          {
            type: 'paragraph',
            text: 'The information received depends on the integration and permissions involved.',
          },
        ],
      },
    ],
  },
  {
    id: 'how-we-use',
    number: '4',
    title: 'How We Use Your Information',
    blocks: [
      {
        type: 'paragraph',
        text: 'We use collected information for legitimate business purposes and to provide the Services you request.',
      },
      {
        type: 'paragraph',
        text: 'These purposes may include:',
      },
      {
        type: 'numbered',
        items: [
          'Creating, maintaining, and managing user accounts.',
          'Authenticating users and protecting account security.',
          'Providing interactive storytelling experiences.',
          'Processing prompts and generating AI-powered responses.',
          'Maintaining story continuity and persistent story memories.',
          'Saving user preferences, story choices, and Journal entries.',
          'Processing Moments purchases and maintaining transaction records.',
          'Providing customer support and resolving technical issues.',
          'Improving application functionality and performance.',
          'Identifying errors, preventing fraud, and maintaining security.',
          'Communicating important service updates and policy changes.',
          'Complying with applicable legal and regulatory obligations.',
        ],
      },
      {
        type: 'paragraph',
        text: 'We will not use your personal information for purposes incompatible with those described in this Privacy Policy without an appropriate legal basis or consent where required.',
      },
    ],
  },
  {
    id: 'ai-processing-and-story-memory',
    number: '5',
    title: 'AI Processing and Story Memory',
    blocks: [
      {
        type: 'paragraph',
        text: 'AI-powered storytelling is a central part of Convico. This section explains how information may be processed when you use these features.',
      },
    ],
    subsections: [
      {
        id: 'processing-ai-prompts',
        number: '5.1',
        title: 'Processing AI Prompts and Conversations',
        blocks: [
          {
            type: 'paragraph',
            text: 'When you submit a prompt, message, or custom response, the information may be processed by our systems and relevant AI service providers to generate responses.',
          },
          {
            type: 'paragraph',
            text: 'Depending on the feature, the information processed may include:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Your submitted text and prompts.' },
              { text: 'Relevant conversation history.' },
              { text: 'Story context and character information.' },
              { text: 'Previous story choices.' },
              { text: 'Relevant saved story memories.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'This processing allows Convico to generate contextual responses and maintain a consistent storytelling experience.',
          },
        ],
      },
      {
        id: 'persistent-story-memory',
        number: '5.2',
        title: 'Persistent Story Memory',
        blocks: [
          {
            type: 'paragraph',
            text: 'Convico may use story memory features to preserve important events, character relationships, dialogue context, and user choices.',
          },
          {
            type: 'paragraph',
            text: 'This information helps the application maintain continuity across different sessions.',
          },
          {
            type: 'paragraph',
            text: 'For example, when you return to an ongoing story, relevant previous events may be retrieved to help generate responses consistent with your earlier experience.',
          },
          {
            type: 'paragraph',
            text: 'Story memory may include summaries or selected information derived from previous conversations.',
          },
        ],
      },
      {
        id: 'third-party-ai-providers',
        number: '5.3',
        title: 'Third-Party AI Providers',
        blocks: [
          {
            type: 'paragraph',
            text: 'To provide AI-powered features, Convico may use third-party AI models and infrastructure providers.',
          },
          {
            type: 'paragraph',
            text: 'Information necessary to process your requests may be transmitted to these providers.',
          },
          {
            type: 'paragraph',
            text: 'Such information may include prompts, conversation context, and relevant story memory.',
          },
          {
            type: 'paragraph',
            text: 'The specific AI providers and their applicable data processing and retention practices should be disclosed here:',
          },
          {
            type: 'placeholder',
            label: 'AI service providers',
            text: '[INSERT VERIFIED AI PROVIDER NAMES]',
          },
          {
            type: 'paragraph',
            text: 'We encourage users to review the privacy policies of relevant third-party providers.',
          },
        ],
      },
      {
        id: 'ai-model-training',
        number: '5.4',
        title: 'AI Model Training',
        blocks: [
          {
            type: 'placeholder',
            text: '[CONFIRM WHETHER CONVICO OR ITS AI PROVIDERS USE USER CONVERSATIONS, PROMPTS, OR GENERATED CONTENT FOR MODEL TRAINING OR IMPROVEMENT.]',
          },
          {
            type: 'paragraph',
            text: 'We will disclose the applicable practices and any available user controls in accordance with our actual data processing arrangements.',
          },
        ],
      },
      {
        id: 'user-control-over-story-content',
        number: '5.5',
        title: 'User Control Over Story Content',
        blocks: [
          {
            type: 'paragraph',
            text: 'Users may be able to manage or delete individual stories and associated content through available application features.',
          },
          {
            type: 'paragraph',
            text: 'Deleting a story and deleting an account may have different consequences for associated conversations, saved memories, and other information.',
          },
          {
            type: 'paragraph',
            text: 'Please refer to Section 7 for information about account deletion and data retention.',
          },
        ],
      },
    ],
  },
  {
    id: 'sharing-and-disclosure',
    number: '6',
    title: 'Sharing and Disclosure of Personal Information',
    blocks: [
      {
        type: 'paragraph',
        text: 'We do not disclose personal information indiscriminately. However, we may share information with the following categories of recipients where necessary.',
      },
    ],
    subsections: [
      {
        id: 'service-providers',
        number: '6.1',
        title: 'Service Providers',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may work with third-party service providers to operate and maintain Convico.',
          },
          {
            type: 'paragraph',
            text: 'These may include:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Cloud hosting and infrastructure providers.' },
              { text: 'Database and storage providers.' },
              { text: 'AI model and API providers.' },
              { text: 'Authentication and account management services.' },
              { text: 'Analytics and diagnostic providers.' },
              { text: 'Payment processing providers.' },
              { text: 'Customer support and communication services.' },
              { text: 'Notification delivery services.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'These providers may process information on our behalf to perform their assigned functions, subject to applicable contractual and legal requirements.',
          },
        ],
      },
      {
        id: 'payment-providers',
        number: '6.2',
        title: 'Payment Providers',
        blocks: [
          {
            type: 'paragraph',
            text: 'Payment information necessary to complete purchases may be shared with the relevant payment provider.',
          },
          {
            type: 'paragraph',
            text: 'For example, Google Play may process transactions and provide us with purchase verification information.',
          },
        ],
      },
      {
        id: 'legal-and-regulatory',
        number: '6.3',
        title: 'Legal and Regulatory Requirements',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may disclose information where necessary to:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Comply with applicable laws and regulations.' },
              { text: 'Respond to valid legal requests or court orders.' },
              { text: 'Cooperate with authorised government or law enforcement authorities.' },
              { text: 'Prevent, detect, or investigate fraud and unlawful activities.' },
              { text: 'Protect the rights, property, and safety of Convico, our users, or other parties.' },
              { text: 'Enforce our Terms and Conditions.' },
            ],
          },
        ],
      },
      {
        id: 'corporate-transactions',
        number: '6.4',
        title: 'Corporate Transactions',
        blocks: [
          {
            type: 'paragraph',
            text: 'If Convico undergoes a merger, acquisition, restructuring, or sale of business assets, personal information may be transferred as part of the transaction, subject to applicable legal requirements.',
          },
        ],
      },
      {
        id: 'with-your-consent',
        number: '6.5',
        title: 'With Your Consent',
        blocks: [
          {
            type: 'paragraph',
            text: 'We may share information with other parties where you provide appropriate consent or specifically request such sharing.',
          },
        ],
      },
    ],
  },
  {
    id: 'data-retention-and-account-deletion',
    number: '7',
    title: 'Data Retention and Account Deletion',
    subsections: [
      {
        id: 'how-long-we-retain',
        number: '7.1',
        title: 'How Long We Retain Your Information',
        blocks: [
          {
            type: 'paragraph',
            text: 'We retain personal information only for as long as reasonably necessary to fulfil the purposes described in this Privacy Policy, subject to applicable legal obligations.',
          },
          {
            type: 'paragraph',
            text: 'Different categories of information may have different retention periods.',
          },
          {
            type: 'paragraph',
            text: 'These may include:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Account and profile information.' },
              { text: 'AI conversations and story history.' },
              { text: 'Persistent story memories.' },
              { text: 'Story Journal entries.' },
              { text: 'Technical and diagnostic records.' },
              { text: 'Payment and transaction records.' },
              { text: 'Customer support communications.' },
            ],
          },
          {
            type: 'placeholder',
            label: 'Specific retention periods',
            text: '[INSERT VERIFIED RETENTION PERIODS].',
          },
        ],
      },
      {
        id: 'deleting-your-account',
        number: '7.2',
        title: 'Deleting Your Account',
        blocks: [
          {
            type: 'paragraph',
            text: 'You may request deletion of your Convico account using the available account deletion functionality or by contacting our support team.',
          },
          {
            type: 'paragraph',
            text: 'Upon receiving a valid deletion request, we will take appropriate steps to delete or anonymise personal information associated with your account, subject to applicable legal requirements.',
          },
          {
            type: 'paragraph',
            text: 'Account deletion may involve:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Account and profile information.' },
              { text: 'Saved conversations and story history.' },
              { text: 'Story Journal entries.' },
              { text: 'Persistent story memories.' },
              { text: 'Associated user-generated content.' },
              { text: 'Relevant account identifiers and authentication records.' },
            ],
          },
        ],
      },
      {
        id: 'information-that-may-be-retained',
        number: '7.3',
        title: 'Information That May Be Retained',
        blocks: [
          {
            type: 'paragraph',
            text: 'Certain information may need to be retained after an account deletion request where required or permitted by law.',
          },
          {
            type: 'paragraph',
            text: 'This may include:',
          },
          {
            type: 'bullets',
            items: [
              { text: 'Financial and transaction records.' },
              { text: 'Information necessary to prevent fraud.' },
              { text: 'Records required for legal compliance.' },
              { text: 'Information necessary to resolve disputes.' },
              { text: 'Security and audit records.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Where information is retained, we will limit its use to the applicable purpose.',
          },
        ],
      },
      {
        id: 'deletion-timeline',
        number: '7.4',
        title: 'Deletion Timeline',
        blocks: [
          {
            type: 'paragraph',
            text: 'Deletion may not occur immediately across every system.',
          },
          {
            type: 'paragraph',
            text: 'Some information may remain temporarily in backups, archives, or third-party systems until their applicable deletion procedures are completed.',
          },
          {
            type: 'placeholder',
            label: 'Account deletion and data removal timeline',
            text: '[INSERT VERIFIED DELETION TIMELINE].',
          },
        ],
      },
    ],
  },
  {
    id: 'data-security',
    number: '8',
    title: 'Data Security',
    blocks: [
      {
        type: 'paragraph',
        text: 'We take reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss, or destruction.',
      },
      {
        type: 'paragraph',
        text: 'Depending on the systems involved, these measures may include:',
      },
      {
        type: 'bullets',
        items: [
          { text: 'Secure communication through encrypted connections.' },
          { text: 'Authentication and access control mechanisms.' },
          { text: 'Protection of application and backend infrastructure.' },
          { text: 'Database security measures.' },
          { text: 'Encryption of stored information where implemented.' },
          { text: 'Monitoring and troubleshooting of security issues.' },
          { text: 'Restricting access to authorised personnel and service providers.' },
        ],
      },
      {
        type: 'paragraph',
        text: 'However, no electronic storage system or internet transmission method can guarantee absolute security.',
      },
      {
        type: 'paragraph',
        text: 'If you believe your account or interaction with Convico is no longer secure, please contact us using the details provided below.',
      },
    ],
  },
  {
    id: 'cookies-and-similar-technologies',
    number: '9',
    title: 'Cookies and Similar Technologies',
    blocks: [
      {
        type: 'paragraph',
        text: 'Our website may use browser storage technologies and similar mechanisms to support functionality and improve the user experience.',
      },
      {
        type: 'paragraph',
        text: 'For example, the current website uses local browser storage to preserve interactive story demonstration progress and session storage to manage certain website interface behaviour.',
      },
      {
        type: 'paragraph',
        text: 'These technologies may include:',
      },
    ],
    subsections: [
      {
        id: 'essential-and-functional-storage',
        number: '9.1',
        title: 'Essential and Functional Storage',
        blocks: [
          {
            type: 'paragraph',
            text: 'Used to support website functionality, remember preferences, and maintain certain session-related behaviours.',
          },
        ],
      },
      {
        id: 'analytics-technologies',
        number: '9.2',
        title: 'Analytics Technologies',
        blocks: [
          {
            type: 'paragraph',
            text: 'Where implemented, analytics technologies may help us understand website visits, user interactions, and application performance.',
          },
        ],
      },
      {
        id: 'advertising-technologies',
        number: '9.3',
        title: 'Advertising Technologies',
        blocks: [
          {
            type: 'paragraph',
            text: 'If advertising or marketing technologies are introduced, they may collect certain browsing or device information to support advertising measurement and delivery.',
          },
          {
            type: 'paragraph',
            text: 'You may be able to control cookies and certain storage technologies through your browser settings.',
          },
          {
            type: 'paragraph',
            text: 'Mobile application tracking and advertising preferences may also be controlled through available device settings.',
          },
        ],
      },
    ],
  },
  {
    id: 'third-party-services-and-links',
    number: '10',
    title: 'Third-Party Services and External Links',
    blocks: [
      {
        type: 'paragraph',
        text: 'Our Services may contain links to external websites, platforms, or services operated by third parties.',
      },
      {
        type: 'paragraph',
        text: 'Examples may include application distribution platforms, payment providers, and external AI services.',
      },
      {
        type: 'paragraph',
        text: 'We do not control the privacy practices of these external services.',
      },
      {
        type: 'paragraph',
        text: 'Your interactions with third-party services are governed by their respective privacy policies and terms.',
      },
      {
        type: 'paragraph',
        text: 'We encourage you to review those policies before sharing personal information with third parties.',
      },
    ],
  },
  {
    id: 'childrens-privacy',
    number: '11',
    title: "Children's Privacy",
    blocks: [
      {
        type: 'paragraph',
        text: 'Convico is not intended to be used by children below the minimum permitted age specified in our applicable Terms and Conditions.',
      },
      {
        type: 'placeholder',
        label: 'Minimum age requirement',
        text: '[CONFIRM AGE POLICY].',
      },
      {
        type: 'paragraph',
        text: 'We do not knowingly collect personal information from children in violation of applicable laws.',
      },
      {
        type: 'paragraph',
        text: 'Where parental consent or additional safeguards are legally required, we will take appropriate measures in accordance with applicable requirements.',
      },
      {
        type: 'paragraph',
        text: 'If we become aware that personal information has been collected from a child without the required authorisation or consent, we will take reasonable steps to address the situation, including deletion where appropriate.',
      },
      {
        type: 'paragraph',
        text: 'Parents or legal guardians who believe that a child has provided personal information to Convico may contact us.',
      },
    ],
  },
  {
    id: 'your-privacy-rights',
    number: '12',
    title: 'Your Privacy Rights',
    blocks: [
      {
        type: 'paragraph',
        text: 'Subject to applicable laws, you may have the following rights regarding your personal information:',
      },
    ],
    subsections: [
      {
        id: 'right-to-access',
        number: '12.1',
        title: 'Right to Access',
        blocks: [
          {
            type: 'paragraph',
            text: 'You may request information about the personal data we process concerning you.',
          },
        ],
      },
      {
        id: 'right-to-correction',
        number: '12.2',
        title: 'Right to Correction',
        blocks: [
          {
            type: 'paragraph',
            text: 'You may request correction or updating of inaccurate, incomplete, or outdated personal information.',
          },
        ],
      },
      {
        id: 'right-to-erasure',
        number: '12.3',
        title: 'Right to Erasure',
        blocks: [
          {
            type: 'paragraph',
            text: 'You may request deletion of your personal information, subject to applicable legal retention requirements.',
          },
        ],
      },
      {
        id: 'right-to-withdraw-consent',
        number: '12.4',
        title: 'Right to Withdraw Consent',
        blocks: [
          {
            type: 'paragraph',
            text: 'Where processing is based on consent, you may withdraw your consent through available mechanisms or by contacting us.',
          },
          {
            type: 'paragraph',
            text: 'Withdrawal of consent does not affect the lawfulness of processing carried out before withdrawal.',
          },
        ],
      },
      {
        id: 'right-to-grievance-redressal',
        number: '12.5',
        title: 'Right to Grievance Redressal',
        blocks: [
          {
            type: 'paragraph',
            text: 'You may raise concerns or complaints regarding the processing of your personal information.',
          },
        ],
      },
      {
        id: 'right-to-nominate',
        number: '12.6',
        title: 'Right to Nominate',
        blocks: [
          {
            type: 'paragraph',
            text: 'Where applicable under Indian data protection law, you may nominate another individual to exercise your rights in the event of your death or incapacity.',
          },
          {
            type: 'paragraph',
            text: 'To exercise your rights, contact us using the details provided in Section 13.',
          },
          {
            type: 'paragraph',
            text: 'We may request reasonable information to verify your identity before processing certain requests.',
          },
        ],
      },
    ],
  },
  {
    id: 'grievance-redressal',
    number: '13',
    title: 'Grievance Redressal and Contact Information',
    blocks: [
      {
        type: 'paragraph',
        text: 'If you have questions, concerns, or complaints regarding this Privacy Policy or the processing of your personal information, you may contact us.',
      },
      {
        type: 'keyValue',
        items: [
          { label: 'Company', value: 'Convico.ai Nexus Labs Private Limited' },
          { label: 'CIN', value: 'U62011OD2025PTC051911' },
          { label: 'Website', value: 'https://www.convico.in/', href: 'https://www.convico.in/' },
          { label: 'Customer support', value: 'support@convico.in', href: 'mailto:support@convico.in' },
          { label: 'Grievance Officer', value: '[INSERT FULL NAME]', isPlaceholder: true },
          { label: 'Grievance email', value: '[INSERT OFFICIAL PRIVACY / GRIEVANCE EMAIL]', isPlaceholder: true },
          { label: 'Registered office', value: 'G. Udayagiri, Kandhamal, Odisha, 762100' },
        ],
      },
      {
        type: 'paragraph',
        text: 'We will review and address privacy-related requests and complaints in accordance with applicable laws and regulatory requirements.',
      },
    ],
  },
  {
    id: 'international-data-processing',
    number: '14',
    title: 'International Data Processing',
    blocks: [
      {
        type: 'paragraph',
        text: 'Depending on the service providers and infrastructure used by Convico, your information may be processed or stored in locations outside your country of residence.',
      },
      {
        type: 'paragraph',
        text: 'Where international transfers occur, we will take appropriate measures to ensure that such processing complies with applicable data protection requirements.',
      },
      {
        type: 'paragraph',
        text: 'The specific hosting locations and international data transfer arrangements depend on our infrastructure and service providers.',
      },
    ],
  },
  {
    id: 'changes-to-this-policy',
    number: '15',
    title: 'Changes to This Privacy Policy',
    blocks: [
      {
        type: 'paragraph',
        text: 'We may update this Privacy Policy periodically to reflect changes in our Services, technology, business practices, or applicable legal requirements.',
      },
      {
        type: 'paragraph',
        text: 'When material changes are made, we may notify users through appropriate communication channels, including application notifications, website announcements, email, or other available means.',
      },
      {
        type: 'paragraph',
        text: 'The revised policy will be published on our official website with an updated effective date.',
      },
      {
        type: 'paragraph',
        text: 'We encourage users to review this Privacy Policy periodically.',
      },
    ],
  },
  {
    id: 'contact-us',
    number: '16',
    title: 'Contact Us',
    blocks: [
      {
        type: 'paragraph',
        text: 'For questions regarding this Privacy Policy, our data processing practices, or your privacy rights, please contact:',
      },
      {
        type: 'keyValue',
        items: [
          { label: 'Company', value: 'Convico.ai Nexus Labs Private Limited' },
          { label: 'CIN', value: 'U62011OD2025PTC051911' },
          { label: 'Website', value: 'https://www.convico.in/', href: 'https://www.convico.in/' },
          { label: 'Support', value: 'support@convico.in', href: 'mailto:support@convico.in' },
          { label: 'Registered office', value: 'G. Udayagiri, Kandhamal, Odisha, 762100' },
        ],
      },
      {
        type: 'paragraph',
        text: 'We appreciate your trust in Convico and remain committed to protecting your privacy while providing meaningful and personalised storytelling experiences.',
      },
    ],
  },
];
