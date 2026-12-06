/**
 * Where "Contact me" goes. Set NEXT_PUBLIC_CONTACT_URL (a mailto: or https: link)
 * once there is a mailbox on a domain you own; until then it opens your profile on X.
 */
const url = process.env.NEXT_PUBLIC_CONTACT_URL || 'https://x.com/adarshh__13';

export const CONTACT_LINK = url.startsWith('http')
  ? { href: url, target: '_blank', rel: 'noopener noreferrer' }
  : { href: url };
