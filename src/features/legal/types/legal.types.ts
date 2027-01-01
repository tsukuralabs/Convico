export type PolicyBlock =
  | { type: 'paragraph'; text: string; emphasis?: 'normal' | 'lead' | 'strong' }
  | { type: 'bullets'; items: Array<{ label?: string; text: string }> }
  | { type: 'numbered'; items: string[] }
  | {
      type: 'keyValue';
      items: Array<{
        label: string;
        value: string;
        href?: string;
        isPlaceholder?: boolean;
      }>;
    }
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

export interface LegalMeta {
  title: string;
  lastUpdated?: string;
  company: string;
  cin: string;
  registeredOffice: string;
  website: string;
  email?: string;
  supportEmail: string;
}
