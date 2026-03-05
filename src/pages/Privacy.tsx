import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export default function Privacy() {
  return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      <Link to="/" className="text-textSub text-xs mb-8 inline-block hover:text-textBase">← Back</Link>

      <h1 className="text-textBase text-2xl font-semibold mb-2">Privacy Policy</h1>
      <p className="text-textSub text-xs mb-8">EchoNine Systems LLC — ALCYVEN by EchoNine — Effective March 2026</p>

      <div className="flex flex-col gap-8 text-sm text-textSub leading-relaxed">

        <section>
          <h2 className="text-textBase font-medium mb-3">What We Collect</h2>
          <p className="mb-2">We collect the minimum information required to provide the service:</p>
          <ul className="list-disc pl-5 flex flex-col gap-1.5">
            <li><strong className="text-textBase">Email address</strong> — for account authentication and optional email digests</li>
            <li><strong className="text-textBase">Date of birth</strong> — required to compute your biorhythm cycle positions. Full DOB is required for the calculations. It is stored securely and never shared with third parties.</li>
            <li><strong className="text-textBase">Derived cycle data</strong> — biorhythm scores, phase positions, and interpretations computed from your birthdate. These are personal data and treated accordingly.</li>
            <li><strong className="text-textBase">Payment information</strong> — processed by Stripe. We never store card numbers or payment details on our servers.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">What We Derive</h2>
          <p>From your date of birth, we compute biorhythm cycle scores and phase positions using standard sinusoidal mathematical models. These derived outputs — scores, phases, interpretations — are your personal data. They are stored and deleted when your account is deleted.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Why We Collect It</h2>
          <p>To compute and display personalized biorhythm cycle positions for your selected dates. No other purpose.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Who Processes Your Data</h2>
          <ul className="list-disc pl-5 flex flex-col gap-1.5">
            <li><strong className="text-textBase">Supabase</strong> — database and authentication hosting</li>
            <li><strong className="text-textBase">Stripe</strong> — payment processing</li>
            <li><strong className="text-textBase">Resend</strong> — transactional and digest email delivery</li>
          </ul>
          <p className="mt-2">These are the only third-party processors. No data is sold or shared with any party for advertising purposes.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Data Retention</h2>
          <p>Your data is retained until you delete your account. Upon deletion, all data — including your email, birthdate, derived cycle data, partner records, and email preferences — is permanently removed. Stripe subscription data is cancelled and subject to Stripe's own retention policies.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Your Rights</h2>
          <ul className="list-disc pl-5 flex flex-col gap-1.5">
            <li>You can delete your account at any time from Settings → Account.</li>
            <li>You can request a copy of your data by emailing echoninesystems@gmail.com.</li>
            <li>You can opt out of emails at any time from Settings → Email or via the unsubscribe link in any email.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Do Not Sell My Personal Information</h2>
          <p>We do not sell, rent, or trade your personal information. This page serves as our opt-out disclosure: there is nothing to opt out of. Your data is used solely to provide the ALCYVEN service.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Data Security</h2>
          <p>All data is encrypted at rest (via Supabase) and in transit (TLS). Access is enforced via row-level security — your data is only accessible to you. Passwords are never stored in plaintext.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Biorhythm Data Disclaimer</h2>
          <p>Biorhythm data is provided for informational and entertainment purposes only. Cycle readings describe mathematical rhythm patterns and do not constitute medical, psychological, financial, or professional advice.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Contact</h2>
          <p>EchoNine Systems LLC<br />echoninesystems@gmail.com</p>
        </section>
      </div>

      <Footer className="mt-12" />
    </div>
  );
}
