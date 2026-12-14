import { useEffect, useState, type FormEvent } from 'react';
import {
  User,
  KeyRound,
  CreditCard,
  Bell,
  Copy,
  Check,
  LogOut,
  Database,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useAuth } from '../context/AuthContext';
import {
  supabase,
  SUPABASE_CONFIG,
  type AccountUpdate,
  type PaymentRecord,
  type ProductKey,
  type UserProfile,
} from '../lib/supabase';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

type PortalTab = 'profile' | 'keys' | 'payments' | 'updates';

const FALLBACK_KEYS: ProductKey[] = [
  {
    id: 'k1',
    product_name: 'Rigel NavLink Studio Pro',
    license_key: 'RGL-PLS2-884A-91F0-C4E2',
    status: 'Active',
    device_binding: 'GNSS-RX-00491 (San Mateo Lab)',
    expires_at: 'Dec 31, 2027',
  },
  {
    id: 'k2',
    product_name: 'NavLink Verified SDK Enterprise',
    license_key: 'RGL-VRFY-319B-72D1-A098',
    status: 'Active',
    device_binding: 'Fleet Cluster (12 Nodes)',
    expires_at: 'Nov 15, 2027',
  },
  {
    id: 'k3',
    product_name: 'Orbital RF Signal Simulator',
    license_key: 'RGL-SIMU-550E-19C4-8B77',
    status: 'Pending',
    device_binding: 'Unassigned',
    expires_at: 'Jan 30, 2027',
  },
];

const FALLBACK_PAYMENTS: PaymentRecord[] = [
  {
    id: 'p1',
    invoice_no: 'INV-2026-1104',
    description: 'NavLink Pro Annual Constellation Access',
    amount: '$2,400.00',
    status: 'Paid',
    paid_at: 'Nov 14, 2026',
  },
  {
    id: 'p2',
    invoice_no: 'INV-2026-0819',
    description: 'NavLink Verified Hardware Certification Fee',
    amount: '$950.00',
    status: 'Paid',
    paid_at: 'Aug 19, 2026',
  },
  {
    id: 'p3',
    invoice_no: 'INV-2027-0101',
    description: 'Q1 Telemetry Seat Expansion (4 Seats)',
    amount: '$640.00',
    status: 'Upcoming',
    paid_at: 'Due Jan 01, 2027',
  },
];

const FALLBACK_UPDATES: AccountUpdate[] = [
  {
    id: 'u1',
    title: 'NavLink Firmware v3.8.4 now unlocked for your active keys',
    channel: 'Firmware',
    summary:
      'Includes faster C-band Doppler acquisition and improved urban canyon multipath rejection.',
    published_at: 'Dec 08, 2026',
  },
  {
    id: 'u2',
    title: 'Block-II Plane 4 orbital slots finalized',
    channel: 'Constellation',
    summary:
      'Additional coverage over South Asia and Pacific maritime corridors is now live.',
    published_at: 'Nov 24, 2026',
  },
  {
    id: 'u3',
    title: 'NavLink Core SDK v2.9.1 Python 3.12 wheels published',
    channel: 'SDK',
    summary:
      'Download directly from the Software Downloads tab using your existing RGL-VRFY key.',
    published_at: 'Nov 12, 2026',
  },
];

