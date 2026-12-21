"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { CheckboxField, FormSuccess, TextAreaField, TextField } from "@/components/site/form";

export function CommentForm() {
  const [sent, setSent] = React.useState(false);
  if (sent) {
    return (
      <FormSuccess title="Thanks for your comment" onReset={() => setSent(false)} resetLabel="Write another comment">
        Your comment is awaiting moderation and will appear once approved.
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
      <TextField id="comment-name" name="name" label="Name" autoComplete="name" required />
      <TextField id="comment-email" name="email" type="email" label="Email" autoComplete="email" required />
      <TextAreaField id="comment-message" name="message" label="Message" required className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <CheckboxField id="comment-remember" name="remember" label="Save my name and email in this browser for the next time I comment." />
      </div>
      <Button type="submit" variant="fintech" size="fintech" className="w-full sm:col-span-2">
        Send your comment <i className="fa-solid fa-arrow-right text-[0.85em]" aria-hidden />
      </Button>
    </form>
  );
}
