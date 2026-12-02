import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Saraswati Enterprises - RO Water Purifier Services',
  description:
    'Read our Privacy Policy to understand how Saraswati Enterprises collects, uses, and protects your personal information.',
  openGraph: {
    title: 'Privacy Policy | Saraswati Enterprises',
    description: 'Privacy Policy for RO water purifier services',
    url: 'https://saraswatienterprises.net.in/privacy-policy/',
    type: 'website',
  },
  alternates: {
    canonical: 'https://saraswatienterprises.net.in/privacy-policy/',
  },
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12 px-4 sm:px-6 lg:px-8 pt-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-lg text-blue-100">
            Your privacy is important to us. Learn how we protect your personal information.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-8 text-lg leading-relaxed">
              At Saraswati Enterprises ("we", "our", or "us"), accessible through{' '}
              <a href="https://saraswatienterprises.net.in/" className="text-blue-600 hover:underline">
                https://saraswatienterprises.net.in/
              </a>
              , we respect the privacy of our customers and visitors. Protecting your personal information is important
              to us.
            </p>

            <p className="text-gray-700 mb-8 text-lg leading-relaxed">
              This Privacy Policy explains how we collect, use, store, and protect your personal information when you
              visit our website, contact us, or use our RO water purifier sales, installation, repair, and maintenance
              services in Soro, Balasore, and nearby areas of Odisha.
            </p>

            <p className="text-gray-700 mb-10 text-lg leading-relaxed font-semibold text-blue-700">
              By using our website or services, you agree to the practices described in this Privacy Policy.
            </p>

            {/* Section 1 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-4 border-blue-500">
                1. Information We Collect
              </h2>
              <p className="text-gray-700 mb-4">
                We may collect the following types of personal information when you interact with our website or
                contact us for our services:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>
                  <strong>Personal Information:</strong> Your name, mobile number, email address, and residential or
                  service address.
                </li>
                <li>
                  <strong>Service Information:</strong> Details about your RO water purifier, including brand, model,
                  installation requirements, repair issues, and maintenance requests.
                </li>
                <li>
                  <strong>Enquiry Information:</strong> Information you provide through contact forms, phone calls,
                  WhatsApp messages, or email enquiries regarding RO products and services.
                </li>
                <li>
                  <strong>Technical Information:</strong> Information such as your IP address, browser type, device
                  information, website usage, and pages visited.
                </li>
                <li>
                  <strong>Communication Information:</strong> Any feedback, questions, reviews, or other messages you
                  share with us.
                </li>
              </ul>
              <p className="text-gray-700 mt-4">
                You are not required to provide personal information when browsing our website. However, certain
                information may be necessary for us to respond to your enquiries or provide our services.
              </p>
            </div>

            {/* Section 2 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-4 border-blue-500">
                2. How We Collect and Use Your Information
              </h2>
              <p className="text-gray-700 mb-4">
                We collect personal information directly from you when you contact us through our website, phone,
                email, WhatsApp, or other communication channels.
              </p>
              <p className="text-gray-700 mb-4">We may use the collected information for the following purposes:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>To respond to your enquiries about RO water purifiers and related products.</li>
                <li>To provide RO water purifier sales, installation, repair, and maintenance services.</li>
                <li>To schedule service visits and communicate appointment details.</li>
                <li>To provide product information, quotations, and service updates.</li>
                <li>To improve our website, customer experience, and service quality.</li>
                <li>To communicate promotional offers, product updates, and relevant business information, where appropriate.</li>
                <li>To maintain business records and comply with applicable legal requirements.</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-4 border-blue-500">
                3. Cookies and Website Analytics
              </h2>
              <p className="text-gray-700 mb-4">
                Our website may use cookies and similar technologies to improve website functionality and understand
                visitor behaviour.
              </p>
              <p className="text-gray-700 mb-4">These technologies may help us:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Understand how visitors use our website.</li>
                <li>Identify popular pages and website content.</li>
                <li>Improve website performance and user experience.</li>
                <li>Measure the effectiveness of our online marketing activities.</li>
              </ul>
              <p className="text-gray-700 mt-4">
                We may use third-party analytics or advertising tools, such as Google Analytics or Google Ads, if
                configured on our website.
              </p>
              <p className="text-gray-700 mt-4">
                You can manage or disable cookies through your browser settings. However, disabling certain cookies may
                affect some website functionalities.
              </p>
            </div>

            {/* Section 4 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-4 border-blue-500">
                4. Sharing of Personal Information
              </h2>
              <p className="text-gray-700 mb-4">
                Saraswati Enterprises respects your privacy and does not sell or rent your personal information to
                third parties.
              </p>
              <p className="text-gray-700 mb-4">We may share limited personal information in the following circumstances:</p>
              <ul className="list-disc list-inside space-y-3 text-gray-700 ml-4">
                <li>
                  <strong>Service Providers:</strong> With trusted third-party service providers who help us operate
                  our website, manage enquiries, or provide related business services.
                </li>
                <li>
                  <strong>Technology and Analytics Partners:</strong> With website analytics, advertising, or
                  technology providers to understand website performance and improve our marketing activities.
                </li>
                <li>
                  <strong>Legal Requirements:</strong> When disclosure is necessary to comply with applicable laws,
                  regulations, legal processes, or government requests.
                </li>
                <li>
                  <strong>Business Operations:</strong> When sharing information is necessary to fulfil your service
                  requests, communicate with you, or provide customer support.
                </li>
              </ul>
              <p className="text-gray-700 mt-4">
                Any information shared will be limited to what is reasonably necessary for the relevant purpose.
              </p>
            </div>

            {/* Section 5 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-4 border-blue-500">
                5. Data Security and Protection
              </h2>
              <p className="text-gray-700 mb-4">
                We take reasonable technical and organizational measures to protect your personal information against
                unauthorized access, misuse, alteration, disclosure, or loss.
              </p>
              <p className="text-gray-700 mb-4">
                Although we make efforts to maintain the security of your information, no method of electronic storage
                or internet transmission can be guaranteed to be completely secure.
              </p>
              <p className="text-gray-700">
                If you have concerns about the security of your personal information, please contact us using the
                details provided below.
              </p>
            </div>

            {/* Section 6 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-4 border-blue-500">
                6. Third-Party Websites and Services
              </h2>
              <p className="text-gray-700 mb-4">
                Our website may contain links to third-party websites, social media platforms, or external services.
              </p>
              <p className="text-gray-700 mb-4">
                These websites operate independently and have their own privacy policies and terms of use. Saraswati
                Enterprises is not responsible for the privacy practices, content, or security of external websites.
              </p>
              <p className="text-gray-700">
                We encourage visitors to review the privacy policies of third-party websites before sharing their
                personal information.
              </p>
              <div className="mt-6 p-4 bg-amber-50 border-l-4 border-amber-500">
                <p className="text-gray-900 mb-2">
                  <strong>Important Disclaimer:</strong>
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-2">
                  <li>
                    This is not official page of any water purifier brand. We are using this for marketing purpose
                    only.
                  </li>
                  <li>The images are used on the website are not real images. It's only represent our service.</li>
                </ul>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-4 border-blue-500">
                7. Your Privacy Rights
              </h2>
              <p className="text-gray-700 mb-4">You may contact us to:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Request information about the personal data we hold about you.</li>
                <li>Request correction of inaccurate or incomplete personal information.</li>
                <li>
                  Request deletion of your personal information, subject to applicable legal and business
                  recordkeeping requirements.
                </li>
                <li>Withdraw consent for receiving promotional communications.</li>
                <li>Raise concerns about how your personal information is collected or used.</li>
              </ul>
              <p className="text-gray-700 mt-4">
                We will review and respond to such requests in accordance with applicable laws.
              </p>
            </div>

            {/* Section 8 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-4 border-blue-500">
                8. Children's Privacy
              </h2>
              <p className="text-gray-700 mb-4">
                Our website and services are not specifically directed toward children. We do not knowingly collect
                personal information from children without appropriate consent from a parent or legal guardian.
              </p>
              <p className="text-gray-700">
                If you believe that a child has provided personal information to us without appropriate consent, please
                contact us so that we can take appropriate action.
              </p>
            </div>

            {/* Section 9 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-4 border-blue-500">
                9. Changes to This Privacy Policy
              </h2>
              <p className="text-gray-700 mb-4">
                Saraswati Enterprises reserves the right to update or modify this Privacy Policy from time to time to
                reflect changes in our business practices, website functionality, or applicable legal requirements.
              </p>
              <p className="text-gray-700 mb-4">
                Any updates will be published on this page along with the revised "Last Updated" date.
              </p>
              <p className="text-gray-700">
                We encourage visitors to review this page periodically to stay informed about how we protect personal
                information.
              </p>
            </div>

            {/* Section 10 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-4 border-blue-500">
                10. Contact Us
              </h2>
              <p className="text-gray-700 mb-6">
                If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your
                personal information, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="space-y-3 text-gray-700">
                  <p>
                    <strong>Business Name:</strong> Saraswati Enterprises
                  </p>
                  <p>
                    <strong>Website:</strong>{' '}
                    <a href="https://saraswatienterprises.net.in/" className="text-blue-600 hover:underline">
                      https://saraswatienterprises.net.in/
                    </a>
                  </p>
                  <p>
                    <strong>Phone:</strong>{' '}
                    <a href="tel:+919439263319" className="text-blue-600 hover:underline">
                      +91 94392 63319
                    </a>
                  </p>
                  <p>
                    <strong>Email:</strong>{' '}
                    <a href="mailto:saraswatienterprises.ro@gmail.com" className="text-blue-600 hover:underline">
                      saraswatienterprises.ro@gmail.com
                    </a>
                  </p>
                  <div>
                    <p className="font-semibold mb-1">Business Address:</p>
                    <p>
                      PO, At-Uttareswar, In Front of Cosmo Bazaar,
                      <br />
                      Utareswar, Soro, Odisha – 756045, India.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Closing */}
            <div className="mt-12 p-6 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-gray-900 font-semibold text-lg">
                We value your trust and are committed to respecting and protecting your privacy while providing
                reliable RO water purifier sales, installation, and service solutions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
