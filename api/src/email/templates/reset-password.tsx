/** @jsxImportSource react */
import { brand } from "../brand";
import { Layout } from "../layout";

export function ResetPassword({ url }: { url: string }) {
  return (
    <Layout
      preview="Reset your password"
      heading="Reset your password"
      button={{ label: "Reset password", url }}
      footer="If you didn't ask to reset your password, you can safely ignore this email."
    >
      Click the button below to choose a new password for your {brand.name} account.
    </Layout>
  );
}
