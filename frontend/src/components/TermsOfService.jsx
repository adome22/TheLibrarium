import React from 'react';

const TERMS_HTML = `
<style>
  :root {
    --pp-text-color: #333333;
    --pp-heading-color: #000000;
    --pp-link-color: #1a56db;
    --pp-subtitle-color: #555555;
    --pp-title-color: #000000;
  }
  .dark {
    --pp-text-color: #e0e0e0;
    --pp-heading-color: #ffffff;
    --pp-link-color: #8ab4f8;
    --pp-subtitle-color: #aaaaaa;
    --pp-title-color: #ffffff;
  }

  [data-custom-class='body'], [data-custom-class='body'] * {
    background: transparent !important;
  }
  [data-custom-class='title'], [data-custom-class='title'] * {
    font-family: Arial !important;
    font-size: 26px !important;
    color: var(--pp-title-color) !important;
  }
  [data-custom-class='heading_1'], [data-custom-class='heading_1'] * {
    font-family: Arial !important;
    font-size: 19px !important;
    color: var(--pp-heading-color) !important;
  }
  [data-custom-class='heading_2'], [data-custom-class='heading_2'] * {
    font-family: Arial !important;
    font-size: 17px !important;
    color: var(--pp-heading-color) !important;
  }
  [data-custom-class='body_text'], [data-custom-class='body_text'] * {
    color: var(--pp-text-color) !important;
    font-size: 14px !important;
    font-family: Arial !important;
  }
  [data-custom-class='link'], [data-custom-class='link'] * {
    color: var(--pp-link-color) !important;
    font-size: 14px !important;
    font-family: Arial !important;
    word-break: break-word !important;
  }
  ul { list-style-type: square; }
  ul > li > ul { list-style-type: circle; }
  ol li { font-family: Arial; }
</style>

<div data-custom-class="body">
  <div>
    <strong><span data-custom-class="title"><h1>TERMS OF SERVICE</h1></span></strong>
  </div>
  <div>
    <span data-custom-class="subtitle">Last updated May 14, 2026</span>
  </div>

  <br>

  <!-- INTRODUCTION -->
  <span data-custom-class="heading_1"><h2>1. Introduction</h2></span>
  <p data-custom-class="body_text">
    The Librarium ("we", "us", or "our") provides a free, online book‑cataloguing service. By accessing or using the service, you agree to these Terms of Service. If you do not agree, you should discontinue use immediately.
  </p>

  <!-- SERVICE DESCRIPTION -->
  <span data-custom-class="heading_1"><h2>2. Service Description</h2></span>
  <p data-custom-class="body_text">
    The Librarium is a web application that allows anyone to search for books and, for registered users, build a personal virtual bookshelf. No payments or advertisements are involved. These terms apply to all visitors, users, and account holders.
  </p>

  <!-- AGE RESTRICTION (custom) -->
  <span data-custom-class="heading_1"><h2>3. Age Restriction and Mature Content</h2></span>
  <p data-custom-class="body_text">
    You must be at least 18 years old to use the Service. Some book covers and metadata available through the Service may contain mature or adult‑themed imagery. If you are under 18, you may not use the Service, or may only do so with the involvement and consent of a parent or guardian.
  </p>

  <!-- ACCOUNTS -->
  <span data-custom-class="heading_1"><h2>4. Accounts and Access</h2></span>
  <p data-custom-class="body_text">
    You may need to create an account to access certain features. You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account. You agree to provide accurate and complete information when registering.
  </p>

  <!-- BOOK COLLECTION DATA (custom) -->
  <span data-custom-class="heading_1"><h2>5. Book Collection Data</h2></span>
  <p data-custom-class="body_text">
    By adding books to your personal collection, you retain all ownership of the list you create. You grant us a non‑exclusive, worldwide, royalty‑free licence to store, display, and manage that collection solely as necessary to provide the Service to you. We claim no ownership over your book selections, and you may delete your collection at any time through your account settings.
  </p>

  <!-- PAYMENTS -->
  <span data-custom-class="heading_1"><h2>6. Payments and Billing</h2></span>
  <p data-custom-class="body_text">
    The service does not currently require payment for access. If paid features are introduced, we may update these terms and provide notice where required.
  </p>

  <!-- SUBSCRIPTIONS & REFUNDS -->
  <span data-custom-class="heading_1"><h2>7. Subscriptions and Refunds</h2></span>
  <p data-custom-class="body_text">
    The service is not structured primarily around recurring subscriptions. Unless required by law or expressly stated otherwise, fees paid for the service (if any) are non‑refundable.
  </p>

  <!-- INTELLECTUAL PROPERTY -->
  <span data-custom-class="heading_1"><h2>8. Intellectual Property</h2></span>
  <p data-custom-class="body_text">
    All content, trademarks, branding, software, and related intellectual property remain the property of The Librarium or its licensors. You may not copy, modify, distribute, or create derivative works without permission.
  </p>

  <!-- LIMITATION OF LIABILITY -->
  <span data-custom-class="heading_1"><h2>9. Limitation of Liability</h2></span>
  <p data-custom-class="body_text">
    To the maximum extent permitted by law, we will not be liable for indirect, incidental, special, consequential, or punitive damages arising from your use of the service.
  </p>

  <!-- TERMINATION -->
  <span data-custom-class="heading_1"><h2>10. Termination</h2></span>
  <p data-custom-class="body_text">
    We may suspend or terminate access to the service at any time if we believe these terms have been violated or if necessary to protect the service, other users, or our business interests. You may also terminate your account at any time through your account settings.
  </p>

  <!-- GOVERNING LAW -->
  <span data-custom-class="heading_1"><h2>11. Governing Law</h2></span>
  <p data-custom-class="body_text">
    These Terms shall be governed by and construed in accordance with the laws of Finland, without regard to its conflict of law provisions. Any legal action or proceeding arising under these Terms shall be brought exclusively in the courts of Helsinki, Finland.
  </p>

  <!-- CONTACT -->
  <span data-custom-class="heading_1"><h2>12. Contact Information</h2></span>
  <p data-custom-class="body_text">
    Questions about these Terms of Service can be sent to 
    <a href="mailto:privacy@example.com" data-custom-class="link">privacy@example.com</a>.
      Please replace the line below with your actual website URL or physical address.
    If needed, you may also contact us at 
    <a href="https://the-librarium.vercel.app" data-custom-class="link">the-librarium.vercel.app</a> 
    and reference the jurisdiction: Finland.
  </p>
</div>
`;

const TermsOfService = () => {
  return (
    <div className="terms-container max-w-4xl mx-auto px-4 py-8">
      <div dangerouslySetInnerHTML={{ __html: TERMS_HTML }} />
    </div>
  );
};

export default TermsOfService;