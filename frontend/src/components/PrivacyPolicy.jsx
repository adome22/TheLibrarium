export const PrivacyPolicy = () => {
  return (
    <>
      

      <h1>Privacy Policy</h1>
      <p><strong>Last updated:</strong> February 24, 2026</p>

      <div className="note">
        <strong>Important:</strong> This is a privacy policy for a temporary school project application. The service will be shut down after the project concludes, at which point all user data will be permanently deleted.
      </div>

      <p>
        This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
      </p>
      <p>
        We use Your Personal Data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.
      </p>

      <h2>Interpretation and Definitions</h2>
      <h3>Interpretation</h3>
      <p>The words whose initial letters are capitalized have meanings defined under the following conditions.</p>

      <h3>Definitions</h3>
      <ul>
        <li><p><strong>Account</strong> means a unique account created for You to access our Service.</p></li>
        <li><p><strong>Application</strong> (referred to as “TheLibrarium” or the “Service”) is the software program provided by the Company.</p></li>
        <li><p><strong>Company</strong> (referred to as either “the Company”, “We”, “Us” or “Our”) refers to the developer of TheLibrarium, a school project based in Finland.</p></li>
        <li><p><strong>Country</strong> refers to: <strong>Finland</strong></p></li>
        <li><p><strong>Device</strong> means any device that can access the Service (e.g., computer, smartphone, tablet).</p></li>
        <li><p><strong>Personal Data</strong> is any information that relates to an identified or identifiable individual.</p></li>
        <li><p><strong>Service Provider</strong> means any third party that processes data on behalf of the Company (e.g., hosting and database providers).</p></li>
        <li><p><strong>Usage Data</strong> refers to data collected automatically, such as IP addresses, browser type, or access times.</p></li>
        <li><p><strong>You</strong> means the individual accessing or using the Service.</p></li>
      </ul>

      <h2>Collecting and Using Your Personal Data</h2>

      <h3>Types of Data Collected</h3>

      <h4>Personal Data You Provide (Registration and Usage)</h4>
      <p>When You register for an account and use the Service, We ask You to provide the following information:</p>
      <ul>
        <li><strong>Username</strong> – chosen by You during registration. It may be a pseudonym.</li>
        <li><strong>Password</strong> – securely hashed using <strong>bcryptjs with a salt factor of 12</strong>. We never store plain-text passwords.</li>
        <li><strong>Account creation date</strong> – automatically recorded at registration.</li>
        <li><strong>Your personal book collection</strong> – You may add books from our main catalogue to your own collection. Each book is linked to your account using a randomly generated <strong>UUID</strong> (Universally Unique Identifier) to ensure that only you can view and manage your collection.</li>
      </ul>
      <p>We do <strong>not</strong> collect your real name, email address, home address, phone number, or payment information.</p>

      <h4>Usage Data (Automatically Collected by Hosting Providers)</h4>
      <p>When You access the Service, our hosting providers (Vercel and Render) automatically collect certain technical information as part of their normal operations. This may include:</p>
      <ul>
        <li>Your Device's Internet Protocol address (IP address)</li>
        <li>Browser type and version</li>
        <li>The pages of our Service that You visit</li>
        <li>Time and date of Your visit, time spent on pages</li>
        <li>Unique device identifiers and other diagnostic data</li>
      </ul>
      <p>
        This data is collected by Vercel and Render for their own purposes (security, network optimization, debugging) and is not directly accessible by Us unless We specifically enable logging features (which We have not). For more details, refer to the “Third-Party Service Providers” section below.
      </p>

      <h3>Use of Your Personal Data</h3>
      <p>The Company uses the collected data for the following purposes:</p>
      <ul>
        <li><strong>To provide and maintain our Service</strong> – authenticating You, displaying Your book collection, and ensuring the application functions correctly.</li>
        <li><strong>To manage Your Account</strong> – maintaining Your registration and preferences.</li>
        <li><strong>To improve the Service</strong> – analyzing how users interact with the app (e.g., which books are popular) to guide future development.</li>
        <li><strong>For security</strong> – protecting against unauthorized access and ensuring data integrity.</li>
        <li><strong>To contact You</strong> – if necessary, using the contact information You provide (currently only via the support email listed below).</li>
      </ul>

      <h3>Retention of Your Personal Data</h3>
      <p>The Company will retain Your Personal Data only for as long as necessary for the purposes set out in this Privacy Policy. Because this is a temporary school project, the following applies:</p>
      <ul>
        <li><strong>Active Accounts:</strong> Your username, hashed password, creation date, and book collection are kept while Your account is active.</li>
        <li><strong>Project Closure:</strong> The Service is scheduled to be shut down after the project ends (expected by [insert date if known, e.g., “June 2026”] or upon completion of the academic requirement). At that time, the entire database will be securely deleted. No data will be retained beyond shutdown.</li>
        <li><strong>Server Logs:</strong> IP addresses and other technical logs collected by Vercel and Render are retained according to their own policies (typically up to 30 days) and are not accessible to Us.</li>
      </ul>
      <p>
        If You delete Your account before project closure, Your Personal Data (username, hashed password, creation date, and book collection) will be removed from the live database. Residual copies may remain in backups for a short period but will not be restored or used.
      </p>

      <h3>Transfer of Your Personal Data</h3>
      <p>
        Your information is processed in Finland and, through our hosting providers, may be transferred to servers located in other countries (e.g., Vercel and Render may use infrastructure in the United States or Europe). Where such transfers occur, we rely on appropriate safeguards, such as the European Commission’s adequacy decisions or Standard Contractual Clauses, to ensure your data is protected.
      </p>
      <p>By using the Service, You consent to this transfer, storage, and processing.</p>

      <h3>Delete Your Personal Data</h3>
      <p>You have the right to delete Your Personal Data. You can do this by:</p>
      <ul>
        <li>Using any account deletion feature provided within the Service (if implemented).</li>
        <li>Contacting Us directly via email (see “Contact Us” below) and requesting account deletion.</li>
      </ul>
      <p>
        Upon receiving such a request, We will remove Your username, hashed password, creation date, and associated book collection from our active systems within a reasonable timeframe (usually within 7 days).
      </p>

      <h3>Disclosure of Your Personal Data</h3>
      <p>The Company does not sell, trade, or rent Your Personal Data. We may disclose information in the following limited circumstances:</p>
      <ul>
        <li><strong>Legal Requirements:</strong> If required by law or in response to valid requests by public authorities (e.g., a court order).</li>
        <li><strong>Protection of Rights:</strong> To protect the rights, property, or safety of the Company, our users, or the public.</li>
        <li><strong>With Service Providers:</strong> As necessary for them to provide services to us (e.g., hosting, database). These providers are contractually bound to protect Your data.</li>
      </ul>

      <h3>Security of Your Personal Data</h3>
      <p>The security of Your Personal Data is important to Us. We implement the following measures:</p>
      <ul>
        <li>Passwords are hashed using bcryptjs with a salt factor of 12.</li>
        <li>All communication with the Service is encrypted via HTTPS.</li>
        <li>Database access is restricted and credentials are stored securely.</li>
      </ul>
      <p>
        <strong>Note on authentication tokens:</strong> After login, a JWT (JSON Web Token) is stored in your browser’s <code>localStorage</code> to maintain your session. This token expires after 15 minutes. Storing tokens in <code>localStorage</code> can be vulnerable to XSS (cross-site scripting) attacks. We acknowledge this limitation and plan to replace it with more secure <code>httpOnly</code> cookies in any future production version. For this school project, we advise you to use the Service only in a trusted environment and log out after each session.
      </p>
      <p>
        Please remember that no method of transmission over the Internet or electronic storage is 100% secure. While we strive to protect Your Personal Data, we cannot guarantee absolute security.
      </p>

      <h2>Third-Party Service Providers</h2>
      <p>We rely on the following third-party services to operate TheLibrarium. Their own privacy policies apply to the data they process on our behalf:</p>
      <ul>
        <li>
          <strong>Vercel (Hosting Provider):</strong> Vercel hosts the frontend and serverless functions. By default, Vercel collects standard web logs and device information (IP addresses, browser types, access timestamps) to operate their network and ensure security. We have not enabled any Vercel analytics tools. See <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel's Privacy Policy</a>.
        </li>
        <li>
          <strong>Render (Hosting Provider):</strong> Render hosts the backend application. Render automatically collects IP addresses and usage data for debugging and improving their platform. We have not enabled any additional logging. See <a href="https://render.com/privacy" target="_blank" rel="noopener noreferrer">Render's Privacy Policy</a>.
        </li>
        <li>
          <strong>Neon (PostgreSQL Database):</strong> Neon provides the database that stores your username, password hash, creation date, and book collection. Neon acts as a data processor and stores this data securely. They collect server logs (IP addresses, access times) for troubleshooting and performance analysis. See <a href="https://neon.tech/privacy-policy" target="_blank" rel="noopener noreferrer">Neon's Privacy Policy</a>.
        </li>
      </ul>

      <h2>Children's Privacy</h2>
      <p>
        Our Service does not address anyone under the age of 16. We do not knowingly collect personally identifiable information from anyone under 16. If You are a parent or guardian and believe Your child has provided Us with Personal Data, please contact Us so we can remove it.
      </p>

      <h2>Links to Other Websites</h2>
      <p>
        Our Service may contain links to other websites. We are not responsible for the privacy practices or content of those sites. We encourage You to review their privacy policies.
      </p>

      <h2>Changes to this Privacy Policy</h2>
      <p>
        We may update this Privacy Policy. If changes are made, the “Last updated” date at the top will be revised. For significant changes, we will notify You via a notice on the Service.
      </p>
      <p>
        Since this is a temporary project, the policy will remain in effect until the Service is shut down, at which point all data will be deleted.
      </p>

      <h2>Contact Us</h2>
      <p>If you have any questions about this Privacy Policy or wish to exercise your data rights (e.g., deletion, access), please contact us:</p>
      <ul>
        <li>
          By email: <strong>your-email@example.com</strong>
        </li>
      </ul>

      <hr />
      <p style={{ fontSize: '0.9em', color: '#555' }}>
        This Privacy Policy was prepared for TheLibrarium, a school project, and accurately reflects the data practices described by the developer. It is based on a template but has been customized to match the actual implementation.
      </p>
    </>
  );
};