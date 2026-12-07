export const LINKS = {
  appStore: 'https://apps.apple.com/us/app/arendnik-manager/id6751030184',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.globalStartupConsulting.arendnikManager',
  // "How does it work?" videos, one per step in order, per audience page. An empty entry hides that step's link.
  // An entry can also be { en, hy, ru } when the step differs between languages.
  tutorials: {
    // Add a Building, Add Residents, Manage Requests, Messages and Notifications, Monitor Payments and Maintenance
    community: ['', '', '', '', ''],
    // Demo, Adding a User, Adding (en) / Publishing (hy, ru) a Property, Inviting Tenants, Create a Lease, Maintenance Requests, Charges and Payments
    // Hidden for now. Videos from the old site, in step order (YouTube IDs): Qi93vdYm_IA, yxVwvNPTJus,
    // bhBrI5HYv38 (en) / 5wdZCdKvFeA (hy, ru), 3CMawYQkp4Y, JTqM-szkTvU, xMIWuA-G5Fs, 0dKpia9zHmU
    landlord: ['', '', '', '', '', '', ''],
  },
}

export const tutorialLinks = (audience, lang) =>
  (LINKS.tutorials[audience] || []).map((entry) => (typeof entry === 'string' ? entry : entry[lang] || ''))
export const PORTAL_LOGIN = 'https://portal.arendnik.com/login'
export const PHONE = '+374 55 888 984'
export const LEGAL_LINKS = {
  en: [
    ['Terms of Service', '/en/terms-of-use/'],
    ['Privacy Policy', '/en/privacy/'],
  ],
  hy: [
    ['Օգտագործման պայմաններ', '/hy/terms-a/'],
    ['Գաղտնիության քաղաքականություն', '/hy/privacy-a/'],
  ],
  ru: [
    ['Условия использования', '/ru/terms-r/'],
    ['Политика конфиденциальности', '/ru/privacy-r/'],
  ],
}
