import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Footer from '../components/Footer';

export default function Signup() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [birthdate, setBirthdate] = useState('');
  const [ageConfirmed, setAgeConfirmed]     = useState(false);
  const [emailOptIn, setEmailOptIn]         = useState(false);
  const [termsAccepted, setTermsAccepted]   = useState(false);
  const [error, setError]   = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!ageConfirmed) { setError('You must confirm you are 16 or older to create an account.'); return; }
    if (!termsAccepted) { setError('You must accept the Terms of Service and Privacy Policy to continue.'); return; }

    setLoading(true);
    try {
      // 1. Create auth user
      const { data, error: signUpErr } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin },
      });
      if (signUpErr) throw signUpErr;
      if (!data.user) throw new Error('Signup failed — please try again.');

      // 2. Insert user profile row
      const { error: profileErr } = await supabase.from('users').insert({
        id:                data.user.id,
        email,
        birthdate,
        subscription_tier: 'pulse',
      });
      if (profileErr) throw profileErr;

      // 3. Insert email preferences
      const { error: emailPrefErr } = await supabase.from('email_preferences').insert({
        user_id:       data.user.id,
        daily_digest:  emailOptIn,
        weekly_digest: false,
      });
      if (emailPrefErr) throw emailPrefErr;

    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-5 py-8 max-w-sm mx-auto">
      <div className="w-full">
        {/* Brand */}
        <div className="text-center mb-8">
          <span className="text-teal font-semibold text-xs tracking-[0.4em] uppercase block mb-3">ALCYVEN</span>
          <h1 className="text-textBase text-2xl font-semibold">Start free</h1>
          <p className="text-textSub text-sm mt-1">Today's 4 cycles, no credit card required.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="label-text">Email</label>
            <input
              type="email"
              className="input-field"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div>
            <label className="label-text">Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="Min 8 characters"
              value={password}
              onChange={e => setPassword(e.target.value)}
              minLength={8}
              required
              autoComplete="new-password"
            />
          </div>

          <div>
            <label className="label-text">Date of Birth</label>
            <input
              type="date"
              className="input-field"
              value={birthdate}
              onChange={e => setBirthdate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              required
            />
            <p className="text-muted text-[10px] mt-1">
              Required to compute your biorhythm positions. Stored securely. Never shared.
            </p>
          </div>

          {/* Legal checkboxes */}
          <div className="flex flex-col gap-3 pt-1">
            {/* Age gate */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={ageConfirmed}
                onChange={e => setAgeConfirmed(e.target.checked)}
                className="mt-0.5 rounded border-border bg-surface text-teal focus:ring-teal"
              />
              <span className="text-textSub text-xs leading-relaxed">
                I confirm I am 16 years of age or older.
              </span>
            </label>

            {/* Email opt-in */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={emailOptIn}
                onChange={e => setEmailOptIn(e.target.checked)}
                className="mt-0.5 rounded border-border bg-surface text-teal focus:ring-teal"
              />
              <span className="text-textSub text-xs leading-relaxed">
                I'd like to receive biorhythm cycle digests via email. (Optional)
              </span>
            </label>

            {/* Terms + Privacy acceptance */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={e => setTermsAccepted(e.target.checked)}
                className="mt-0.5 rounded border-border bg-surface text-teal focus:ring-teal"
              />
              <span className="text-textSub text-xs leading-relaxed">
                I have read and agree to the{' '}
                <Link to="/terms" target="_blank" className="text-teal underline">Terms of Service</Link>
                {' '}and{' '}
                <Link to="/privacy" target="_blank" className="text-teal underline">Privacy Policy</Link>.
              </span>
            </label>
          </div>

          {error && (
            <div className="bg-red-900/20 border border-red-800/40 rounded-lg px-4 py-3">
              <p className="text-red-400 text-xs">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="btn-primary w-full mt-1"
            disabled={loading || !ageConfirmed || !termsAccepted}
          >
            {loading ? 'Creating account…' : 'Create free account'}
          </button>
        </form>

        <p className="text-center text-textSub text-sm mt-6">
          Have an account?{' '}
          <Link to="/login" className="text-teal hover:opacity-80">Sign in</Link>
        </p>

        <Footer className="justify-center mt-10" />
      </div>
    </div>
  );
}
