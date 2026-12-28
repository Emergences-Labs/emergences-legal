// =============================================================
// Trust / Security overview — the public page an enterprise security review
// asks for by name. Summarizes the platform's security practices
// (docs/SOC2_READINESS.md, SOC2_REMEDIATION.md): encryption, tenant isolation,
// access control, monitoring, change management, incident response.
//
// ISOLATION: the application separates organizations. The services reach the
// database with a role that bypasses row-level security, so do not say that
// row-level security isolates a tenant; it only limits direct connections.
//
// HONESTY: SOC 2 is NOT claimed as attested. Control implementation and
// validation remain in progress; readiness is not a completed examination.
// Do not upgrade the wording to "SOC 2 certified"
// until a CPA firm issues the report.
// =============================================================

import { LEGAL_CONTACTS, PRODUCT_NAME } from "../company.js";
import type { LegalDocument } from "../model.js";

export const SECURITY_VERSION = "2026-12-28";
export const SECURITY_EFFECTIVE_DATE = "December 28, 2026";

export const SECURITY_DOC: LegalDocument = {
  slug: "security",
  scope: "emergences",
  title: "Security",
  description:
    "How NeoWork secures the platform and the personal data it processes — " +
    "encryption, tenant isolation, access control, monitoring, and our SOC 2 " +
    "status.",
  version: SECURITY_VERSION,
  effectiveDate: SECURITY_EFFECTIVE_DATE,
  omitGoverningLaw: true,
  summary: [
    {
      label: "Encrypted",
      text: "Data is encrypted in transit and at rest, and sensitive secrets are additionally encrypted at the application layer.",
    },
    {
      label: "Isolated per tenant",
      text: "Organization scoping in the application keeps each organization's data separate.",
    },
    {
      label: "Monitored",
      text: "Audit logging, error monitoring, and rate limiting protect and evidence the platform's operation.",
    },
  ],
  preamble:
    `Security is foundational to a platform that handles candidate data. This ` +
    `page summarizes how ${PRODUCT_NAME} protects data; for a deeper review, ` +
    `contact us for our security package.`,
  sections: [
    {
      n: 1,
      title: "Encryption",
      blocks: [
        {
          kind: "p",
          text:
            "All traffic is encrypted in transit with TLS, and data is encrypted " +
            "at rest. Particularly sensitive secrets, such as connected-tool " +
            "credentials, are additionally encrypted at the application layer with " +
            "authenticated encryption.",
        },
      ],
    },
    {
      n: 2,
      title: "Access control and tenant isolation",
      blocks: [
        {
          kind: "list",
          items: [
            "Each tenant's data is isolated by application-layer organization scoping.",
            "Row-level security is also enabled on our database tables, to limit what can be read by connecting to the database directly instead of through our services.",
            "Least-privilege access controls gate administrative and sensitive actions.",
            "Enterprise SSO and directory (SCIM) provisioning are supported for customer identity.",
            "The AI agent asks a person before it writes to a connected outside tool or removes saved memory.",
          ],
        },
      ],
    },
    {
      n: 3,
      title: "Monitoring and change management",
      blocks: [
        {
          kind: "p",
          text:
            "We maintain audit logging with request correlation, error and " +
            "performance monitoring (configured to scrub personal data), and rate " +
            "limiting against abuse. Every code change runs automated type, test, " +
            "and build checks; a failing check is fixed or rolled back promptly by " +
            "the responsible engineer. Dependencies are monitored for known " +
            "vulnerabilities and kept current.",
        },
      ],
    },
    {
      n: 4,
      title: "Data handling and privacy",
      blocks: [
        {
          kind: "p",
          text:
            "Personal data is processed under our Privacy Policy and Data " +
            "Processing Addendum, shared only with the sub-processors we disclose, " +
            "and retained per our Data Retention & Deletion Policy. Candidate " +
            "assessment content is not sold, and we never use it to train or " +
            "fine-tune AI models. Work submitted in a hackathon is covered by " +
            "the Arena Assessment Terms, which allow it with what identifies the " +
            "person removed.",
        },
      ],
    },
    {
      n: 5,
      title: "Compliance status",
      blocks: [
        {
          kind: "callout",
          label: "SOC 2",
          text:
            "Our controls are mapped to the SOC 2 Trust Services Criteria. We are " +
            "undergoing a SOC 2 Type II examination by Sensiba, an independent CPA " +
            "firm; the observation period runs to February 2027. We do not yet hold " +
            "a SOC 2 report, and will share it under NDA once it is issued. We have " +
            "not had an independent penetration test. Our answers to a standard " +
            "security questionnaire are available under NDA.",
        },
      ],
    },
    {
      n: 6,
      title: "Incident response and breach notification",
      blocks: [
        {
          kind: "p",
          text:
            "We maintain an incident-response process and will notify affected " +
            "customers without undue delay of a personal-data breach affecting " +
            "their data, consistent with our Data Processing Addendum and " +
            "applicable law, to support their own notification obligations.",
        },
      ],
    },
    {
      n: 7,
      title: "Reporting a vulnerability",
      blocks: [
        {
          kind: "p",
          text:
            `We welcome reports from security researchers. Please see our ` +
            `Vulnerability Disclosure policy, or email ${LEGAL_CONTACTS.security}.`,
        },
      ],
    },
  ],
  colophon:
    "This overview complements the Privacy Policy, the Data Processing " +
    "Addendum, and the Sub-processors list.",
};
