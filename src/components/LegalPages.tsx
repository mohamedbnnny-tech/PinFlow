import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  Shield,
  Trash2,
  X,
} from 'lucide-react';
import {
  BUSINESS_IDENTITY,
  LEGAL_ROUTES,
  OPEN_LEGAL_EVENT,
  navigateToLegalPage,
  resolveLegalRouteFromPath,
  type LegalRouteId,
} from '@/lib/compliance';
import { useConsent } from '@/hooks/useConsent';
import { REFERRAL_STORAGE_KEY } from '@/lib/monetization';

const ROUTE_ORDER: LegalRouteId[] = [
  'privacy',
  'terms',
  'cookies',
  'payout-policy',
  'dmca',
  'contact',
  'data-deletion',
];

function ContactSupportForm() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so our support team can reply.');
      return;
    }
    if (!trimmedMessage || trimmedMessage.length < 8) {
      setError('Please include a brief description of your question or issue.');
      return;
    }
    if (!agreed) {
      setError('Please check the consent box confirming you agree to our Terms of Service and Privacy Policy.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-4">
        <div className="flex items-start gap-3">
          <span className="status-success-badge flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="text-xs leading-relaxed text-ink-muted">
            <p className="text-sm font-bold text-ink">Support request prepared</p>
            <p className="mt-1">
              We collected only your email and message. You can send directly to{' '}
              <a
                href={`mailto:${BUSINESS_IDENTITY.supportEmail}?subject=${encodeURIComponent(
                  'PinFlow Support Inquiry'
                )}&body=${encodeURIComponent(`Reply-to: ${email.trim()}\n\n${message.trim()}`)}`}
                className="font-semibold text-brand dark:text-brand-soft underline underline-offset-2"
              >
                {BUSINESS_IDENTITY.supportEmail}
              </a>{' '}
              or expect follow-up if submitted via email.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setEmail('');
                setMessage('');
                setAgreed(false);
              }}
              className="glass-pill-btn mt-3 min-h-[40px] px-4 text-xs font-semibold text-ink"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-ink">
          Email address <span className="text-brand dark:text-brand-soft">(required)</span>
        </label>
        <input
          id="contact-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError('');
          }}
          placeholder="you@example.com"
          className="w-full min-h-[44px] rounded-2xl border border-black/10 dark:border-white/15 bg-surface/90 dark:bg-surface-elevated/80 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted outline-none focus:border-brand focus:ring-2 focus:ring-brand-soft/40"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-ink">
          Message <span className="text-brand dark:text-brand-soft">(required)</span>
        </label>
        <textarea
          id="contact-message"
          rows={3}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (error) setError('');
          }}
          placeholder="Describe your question, link issue, or DMCA inquiry..."
          className="w-full rounded-2xl border border-black/10 dark:border-white/15 bg-surface/90 dark:bg-surface-elevated/80 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted outline-none focus:border-brand focus:ring-2 focus:ring-brand-soft/40"
        />
      </div>

      <label className="flex items-start gap-2.5 cursor-pointer text-xs leading-relaxed text-ink-muted">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => {
            setAgreed(e.target.checked);
            if (error) setError('');
          }}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-black/20 dark:border-white/25 accent-brand"
        />
        <span>
          I agree to the{' '}
          <button
            type="button"
            onClick={() => navigateToLegalPage('terms')}
            className="font-semibold text-brand dark:text-brand-soft underline underline-offset-2"
          >
            Terms of Service
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => navigateToLegalPage('privacy')}
            className="font-semibold text-brand dark:text-brand-soft underline underline-offset-2"
          >
            Privacy Policy
          </button>
          .
        </span>
      </label>

      {error && (
        <p role="alert" className="status-error-box flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-medium">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}

      <button type="submit" className="btn-pin-primary px-6 text-xs sm:text-sm">
        <Mail className="h-4 w-4" aria-hidden="true" />
        <span>Submit Support Request</span>
      </button>
    </form>
  );
}

