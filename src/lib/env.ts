


type EnvCheckResult = {
  missing: string[];
  warnings: string[];
};

export function checkPublicEnv(): EnvCheckResult {
  const missing: string[] = [];
  const warnings: string[] = [];


  const pk = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const signInUrl = process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL;
  const signUpUrl = process.env.NEXT_PUBLIC_CLERK_SIGN_UP_URL;
  const signInFallback =
  process.env.NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL;
  const signUpFallback =
  process.env.NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL;

  if (!pk) missing.push("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY");
  if (!signInUrl) missing.push("NEXT_PUBLIC_CLERK_SIGN_IN_URL");
  if (!signUpUrl) missing.push("NEXT_PUBLIC_CLERK_SIGN_UP_URL");
  if (!signInFallback)
  missing.push("NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL");
  if (!signUpFallback)
  missing.push("NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL");

  if (pk && !/^pk_(test|live)_/.test(pk)) {
    warnings.push(
      "Publishable key format unexpected – should start with pk_test_ or pk_live_."
    );
  }

  if (signInUrl && !signInUrl.startsWith("/")) {
    warnings.push("SIGN_IN_URL should be a relative path starting with '/'.");
  }
  if (signUpUrl && !signUpUrl.startsWith("/")) {
    warnings.push("SIGN_UP_URL should be a relative path starting with '/'.");
  }

  return { missing, warnings };
}

export function hasEnvIssues(): boolean {
  const { missing, warnings } = checkPublicEnv();
  return missing.length > 0 || warnings.length > 0;
}