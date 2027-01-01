import { Coins, ShieldCheck, Sparkles, Trash2 } from 'lucide-react';
import LegalDocumentView, { type LegalQuickLink } from '../components/LegalDocumentView';
import {
  PRIVACY_POLICY_META,
  PRIVACY_POLICY_SECTIONS,
} from '../data/privacyPolicyData';
import { TERMS_META, TERMS_SECTIONS } from '../data/termsConditionsData';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

const PRIVACY_QUICK_LINKS: LegalQuickLink[] = [
  { href: '#ai-processing-and-story-memory', icon: Sparkles, label: 'AI & Data' },
  { href: '#data-retention-and-account-deletion', icon: Trash2, label: 'Delete Account' },
  { href: '#contact-us', icon: ShieldCheck, label: 'Contact' },
];

const TERMS_QUICK_LINKS: LegalQuickLink[] = [
  { href: '#ai-generated-content', icon: Sparkles, label: 'AI Content' },
  {
    href: '#moments-payments-and-digital-purchases',
    icon: Coins,
    label: 'Moments & Refunds',
  },
  { href: '#terms-contact-us', icon: ShieldCheck, label: 'Contact' },
];

export default function LegalPage({ mode }: LegalPageProps) {
  if (mode === 'privacy') {
    return (
      <LegalDocumentView
        titleMain="Privacy"
        titleAccent="Policy"
        description="How Convico collects, uses, and protects your information across our website and app."
        website={PRIVACY_POLICY_META.website}
        supportEmail={PRIVACY_POLICY_META.supportEmail}
        quickLinks={PRIVACY_QUICK_LINKS}
        sections={PRIVACY_POLICY_SECTIONS}
        tocLabel="Privacy policy table of contents"
        crossLink={{ to: '/terms', label: 'Terms & Conditions' }}
      />
    );
  }

  return (
    <LegalDocumentView
      titleMain="Terms &"
      titleAccent="Conditions"
      description="The rules and guidelines for using Convico, our stories, AI features, and in-app purchases."
      website={TERMS_META.website}
      supportEmail={TERMS_META.supportEmail}
      quickLinks={TERMS_QUICK_LINKS}
      sections={TERMS_SECTIONS}
      tocLabel="Terms and conditions table of contents"
      crossLink={{ to: '/privacy-policy', label: 'Privacy Policy' }}
    />
  );
}