function DataDeletionForm() {
  const { purgeAllLocalData } = useConsent();
  const [email, setEmail] = useState('');
  const [requestType, setRequestType] = useState<'delete' | 'unsubscribe' | 'both'>('both');
  const [agreed, setAgreed] = useState(false);
  const [localPurged, setLocalPurged] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInstantPurge = () => {
    purgeAllLocalData();
    setLocalPurged(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter the email address associated with your inquiry or payout notice.');
      return;
    }
    if (!agreed) {
      setError('Please confirm that you agree to the Terms of Service and Privacy Policy.');
      return;
    }
    purgeAllLocalData();
    setLocalPurged(true);
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-ink">
          1. Instant Browser Data Removal
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
          Because PinFlow does not require user accounts to download videos, most state lives locally in your browser (theme, cookie choice, and optional 30-day referral attribution). Clear it in one click:
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleInstantPurge}
            className="glass-pill-btn px-4 text-xs font-semibold text-ink"
          >
            <Trash2 className="h-3.5 w-3.5 text-brand dark:text-brand-soft" aria-hidden="true" />
            <span>Clear All Browser &amp; Referral Data Now</span>
          </button>
          {localPurged && (
            <span className="status-success-badge inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Local storage cleared
            </span>
          )}
        </div>
      </div>

      {submitted ? (
        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-4">
          <div className="flex items-start gap-3">
            <span className="status-success-badge flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="text-xs leading-relaxed text-ink-muted">
              <p className="text-sm font-bold text-ink">Deletion / Unsubscribe Request Recorded</p>
              <p className="mt-1">
                All local browser data has been purged. To finalize server-side deletion or email opt-out for{' '}
                <strong className="text-ink">{email.trim()}</strong>, send the pre-filled email below to our compliance desk:
              </p>
              <a
                href={`mailto:${BUSINESS_IDENTITY.supportEmail}?subject=${encodeURIComponent(
                  `Data Deletion / Unsubscribe Request (${requestType})`
                )}&body=${encodeURIComponent(
                  `Please permanently process this ${requestType} request for email: ${email.trim()}`
                )}`}
                className="btn-pin-primary mt-3 inline-flex px-5 text-xs"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Confirm via {BUSINESS_IDENTITY.supportEmail}</span>
              </a>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-ink">
            2. Request Data Deletion / Close Account or Unsubscribe
          </h4>
          <div>
            <label htmlFor="delete-email" className="mb-1.5 block text-xs font-semibold text-ink">
              Email address <span className="text-brand dark:text-brand-soft">(required)</span>
            </label>
            <input
              id="delete-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="you@example.com"
              className="w-full min-h-[44px] rounded-2xl border border-black/10 dark:border-white/15 bg-surface/90 dark:bg-surface-elevated/80 px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted outline-none focus:border-brand focus:ring-2 focus:ring-brand-soft/40"
            />
          </div>

          <div>
            <label htmlFor="delete-type" className="mb-1.5 block text-xs font-semibold text-ink">
              Request type
            </label>
            <select
              id="delete-type"
              value={requestType}
              onChange={(e) => setRequestType(e.target.value as 'delete' | 'unsubscribe' | 'both')}
              className="w-full min-h-[44px] rounded-2xl border border-black/10 dark:border-white/15 bg-surface/90 dark:bg-surface-elevated/80 px-4 py-2.5 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand-soft/40"
            >
              <option value="both">Permanent Data Deletion &amp; Unsubscribe</option>
              <option value="delete">Request Data Deletion / Close Account</option>
              <option value="unsubscribe">Unsubscribe from Email Notifications</option>
            </select>
          </div>

          <label className="flex items-start gap-2.5 cursor-pointer text-xs leading-relaxed text-ink-muted">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (error) setError('');
              }}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-black/20 dark:border-white/25 accent-brand"
            />
            <span>
              I agree to the{' '}
              <button
                type="button"
                onClick={() => navigateToLegalPage('terms')}
                className="font-semibold text-brand dark:text-brand-soft underline underline-offset-2"
              >
                Terms of Service
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => navigateToLegalPage('privacy')}
                className="font-semibold text-brand dark:text-brand-soft underline underline-offset-2"
              >
                Privacy Policy
              </button>
              .
            </span>
          </label>

          {error && (
            <p role="alert" className="status-error-box flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-medium">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </p>
          )}

          <button type="submit" className="btn-pin-primary px-6 text-xs sm:text-sm">
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Request Data Deletion / Close Account</span>
          </button>
        </form>
      )}
    </div>
  );
}

