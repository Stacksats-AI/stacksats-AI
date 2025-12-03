import {
  Body,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
  Button } from
"@react-email/components";
import * as React from "react";

interface WelcomeEmailProps {
  userEmail?: string;
}

export const WelcomeEmail = ({}: WelcomeEmailProps = {}) =>
<Html>
    <Head />
    <Preview>Welcome to StackSats - Your Account is Ready!</Preview>
    <Body style={main}>
      <Container style={container}>
        
        <Section style={header}>
          <Img
          src="https://66c939a49b.imgdist.com/pub/bfra/mnoq0bzq/vth/2yp/sut/favicon-removebg-preview.png"
          width="136"
          height="136"
          alt="StackSats Logo"
          style={logo} />

          <Text style={heading}>Account Created</Text>
          <Text style={paragraph}>
            <strong>Congratulations!</strong>
            <br />
            Your StackSats account has been successfully created.
          </Text>
          <Img
          src="https://66c939a49b.imgdist.com/pub/bfra/mnoq0bzq/tqv/gew/tf9/pop-up-mobile__1_-removebg-preview.png"
          width="204"
          height="auto"
          alt="StackSats App"
          style={appImage} />

          <Button style={button} href="https://stacksats.ai">
            OPEN APP
          </Button>
          <Text style={subheading}>
            Our powerful platform puts the world of crypto in your pocket with
            real-time data, smart alerts, and actionable insights.
          </Text>
        </Section>

        
        <Section style={footer}>
          <table style={footerTable}>
            <tr>
              <td style={footerColumn}>
                <Img
                src="https://66c939a49b.imgdist.com/pub/bfra/mnoq0bzq/vth/2yp/sut/favicon-removebg-preview.png"
                width="98"
                height="98"
                alt="StackSats"
                style={footerLogo} />

                <Text style={footerText}>Helping you stay ahead!</Text>
              </td>
              <td style={footerColumn}>
                <Text style={footerHeading}>Subscription</Text>
                <Text style={footerLink}>Upgrade</Text>
                <Text style={footerLink}>Cancel</Text>
              </td>
              <td style={footerColumn}>
                <Text style={footerHeading}>Company</Text>
                <Link href="mailto:info@stacksats.ai" style={footerLinkAnchor}>
                  info@stacksats.ai
                </Link>
                <Link
                href="https://stacksats.ai/support"
                style={footerLinkAnchor}>

                  Support
                </Link>
                <Section style={socialLinks}>
                  <Link href="https://twitter.com/stacksats">
                    <Img
                    src="https://app-rsrc.getbee.io/public/resources/social-networks-icon-sets/t-only-logo-white/twitter@2x.png"
                    width="32"
                    height="32"
                    alt="Twitter" />

                  </Link>
                  <Link href="https://instagram.com/stacksats">
                    <Img
                    src="https://app-rsrc.getbee.io/public/resources/social-networks-icon-sets/t-only-logo-white/instagram@2x.png"
                    width="32"
                    height="32"
                    alt="Instagram" />

                  </Link>
                </Section>
              </td>
            </tr>
          </table>
        </Section>
      </Container>
    </Body>
  </Html>;


WelcomeEmail.PreviewProps = {
  userEmail: "user@example.com"
} as WelcomeEmailProps;

export default WelcomeEmail;


const main = {
  backgroundColor: "#ffffff",
  fontFamily: "'Fira Sans', 'Lucida Sans Unicode', 'Lucida Grande', sans-serif"
};

const container = {
  margin: "0 auto",
  width: "100%",
  maxWidth: "680px"
};

const header = {
  backgroundColor: "#1d4ed8",
  backgroundImage:
  "url('https://d1oco4z2z1fhwp.cloudfront.net/templates/default/9956/bg_bank.jpg')",
  backgroundSize: "cover",
  padding: "35px 10px 60px",
  textAlign: "center" as const
};

const logo = {
  margin: "0 auto 15px",
  display: "block"
};

const heading = {
  color: "#ffffff",
  fontSize: "58px",
  fontWeight: "700",
  lineHeight: "1.2",
  margin: "15px 0"
};

const paragraph = {
  color: "#ffffff",
  fontSize: "23px",
  fontWeight: "400",
  lineHeight: "1.5",
  margin: "20px 10px 25px"
};

const appImage = {
  margin: "25px auto 40px",
  display: "block"
};

const button = {
  backgroundColor: "#ffffff",
  color: "#0d3180",
  fontSize: "16px",
  fontWeight: "700",
  borderRadius: "5px",
  padding: "10px 20px",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  margin: "10px auto"
};

const subheading = {
  color: "#ffffff",
  fontSize: "22px",
  fontWeight: "400",
  lineHeight: "1.2",
  margin: "30px 10px 0"
};

const footer = {
  backgroundColor: "#121722",
  padding: "30px 20px"
};

const footerTable = {
  width: "100%"
};

const footerColumn = {
  verticalAlign: "top" as const,
  padding: "10px",
  width: "33.33%"
};

const footerLogo = {
  margin: "0 auto 10px",
  display: "block"
};

const footerText = {
  color: "#d1d5db",
  fontSize: "14px",
  textAlign: "center" as const,
  margin: "10px 0"
};

const footerHeading = {
  color: "#d1d5db",
  fontSize: "16px",
  fontWeight: "700",
  margin: "0 0 10px"
};

const footerLink = {
  color: "#d1d5db",
  fontSize: "14px",
  display: "block",
  margin: "0 0 10px"
};

const footerLinkAnchor = {
  color: "#d1d5db",
  fontSize: "14px",
  textDecoration: "none",
  display: "block",
  margin: "0 0 10px"
};

const socialLinks = {
  marginTop: "10px"
};