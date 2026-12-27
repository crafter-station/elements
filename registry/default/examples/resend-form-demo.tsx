"use client";

import {
  ResendForm,
  type ResendFormProps,
} from "@/registry/default/blocks/resend/components/elements/resend-form";

export default function ResendFormDemo({
  kind,
}: Pick<ResendFormProps, "kind">) {
  return (
    <ResendForm
      kind={kind}
      sendAction={async () => "Demo complete. No email was sent."}
    />
  );
}
