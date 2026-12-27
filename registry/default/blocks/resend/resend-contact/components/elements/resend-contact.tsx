import { ResendForm } from "@/registry/default/blocks/resend/components/elements/resend-form";
import { sendResendForm } from "@/registry/default/blocks/resend/lib/resend-form";

export function ResendContactForm() {
  return (
    <ResendForm
      kind="contact"
      sendAction={sendResendForm.bind(null, "contact")}
    />
  );
}
