export type ClerkErrorCode = string;

interface ErrorMappingEntry {
  message: string;
  type: "email" | "password" | "rate" | "general";
}

const mappings: Record<ClerkErrorCode, ErrorMappingEntry> = {
  form_identifier_not_found: {
    message: "No account found with this email.",
    type: "email"
  },
  form_identifier_exists: {
    message: "This email is already registered.",
    type: "email"
  },
  form_password_incorrect: {
    message: "Incorrect password. Please try again or reset it.",
    type: "password"
  },
  form_password_pwned: {
    message: "Password found in breach. Choose a stronger one.",
    type: "password"
  },
  form_password_length_too_short: {
    message: "Password must be at least 8 characters long.",
    type: "password"
  },
  form_password_validation_failed: {
    message: "Password requirements not met.",
    type: "password"
  },
  verification_strategy_not_valid: {
    message:
    "Login method invalid for this account. Use standard login or reset password.",
    type: "general"
  }
};

export function mapClerkError(
code?: ClerkErrorCode,
fallback?: string)
: ErrorMappingEntry {
  if (!code)
  return {
    message: fallback || "Unexpected error. Please try again.",
    type: "general"
  };
  return (
    mappings[code] || {
      message: fallback || "Unexpected error. Please try again.",
      type: "general"
    });

}