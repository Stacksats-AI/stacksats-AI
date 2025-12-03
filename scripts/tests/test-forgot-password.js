


require("dotenv").config({ path: ".env" });
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

async function testForgotPasswordEmail() {
  console.log("🔐 Testing Forgot Password Email...\n");

  const testEmail = "gioowie14@gmail.com";
  const testCode = "987654";

  try {
    const { data, error } = await resend.emails.send({
      from: "StackSats <noreply@nextshift.nl>",
      to: [testEmail],
      subject: "Reset Your StackSats Password",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body {
                font-family: 'Fira Sans', Arial, sans-serif;
                background-color: #ffffff;
                margin: 0;
                padding: 0;
              }
              .container {
                max-width: 680px;
                margin: 0 auto;
              }
              .header {
                background-color: #1d4ed8;
                padding: 35px 10px 60px;
                text-align: center;
              }
              .logo {
                width: 136px;
                height: 136px;
                margin: 0 auto 15px;
                display: block;
              }
              .heading {
                color: #ffffff;
                font-size: 58px;
                font-weight: 700;
                margin: 15px 0;
              }
              .paragraph {
                color: #ffffff;
                font-size: 23px;
                margin: 20px 10px 25px;
              }
              .code-container {
                background-color: #ffffff;
                border-radius: 10px;
                padding: 20px 40px;
                margin: 30px auto;
                display: inline-block;
              }
              .code {
                color: #1d4ed8;
                font-size: 48px;
                font-weight: 700;
                letter-spacing: 8px;
                margin: 0;
              }
              .subheading {
                color: #ffffff;
                font-size: 22px;
                margin: 30px 10px;
              }
              .footer {
                background-color: #121722;
                padding: 30px 20px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <img src="https://66c939a49b.imgdist.com/pub/bfra/mnoq0bzq/vth/2yp/sut/favicon-removebg-preview.png" alt="StackSats" class="logo" />
                <h1 class="heading">Reset Password</h1>
                <p class="paragraph">
                  <strong>Forgot your password?</strong><br />
                  Enter this code to reset your StackSats password.
                </p>
                <div class="code-container">
                  <p class="code">${testCode}</p>
                </div>
                <img src="https://66c939a49b.imgdist.com/pub/bfra/mnoq0bzq/tqv/gew/tf9/pop-up-mobile__1_-removebg-preview.png" alt="StackSats App" style="width: 204px; margin: 25px auto 20px; display: block;" />
                <p class="subheading">
                  This code will expire in 10 minutes. If you didn't request this, you can safely ignore this email.
                </p>
              </div>
              <div class="footer">
                <p style="color: #d1d5db; text-align: center; font-size: 14px;">
                  © 2025 StackSats. All rights reserved.
                </p>
              </div>
            </div>
          </body>
        </html>
      `
    });

    if (error) {
      console.error("❌ Error:", error);
      return;
    }

    console.log("✅ Forgot Password email sent successfully!");
    console.log("📧 To:", testEmail);
    console.log("🔢 Test Code:", testCode);
    console.log("📬 Email ID:", data.id);
  } catch (error) {
    console.error("❌ Failed to send email:", error);
  }
}

testForgotPasswordEmail();