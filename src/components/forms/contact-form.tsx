"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { CheckboxField, Field, FormSuccess, SelectField, TextAreaField, TextField, fieldControl } from "@/components/site/form";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const [sent, setSent] = React.useState(false);

  if (sent) {
    return (
      <FormSuccess title="Message sent" onReset={() => setSent(false)} resetLabel="Send another message">
        Thanks for reaching out. Our team will get back to you soon.
      </FormSuccess>
    );
  }

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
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
      <Button type="submit" variant="fintech" size="fintech" className="w-full sm:col-span-2">
        Send a message <i className="fa-solid fa-arrow-right text-[0.85em]" aria-hidden />
      </Button>
    </form>
  );
}
