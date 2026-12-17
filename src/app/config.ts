// Web3Forms delivery — a single source of truth for the access key and the
// destination inbox, shared by the contact form and the newsletter signup so
// they never drift out of sync. Get or rotate the key at https://web3forms.com.
export const WEB3FORMS_ACCESS_KEY: string = "d1ac73d9-0056-4e75-94a0-8a0d985e9149";
export const CONTACT_EMAIL = "info@utkrishtalliance.com";

// Spam protection is handled by a client-side slide-to-verify challenge
// (components/SliderCaptcha) plus a hidden `botcheck` honeypot field that each
// form sends to Web3Forms; Web3Forms silently drops any submission where the
// honeypot is filled. No third-party captcha script or sitekey is used.
