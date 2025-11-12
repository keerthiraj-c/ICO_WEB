import React from 'react'
import LandingHeader from '../components/landing/landing-header';
import LandingFooter from '../components/landing/landing-footer';

const Privacyolicy = () => {
  return (
    <>
      <LandingHeader />
      <div className="max-w-4xl mx-auto px-6 py-12 text-black dark:text-white">
        <h1 className="text-4xl font-bold mb-6 text-center">Privacy Policy</h1>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">Introduction</h2>
          <p>
            Welcome to People Trust Token ("we", "our", "us"). We are committed to
            protecting and respecting your privacy. This Privacy Policy outlines
            how we collect, use, and disclose your personal information when you
            visit our website{" "}
            <a
              href="http://buy.peopletrust.io"
              className="text-blue-600 dark:text-blue-400 underline"
            >
              buy.peopletrust.io
            </a>{" "}
            (the "Website").
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">1. Information We Collect</h2>
          <ul className="list-disc list-inside">
            <li>
              <strong>Personal Information:</strong> Such as your name, email
              address, and wallet address when you register or interact with our
              services.
            </li>
            <li>
              <strong>Non-Personal Information:</strong> Such as browser type,
              operating system, and website usage data.
            </li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">2. How We Use Your Information</h2>
          <ul className="list-disc list-inside">
            <li>To provide and maintain our services.</li>
            <li>To communicate with you regarding updates and promotions.</li>
            <li>To improve our website and services.</li>
            <li>To comply with legal obligations.</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">3. Information Sharing</h2>
          <p>
            We do not sell, trade, or otherwise transfer your personal information
            to outside parties except in the following circumstances:
          </p>
          <ul className="list-disc list-inside">
            <li>With your consent.</li>
            <li>To comply with legal requirements.</li>
            <li>To protect our rights and safety.</li>
            <li>
              With trusted third-party service providers who assist in operating
              our Website.
            </li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">4. Data Security</h2>
          <p>
            We implement a variety of security measures to maintain the safety of
            your personal information. However, please note that no method of
            transmission over the Internet or electronic storage is 100% secure.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">5. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc list-inside">
            <li>Access, update, or delete your personal information.</li>
            <li>Opt-out of receiving promotional communications.</li>
            <li>Withdraw consent at any time where processing is based on consent.</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">6. Cookies</h2>
          <p>
            We use cookies to enhance your browsing experience. You can choose to
            disable cookies through your browser settings, but this may affect
            your ability to use some features of our Website.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">7. Third-Party Links</h2>
          <p>
            Our Website may contain links to third-party websites. We are not
            responsible for the privacy practices or content of these external
            sites.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">8. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will
            be posted on this page with an updated effective date.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-2">9. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us
            at{" "}
            <a
              href="mailto:support@peopletrust.io"
              className="text-blue-600 dark:text-blue-400 underline"
            >
              support@peopletrust.io
            </a>
          </p>
        </section>
      </div>
      <LandingFooter />

    </>
  )
}

export default Privacyolicy;
