import React from "react";
import { Body } from "@react-email/body";
import { Container } from "@react-email/container";
import { Html } from "@react-email/html";
import { Head } from "@react-email/head";
import { Preview } from "@react-email/preview";
import { Section } from "@react-email/section";
import { Text } from "@react-email/text";

interface BaseEmailLayoutProps {
  preview: string;
  children: React.ReactNode;
  title?: string;
}

export const BaseEmailLayout = ({
  preview,
  children,
  title
}: BaseEmailLayoutProps) =>
<Html>
    <Head>
      {title && <title>{title}</title>}
      <meta name="color-scheme" content="light" />
    </Head>
    <Preview>{preview}</Preview>
    <Body style={bodyStyle}>
      <Container style={containerStyle}>
        <Section style={headerStyle}>
          <Text style={brandStyle}>STACKSATS</Text>
        </Section>
        <Section>{children}</Section>
        <Section style={footerStyle}>
          <Text style={footerTextStyle}>
            © {new Date().getFullYear()} StackSats. All rights reserved.
          </Text>
        </Section>
      </Container>
    </Body>
  </Html>;


const bodyStyle: React.CSSProperties = {
  backgroundColor: "#f5f7fb",
  fontFamily:
  'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen'
};

const containerStyle: React.CSSProperties = {
  backgroundColor: "#ffffff",
  borderRadius: 8,
  padding: "32px 40px",
  border: "1px solid #e5e7eb",
  maxWidth: 560
};

const headerStyle: React.CSSProperties = {
  paddingBottom: 16,
  borderBottom: "1px solid #e5e7eb",
  marginBottom: 24
};

const brandStyle: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 700,
  letterSpacing: 1,
  color: "#0f2b46"
};

const footerStyle: React.CSSProperties = {
  marginTop: 32,
  borderTop: "1px solid #e5e7eb",
  paddingTop: 16
};

const footerTextStyle: React.CSSProperties = {
  fontSize: 12,
  color: "#6b7280"
};

export default BaseEmailLayout;