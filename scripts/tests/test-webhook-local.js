
import fetch from "node-fetch";

async function testWebhook() {
  try {
    console.log("🧪 Testing webhook locally...\n");

    const response = await fetch("http://localhost:3000/api/webhooks/clerk", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "svix-id": "msg_test123",
        "svix-timestamp": Math.floor(Date.now() / 1000).toString(),
        "svix-signature": "v1,fake_signature_for_testing"
      },
      body: JSON.stringify({
        type: "user.updated",
        data: {
          id: "user_test123",
          email_addresses: [
          {
            id: "email_test123",
            email_address: "test@example.com",
            verification: {
              status: "verified"
            }
          }],

          primary_email_address_id: "email_test123",
          created_at: Date.now() - 5 * 60 * 1000
        }
      })
    });

    console.log("✅ Response status:", response.status);
    console.log(
      "📦 Response headers:",
      Object.fromEntries(response.headers.entries())
    );

    const text = await response.text();
    console.log("📄 Response body:", text);
  } catch (error) {
    console.error("❌ Error:", error.message);
    console.error("Stack:", error.stack);
  }
}

testWebhook();