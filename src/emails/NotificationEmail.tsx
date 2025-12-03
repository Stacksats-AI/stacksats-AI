import React from "react";
import { Section } from "@react-email/section";
import { Text } from "@react-email/text";
import { BaseEmailLayout } from "./BaseEmailLayout";

interface NotificationEmailProps {
  userEmail: string;
  subject: string;
  message: string;
  ctaUrl?: string;
  ctaLabel?: string;
}

export const NotificationEmail = ({
  userEmail,
  subject,
  message,
  ctaUrl,
  ctaLabel
}: NotificationEmailProps) => {
  return (
    <BaseEmailLayout preview={subject} title={subject}>
      <Section>
        <Text style={headingStyle}>{subject}</Text>
        <Text style={paragraphStyle}>{message}</Text>
        {ctaUrl && ctaLabel &&
        <a href={ctaUrl} style={ctaStyle}>
            {ctaLabel}
          </a>
        }
        <Text style={smallStyle}>Sent to {userEmail}</Text>
      </Section>
    </BaseEmailLayout>);

};

const headingStyle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 600,
  color: "#0f2b46",
  margin: "0 0 12px"
};

const paragraphStyle: React.CSSProperties = {
  fontSize: 14,
  lineHeight: "20px",
  color: "#374151",
  margin: "0 0 20px"
};

const ctaStyle: React.CSSProperties = {
  display: "inline-block",
  backgroundColor: "#FF9400",
  color: "#ffffff",
  padding: "10px 18px",
  borderRadius: 6,
  fontSize: 14,
  fontWeight: 600,
  textDecoration: "none",
  marginBottom: 16
};

const smallStyle: React.CSSProperties = {
  fontSize: 12,
  color: "#6b7280"
};

export default NotificationEmail;