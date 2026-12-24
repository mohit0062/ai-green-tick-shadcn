"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { CheckboxField, FormSuccess, SelectField, TextAreaField, TextField } from "@/components/site/form";
import { FormError, Honeypot, useFormSubmit } from "./form-guard";

export function ContactForm() {
  const [sent, setSent] = React.useState(false);
  const hp = React.useRef<HTMLInputElement>(null);
  const { send, busy, error, refresh } = useFormSubmit("contact");

  if (sent) {
    return (
      <FormSuccess
        title="Message received"
        onReset={() => {
          setSent(false);
          refresh();
        }}
        resetLabel="Send another message"
      >
        We have received your message.
      </FormSuccess>
    );
  }

  return (
    <form
      className="relative grid gap-5 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        const fd = new FormData(e.currentTarget);
        const text = (k: string) => String(fd.get(k) ?? "");
        const r = await send(
          {
            name: text("name"),
            email: text("email"),
            phone: text("phone"),
            country: text("country"),
            message: text("message"),
            subscribe: fd.has("subscribe") && fd.get("subscribe") !== "off",
          },
          hp.current?.value ?? "",
        );
        if (r.ok) setSent(true);
      }}
    >
      <TextField id="contact-name" name="name" label="Name" autoComplete="name" required />
      <TextField id="contact-email" name="email" type="email" label="Email" autoComplete="email" required />
      <TextField id="contact-phone" name="phone" type="tel" label="Contact number" autoComplete="tel" required />
      <SelectField id="contact-country" name="country" label="Country" placeholder="Please select country" options={["India", "USA", "UK", "Japan"]} className="sm:col-span-2" />
      <TextAreaField id="contact-message" name="message" label="Message" placeholder="Your message…" required className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <CheckboxField id="contact-subscribe" name="subscribe" label="Subscribe to stay ahead with AI GreenTick" />
      </div>
      <Honeypot inputRef={hp} />
      <FormError message={error} />
      <Button type="submit" variant="fintech" size="fintech" className="w-full sm:col-span-2" disabled={busy}>
        {busy ? "Sending…" : "Send a message"} <i className="fa-solid fa-arrow-right text-[0.85em]" aria-hidden />
      </Button>
    </form>
  );
}
