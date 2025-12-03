


require("dotenv").config({ path: ".env" });
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

async function sendTestEmail() {
  try {
    console.log("Sending test welcome email to gioowie14@gmail.com...");

    const { data, error } = await resend.emails.send({
      from: "StackSats <noreply@nextshift.nl>",
      to: ["gioowie14@gmail.com"],
      subject: "Welcome to StackSats - Your Account is Ready! 🎉",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="margin: 0; padding: 0; font-family: 'Fira Sans', 'Lucida Sans Unicode', 'Lucida Grande', sans-serif;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #ffffff;">
              <tr>
                <td align="center">
                  <!-- Header Section -->
                  <table width="680" cellpadding="0" cellspacing="0" style="background-color: #1d4ed8; background-image: url('https://d1oco4z2z1fhwp.cloudfront.net/templates/default/9956/bg_bank.jpg'); background-size: cover; padding: 35px 10px 60px;">
                    <tr>
                      <td align="center">
                        <img src="https://66c939a49b.imgdist.com/pub/bfra/mnoq0bzq/vth/2yp/sut/favicon-removebg-preview.png" width="136" height="136" alt="StackSats Logo" style="display: block; margin: 0 auto 15px;" />
                        <h1 style="color: #ffffff; font-size: 58px; font-weight: 700; line-height: 1.2; margin: 15px 0;">Account Created</h1>
                        <p style="color: #ffffff; font-size: 23px; font-weight: 400; line-height: 1.5; margin: 20px 10px 25px;">
                          <strong>Congratulations!</strong><br />
                          Your StackSats account has been successfully created.
                        </p>
                        <img src="https://66c939a49b.imgdist.com/pub/bfra/mnoq0bzq/tqv/gew/tf9/pop-up-mobile__1_-removebg-preview.png" width="204" height="auto" alt="StackSats App" style="display: block; margin: 25px auto 40px;" />
                        <a href="https://stacksats.ai" style="background-color: #ffffff; color: #0d3180; font-size: 16px; font-weight: 700; border-radius: 5px; padding: 10px 20px; text-decoration: none; display: inline-block; margin: 10px auto;">OPEN APP</a>
                        <p style="color: #ffffff; font-size: 22px; font-weight: 400; line-height: 1.2; margin: 30px 10px 0;">
                          Our powerful platform puts the world of crypto in your pocket with real-time data, smart alerts, and actionable insights.
                        </p>
                      </td>
                    </tr>
                  </table>
                  
                  <!-- Footer Section -->
                  <table width="680" cellpadding="0" cellspacing="0" style="background-color: #121722; padding: 30px 20px;">
                    <tr>
                      <td width="33%" valign="top" style="padding: 10px;">
                        <img src="https://66c939a49b.imgdist.com/pub/bfra/mnoq0bzq/vth/2yp/sut/favicon-removebg-preview.png" width="98" height="98" alt="StackSats" style="display: block; margin: 0 auto 10px;" />
                        <p style="color: #d1d5db; font-size: 14px; text-align: center; margin: 10px 0;">Helping you stay ahead!</p>
                      </td>
                      <td width="33%" valign="top" style="padding: 10px;">
                        <p style="color: #d1d5db; font-size: 16px; font-weight: 700; margin: 0 0 10px;">Subscription</p>
                        <p style="color: #d1d5db; font-size: 14px; margin: 0 0 10px;">Upgrade</p>
                        <p style="color: #d1d5db; font-size: 14px; margin: 0 0 10px;">Cancel</p>
                      </td>
                      <td width="33%" valign="top" style="padding: 10px;">
                        <p style="color: #d1d5db; font-size: 16px; font-weight: 700; margin: 0 0 10px;">Company</p>
                        <a href="mailto:info@stacksats.ai" style="color: #d1d5db; font-size: 14px; text-decoration: none; display: block; margin: 0 0 10px;">info@stacksats.ai</a>
                        <a href="https://stacksats.ai/support" style="color: #d1d5db; font-size: 14px; text-decoration: none; display: block; margin: 0 0 10px;">Support</a>
                        <div style="margin-top: 10px;">
                          <a href="https://twitter.com/stacksats" style="display: inline-block; margin-right: 8px;">
                            <img src="https://app-rsrc.getbee.io/public/resources/social-networks-icon-sets/t-only-logo-white/twitter@2x.png" width="32" height="32" alt="Twitter" />
                          </a>
                          <a href="https://instagram.com/stacksats" style="display: inline-block;">
                            <img src="https://app-rsrc.getbee.io/public/resources/social-networks-icon-sets/t-only-logo-white/instagram@2x.png" width="32" height="32" alt="Instagram" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `
    });

    if (error) {
      console.error("❌ Error sending email:", error);
      process.exit(1);
    }

    console.log("✅ Email sent successfully!");
    console.log("📧 Email ID:", data?.id);
    console.log("\n🎉 Check your inbox at gioowie14@gmail.com");
    process.exit(0);
  } catch (error) {
    console.error("❌ Unexpected error:", error);
    process.exit(1);
  }
}

sendTestEmail();