export default function LegalModalRouter() {
  const { openPreferences } = useConsent();
  const [activeRoute, setActiveRoute] = useState<LegalRouteId | null>(() => {
    if (typeof window === 'undefined') return null;
    return resolveLegalRouteFromPath(window.location.pathname);
  });

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const closeModal = () => {
    setActiveRoute(null);
    if (typeof window !== 'undefined' && resolveLegalRouteFromPath(window.location.pathname)) {
      window.history.pushState({}, '', '/');
    }
  };

  useEffect(() => {
    const onOpenLegal = (e: Event) => {
      const custom = e as CustomEvent<LegalRouteId>;
      if (custom.detail) setActiveRoute(custom.detail);
    };

    const onPopState = () => {
      setActiveRoute(resolveLegalRouteFromPath(window.location.pathname));
    };

    window.addEventListener(OPEN_LEGAL_EVENT, onOpenLegal);
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener(OPEN_LEGAL_EVENT, onOpenLegal);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  useEffect(() => {
    if (!activeRoute) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeRoute]);

  if (!activeRoute) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={closeModal}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div className="liquid-glass liquid-specular relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col rounded-t-4xl sm:rounded-4xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand dark:bg-brand/25 dark:text-brand-soft">
              <Shield className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 id="legal-modal-title" className="truncate text-base font-bold text-ink sm:text-lg">
                {LEGAL_ROUTES[activeRoute].label}
              </h2>
              <p className="text-[11px] text-ink-muted">
                {BUSINESS_IDENTITY.networkName} · Effective {BUSINESS_IDENTITY.effectiveDate}
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeModal}
            aria-label="Close legal information dialog"
            className="glass-pill-btn h-11 w-11 shrink-0 text-ink-muted hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Route Tabs */}
        <nav
          aria-label="Legal and compliance pages"
          className="flex items-center gap-1.5 overflow-x-auto border-b border-black/5 dark:border-white/10 px-5 py-2.5 sm:px-7"
        >
          {ROUTE_ORDER.map((id) => {
            const active = id === activeRoute;
            return (
              <button
                key={id}
                type="button"
                onClick={() => navigateToLegalPage(id)}
                className={`min-h-[38px] shrink-0 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-brand text-brand-on'
                    : 'text-ink-muted hover:bg-black/5 dark:hover:bg-white/10 hover:text-ink'
                }`}
              >
                {LEGAL_ROUTES[id].label}
              </button>
            );
          })}
        </nav>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto px-5 py-5 text-sm leading-relaxed text-ink-muted space-y-4 sm:px-7">
          {activeRoute === 'privacy' && (
            <>
              <p>
                <strong className="text-ink">{BUSINESS_IDENTITY.productName}</strong>, operated by{' '}
                <strong className="text-ink">{BUSINESS_IDENTITY.networkName}</strong>, is built around strict data minimization. We do not store user videos on our servers and never sell, rent, or trade personal information to third parties.
              </p>
              <h3 className="text-sm font-bold text-ink">1. Information We Process</h3>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                <li>
                  <strong className="text-ink">Zero Server Video Storage:</strong> Public Pin URLs are resolved statelessly to locate publicly accessible CDN streams. PinFlow never caches, archives, or stores downloaded videos or user download histories on its servers.
                </li>
                <li>
                  <strong className="text-ink">Essential Browser Preferences:</strong> Theme mode (<code className="font-mono text-xs">pinflow-theme</code>), language (<code className="font-mono text-xs">pinflow-lang</code>), and cookie consent status (<code className="font-mono text-xs">pinflow-cookie-consent</code>).
                </li>
                <li>
                  <strong className="text-ink">Optional Referral Attribution:</strong> When consented, an incoming <code className="font-mono text-xs">?ref=</code> code is saved in <code className="font-mono text-xs">localStorage</code> under <code className="font-mono text-xs">{REFERRAL_STORAGE_KEY}</code> for 30 days to credit promoters accurately across SaveAll Network utilities.
                </li>
              </ul>
              <h3 className="text-sm font-bold text-ink">2. Third-Party Advertising &amp; Partner Disclosures (Adsterra / OGAds)</h3>
              <p className="text-xs sm:text-sm">
                Non-essential third-party advertising scripts (Adsterra display &amp; native units) only load when you grant advertising consent in the Cookie Banner. Optional outbound partner links (such as the Gold VIP 4K unlock via OGAds or Systeme.io) apply the destination provider&apos;s privacy policy once visited.
              </p>
              <h3 className="text-sm font-bold text-ink">3. GDPR &amp; CCPA / CPRA User Rights</h3>
              <p className="text-xs sm:text-sm">
                Residents of the EEA, UK, California, and other applicable jurisdictions have the right to access, correct, delete, or restrict processing of personal data, withdraw cookie consent at any time, and confirm that zero personal data is sold. Exercise deletion or opt-out rights anytime via{' '}
                <button
                  type="button"
                  onClick={() => navigateToLegalPage('data-deletion')}
                  className="font-semibold text-brand dark:text-brand-soft underline underline-offset-2"
                >
                  Data Deletion
                </button>{' '}
                or email <strong className="text-ink">{BUSINESS_IDENTITY.supportEmail}</strong>.
              </p>
              <h3 className="text-sm font-bold text-ink">4. Age Requirement</h3>
              <p className="text-xs sm:text-sm">
                Users must be at least <strong className="text-ink">13 years old</strong> to use PinFlow and <strong className="text-ink">18 years old</strong> to participate in promoter payouts.
              </p>
            </>
          )}

          {activeRoute === 'terms' && (
            <>
              <p>
                By accessing <strong className="text-ink">{BUSINESS_IDENTITY.productName}</strong> ({BUSINESS_IDENTITY.networkName}), you agree to these Terms of Service.
              </p>
              <h3 className="text-sm font-bold text-ink">1. Acceptable Use &amp; Prohibited Downloads</h3>
              <p className="text-xs sm:text-sm">
                PinFlow is an independent utility intended solely for personal, non-commercial archiving of publicly available Pinterest media where permitted by law. Users are strictly prohibited from downloading unauthorized copyrighted works, private or restricted content, or media they do not own or lack explicit permission to save. Users remain solely responsible for respecting creators&apos; copyrights and applicable platform terms. PinFlow is not affiliated with, endorsed, or sponsored by any social media platform.
              </p>
              <h3 className="text-sm font-bold text-ink">2. Service Availability</h3>
              <p className="text-xs sm:text-sm">
                PinFlow is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of uninterrupted uptime, compatibility with private pins, or specific resolution availability from third-party media hosts.
              </p>
              <h3 className="text-sm font-bold text-ink">3. Eligibility &amp; Age Notice</h3>
              <p className="text-xs sm:text-sm">
                You must be at least <strong className="text-ink">13 years old</strong> (or the minimum age of digital consent in your country) to access PinFlow, and at least <strong className="text-ink">18 years old</strong> to participate in any promoter or referral payout program.
              </p>
            </>
          )}

          {activeRoute === 'cookies' && (
            <>
              <p>
                This Cookie Policy explains how PinFlow uses cookies and browser storage (<code className="font-mono text-xs">localStorage</code> / <code className="font-mono text-xs">sessionStorage</code>).
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                <li>
                  <strong className="text-ink">Essential Functional Storage:</strong> Stores your light/dark theme (<code className="font-mono text-xs">pinflow-theme</code>), language preference (<code className="font-mono text-xs">pinflow-lang</code>), consent status (<code className="font-mono text-xs">pinflow-cookie-consent</code>), and session UI states. Always active.
                </li>
                <li>
                  <strong className="text-ink">Referral Attribution (30-Day localStorage):</strong> Stores promoter referral identifiers (<code className="font-mono text-xs">{REFERRAL_STORAGE_KEY}</code>) for 30 days only when enabled in your consent preferences.
                </li>
                <li>
                  <strong className="text-ink">Advertising Partner Cookies:</strong> Adsterra display and native ad slots load strictly after you select &ldquo;Accept All&rdquo; or enable Advertising in preferences.
                </li>
              </ul>
              <button
                type="button"
                onClick={() => {
                  closeModal();
                  openPreferences();
                }}
                className="btn-pin-primary px-5 text-xs"
              >
                Open Cookie Preferences
              </button>
            </>
          )}

          {activeRoute === 'payout-policy' && (
            <>
              <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-4">
                <p className="text-sm font-bold text-ink">Utility Pricing: 100% Free Forever</p>
                <p className="mt-1 text-xs sm:text-sm">
                  Downloading Pinterest videos with PinFlow is <strong className="text-ink">100% Free Forever</strong> with zero subscriptions, zero paywalls, and zero hidden fees. Because users are never charged for the downloader utility, no refunds apply.
                </p>
              </div>
              <h3 className="text-sm font-bold text-ink">Promoter &amp; Revenue-Share Payout Terms (18+ Only)</h3>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                <li>
                  <strong className="text-ink">Revenue Share:</strong> Verified promoters earn an exact <strong className="text-ink">60% revenue-share</strong> on qualifying attributed partner conversions.
                </li>
                <li>
                  <strong className="text-ink">Minimum Payout:</strong> <strong className="text-ink">$15.00 USD</strong> minimum verified balance required per payout cycle.
                </li>
                <li>
                  <strong className="text-ink">Schedule &amp; Fees:</strong> Monthly payout release on the <strong className="text-ink">18th of each month</strong> with <strong className="text-ink">zero hidden fees</strong> deducted by {BUSINESS_IDENTITY.networkName}.
                </li>
              </ul>
            </>
          )}

          {activeRoute === 'dmca' && (
            <>
              <p>
                <strong className="text-ink">{BUSINESS_IDENTITY.productName}</strong> respects intellectual property rights under the DMCA and international copyright laws.
              </p>
              <p className="text-xs sm:text-sm">
                PinFlow does not host, cache, or redistribute copyrighted video files on proprietary media servers—links resolve directly from publicly accessible source CDNs requested by the user.
              </p>
              <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-4 text-xs sm:text-sm">
                <p className="font-bold text-ink">DMCA &amp; Copyright Takedown Contact</p>
                <p className="mt-1">
                  Operator: <strong className="text-ink">{BUSINESS_IDENTITY.networkName}</strong>
                  <br />
                  DMCA Agent Email: <strong className="text-ink">{BUSINESS_IDENTITY.dmcaEmail}</strong>
                  <br />
                  General Support: <strong className="text-ink">{BUSINESS_IDENTITY.supportEmail}</strong>
                </p>
              </div>
            </>
          )}

          {activeRoute === 'contact' && (
            <>
              <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-4 text-xs sm:text-sm">
                <p className="font-bold text-ink">{BUSINESS_IDENTITY.networkName} — Official Support</p>
                <p className="mt-1">
                  Support Email: <strong className="text-ink">{BUSINESS_IDENTITY.supportEmail}</strong> · DMCA:{' '}
                  <strong className="text-ink">{BUSINESS_IDENTITY.dmcaEmail}</strong>
                </p>
              </div>
              <ContactSupportForm />
            </>
          )}

          {activeRoute === 'data-deletion' && <DataDeletionForm />}
        </div>
      </div>
    </div>
  );
}
