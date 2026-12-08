// EVERY EMAIL PROVIDER IS DESCRIBED THE SAME WAY.
//
// Email moved to a swappable provider (Resend now, Mailgun for older addresses).
// A record or a suppression from any of them must read the same to an owner:
// a bounce MX on `send.` is explained, and a provider's suppression is "flagged
// by the email system", never "added by you".

import { describe, expect, it } from 'vitest';

import { recordPurpose } from './domains-data';
import { sourceLabel } from './suppressions-data';

describe('recordPurpose', () => {
  it('explains the bounce MX on the send subdomain', () => {
    const text = recordPurpose({
      recordType: 'MX',
      name: 'send.acme.com',
      value: 'feedback-smtp.us-east-1.amazonses.com',
      valid: 'unknown',
      priority: '10',
    });
    expect(text).toMatch(/bounce reports/);
  });

  it('still explains SPF on the send subdomain', () => {
    const text = recordPurpose({
      recordType: 'TXT',
      name: 'send.acme.com',
      value: 'v=spf1 include:amazonses.com ~all',
      valid: 'unknown',
    });
    expect(text).toMatch(/allowed to send/);
  });
});

describe('sourceLabel', () => {
  it.each(['resend', 'mailgun', 'ses'])('%s is the email system', (source) => {
    expect(sourceLabel(source)).toBe('Flagged by the email system');
  });

  it('keeps hand-added rows as yours', () => {
    expect(sourceLabel('manual')).toBe('Added by you');
  });
});
