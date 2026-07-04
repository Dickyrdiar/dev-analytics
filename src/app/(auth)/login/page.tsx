"use client";

import { useState } from "react";
import BrandHeader from "@/components/branding/BrandHeader";
import AuthCard from "@/components/branding/AuthCard";
import LegalFooter from "@/components/branding/LegalFooter";
import Button from "@/components/ui/Button";
import TrustBadgeItem from "@/components/feedback/TrustBadgeItem";
import { useRouter } from "next/navigation";

const LOGIN_DELAY_MS = 1500;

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

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleGitHubLogin = () => {
    if (isLoading) return;

    setIsLoading(true);
    setTimeout(() => {
      router.push("/overview");
    }, LOGIN_DELAY_MS);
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

          {/* <div className="my-6">
            <Divider text="OR WITH EMAIL" />
          </div> */}

          {/* <div className="space-y-4">
            <TextInput label="Work Email" placeholder="name@company.com" type="email" name="email" />
            <TextInput label="Password" placeholder="Enter your password" type="password" name="password" />
          </div> */}

          {/* <div className="mt-4 flex items-center justify-between">
            <Checkbox label="Keep me signed in" />
            <a href="#" className="text-xs font-medium text-secondary-500 hover:text-secondary-700">
              Forgot password?
            </a>
          </div>

          <div className="mt-6">
            <Button variant="primary" fullWidth>
              Sign In
            </Button>
          </div> */}

          {/* <p className="mt-4 text-center text-sm text-text-body">
            New to DevAnalytics?{" "}
            <a href="#" className="font-medium text-secondary-500 hover:text-secondary-700">
              Create an organization
            </a>
          </p> */}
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
