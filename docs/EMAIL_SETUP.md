# Email Integration Setup Guide

## ✅ What's Already Done

1. **Installed Dependencies** ✅
   - `resend` - Email sending service
   - `react-email` - Email template components
   - `@react-email/components` - Pre-built email components
   - `svix` - Webhook verification

2. **Created Files** ✅
   - `/src/emails/WelcomeEmail.tsx` - Beautiful welcome email template
   - `/src/lib/email.ts` - Email service functions
   - `/src/app/api/webhooks/clerk/route.ts` - Webhook handler

3. **Environment Variables** ✅
   - `RESEND_API_KEY` - Already configured
   - `CLERK_WEBHOOK_SECRET` - Added (needs value from Clerk)

## 🔧 Setup Steps Required

### Step 1: Configure Clerk Webhook

1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Select your application
3. Navigate to **Webhooks** in the left sidebar
4. Click **Add Endpoint**
5. Configure:
   - **Endpoint URL**: `https://yourdomain.com/api/webhooks/clerk`
     - For local development: Use [ngrok](https://ngrok.com) or similar
     - Example: `https://abc123.ngrok.io/api/webhooks/clerk`
   - **Events to listen**: Check `user.created`
6. Copy the **Signing Secret** (starts with `whsec_`)
7. Add it to your `.env` file:
   ```
   CLERK_WEBHOOK_SECRET=whsec_your_secret_here
   ```

### Step 2: Verify Resend Domain

1. Go to [Resend Dashboard](https://resend.com/domains)
2. Make sure `nextshift.nl` domain is verified
3. Check DNS records are properly configured

### Step 3: Test the Setup

#### Local Testing with ngrok:

```bash
# Install ngrok if you haven't
brew install ngrok

# Start your Next.js app
npm run dev

# In another terminal, start ngrok
ngrok http 3000

# Copy the https URL (e.g., https://abc123.ngrok.io)
# Use this in Clerk webhook configuration
```

#### Test Email Flow:

1. Create a new account on your app
2. Check console logs for:
   ```
   New user created: user_xxx - email@example.com
   Welcome email sent to: email@example.com
   ```
3. Check the user's email inbox for the welcome email

## 📧 Email Templates

### Welcome Email (Already Configured)

- **Subject**: "Welcome to StackSats - Your Account is Ready! 🎉"
- **From**: "StackSats <noreply@nextshift.nl>"
- **Template**: Beautiful responsive HTML with your branding
- **Triggered**: Automatically when user creates account via Clerk webhook

### Verification Email (Ready to Use)

- **Subject**: "Verify your StackSats account"
- **From**: "StackSats <noreply@nextshift.nl>"
- **Usage**: Call `sendVerificationEmail(email, code)` when needed
- **Note**: Clerk handles verification by default, but you can customize

### Password Reset Email (Ready to Use)

- **Subject**: "Reset your StackSats password"
- **From**: "StackSats <noreply@nextshift.nl>"
- **Usage**: Call `sendPasswordResetEmail(email, code)` when needed
- **Note**: Clerk handles password reset by default, but you can customize

## 🎨 Customizing Email Templates

### Welcome Email

Located at: `/src/emails/WelcomeEmail.tsx`

Current design:

- Blue header with StackSats logo
- "Account Created" heading
- App preview image
- "OPEN APP" button
- Footer with company info and social links

To customize:

1. Edit the component in `/src/emails/WelcomeEmail.tsx`
2. Update images, colors, text
3. Changes apply automatically via webhook

### Testing Email Templates Locally

```bash
# Preview emails in browser
npm run email

# This opens http://localhost:3000 showing all email templates
```

## 🚀 How It Works

1. **User Signs Up** → Clerk creates account
2. **Clerk Webhook Fires** → Sends `user.created` event
3. **Your API Receives** → `/api/webhooks/clerk` handles event
4. **Email Sent** → Resend sends welcome email using template
5. **User Receives** → Beautiful branded welcome email

## 🔍 Troubleshooting

### Webhook not firing?

- Check webhook URL is correct in Clerk Dashboard
- Verify `CLERK_WEBHOOK_SECRET` is set correctly
- Check webhook logs in Clerk Dashboard

### Email not sending?

- Verify `RESEND_API_KEY` is correct
- Check Resend dashboard for error logs
- Ensure `nextshift.nl` domain is verified in Resend

### Email in spam?

- Make sure domain is verified in Resend
- Add SPF and DKIM records to your domain
- Test with different email providers

## 📝 API Routes

### POST `/api/webhooks/clerk`

- Receives Clerk webhook events
- Verifies webhook signature
- Sends welcome email on `user.created`
- Returns `{ success: true }`

## 🔐 Security

- ✅ Webhook signatures verified using Svix
- ✅ Environment variables for secrets
- ✅ Error handling and logging
- ✅ Public route protected by signature verification

## 📊 Monitoring

Check logs for:

- `New user created: user_xxx - email@example.com`
- `Welcome email sent to: email@example.com`
- `Welcome email sent successfully: { id: 'xxx' }`

## 🎯 Next Steps

1. Add `CLERK_WEBHOOK_SECRET` to `.env`
2. Configure webhook in Clerk Dashboard
3. Test user registration
4. Verify email delivery
5. Customize email templates if needed

## 💡 Future Enhancements

- Add verification code email template with matching design
- Add password reset email template with matching design
- Add transaction/alert emails
- Add email preferences in user settings
- Track email open rates and engagement
