import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Saraswati Enterprises',
  description:
    'Read the Privacy Policy of Saraswati Enterprises to understand how we collect, use, and protect your personal information when using our RO services.',
  openGraph: {
    title: 'Privacy Policy | Saraswati Enterprises',
    description:
      'Read the Privacy Policy of Saraswati Enterprises to understand how we collect, use, and protect your personal information when using our RO services.',
    url: 'https://www.saraswatienterprises.net.in/privacy-policy/',
    type: 'website',
  },
  alternates: {
    canonical: '/privacy-policy/',
  },
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-white py-12 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-gray-600">
            Last updated: {new Date().toLocaleDateString('en-IN')}
          </p>
        </div>

        {/* Notice */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-12 rounded">
          <p className="text-gray-800">
            <strong>Note:</strong> The original Privacy Policy document could not be converted. 
            Please <Link href="/contact" className="text-blue-600 hover:underline">contact us</Link> for detailed information about our privacy practices, 
            or check back soon for the complete policy. We are committed to protecting your personal information 
            in accordance with applicable data protection laws.
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none text-gray-700 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to Privacy</h2>
            <p className="text-lg leading-relaxed">
              At Saraswati Enterprises, your privacy is important to us. We are committed to being transparent 
              about how we collect, use, and protect your personal information. This Privacy Policy explains our 
              practices regarding data collection and usage on our website and during our business operations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>
            <p className="text-gray-700 mb-4">We may collect the following types of information:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-4">
              <li><strong>Contact Information:</strong> Name, phone number, email address, and mailing address</li>
              <li><strong>Service Information:</strong> Details about your RO water purifier system and service requirements</li>
              <li><strong>Transaction Information:</strong> Details about purchases, payments, and services provided</li>
              <li><strong>Website Usage Information:</strong> Information about how you interact with our website</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">We use your personal information to:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Respond to your inquiries and provide customer support</li>
              <li>Schedule and manage service appointments</li>
              <li>Process orders and payments for products and services</li>
              <li>Send service updates and maintenance reminders</li>
              <li>Improve our website and services based on your feedback</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Protection</h2>
            <p className="text-gray-700">
              We take appropriate security measures to protect your personal information from unauthorized access, 
              alteration, disclosure, or destruction. However, no method of transmission over the Internet or 
              electronic storage is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Communication Channels</h2>
            <p className="text-gray-700 mb-4">
              We may contact you through various channels including phone, email, WhatsApp, and SMS to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Confirm your service appointments</li>
              <li>Provide service updates and maintenance reminders</li>
              <li>Send promotional offers and updates about our products and services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
            <p className="text-gray-700">
              You have the right to access, correct, or request deletion of your personal information held by us. 
              To exercise these rights, please contact us using the information provided below.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Third-Party Links</h2>
            <p className="text-gray-700">
              Our website may contain links to third-party websites. We are not responsible for the privacy 
              practices of these external sites. We recommend reviewing their privacy policies before providing 
              any personal information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies and Tracking</h2>
            <p className="text-gray-700">
              Our website may use cookies and similar tracking technologies to enhance your browsing experience 
              and analyze website usage. You can control cookie settings through your browser preferences.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Policy Updates</h2>
            <p className="text-gray-700">
              We may update this Privacy Policy from time to time to reflect changes in our practices or for 
              other operational, legal, or regulatory reasons. We encourage you to review this policy periodically 
              for any updates.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="mb-4 text-gray-700">
              If you have questions about this Privacy Policy or our privacy practices, please contact us:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg space-y-3 text-gray-700">
              <p>
                <strong>Business Name:</strong> Saraswati Enterprises
              </p>
              <p>
                <strong>Contact Number:</strong> +91 94392 63319
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:saraswatienterprises.ro@gmail.com" className="text-blue-600 hover:underline">
                  saraswatienterprises.ro@gmail.com
                </a>
              </p>
              <p>
                <strong>Business Address:</strong>
                <br />
                PO, At-Uttareswar, In Front of Cosmo Bazaar,
                <br />
                Utareswar, Soro, Odisha – 756045, India.
              </p>
            </div>
          </section>

          <section className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-gray-700">
              For our complete <Link href="/terms-and-conditions" className="text-blue-600 hover:underline">
                Terms and Conditions
              </Link>, please visit the link above.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
