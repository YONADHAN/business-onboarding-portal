export const VERIFICATION_MAIL_CONTENT = (otp, APP_NAME) => `
<div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 620px; margin: 0 auto; background-color: #f4f6f9; border-radius: 14px; overflow: hidden; border: 1px solid #e2e8f0;">

  <!-- Header -->
  <div style="background: linear-gradient(135deg, #14213d, #2563eb); padding: 35px 25px; text-align: center;">
    <h1 style="margin: 0; font-size: 32px; color: #ffffff; font-weight: 700;">
      ${APP_NAME}
    </h1>

    <p style="margin: 12px 0 0; color: #dbeafe; font-size: 15px;">
      AI-Assisted Business Verification Platform
    </p>
  </div>

  <!-- Body -->
  <div style="padding: 35px 30px; background-color: #ffffff;">

    <h2 style="color: #14213d; text-align: center; margin: 0 0 22px;">
      Verify Your Email Address
    </h2>

    <p style="font-size: 15px; line-height: 1.8; color: #475569;">
      Welcome to <strong>${APP_NAME}</strong>.
      We're glad to have you onboard!
    </p>

    <p style="font-size: 15px; line-height: 1.8; color: #475569;">
      To continue with your business onboarding process,
      please verify your email address using the One-Time
      Password (OTP) provided below.
    </p>

    <!-- OTP Box -->
    <div style="
      margin: 32px 0;
      padding: 28px 20px;
      background-color: #f8fafc;
      border: 1px dashed #2563eb;
      border-radius: 12px;
      text-align: center;
    ">

      <p style="margin: 0 0 15px; font-size: 14px; color: #64748b;">
        YOUR VERIFICATION CODE
      </p>

      <div style="
        display: inline-block;
        background-color: #eff6ff;
        color: #1d4ed8;
        font-size: 38px;
        font-weight: 700;
        letter-spacing: 9px;
        padding: 16px 25px;
        border-radius: 10px;
        border: 1px solid #bfdbfe;
      ">
        ${otp.trim()}
      </div>

      <p style="margin: 18px 0 0; color: #64748b; font-size: 13px;">
        This verification code expires in <strong>1 minute</strong>.
      </p>
    </div>

    <!-- Security Notice -->
    <div style="
      background-color: #eff6ff;
      border-left: 4px solid #2563eb;
      padding: 16px 18px;
      border-radius: 6px;
      margin-top: 25px;
    ">
      <p style="margin: 0; color: #334155; font-size: 13px; line-height: 1.7;">
        <strong>Security Notice</strong><br/>
        Never share your OTP with anyone. Our team will
        never ask you to disclose your verification code.
        If you didn't request this code, you can safely ignore this email.
      </p>
    </div>

    <!-- Platform Information -->
    <div style="margin-top: 32px;">
      <h3 style="color: #14213d; font-size: 17px; margin-bottom: 14px;">
        What happens next?
      </h3>

      <ul style="padding-left: 20px; color: #475569; font-size: 14px; line-height: 2;">
        <li>Complete your email verification.</li>
        <li>Submit your business registration details.</li>
        <li>Upload your supporting registration documents.</li>
        <li>Get an AI-assisted preliminary verification review.</li>
        <li>Receive the final decision from our review team.</li>
      </ul>
    </div>

  </div>

  <!-- Footer -->
  <div style="
    background-color: #14213d;
    color: #cbd5e1;
    text-align: center;
    padding: 25px 20px;
  ">

    <p style="margin: 0 0 8px; font-size: 13px;">
      Secure Business Onboarding & Verification
    </p>

    <p style="margin: 0; font-size: 12px; color: #94a3b8;">
      This is an automated email. Please do not reply.
    </p>

    <div style="
      margin-top: 18px;
      font-size: 12px;
      color: #94a3b8;
    ">
      &copy; ${new Date().getFullYear()} ${APP_NAME}. All rights reserved.
    </div>

  </div>

</div>
`;
//# sourceMappingURL=mail_content.js.map