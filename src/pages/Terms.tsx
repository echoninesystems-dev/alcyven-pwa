import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export default function Terms() {
  return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      <Link to="/" className="text-textSub text-xs mb-8 inline-block hover:text-textBase">← Back</Link>

      <h1 className="text-textBase text-2xl font-semibold mb-2">Terms of Service</h1>
      <p className="text-textSub text-xs mb-8">EchoNine Systems LLC — ALCYVEN by EchoNine — Effective March 2026</p>

      <div className="flex flex-col gap-8 text-sm text-textSub leading-relaxed">

        <section>
          <h2 className="text-textBase font-medium mb-3">The Service</h2>
          <p>ALCYVEN by EchoNine is a biorhythm cycle intelligence tool operated by EchoNine Systems LLC. It computes mathematical cycle positions (physical, emotional, intellectual, and intuitive) based on a user's date of birth. The service is provided for <strong className="text-textBase">informational and entertainment purposes only</strong>.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Not Medical or Professional Advice</h2>
          <p>ALCYVEN does not provide medical, psychological, financial, legal, or professional advice of any kind. Cycle readings describe mathematical rhythm patterns — they are not biological measurements, diagnostic tools, or predictive systems. Do not use cycle data as the basis for medical decisions, health interventions, financial decisions, or any significant life decision. EchoNine Systems LLC is not liable for any decision made in reliance on cycle data.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">No Outcome Predictions</h2>
          <p>Biorhythm cycles describe mathematical sinusoidal patterns. They do not predict outcomes, guarantee performance, or indicate any specific biological state. Results vary by individual. The service makes no claims of scientific validation for any specific personal outcome.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Age Requirement</h2>
          <p>Users must be 16 years of age or older to create an account. By creating an account, you confirm you meet this age requirement.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Account Responsibility</h2>
          <p>You are responsible for maintaining the confidentiality of your account credentials. You are responsible for all activity that occurs under your account.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Subscriptions and Billing</h2>
          <p>Paid subscriptions (Wave, Current, Sync) are billed monthly on a recurring basis. You may cancel at any time through Settings → Billing. Cancellation takes effect at the end of the current billing period. No refunds are issued for partial billing periods. Pricing is subject to change with 30 days notice.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Termination</h2>
          <p>You may delete your account at any time from Settings → Account. EchoNine Systems LLC may terminate accounts that violate these terms. Upon termination, your data is deleted per our Privacy Policy.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Limitation of Liability</h2>
          <p>To the maximum extent permitted by law, EchoNine Systems LLC is not liable for any indirect, incidental, special, or consequential damages arising from use of the service. The service is provided "as is" without warranties of any kind.</p>
        </section>

        <section>
          <h2 className="text-textBase font-medium mb-3">Governing Law</h2>
          <p>These terms are governed by the laws of the United States. Disputes shall be resolved in the applicable jurisdiction.</p>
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
