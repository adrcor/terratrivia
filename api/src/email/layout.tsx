/** @jsxImportSource react */
import { brand } from "./brand";
import { Body, Button, Container, Head, Heading, Html, Preview, Section, Text } from "@react-email/components";
import type { ReactNode } from "react";

export function Layout(props: {
  preview: string;
  heading: string;
  children: ReactNode;
  button: { label: string; url: string };
  footer: ReactNode;
}) {
  return (
    <Html>
      <Head />
      <Preview>{props.preview}</Preview>
      <Body style={{ backgroundColor: "#f6f6f6", fontFamily: brand.font }}>
        <Container style={{ margin: "0 auto", padding: "40px 20px", maxWidth: "480px" }}>
          <Text style={{ fontSize: "14px", fontWeight: "bold", color: brand.color, margin: "0 0 24px" }}>
            {brand.name}
          </Text>
          <Heading style={{ fontSize: "22px", margin: "0 0 16px", color: "#0e0e0e" }}>{props.heading}</Heading>
          <Text style={{ fontSize: "15px", lineHeight: "1.5", color: "#333" }}>{props.children}</Text>
          <Section style={{ textAlign: "center", margin: "32px 0" }}>
            <Button
              href={props.button.url}
              style={{
                backgroundColor: brand.color,
                color: brand.onColor,
                padding: "12px 24px",
                borderRadius: "6px",
                fontSize: "15px",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              {props.button.label}
            </Button>
          </Section>
          <Text style={{ fontSize: "13px", color: "#666" }}>{props.footer}</Text>
        </Container>
      </Body>
    </Html>
  );
}
