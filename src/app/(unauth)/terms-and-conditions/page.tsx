import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms and Conditions | Saraswati Enterprises',
  description:
    'Read the Terms and Conditions of Saraswati Enterprises for RO water purifier sales, installation, repair and maintenance services in Soro and Balasore.',
  openGraph: {
    title: 'Terms and Conditions | Saraswati Enterprises',
    description:
      'Read the Terms and Conditions of Saraswati Enterprises for RO water purifier sales, installation, repair and maintenance services in Soro and Balasore.',
    url: 'https://www.saraswatienterprises.net.in/terms-and-conditions/',
    type: 'website',
  },
  alternates: {
    canonical: '/terms-and-conditions/',
  },
};

export default function TermsAndConditions() {
  return (
    <main className="min-h-screen bg-white py-12 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Terms and Conditions
          </h1>
          <p className="text-lg text-gray-600">
            Last updated: {new Date().toLocaleDateString('en-IN')}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none text-gray-700">
          <section className="mb-8">
            <p className="text-lg leading-relaxed mb-6">
              Welcome to Saraswati Enterprises. These Terms and Conditions govern your use of our
              website, https://www.saraswatienterprises.net.in/, and the RO water purifier
              products and services offered by us.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              By accessing our website, contacting us, purchasing products, or booking our
              services, you agree to comply with these Terms and Conditions. Please read them
              carefully before using our website or services.
            </p>
          </section>

          {/* Section 1 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Services Provided</h2>
            <p className="mb-4">
              Saraswati Enterprises provides RO water purifier sales, installation, repair, and
              maintenance services in Soro, Balasore, and nearby villages in Odisha.
            </p>
            <p className="mb-4">Our services may include, but are not limited to:</p>
            <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
              <li>Sales and supply of RO water purification systems.</li>
              <li>Installation and setup of RO water purifiers.</li>
              <li>Repair and troubleshooting of RO water purifiers.</li>
              <li>Cleaning and servicing of RO filters and components.</li>
              <li>Replacement of RO filters, membranes, pumps, and other spare parts.</li>
              <li>Regular maintenance and technical support.</li>
              <li>Consultation and guidance regarding RO water purifier products.</li>
            </ul>
            <p className="text-gray-700">
              The availability of specific products, spare parts, and services may vary depending
              on stock, location, and technical requirements.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Service Availability</h2>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              <li>
                Our services are primarily available in Soro, Balasore, and nearby villages in
                Odisha.
              </li>
              <li>
                Service availability depends on the customer's location, technician availability,
                product availability, and the nature of the service requested.
              </li>
              <li>
                Saraswati Enterprises reserves the right to modify, restrict, or discontinue
                services in certain locations based on operational requirements.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Service Charges and Payment</h2>
            <ul className="space-y-4 text-gray-700">
              <li>
                <strong>Service Charges:</strong> The charges for installation, repair, maintenance, and
                replacement of RO components may vary depending on the type of service, product requirements,
                spare parts, and complexity of the work.
              </li>
              <li>
                <strong>Quotation:</strong> Customers will be informed of the applicable service charges and
                estimated costs before the work begins, wherever reasonably possible.
              </li>
              <li>
                <strong>Payment Methods:</strong> Payments may be accepted through available payment options,
                including cash, UPI, bank transfer, or other payment methods communicated by our business.
              </li>
              <li>
                <strong>Additional Charges:</strong> If additional repairs or spare parts are required during
                the service, the customer will be informed about the additional charges before proceeding.
              </li>
              <li>
                <strong>Invoices:</strong> Customers may request an invoice or payment confirmation for the
                products and services purchased.
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Customer Responsibilities</h2>
            <p className="mb-4">
              Customers are expected to cooperate with our technicians to ensure smooth and effective service
              delivery. The customer agrees to:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
              <li>Provide accurate contact details and service location information.</li>
              <li>
                Share correct information about the RO water purifier, including its brand, model, age, and
                technical issues.
              </li>
              <li>
                Provide safe and reasonable access to the RO system during scheduled service appointments.
              </li>
              <li>
                Ensure the availability of necessary electricity and water connections for installation or
                servicing.
              </li>
              <li>Follow the recommended usage and maintenance instructions provided by our technicians.</li>
              <li>Make payments for the products and services as agreed.</li>
            </ul>
            <p className="text-gray-700">
              Saraswati Enterprises will not be responsible for delays caused by incorrect customer
              information, restricted access, or other circumstances beyond our reasonable control.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Warranty and Service Guarantee</h2>
            <ul className="space-y-4 text-gray-700">
              <li>
                <strong>Product Warranty:</strong> Products sold by Saraswati Enterprises may carry a
                manufacturer's warranty, depending on the brand and product model. Warranty coverage, duration,
                and conditions will be governed by the respective manufacturer's warranty policy.
              </li>
              <li>
                <strong>Replacement Parts:</strong> Replacement filters, membranes, pumps, and other components
                may have separate warranty coverage depending on the product and manufacturer.
              </li>
              <li>
                <strong>Service Guarantee:</strong> Any service guarantee applicable to a particular repair or
                installation will be communicated to the customer at the time of service.
              </li>
              <li>
                <strong>Warranty Exclusions:</strong> Warranty or service coverage may not apply to issues
                arising from:
                <ul className="list-disc list-inside mt-2 ml-4 space-y-1">
                  <li>Improper usage or negligence.</li>
                  <li>Physical damage or unauthorized repairs.</li>
                  <li>Electrical fluctuations, voltage issues, or power surges.</li>
                  <li>Poor water quality or unsuitable water pressure.</li>
                  <li>Normal wear and tear of filters and other consumable components.</li>
                  <li>Damage caused by external factors or natural events.</li>
                  <li>Failure to follow recommended maintenance instructions.</li>
                </ul>
              </li>
            </ul>
            <p className="mt-4 text-gray-700">
              Customers are advised to review the applicable manufacturer warranty terms for complete details.
            </p>
          </section>

          {/* Section 6 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Cancellation and Rescheduling</h2>
            <ul className="space-y-4 text-gray-700">
              <li>
                <strong>Cancellation by Customer:</strong> Customers who wish to cancel or reschedule a service
                appointment should inform us as early as possible by phone or other available communication
                channels.
              </li>
              <li>
                <strong>Cancellation by Saraswati Enterprises:</strong> We reserve the right to reschedule or
                cancel a service appointment due to unforeseen circumstances, technician unavailability, weather
                conditions, transportation issues, or spare-part availability. In such situations, we will make
                reasonable efforts to inform the customer and arrange an alternative appointment.
              </li>
            </ul>
            <p className="mt-4 text-gray-700">
              Any applicable cancellation charges, if applicable, will be communicated to the customer in advance.
            </p>
          </section>

          {/* Section 7 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
            <p className="mb-4">
              Saraswati Enterprises makes reasonable efforts to provide reliable RO water purifier products and
              services. However, we shall not be held responsible for:
            </p>
            <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
              <li>Damage caused by improper usage or unauthorized modifications to the RO system.</li>
              <li>
                Problems resulting from irregular maintenance or failure to follow technical recommendations.
              </li>
              <li>Electrical problems, water supply issues, or external environmental conditions.</li>
              <li>Delays caused by circumstances beyond our reasonable control.</li>
              <li>
                Issues arising from third-party products or components, subject to applicable consumer
                protection laws and manufacturer warranty terms.
              </li>
            </ul>
            <p className="text-gray-700">
              Nothing in these Terms is intended to exclude or limit any rights or remedies available to
              customers under applicable Indian consumer protection laws.
            </p>
          </section>

          {/* Section 8 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Privacy and Data Protection</h2>
            <p className="mb-4">
              We respect the privacy of our customers and website visitors. Any personal information collected
              through our website, phone calls, WhatsApp, email, or service bookings will be handled in
              accordance with our Privacy Policy.
            </p>
            <p className="mb-4">
              We may use customer information to respond to enquiries, schedule service appointments, process
              orders, communicate service updates, and provide customer support.
            </p>
            <p className="text-gray-700">
              For further details, please read our{' '}
              <Link href="/privacy-policy" className="text-blue-600 hover:underline">
                Privacy Policy
              </Link>{' '}
              available on our website.
            </p>
          </section>

          {/* Section 9 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Website Content and Intellectual Property</h2>
            <p className="mb-4">
              All text, website content, graphics, logos, and other materials published on the Saraswati
              Enterprises website are intended for informational and business promotional purposes.
            </p>
            <p className="mb-4">
              Unless otherwise stated, website content may not be copied, reproduced, distributed, or used
              commercially without prior written permission.
            </p>
            <p className="mb-4">
              Product names, brand names, trademarks, and logos displayed on our website belong to their
              respective owners.
            </p>
            <p className="mb-4">
              Saraswati Enterprises is an independent business providing RO water purifier sales, installation,
              and related services. Any reference to third-party brands or products is for identification and
              informational purposes only. Such references do not necessarily imply ownership, partnership, or
              official brand representation unless expressly stated.
            </p>
            <p className="text-gray-700">
              Product images and illustrations displayed on the website may be representative images and may
              differ from the actual products supplied. Customers are advised to confirm product specifications,
              models, and features before making a purchase.
            </p>
          </section>

          {/* Section 10 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Changes to Terms and Conditions</h2>
            <p className="mb-4">
              Saraswati Enterprises reserves the right to revise or update these Terms and Conditions at any time
              without prior notice, subject to applicable laws.
            </p>
            <p className="mb-4">
              Any modifications will be published on this page with an updated revision date.
            </p>
            <p className="text-gray-700">
              Customers and website visitors are encouraged to review this page periodically to stay informed
              about the latest Terms and Conditions.
            </p>
          </section>

          {/* Section 11 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Governing Law and Jurisdiction</h2>
            <p className="mb-4">
              These Terms and Conditions shall be governed by and interpreted in accordance with the applicable
              laws of India.
            </p>
            <p className="text-gray-700">
              Any disputes arising out of or relating to these Terms and Conditions or our services shall be
              subject to the jurisdiction of the competent courts in Odisha, India, subject to applicable law.
            </p>
          </section>

          {/* Section 12 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Contact Information</h2>
            <p className="mb-4">
              If you have any questions, concerns, or require clarification regarding these Terms and
              Conditions, please contact us using the details below.
            </p>
            <div className="bg-gray-50 p-6 rounded-lg space-y-3 text-gray-700">
              <p>
                <strong>Business Name:</strong> Saraswati Enterprises
              </p>
              <p>
                <strong>Website:</strong>{' '}
                <a
                  href="https://www.saraswatienterprises.net.in/"
                  className="text-blue-600 hover:underline"
                >
                  https://www.saraswatienterprises.net.in/
                </a>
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

          {/* Closing */}
          <section className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-lg text-gray-700">
              We appreciate your trust in Saraswati Enterprises and look forward to providing reliable RO water
              purifier sales, installation, repair, and maintenance services.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
