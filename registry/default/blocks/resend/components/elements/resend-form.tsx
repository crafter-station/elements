"use client";

import { useId, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface ResendFormProps {
  kind: "contact" | "waitlist";
  sendAction: (data: FormData) => Promise<string | null>;
}

export function ResendForm({ kind, sendAction }: ResendFormProps) {
  const emailId = useId();
  const messageId = useId();
  const contact = kind === "contact";
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState("");

  return (
    <form
      className="grid w-full max-w-sm gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        setStatus("");
        startTransition(async () => {
          const error = await sendAction(data).catch(
            () => "Could not send your submission. Please try again.",
          );
          if (!error) form.reset();
          setStatus(
            error ?? (contact ? "Message sent." : "You’re on the waitlist."),
          );
        });
      }}
    >
      <label htmlFor={emailId} className="grid gap-2 text-sm font-medium">
        Email
        <Input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          maxLength={254}
          disabled={pending}
        />
      </label>
      {contact && (
        <label htmlFor={messageId} className="grid gap-2 text-sm font-medium">
          Message
          <textarea
            className="min-h-20 rounded-md border border-input bg-transparent px-3 py-2 font-normal disabled:opacity-50"
            id={messageId}
            name="message"
            required
            maxLength={5000}
            disabled={pending}
          />
        </label>
      )}
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : contact ? "Send message" : "Join waitlist"}
      </Button>
      <output className="text-sm empty:sr-only">{status}</output>
    </form>
  );
}
