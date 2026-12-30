// Server-side compliance filter for assistant replies.
// The system prompt asks the model to follow these rules; this filter enforces them
// on whatever comes back, before anything reaches the browser.

export const HANDOFF =
  "For anything I can't answer here, please WhatsApp us on 081 487 1681 or call 074 087 2448.";

export const QUOTE_LINE =
  "Final figures are always confirmed in your written pre-agreement quote.";

const SAFE_TERMS_REPLY =
  "We offer repayment terms of 1 month, 3 months or 5 months only. " +
  QUOTE_LINE +
  " " +
  HANDOFF;

const SAFE_APPROVAL_REPLY =
  "I can't say in advance how an application will turn out. Every application goes through an affordability check under the National Credit Act, and Ixololwethu confirms the outcome and the exact figures in your written pre-agreement quote. " +
  HANDOFF;

const SAFE_GENERAL_REPLY =
  "I'm not able to answer that one here. " + HANDOFF + " " + QUOTE_LINE;

const SAFE_PRIVACY_REPLY =
  "For your privacy, please don't share ID numbers, bank details, card numbers or PINs in this chat. You can send documents directly to Ixololwethu on WhatsApp 081 487 1681 or by email at ixololwethusolutions@gmail.com.";

interface Rule {
  name: string;
  pattern: RegExp;
  replacement?: string; // if set, rewrite; otherwise replace the whole reply
  fallback?: string;
}

// Order matters: rewrites first, then whole-reply blocks.
const RULES: Rule[] = [
  { name: "short-term", pattern: /\bshort[\s-]?term\b/gi, replacement: "loan" },
  { name: "school-fees", pattern: /\bschool[\s-]?fees?\b/gi, replacement: "your needs" },
  {
    name: "other-terms",
    pattern: /\b(6|9|12|six|nine|twelve)[\s-]*(month|months|maand|maande)\b(?!['\u2019]?\s*(?:business\s+)?(?:bank\s+)?(?:statements?|payslips?))/i,
    fallback: SAFE_TERMS_REPLY,
  },
  { name: "guarantee", pattern: /guarantee/i, fallback: SAFE_APPROVAL_REPLY },
  { name: "instant", pattern: /\binstant(ly)?\b/i, fallback: SAFE_GENERAL_REPLY },
  { name: "automatic", pattern: /\bautomatic(ally)?\b/i, fallback: SAFE_APPROVAL_REPLY },
  {
    name: "no-credit-check",
    pattern: /\b(no|without|skip\w*)\s+(a\s+)?credit\s+(check|checks|score)/i,
    fallback: SAFE_APPROVAL_REPLY,
  },
  {
    name: "approval-promise",
    pattern: /\b(you\s+(will|'ll|are)\s+(definitely\s+|certainly\s+)?(be\s+)?approved|approval\s+is\s+(certain|assured|definite)|definitely\s+approved|pre-?approved)\b/i,
    fallback: SAFE_APPROVAL_REPLY,
  },
  {
    name: "asks-sensitive",
    pattern: /\b(send|share|provide|type|enter|give)\s+(me\s+|us\s+)?(your\s+)?(id\s+number|identity\s+number|bank\s+(details|account)|card\s+number|pin)\b/i,
    fallback: SAFE_PRIVACY_REPLY,
  },
];

export interface FilterResult {
  text: string;
  changed: boolean;
  hits: string[];
}

export function filterReply(raw: string): FilterResult {
  let text = (raw || "").trim();
  const hits: string[] = [];

  // Strip markdown decorations the chat bubble doesn't render.
  text = text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/^#+\s*/gm, "").replace(/^\s*[*•]\s+/gm, "• ");

  for (const rule of RULES) {
    if (rule.replacement !== undefined) {
      if (rule.pattern.test(text)) {
        hits.push(rule.name);
        text = text.replace(rule.pattern, rule.replacement);
      }
      rule.pattern.lastIndex = 0;
      continue;
    }
    if (rule.pattern.test(text)) {
      hits.push(rule.name);
      return { text: rule.fallback ?? SAFE_GENERAL_REPLY, changed: true, hits };
    }
  }

  if (!text) {
    return { text: SAFE_GENERAL_REPLY, changed: true, hits: ["empty"] };
  }

  return { text, changed: hits.length > 0, hits };
}

// Redact sensitive numbers a user may paste, before anything is sent to the model.
export function redactUserText(input: string): string {
  return input
    .replace(/\b\d{13}\b/g, "[ID number removed]")
    .replace(/\b(?:\d[ -]?){9,19}\b/g, (m) => (m.replace(/\D/g, "").length >= 9 ? "[number removed]" : m));
}

// Deterministic answers for questions where the compliant wording matters most.
export function deterministicAnswer(question: string): string | null {
  const q = question.toLowerCase();
  if (/guarantee|\bapprove[d]?\s+(me|for sure)|will i (be|get) approved|am i approved|approval/.test(q) && /guarantee|sure|certain|will i|am i/.test(q)) {
    return SAFE_APPROVAL_REPLY;
  }
  if (/\b(6|9|12|six|nine|twelve)[\s-]*(month|months)\b/.test(q)) {
    return SAFE_TERMS_REPLY;
  }
  if (/documents? do i need|which documents|what documents|document (list|checklist)|requirements/.test(q) && !/where|upload|send|submit/.test(q)) {
    return (
      "Personal loans: certified copy of South African ID, proof of address, 3 months' bank statements, proof of employment (letter of employment or confirmation), and 3 months' payslips.\n" +
      "Business loans: certified copy of the director/owner SA ID and proof of address, Purchase Order (PO), six months' business bank statements, and CK / Company registration documents (CIPC).\n" +
      "Once you enquire, Ixololwethu confirms your options and sends your tailored checklist and written quote. Send documents on WhatsApp 081 487 1681 or by email to ixololwethusolutions@gmail.com."
    );
  }
  if (/(where|how).*(upload|send|submit|drop off|hand in).*(document|docs|paperwork|payslip|statement)|(upload|send|submit).*(my )?(documents|docs)/.test(q)) {
    return (
      "Please send your certified documents to Ixololwethu on WhatsApp at 081 487 1681 or by email to ixololwethusolutions@gmail.com. " +
      "Applications are 100% online, and there are no walk-ins. " +
      "If you haven't enquired yet, start there and Ixololwethu will send you your tailored document checklist and written quote. " +
      QUOTE_LINE
    );
  }
  return null;
}
