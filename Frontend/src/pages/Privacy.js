import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap styles
import "./5pagescommon.css"; // Your custom CSS file

const Privacy = () => {
  return (
    <div className="row justify-content-center">
      <div className="col-sm-10">
        <div className="container-flude p-3 my-5 text-white">
          <h1 className="text">Privacy Policy</h1>

          <div className="mt-4">
            <h4>1. General</h4>
            <p>
              This Privacy Policy governs collection, processing and use of
              Personal Information by Kittrow Investments s.r.o. (hereinafter –
              the “Company” or “we”, “us”, “our”, etc.) when accessing or using
              the website www.kittrow.com (the “Website”) or related services
              provided by the Company via the Website or according to Our
              agreement with You (the “Services”).
            </p>

            <h4>2. Personal Information We Collect</h4>
            <p>We collect the following types of Personal Information:</p>
            <ul>
              <li>
                Contact information (e.g., name, home address, email address)
              </li>
              <li>Account information (e.g., username, password)</li>
              <li>
                Financial information (e.g., bank account details, trading
                history)
              </li>
              <li>
                Identity verification information (e.g., government issued ID,
                passport)
              </li>
              <li>
                Residence verification information (e.g., utility bill details)
              </li>
              <li>Other information obtained during KYC procedures</li>
            </ul>

            <h4>3. Use of Cookies and Similar Technology</h4>
            <p>
              The Website uses cookies, which are small text files stored on
              your computer to provide functionality and improve user
              experience. Cookies are also used to distinguish you from other
              users and analyze website traffic.
            </p>

            <h4>4. How We Use Your Personal Information</h4>
            <p>We use your Personal Information to:</p>
            <ul>
              <li>Process transactions</li>
              <li>Verify identity for regulatory compliance</li>
              <li>Prevent fraudulent activities</li>
              <li>Personalize your experience on the Website</li>
              <li>Contact you with updates or promotional information</li>
            </ul>

            <h4>5. Disclosing and Transferring Personal Information</h4>
            <p>
              We may share your Personal Information with third-party service
              providers to help with business operations, as well as with legal
              authorities when required by law.
            </p>

            <h4>6. Your Rights Regarding Your Personal Information</h4>
            <p>
              You have the following rights concerning your Personal
              Information:
            </p>
            <ul>
              <li>
                The right to access, update, or delete your Personal Information
              </li>
              <li>The right to withdraw consent for data processing</li>
              <li>
                The right to request a copy of your Personal Information in a
                machine-readable format
              </li>
            </ul>

            <h4>7. Security of Personal Information</h4>
            <p>
              We use a variety of security measures to protect your Personal
              Information, including encryption and restricted access to
              sensitive data.
            </p>

            <h4>8. Retention of Personal Information</h4>
            <p>
              We retain Personal Information for as long as necessary to fulfill
              the purposes described in this Privacy Policy, subject to our
              legal and regulatory obligations.
            </p>

            <h4>9. Updates to This Privacy Policy</h4>
            <p>
              This Privacy Policy may be updated from time to time. We will
              notify users of changes via our website.
            </p>

            <h4>10. Data Protection Officer</h4>
            <p>
              If you have any questions regarding your Personal Information,
              please contact our Data Protection Officer at{" "}
              <a href="mailto:trading@kittrow.com">trading@kittrow.com</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
