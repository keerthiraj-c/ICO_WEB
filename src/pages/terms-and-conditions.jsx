import React from 'react';
import LandingFooter from '../components/landing/landing-footer';
import LandingHeader from '../components/landing/landing-header';

const TermAndCondition = () => {
  return (
    <>
      <LandingHeader />
      <div className="max-w-4xl mx-auto px-6 py-12 text-black dark:text-white">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Terms and Conditions
        </h1>

        {/* 0. Introduction */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
          <p>
            Welcome to People Trust ("we", "our", "us"). These Terms and
            Conditions ("Terms") govern your use of our website located at{" "}
            <a
              href="http://buy.peopletrust.io"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              buy.peopletrust.io
            </a>{" "}
            (the "Website") and any related services provided by us (collectively,
            the "Services"). By accessing or using the Services, you agree to be
            bound by these Terms. If you do not agree with any part of these
            Terms, you must not use our Services.
          </p>
        </section>

        {/* 1. Eligibility */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Eligibility</h2>
          <p>
            You must be at least 18 years old to use our Services. By using our
            Services, you represent and warrant that you are at least 18 years old
            and have the legal capacity to enter into these Terms. Additionally,
            you must not access or use the Website if the promotion or use of
            cryptocurrencies is prohibited in your jurisdiction.
          </p>
        </section>

        {/* 2. Registration */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            2. Registration and Account
          </h2>
          <p className="mb-2">
            To participate in the People Trust Token presale, you may need to
            create an account on our Website. You agree to:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Provide accurate, current, and complete information.</li>
            <li>Maintain and promptly update your account information.</li>
            <li>Keep your password secure and confidential.</li>
            <li>
              Notify us immediately of any unauthorized use of your account or any
              other security breach.
            </li>
          </ul>
          <p className="mt-2">
            You are responsible for all activities that occur under your account.
          </p>
        </section>

        {/* 3. Use of Services */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">3. Use of the Services</h2>
          <p className="mb-2">
            You agree to use our Services only for lawful purposes and in
            accordance with these Terms. You agree not to:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              Use the Services in any way that violates any applicable laws or
              regulations.
            </li>
            <li>
              Engage in conduct that restricts or inhibits anyone's use or
              enjoyment of the Services.
            </li>
            <li>
              Use the Services in any manner that could disable, damage, or impair
              them.
            </li>
          </ul>
        </section>

        {/* 4. Token Presale */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">4. Token Presale</h2>
          <p className="mb-2">By participating, you acknowledge and agree that:</p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              The purchase of People Trust Tokens involves a high degree of risk.
            </li>
            <li>You should conduct your own research and due diligence.</li>
            <li>
              We do not provide investment advice; nothing on our website
              constitutes financial advice.
            </li>
            <li>
              The purchase of People Trust Tokens does not entitle you to
              ownership or equity.
            </li>
          </ul>
        </section>

        {/* 5. Payments */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            5. Payments and Transactions
          </h2>
          <p className="mb-2">
            All payments and transactions must follow instructions on the Website.
            You acknowledge and agree that:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>
              Payments are facilitated using Presale Smart Contracts and Staking
              Contracts built by Web3PaymentSolutions.
            </li>
            <li>
              Transactions are processed through third-party processors or
              blockchain.
            </li>
            <li>
              We are not responsible for transaction failures or delays caused by
              third parties.
            </li>
          </ul>
        </section>

        {/* 6. Staking */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">6. Staking and Claims</h2>
          <p>
            Once you stake your tokens based on the selected plan, they cannot be
            unstaked until the plan duration is complete. After the plan ends,
            both your staked tokens and any rewards earned will be available for
            claim.
          </p>
        </section>

        {/* 7. Privacy */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">7. Privacy Policy</h2>
          <p>
            Your use of the Services is also governed by our Privacy Policy. By
            using the Services, you consent to the collection, use, and sharing of
            your information as described in our Privacy Policy.
          </p>
        </section>

        {/* 8. IP */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">8. Intellectual Property</h2>
          <p>
            The Services and their entire contents, features, and functionality
            are owned by us, our licensors, or providers and are protected by
            international copyright, trademark, patent, trade secret, and other
            intellectual property rights laws.
          </p>
        </section>

        {/* 9. User Rights */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">9. User Rights</h2>
          <p className="mb-2">
            Under certain circumstances, you have rights under data protection
            laws in relation to your personal data, including:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Right to request access</li>
            <li>Right to request correction</li>
            <li>Right to request erasure</li>
            <li>Right to restrict processing</li>
            <li>Right to request transfer</li>
            <li>Right to withdraw consent</li>
          </ul>
          <p className="mt-2">
            We may need to verify your identity before fulfilling requests. We aim
            to respond within one month unless requests are complex.
          </p>
        </section>

        {/* 10. Third-Party Links */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">10. Third-Party Links</h2>
          <p>
            Our Website may contain links to third-party websites or services not
            owned or controlled by us. We assume no responsibility for their
            content, privacy policies, or practices.
          </p>
        </section>

        {/* 11. Termination */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">11. Termination</h2>
          <p>
            We may terminate or suspend your account immediately for any reason,
            including breach of these Terms. Provisions that should survive
            termination will remain in effect.
          </p>
        </section>

        {/* 12. Indemnification */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">12. Indemnification</h2>
          <p className="mb-2">
            You agree to defend, indemnify, and hold harmless People Trust Token
            and its affiliates from claims arising from:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Your use of the Services.</li>
            <li>Your violation of these Terms.</li>
            <li>Your violation of third-party rights.</li>
            <li>Any claim that your use caused damage to a third party.</li>
          </ul>
        </section>

        {/* 13. Liability */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            13. Limitations of Liability
          </h2>
          <p className="mb-2">
            To the fullest extent permitted by law, People Trust and affiliates are
            not liable for:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Your use or inability to use the Services.</li>
            <li>Unauthorized access to servers or personal data.</li>
            <li>Interruptions or cessations of service.</li>
            <li>Bugs, viruses, or harmful code transmitted by third parties.</li>
            <li>
              Errors or omissions in content or damages from using any content.
            </li>
          </ul>
        </section>

        {/* 14. Changes */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">14. Changes to Terms</h2>
          <p>
            We may modify or replace these Terms at any time. Material changes
            will be notified at least 30 days in advance. Continued use of our
            Services after revisions means you accept the new Terms.
          </p>
        </section>

        {/* 15. Contact */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">15. Contact Us</h2>
          <p>
            If you have any questions, please contact us at{" "}
            <a
              href="mailto:support@peopletrust.io"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              support@peopletrust.io
            </a>
            .
          </p>
        </section>
      </div>
      <LandingFooter />

    </>
  )
}

export default TermAndCondition;
