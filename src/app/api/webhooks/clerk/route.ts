import { Webhook } from "svix";
import { headers } from "next/headers";
import { WebhookEvent } from "@clerk/nextjs/server";
import { sendWelcomeEmail } from "@/lib/email";
import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!
});

export async function POST(req: Request) {
  console.log("🔔 Webhook received!");

  try {
    console.log("⏳ Step 1: Getting webhook secret...");

    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

    if (!WEBHOOK_SECRET) {
      console.error("❌ Missing CLERK_WEBHOOK_SECRET");
      return NextResponse.json(
        { error: "Webhook secret not configured" },
        { status: 500 }
      );
    }
    console.log("✅ Step 1: Secret found");

    console.log("⏳ Step 2: Getting headers...");

    const headerPayload = await headers();
    const svix_id = headerPayload.get("svix-id");
    const svix_timestamp = headerPayload.get("svix-timestamp");
    const svix_signature = headerPayload.get("svix-signature");

    console.log("✅ Step 2: Headers retrieved");
    console.log("📋 Headers:", { svix_id, svix_timestamp, svix_signature });


    if (!svix_id || !svix_timestamp || !svix_signature) {
      console.error("❌ Missing svix headers");
      return NextResponse.json(
        { error: "Missing svix headers" },
        { status: 400 }
      );
    }

    console.log("⏳ Step 3: Reading request body...");

    const body = await req.text();
    console.log("✅ Step 3: Body read, length:", body.length);

    console.log("⏳ Step 4: Parsing JSON...");
    const payload = JSON.parse(body);
    console.log("✅ Step 4: JSON parsed");

    console.log("📦 Payload type:", payload.type);
    console.log("📦 Body length:", body.length);


    console.log(
      "🔑 Webhook secret (first 20 chars):",
      WEBHOOK_SECRET.substring(0, 20)
    );
    console.log("📨 Signature from request:", svix_signature?.substring(0, 30));

    console.log("⏳ Step 5: Creating Svix webhook...");
    const wh = new Webhook(WEBHOOK_SECRET);
    console.log("✅ Step 5: Svix webhook created");

    let evt: WebhookEvent;

    console.log("⏳ Step 6: Verifying webhook signature...");

    try {
      evt = wh.verify(body, {
        "svix-id": svix_id,
        "svix-timestamp": svix_timestamp,
        "svix-signature": svix_signature
      }) as WebhookEvent;
      console.log("✅ Step 6: Webhook verified successfully");
    } catch (err) {
      console.error("❌ Step 6 FAILED: Error verifying webhook:", err);
      console.error("❌ Full error:", JSON.stringify(err, null, 2));
      return NextResponse.json(
        { error: "Webhook verification failed" },
        { status: 400 }
      );
    }


    const eventType = evt.type;


    if (eventType === "user.created") {
      type ClerkEmailAddress = {
        id: string;
        email_address: string;
        verification?: {status?: string;};
      };
      const data = evt.data as {
        id: string;
        email_addresses: ClerkEmailAddress[];
        primary_email_address_id?: string;
      };
      const { id, email_addresses, primary_email_address_id } = data;
      const primaryEmail = email_addresses.find(
        (e) => e.id === primary_email_address_id
      );
      if (primaryEmail?.email_address) {
        const key = `welcome_sent:${id}`;
        const alreadySent = await redis.get(key);
        if (alreadySent) {
          console.log(`Welcome email already sent for user ${id}, skipping.`);
        } else {
          try {
            await sendWelcomeEmail(primaryEmail.email_address);
            console.log(`Welcome email sent to: ${primaryEmail.email_address}`);

            await redis.set(key, "1", { ex: 60 * 60 * 24 * 30 });
          } catch (err) {
            console.error("Failed to send welcome email on creation:", err);
          }
        }
      } else {
        console.log(`No primary email found on user.created for user ${id}`);
      }
    }


    if (eventType === "user.updated") {
      type ClerkEmailAddress = {
        id: string;
        email_address: string;
        verification?: {status?: string;};
      };
      const data = evt.data as {
        id: string;
        email_addresses: ClerkEmailAddress[];
        primary_email_address_id?: string;
      };
      const { id, email_addresses, primary_email_address_id } = data;
      const primaryEmail = email_addresses.find(
        (e) => e.id === primary_email_address_id
      );
      const key = `welcome_sent:${id}`;
      const alreadySent = await redis.get(key);
      if (!alreadySent && primaryEmail?.verification?.status === "verified") {
        try {
          await sendWelcomeEmail(primaryEmail.email_address);
          console.log(
            `Welcome email (late) sent to: ${primaryEmail.email_address}`
          );
          await redis.set(key, "1", { ex: 60 * 60 * 24 * 30 });
        } catch (err) {
          console.error("Failed to send late welcome email:", err);
        }
      }
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("❌ Unexpected error in webhook:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}