
export function isValidEmail(email: string): boolean {

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validateEmail(email: string): {
  valid: boolean;
  error?: string;
} {
  if (!email || !email.trim()) {
    return { valid: false, error: "Email is required" };
  }

  if (!isValidEmail(email)) {
    return { valid: false, error: "Please enter a valid email address" };
  }

  return { valid: true };
}