export function LoginPage() {
  useDocumentTitle(
    'Operator Portal & Login — Rigel NavLink',
    'Sign in with Supabase to manage your Rigel NavLink profile, product keys, payments, and orbital updates.'
  );

  const { user, loading, isDemoSession, signIn, signUp, signOut, enterDemoSession } =
    useAuth();

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [submittingAuth, setSubmittingAuth] = useState(false);

  const [activeTab, setActiveTab] = useState<PortalTab>('profile');
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

  const [profileOverride, setProfileOverride] = useState<UserProfile | null>(null);
  const [keys, setKeys] = useState<ProductKey[]>(FALLBACK_KEYS);
  const [payments, setPayments] = useState<PaymentRecord[]>(FALLBACK_PAYMENTS);
  const [updates, setUpdates] = useState<AccountUpdate[]>(FALLBACK_UPDATES);
  const [dataSource, setDataSource] = useState<'supabase' | 'preview'>('preview');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSavedMsg, setProfileSavedMsg] = useState('');

  const defaultProfile: UserProfile = {
    id: user?.id ?? '',
    full_name:
      typeof user?.user_metadata?.full_name === 'string'
        ? user.user_metadata.full_name
        : 'Apurba Roy',
    email: user?.email || 'operator@rigelnavlink.com',
    organization:
      typeof user?.user_metadata?.organization === 'string'
        ? user.user_metadata.organization
        : 'Rigel NavLink Orbital Ops',
    role: 'PNT Systems Operator',
    tier: 'NavLink Pro',
  };

  const profile = profileOverride ?? defaultProfile;
  const setProfile = (next: UserProfile) => setProfileOverride(next);

  useEffect(() => {
    if (!user || isDemoSession) return;

    let cancelled = false;

    async function fetchSupabaseData() {
      let liveTablesFound = false;

      const [profileRes, keysRes, paymentsRes, updatesRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user!.id).maybeSingle(),
        supabase.from('product_keys').select('*').eq('user_id', user!.id),
        supabase.from('payments').select('*').eq('user_id', user!.id),
        supabase.from('account_updates').select('*').limit(10),
      ]);

      if (cancelled) return;

      if (!profileRes.error && profileRes.data) {
        liveTablesFound = true;
        setProfileOverride(profileRes.data as UserProfile);
      }
      if (!keysRes.error && keysRes.data && keysRes.data.length > 0) {
        liveTablesFound = true;
        setKeys(keysRes.data as ProductKey[]);
      }
      if (!paymentsRes.error && paymentsRes.data && paymentsRes.data.length > 0) {
        liveTablesFound = true;
        setPayments(paymentsRes.data as PaymentRecord[]);
      }
      if (!updatesRes.error && updatesRes.data && updatesRes.data.length > 0) {
        liveTablesFound = true;
        setUpdates(updatesRes.data as AccountUpdate[]);
      }

      setDataSource(liveTablesFound ? 'supabase' : 'preview');
    }

    fetchSupabaseData();
    return () => {
      cancelled = true;
    };
  }, [user, isDemoSession]);

  const handleAuthSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');

    if (!email.trim() || !password.trim()) {
      setAuthError('Please enter both email and password.');
      return;
    }

    setSubmittingAuth(true);
    if (authMode === 'signin') {
      const { error } = await signIn(email.trim(), password);
      if (error) setAuthError(error);
    } else {
      if (!fullName.trim()) {
        setAuthError('Please enter your full name.');
        setSubmittingAuth(false);
        return;
      }
      const { error, needsConfirmation } = await signUp(
        email.trim(),
        password,
        fullName.trim()
      );
      if (error) {
        setAuthError(error);
      } else if (needsConfirmation) {
        setAuthNotice(
          'Account created! Check your email inbox to confirm your Supabase account, then sign in.'
        );
      }
    }
    setSubmittingAuth(false);
  };

  const handleProfileSave = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    setProfileSavedMsg('');

    if (!isDemoSession) {
      const { error } = await supabase.from('profiles').upsert({
        id: user.id,
        full_name: profile.full_name,
        email: profile.email,
        organization: profile.organization,
        role: profile.role,
        tier: profile.tier,
        updated_at: new Date().toISOString(),
      });

      if (!error) {
        setDataSource('supabase');
        setProfileSavedMsg('Profile synced to Supabase.');
      } else {
        setProfileSavedMsg('Updated locally (run supabase/schema.sql to persist in DB).');
      }
    } else {
      setProfileSavedMsg('Demo profile updated locally.');
    }

    setSavingProfile(false);
    setTimeout(() => setProfileSavedMsg(''), 3500);
  };

  const copyLicenseKey = async (k: ProductKey) => {
    try {
      await navigator.clipboard.writeText(k.license_key);
      setCopiedKeyId(k.id);
      setTimeout(() => {
        setCopiedKeyId((cur) => (cur === k.id ? null : cur));
      }, 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center pt-24">
        <div className="flex items-center gap-3 text-sm text-[#9aa4b2]">
          <Loader2 className="h-5 w-5 animate-spin text-[#00e5ff]" />
          <span>Connecting to Supabase session...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {!user ? (
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Info */}
            <Reveal className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 px-3.5 py-1 text-xs font-medium text-[#00e5ff]">
                <Database className="h-3.5 w-3.5" />
                <span>
                  Supabase Connected ({SUPABASE_CONFIG.url.replace('https://', '')})
                </span>
              </div>

              <h1 className="font-display mt-6 text-4xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl lg:leading-[1.08]">
                Operator Portal
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#9aa4b2] sm:text-lg">
                Sign in to access your Rigel NavLink profile, manage active
                product keys, download billing invoices, and track
                constellation firmware updates.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 text-xs text-[#9aa4b2]">
                <div className="rounded-2xl border border-white/10 bg-[#0c1018] p-4">
                  <KeyRound className="h-4 w-4 text-[#00e5ff]" />
                  <p className="mt-2 font-medium text-[#eef2f8]">Product Keys</p>
                  <p className="mt-1">Hardware bindings &amp; SDK licenses</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0c1018] p-4">
                  <CreditCard className="h-4 w-4 text-[#00e5ff]" />
                  <p className="mt-2 font-medium text-[#eef2f8]">Payments</p>
                  <p className="mt-1">Invoices &amp; telemetry seat plans</p>
                </div>
              </div>
            </Reveal>

            {/* Right Auth Card */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-3xl border border-white/10 bg-[#0c1018] p-8 sm:p-10">
                {/* Toggle Sign In / Sign Up */}
                <div className="grid grid-cols-2 rounded-full border border-white/10 bg-white/[0.03] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signin');
                      setAuthError('');
                      setAuthNotice('');
                    }}
                    className={`rounded-full py-2 text-xs font-semibold transition-colors ${
                      authMode === 'signin'
                        ? 'bg-[#eef2f8] text-[#06080d]'
                        : 'text-[#9aa4b2] hover:text-[#eef2f8]'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signup');
                      setAuthError('');
                      setAuthNotice('');
                    }}
                    className={`rounded-full py-2 text-xs font-semibold transition-colors ${
                      authMode === 'signup'
                        ? 'bg-[#eef2f8] text-[#06080d]'
                        : 'text-[#9aa4b2] hover:text-[#eef2f8]'
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} noValidate className="mt-7 space-y-5">
                  {authMode === 'signup' && (
                    <div>
                      <label
                        htmlFor="auth-fullname"
                        className="block text-xs font-medium tracking-wider text-[#9aa4b2] uppercase"
                      >
                        Full Name
                      </label>
                      <input
                        id="auth-fullname"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Apurba Roy"
                        className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-[#eef2f8] placeholder-[#647084] focus:border-[#00e5ff] focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="auth-email"
                      className="block text-xs font-medium tracking-wider text-[#9aa4b2] uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@organization.com"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-[#eef2f8] placeholder-[#647084] focus:border-[#00e5ff] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="auth-password"
                      className="block text-xs font-medium tracking-wider text-[#9aa4b2] uppercase"
                    >
                      Password
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-[#eef2f8] placeholder-[#647084] focus:border-[#00e5ff] focus:outline-none"
                    />
                  </div>

                  {authError && (
                    <p role="alert" className="text-xs text-rose-400">
                      {authError}
                    </p>
                  )}

                  {authNotice && (
                    <p
                      role="status"
                      className="rounded-xl border border-[#00e5ff]/30 bg-[#00e5ff]/10 p-3 text-xs text-[#eef2f8]"
                    >
                      {authNotice}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submittingAuth}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#00e5ff] px-6 py-3.5 text-sm font-semibold text-[#06080d] transition-colors hover:bg-[#eef2f8] disabled:opacity-60"
                  >
                    {submittingAuth && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>
                      {authMode === 'signin' ? 'Sign In via Supabase' : 'Create Supabase Account'}
                    </span>
                  </button>
                </form>

                <div className="mt-6 border-t border-white/10 pt-5 text-center">
                  <button
                    type="button"
                    onClick={enterDemoSession}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#9aa4b2] transition-colors hover:text-[#00e5ff]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#00e5ff]" />
                    <span>Preview Operator Portal (Demo Mode)</span>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        ) : (
          /* Authenticated Portal View */
          <div>
            <Reveal className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00e5ff]/35 bg-[#00e5ff]/10 px-3 py-1 text-xs font-medium text-[#00e5ff]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {isDemoSession
                      ? 'Demo Preview Session'
                      : dataSource === 'supabase'
                        ? 'Live Supabase Synced'
                        : 'Supabase Authenticated'}
                  </span>
                  <span className="text-xs text-[#647084]">{profile.email}</span>
                </div>

                <h1 className="font-display mt-4 text-3xl font-semibold tracking-tight text-[#eef2f8] sm:text-5xl">
                  Welcome, {profile.full_name || 'Operator'}
                </h1>
              </div>

              <button
                type="button"
                onClick={signOut}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-[#eef2f8] transition-colors hover:border-rose-400/50 hover:text-rose-300 sm:self-auto"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </Reveal>

            {/* Portal Sub-Navigation */}
            <div
              role="tablist"
              aria-label="Account sections"
              className="mt-8 flex flex-wrap gap-2"
            >
              {[
                { id: 'profile' as const, label: 'Profile', icon: User },
                { id: 'keys' as const, label: 'Product Keys', icon: KeyRound },
                { id: 'payments' as const, label: 'Payments', icon: CreditCard },
                { id: 'updates' as const, label: 'Updates', icon: Bell },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#00e5ff] bg-[#00e5ff]/15 text-[#00e5ff]'
                        : 'border-white/10 bg-[#0c1018] text-[#9aa4b2] hover:border-white/25 hover:text-[#eef2f8]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Panels */}
            <div className="mt-8">
              {activeTab === 'profile' && (
                <div className="rounded-3xl border border-white/10 bg-[#0c1018] p-8 sm:p-10">
                  <h2 className="font-display text-xl font-semibold text-[#eef2f8]">
                    Operator Profile
                  </h2>
                  <p className="mt-1 text-sm text-[#9aa4b2]">
                    Manage your identity, organization, and Rigel NavLink tier.
                  </p>

                  <form
                    onSubmit={handleProfileSave}
                    className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2"
                  >
                    <div>
                      <label
                        htmlFor="prof-name"
                        className="block text-xs font-medium tracking-wider text-[#9aa4b2] uppercase"
                      >
                        Full Name
                      </label>
                      <input
                        id="prof-name"
                        type="text"
                        value={profile.full_name}
                        onChange={(e) =>
                          setProfile({ ...profile, full_name: e.target.value })
                        }
                        className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-[#eef2f8] focus:border-[#00e5ff] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prof-email"
                        className="block text-xs font-medium tracking-wider text-[#9aa4b2] uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="prof-email"
                        type="email"
                        disabled
                        value={profile.email}
                        className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-[#647084]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prof-org"
                        className="block text-xs font-medium tracking-wider text-[#9aa4b2] uppercase"
                      >
                        Organization
                      </label>
                      <input
                        id="prof-org"
                        type="text"
                        value={profile.organization}
                        onChange={(e) =>
                          setProfile({ ...profile, organization: e.target.value })
                        }
                        className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-[#eef2f8] focus:border-[#00e5ff] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prof-role"
                        className="block text-xs font-medium tracking-wider text-[#9aa4b2] uppercase"
                      >
                        Role
                      </label>
                      <input
                        id="prof-role"
                        type="text"
                        value={profile.role}
                        onChange={(e) =>
                          setProfile({ ...profile, role: e.target.value })
                        }
                        className="mt-2 w-full rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-sm text-[#eef2f8] focus:border-[#00e5ff] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                      <button
                        type="submit"
                        disabled={savingProfile}
                        className="rounded-full bg-[#00e5ff] px-6 py-3 text-xs font-semibold text-[#06080d] transition-colors hover:bg-[#eef2f8]"
                      >
                        {savingProfile ? 'Saving...' : 'Save Profile Changes'}
                      </button>

                      {profileSavedMsg && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#00e5ff]">
                          <CheckCircle2 className="h-4 w-4" />
                          {profileSavedMsg}
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              )}

              {activeTab === 'keys' && (
                <div className="space-y-4">
                  {keys.map((k) => {
                    const isCopied = copiedKeyId === k.id;
                    return (
                      <div
                        key={k.id}
                        className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0c1018] p-6 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex items-center gap-3">
                            <h3 className="font-display text-lg font-semibold text-[#eef2f8]">
                              {k.product_name}
                            </h3>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                k.status === 'Active'
                                  ? 'bg-emerald-500/15 text-emerald-300'
                                  : 'bg-amber-500/15 text-amber-300'
                              }`}
                            >
                              {k.status}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-[#9aa4b2]">
                            Bound to: {k.device_binding} • Expires: {k.expires_at}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <code className="rounded-xl border border-white/10 bg-[#06080d] px-4 py-2 font-mono text-xs text-[#00e5ff]">
                            {k.license_key}
                          </code>
                          <button
                            type="button"
                            onClick={() => copyLicenseKey(k)}
                            aria-label={`Copy key ${k.product_name}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs text-[#eef2f8] transition-colors hover:border-[#00e5ff] hover:text-[#00e5ff]"
                          >
                            {isCopied ? (
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                            <span>{isCopied ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'payments' && (
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0c1018]">
                  <div className="border-b border-white/10 px-6 py-5 sm:px-8">
                    <h2 className="font-display text-lg font-semibold text-[#eef2f8]">
                      Billing &amp; Payments
                    </h2>
                    <p className="mt-1 text-xs text-[#9aa4b2]">
                      Active Plan: <strong className="text-[#00e5ff]">{profile.tier}</strong>
                    </p>
                  </div>

                  <div className="divide-y divide-white/10">
                    {payments.map((p) => (
                      <div
                        key={p.id}
                        className="flex flex-col justify-between gap-3 px-6 py-5 sm:flex-row sm:items-center sm:px-8"
                      >
                        <div>
                          <p className="font-display text-sm font-semibold text-[#eef2f8]">
                            {p.description}
                          </p>
                          <p className="mt-1 text-xs text-[#647084]">
                            {p.invoice_no} • {p.paid_at}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-display text-base font-semibold text-[#eef2f8]">
                            {p.amount}
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                              p.status === 'Paid'
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : 'bg-[#00e5ff]/15 text-[#00e5ff]'
                            }`}
                          >
                            {p.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'updates' && (
                <div className="space-y-4">
                  {updates.map((u) => (
                    <div
                      key={u.id}
                      className="rounded-2xl border border-white/10 bg-[#0c1018] p-6"
                    >
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="rounded-full border border-[#00e5ff]/30 bg-[#00e5ff]/10 px-2.5 py-0.5 font-medium text-[#00e5ff]">
                          {u.channel}
                        </span>
                        <span className="text-[#647084]">{u.published_at}</span>
                      </div>
                      <h3 className="font-display mt-3 text-lg font-semibold text-[#eef2f8]">
                        {u.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#9aa4b2]">
                        {u.summary}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
