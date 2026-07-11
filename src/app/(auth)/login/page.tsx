"use client";

import { useState } from "react";
import BrandHeader from "@/components/branding/BrandHeader";
import AuthCard from "@/components/branding/AuthCard";
import LegalFooter from "@/components/branding/LegalFooter";
import Button from "@/components/ui/Button";
import TrustBadgeItem from "@/components/feedback/TrustBadgeItem";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

function LoadingSpinner() {
  return (
    <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}

interface ErrorMessage {
  title: string;
  description: string;
}

const errorMessages: Record<string, ErrorMessage> = {
  Default: {
    title: "Sign in failed",
    description: "An error occurred during sign in. Please try again.",
  },
  Configuration: {
    title: "Configuration error",
    description: "There is a problem with the server configuration. Please contact support.",
  },
  AccessDenied: {
    title: "Access denied",
    description: "You do not have permission to sign in. Please contact your administrator.",
  },
  Verification: {
    title: "Verification failed",
    description: "The sign in link has expired or is invalid. Please try again.",
  },
  OAuthSignin: {
    title: "Sign in error",
    description: "Error starting GitHub sign in. Please try again.",
  },
  OAuthCallback: {
    title: "Callback error",
    description: "Error during GitHub callback. Please try again.",
  },
  OAuthCreateAccount: {
    title: "Account creation failed",
    description: "Could not create account with GitHub. Please try again.",
  },
  EmailCreateAccount: {
    title: "Account creation failed",
    description: "Could not create account. Please try again.",
  },
  Callback: {
    title: "Callback error",
    description: "Error during authentication callback. Please try again.",
  },
  SessionRequired: {
    title: "Session required",
    description: "Please sign in to access this page.",
  },
};

function getErrorMessage(error: string | null): ErrorMessage {
  if (!error) return errorMessages.Default;
  return errorMessages[error] || errorMessages.Default;
}

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get error from URL params on initial load
  const initialError = searchParams.get("error");
  const errorInfo = getErrorMessage(error || initialError);

  const handleGitHubLogin = async () => {
    if (isLoading) return;

    setError(null);
    setIsLoading(true);

    try {
      // signIn redirects to GitHub OAuth, then back to callbackUrl
      await signIn("github", { callbackUrl: "/overview" });
      // No need to manually redirect - NextAuth handles the callback
    } catch (err) {
      setError("Default");
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-app px-4 py-8">
      <div className="pointer-events-none fixed left-0 top-0 h-96 w-96 rounded-full bg-primary-500/10 blur-[120px]" />

      <div className="relative z-10 flex w-full max-w-[480px] flex-col items-center gap-6">
        <BrandHeader appName="DevAnalytics" tagline="Engineering intelligence for elite teams" />

        <AuthCard>
          <div className="mb-6 text-center">
            <h2 className="font-headline text-xl font-bold text-text-heading">Welcome back</h2>
            <p className="mt-1 text-sm text-text-body">Sign in to access your engineering insights</p>
          </div>

          {/* Error Alert */}
          {(error || initialError) && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4">
              <div className="flex items-start gap-3">
                <svg className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-red-800">{errorInfo.title}</h3>
                  <p className="mt-1 text-sm text-red-700">{errorInfo.description}</p>
                  <button
                    onClick={handleRetry}
                    className="mt-3 text-sm font-medium text-red-600 hover:text-red-800"
                  >
                    Try again →
                  </button>
                </div>
              </div>
            </div>
          )}

          <Button
            variant="oauth"
            fullWidth
            disabled={isLoading}
            onClick={handleGitHubLogin}
            icon={
              isLoading ? (
                <LoadingSpinner />
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              )
            }
          >
            {isLoading ? "Connecting to GitHub..." : "Continue with GitHub"}
          </Button>

        </AuthCard>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
          <TrustBadgeItem
            icon={
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            }
            title="SOC2 Compliant"
            description="Enterprise-grade security"
          />
          <TrustBadgeItem
            icon={
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            }
            title="Real-time Sync"
            description="Live data streaming"
          />
          <TrustBadgeItem
            icon={
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            }
            title="SSO Support"
            description="SAML 2.0 & OIDC"
          />
        </div>

        <LegalFooter
          links={[
            { label: "Terms of Service", href: "#" },
            { label: "Privacy Policy", href: "#" },
            { label: "Contact Support", href: "#" },
          ]}
          copyrightText="© 2024 DevAnalytics Systems Inc."
          version="v2.4.1-stable"
        />
      </div>
    </div>
  );
}
