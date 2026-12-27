import { ResendForm } from "@/registry/default/blocks/resend/components/elements/resend-form";
import { sendResendForm } from "@/registry/default/blocks/resend/lib/resend-form";

export function ResendWaitlist() {
  return (
    <ResendForm
      kind="waitlist"
      sendAction={sendResendForm.bind(null, "waitlist")}
    />
  );
}
