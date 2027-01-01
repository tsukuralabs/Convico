import { useState, type FormEvent } from 'react';
import { APP_CONFIG } from '../../../config/appConfig';
import { buildGmailComposeUrl } from '../../../utils/mail';
import { isValidEmail } from '../../../utils/validation';

export const CONTACT_TOPICS = [
  'Customer Support',
  'Bug Report or Technical Issue',
  'Storytelling & Creative Partnership',
  'Account or Privacy Request',
  'General Feedback',
] as const;

export interface SubmittedContactDraft {
  name: string;
  email: string;
  topic: string;
  subject: string;
  body: string;
  gmailUrl: string;
}

export function useContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedContactDraft | null>(null);
  const [copied, setCopied] = useState(false);

  const clearError = () => {
    if (error) setError(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (cleanMessage.length < 10) {
      setError('Please enter a brief message (at least 10 characters).');
      return;
    }

    setError(null);
    setCopied(false);

    const emailSubject = cleanSubject
      ? `[${topic}] ${cleanSubject}`
      : `[Convico] ${topic} — ${cleanName}`;

    const emailBody = [
      cleanMessage,
      '',
      '—',
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Topic: ${topic}`,
    ].join('\n');

    const gmailUrl = buildGmailComposeUrl(
      APP_CONFIG.supportEmail,
      emailSubject,
      emailBody
    );

    setSubmitted({
      name: cleanName,
      email: cleanEmail,
      topic,
      subject: emailSubject,
      body: emailBody,
      gmailUrl,
    });

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    const text = `To: ${APP_CONFIG.supportEmail}\nSubject: ${submitted.subject}\n\n${submitted.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setTopic(CONTACT_TOPICS[0]);
    setSubject('');
    setMessage('');
    setError(null);
    setCopied(false);
  };

  return {
    name,
    setName,
    email,
    setEmail,
    topic,
    setTopic,
    subject,
    setSubject,
    message,
    setMessage,
    error,
    clearError,
    submitted,
    copied,
    handleSubmit,
    handleCopyMessage,
    handleReset,
  };
}
