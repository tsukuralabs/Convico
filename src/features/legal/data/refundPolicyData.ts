import { APP_CONFIG } from '../../../config/appConfig';
import type { LegalMeta, PolicySection } from '../types/legal.types';

export const REFUND_POLICY_META: LegalMeta = {
  title: 'Refund Policy',
  lastUpdated: '1 January 2027',
  company: APP_CONFIG.developer,
  cin: APP_CONFIG.cin,
  registeredOffice: APP_CONFIG.registeredOffice,
  website: APP_CONFIG.website,
  email: APP_CONFIG.grievanceEmail,
  supportEmail: APP_CONFIG.grievanceEmail,
};

export const REFUND_POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'refund-overview',
    number: '1',
    title: 'Overview',
    blocks: [
      {
        type: 'paragraph',
        text: `This Refund Policy governs paid digital in-app purchases made on the Convico mobile application (in.convico), operated by ${APP_CONFIG.developer} (CIN: ${APP_CONFIG.cin}).`,
      },
      {
        type: 'paragraph',
        text: 'All paid purchases are one-time Moment Packs — with no recurring subscriptions or auto-renewal — and are processed exclusively through Google Play Billing. We do not use external third-party payment gateways inside the App.',
      },
    ],
  },
  {
    id: 'digital-consumables',
    number: '2',
    title: 'Digital Consumables and Final Sale Policy',
    blocks: [
      {
        type: 'paragraph',
        text: 'Once Moment Packs or extra interactive turns are successfully delivered and credited to your account, purchases are generally final and non-refundable for change of mind.',
      },
      {
        type: 'bullets',
        items: [
          { text: 'No cancellations or refunds are provided for partially used, unused, or already consumed digital balances under normal circumstances.' },
          { text: 'Free daily Moments, streak milestone bonuses, and Moments earned from rewarded ads have no cash value and are non-refundable.' },
          { text: 'Please review pack details and pricing carefully before confirming any purchase on Google Play.' },
        ],
      },
    ],
  },
  {
    id: 'refund-exceptions',
    number: '3',
    title: 'Exceptions — Technical Failures, Defects and Duplicate Charges',
    blocks: [
      {
        type: 'paragraph',
        text: 'In accordance with the Consumer Protection Act, 2019 and the E-Commerce Rules, 2020, our final-sale policy does not exclude remedies where a purchase is defective, misrepresented, duplicated, or not delivered:',
      },
      {
        type: 'bullets',
        items: [
          {
            label: 'Payment deducted, Moments not credited',
            text: 'First tap Restore Purchases in the Convico Store. If your balance still does not update, email us with your Google Play Order ID (starts with GPA.). After verification, we will credit the missing Moments or issue/facilitate a refund.',
          },
          {
            label: 'Duplicate or erroneous charges',
            text: 'Contact us with all affected GPA. Order IDs so we can verify and resolve the issue with a refund or reversal.',
          },
        ],
      },
    ],
  },
  {
    id: 'how-to-request-refund',
    number: '4',
    title: 'How Refund Requests Work',
    subsections: [
      {
        id: 'within-48-hours',
        number: '4.1',
        title: 'Within 48 Hours of Purchase (Google Play)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Request a refund directly through your Google Play Order History or the Google Play Refund Help Portal.',
          },
          {
            type: 'keyValue',
            items: [
              {
                label: 'Order History',
                value: 'play.google.com/store/account/orderhistory',
                href: 'https://play.google.com/store/account/orderhistory',
              },
              {
                label: 'Refund Portal',
                value: 'support.google.com/googleplay/workflow/9813244',
                href: 'https://support.google.com/googleplay/workflow/9813244',
              },
            ],
          },
        ],
      },
      {
        id: 'after-48-hours',
        number: '4.2',
        title: 'After 48 Hours (Contact Convico Support)',
        blocks: [
          {
            type: 'paragraph',
            text: `For unresolved technical failures, duplicate charges, or non-delivery after 48 hours, email ${APP_CONFIG.grievanceEmail} with your registered email address, User ID, and Google Play Order ID (GPA.). Approved refunds are processed back to your original Google Play payment method.`,
          },
        ],
      },
      {
        id: 'voided-and-chargebacks',
        number: '4.3',
        title: 'Voided Purchases and Chargebacks',
        blocks: [
          {
            type: 'paragraph',
            text: 'When a purchase is refunded or charged back via Google Play, the corresponding Moment credits may be deducted or revoked from your Convico account balance. Accounts suspended for violating our Terms & Conditions or engaging in fraudulent chargebacks are not eligible for refunds.',
          },
          {
            type: 'keyValue',
            items: [
              { label: 'Terms & Conditions', value: 'convico.in/terms-of-service', href: '/terms-of-service' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'refund-governing-law',
    number: '5',
    title: 'Governing Law',
    blocks: [
      {
        type: 'paragraph',
        text: 'This Refund Policy is governed by the laws of India. Subject to applicable mandatory consumer protection laws, any disputes relating to this policy are subject to the exclusive jurisdiction of the courts in G. Udayagiri, Kandhamal, Odisha, India.',
      },
    ],
  },
  {
    id: 'refund-contact',
    number: '6',
    title: 'Contact Us',
    blocks: [
      {
        type: 'paragraph',
        text: 'If you have questions about this Refund Policy or need help with a Google Play in-app purchase, contact:',
      },
      {
        type: 'keyValue',
        items: [
          { label: 'Company', value: APP_CONFIG.developer },
          { label: 'CIN', value: APP_CONFIG.cin },
          { label: 'Email', value: APP_CONFIG.grievanceEmail, href: `mailto:${APP_CONFIG.grievanceEmail}` },
          { label: 'Phone', value: APP_CONFIG.phone, href: `tel:${APP_CONFIG.phone.replace(/\s+/g, '')}` },
          { label: 'Registered office', value: APP_CONFIG.registeredOffice },
        ],
      },
    ],
  },
];
