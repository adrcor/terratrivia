/** @jsxImportSource react */
import { brand } from "../brand";
import { Layout } from "../layout";

export function VerifyEmail({ url }: { url: string }) {
  return (
    <Layout
      preview="Verify your email address"
      heading="Verify your email"
      button={{ label: "Verify email", url }}
      footer="If you didn't create an account, you can safely ignore this email."
    >
      Click the button below to verify your email address and activate your {brand.name} account.
    </Layout>
  );
}
