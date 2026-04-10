import Link from "next/link";

export const metadata = {
  title: "Privacy Policy — EmailPilot",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
      <p className="mt-2 text-sm text-gray-500">Last updated: April 10, 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-gray-700">
        <section>
          <h2 className="text-lg font-semibold text-gray-900">1. Introduction</h2>
          <p className="mt-2">
            EmailPilot (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and share your personal data when you use our website and services at emailpilot.com (the &quot;Service&quot;).
          </p>
          <p className="mt-2">
            By using the Service, you agree to the collection and use of information in accordance with this policy. If you are located in the European Economic Area (EEA) or the United Kingdom, the General Data Protection Regulation (GDPR) applies to our processing of your personal data.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">2. Data Controller</h2>
          <p className="mt-2">
            EmailPilot is the data controller responsible for your personal data. For any privacy-related inquiries, contact us at <strong>privacy@emailpilot.com</strong>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">3. Data We Collect</h2>
          <div className="mt-2 space-y-3">
            <div>
              <h3 className="font-medium text-gray-900">Account Data</h3>
              <p>Name (optional), email address, and hashed password when you create an account.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Billing Data</h3>
              <p>Stripe customer ID and subscription ID. We do not store credit card numbers — all payment processing is handled by <Link href="https://stripe.com/privacy" className="text-brand-600 underline" target="_blank" rel="noopener noreferrer">Stripe</Link>, our PCI-compliant payment processor.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Prospect Data</h3>
              <p>URLs you submit and the publicly available information scraped from those URLs (name, title, company, industry, biography). This data is used solely to generate your email sequences.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Generated Content</h3>
              <p>The email sequences and subject line variations generated for you by our AI, stored so you can access them from your dashboard.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Usage Data</h3>
              <p>Sequence generation counts used to enforce plan limits.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">4. Legal Basis for Processing (GDPR)</h2>
          <p className="mt-2">We process your personal data on the following legal bases:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li><strong>Contract performance</strong> — Processing your account and billing data is necessary to provide the Service you signed up for (Art. 6(1)(b) GDPR).</li>
            <li><strong>Legitimate interest</strong> — We process usage data to improve the Service and prevent abuse (Art. 6(1)(f) GDPR).</li>
            <li><strong>Consent</strong> — Where required, we obtain your explicit consent before processing (Art. 6(1)(a) GDPR).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">5. Data Retention</h2>
          <p className="mt-2">We retain your data only as long as necessary for the purposes described:</p>
          <div className="mt-3 overflow-hidden rounded-lg border border-gray-200">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 font-medium text-gray-900">Data Type</th>
                  <th className="px-4 py-2 font-medium text-gray-900">Retention Period</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-2">Account data</td>
                  <td className="px-4 py-2">Until account deletion</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Billing data</td>
                  <td className="px-4 py-2">Until account deletion + 90 days for legal/tax obligations</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Prospect data &amp; generated sequences</td>
                  <td className="px-4 py-2">90 days from creation, or until account deletion — whichever is sooner</td>
                </tr>
                <tr>
                  <td className="px-4 py-2">Usage counters</td>
                  <td className="px-4 py-2">Reset monthly; deleted with account</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3">
            Sequences older than 90 days are automatically purged. You can delete individual sequences or your entire account at any time from your dashboard.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">6. Your Rights (GDPR)</h2>
          <p className="mt-2">If you are in the EEA or UK, you have the following rights:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li><strong>Access</strong> — Request a copy of the personal data we hold about you.</li>
            <li><strong>Rectification</strong> — Request correction of inaccurate data.</li>
            <li><strong>Erasure (&quot;Right to be Forgotten&quot;)</strong> — Request deletion of your personal data. Use the account deletion feature in your dashboard or email us.</li>
            <li><strong>Data Portability</strong> — Request an export of your data in a machine-readable format.</li>
            <li><strong>Restriction</strong> — Request restriction of processing under certain conditions.</li>
            <li><strong>Objection</strong> — Object to processing based on legitimate interest.</li>
            <li><strong>Withdraw Consent</strong> — Withdraw consent at any time where processing is based on consent.</li>
          </ul>
          <p className="mt-2">
            To exercise any of these rights, contact us at <strong>privacy@emailpilot.com</strong> or use the self-service options in your <Link href="/dashboard" className="text-brand-600 underline">dashboard</Link>. We will respond within 30 days.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">7. Data Sharing &amp; Third Parties</h2>
          <p className="mt-2">We share data only with the following processors, solely to provide the Service:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li><strong>Anthropic</strong> — Prospect context is sent to the Claude API to generate email sequences. Data is processed per <Link href="https://www.anthropic.com/privacy" className="text-brand-600 underline" target="_blank" rel="noopener noreferrer">Anthropic&apos;s privacy policy</Link> and is not used to train models.</li>
            <li><strong>Stripe</strong> — Email address and subscription data for payment processing.</li>
          </ul>
          <p className="mt-2">We do not sell your personal data to any third party.</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">8. Data Security</h2>
          <p className="mt-2">
            We implement appropriate technical and organizational measures to protect your data, including password hashing (bcrypt), HTTPS encryption in transit, and access controls. No method of transmission or storage is 100% secure, but we strive to use commercially acceptable means to protect your personal data.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">9. International Transfers</h2>
          <p className="mt-2">
            Your data may be processed outside your country of residence (e.g., in the United States). Where we transfer data outside the EEA, we ensure appropriate safeguards are in place, including Standard Contractual Clauses (SCCs) where applicable.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">10. Cookies</h2>
          <p className="mt-2">
            We use essential cookies only — specifically a session cookie for authentication. We do not use advertising or analytics cookies. No cookie consent banner is required for strictly necessary cookies under GDPR.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">11. Children</h2>
          <p className="mt-2">
            The Service is not intended for anyone under 16. We do not knowingly collect personal data from children.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">12. Changes to This Policy</h2>
          <p className="mt-2">
            We may update this policy from time to time. We will notify you of material changes via email or a prominent notice on the Service. Continued use of the Service after changes constitutes acceptance.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">13. Contact</h2>
          <p className="mt-2">
            For questions or requests regarding this policy or your personal data, contact:
          </p>
          <p className="mt-2">
            <strong>EmailPilot — Data Protection</strong><br />
            Email: <strong>privacy@emailpilot.com</strong>
          </p>
          <p className="mt-2">
            You also have the right to lodge a complaint with your local data protection authority.
          </p>
        </section>
      </div>
    </div>
  );
}
