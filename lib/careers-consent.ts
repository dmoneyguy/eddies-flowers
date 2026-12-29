// What the careers form shows when it asks whether we may message an applicant.
//
// CONSENT IS NOT IMPLIED HERE AND MUST NOT BE MADE SO. Two separate boxes, both EMPTY to start, neither needed to apply.
// The browser says only which wording was on screen when the box was ticked (its version). Legacy OS accepts exactly these
// two versions, keeps its own copy of the words, and saves the tick in its consent ledger. No tick sends nothing, so it can
// never clear a yes someone gave earlier.
//
// The words must match legacy-ops-control-plane apps/legacy-ops/lib/careers/opt-in-copy.ts. The text wording is the
// lawyer-approved one. Never change a wording without a new version on both sides.

export const EMAIL_CONSENT = {
  version: "careers-email-v1",
  text: "Keep me in the loop — email me news, events, and updates from Eddie's Flowers and the Legacy Operations family of brands. I can unsubscribe anytime.",
} as const;

export const SMS_CONSENT = {
  version: "2026-07-19-counsel-approved-v1",
  text: "I agree to receive recurring automated marketing text messages, sent using an automatic telephone dialing system and/or prerecorded or artificial-voice technology where applicable, from Legacy Operations LLC at the mobile number I provide. Consent is not a condition of any purchase. Message frequency varies. You may revoke consent at any time using any reasonable method, including by replying STOP. Message and data rates may apply. Reply STOP to opt out, HELP for help. See our Terms of Service (https://thelegacyops.com/terms-of-service) and Privacy Policy (https://thelegacyops.com/privacy-policy).",
} as const;

export interface CareersOptIn {
  email?: typeof EMAIL_CONSENT.version;
  sms?: typeof SMS_CONSENT.version;
}
