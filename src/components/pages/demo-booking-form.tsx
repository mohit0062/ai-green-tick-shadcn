"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { LegacyInput } from "@/components/legacy/legacy-ui";
import { cn } from "@/lib/utils";
import { NiceSelect } from "@/components/legacy/nice-select";
import { FormError, Honeypot, useFormSubmit } from "@/components/forms/form-guard";

/** Demo booking form: validate in the browser, post to /api/forms/demo, and show the success panel only when the server says it received it. */
export function DemoBookingForm() {
  const formRef = React.useRef<HTMLFormElement>(null);
  const hp = React.useRef<HTMLInputElement>(null);
  const [submitted, setSubmitted] = React.useState(false);
  const { send, busy, error, refresh } = useFormSubmit("demo");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (busy) return;
    const fd = new FormData(form);
    const text = (k: string) => String(fd.get(k) ?? "");
    const r = await send(
      {
        fullName: text("fullName"),
        workEmail: text("workEmail"),
        phone: text("phone"),
        company: text("company"),
        website: text("website"),
        industry: text("industry"),
        goals: fd.getAll("goals").map(String),
        apiStatus: text("apiStatus"),
      },
      hp.current?.value ?? "",
    );
    if (r.ok) setSubmitted(true);
  };

  const onReset = () => {
    formRef.current?.reset();
    setSubmitted(false);
    refresh();
  };

  return (
    <>
      <form
        id="demoBookingForm"
        noValidate
        ref={formRef}
        onSubmit={onSubmit}
        style={submitted ? { display: "none" } : undefined}
      >
        <div className="demo-form-grid">
          <div className="demo-field">
            {" "}
            <label htmlFor="demo-full-name">
              Full Name <span className="req">*</span>
            </label>{" "}
            <LegacyInput
              id="demo-full-name"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              required
            />{" "}
          </div>
          <div className="demo-field">
            {" "}
            <label htmlFor="demo-work-email">
              Email <span className="req">*</span>
            </label>{" "}
            <LegacyInput
              id="demo-work-email"
              name="workEmail"
              type="email"
              placeholder="you@example.com"
              required
            />{" "}
          </div>
          <div className="demo-field">
            {" "}
            <label htmlFor="demo-phone">
              Phone Number (with country code) <span className="req">*</span>
            </label>{" "}
            <LegacyInput id="demo-phone" name="phone" type="tel" placeholder="+91 98765 43210" required />{" "}
          </div>
          <div className="demo-field">
            {" "}
            <label htmlFor="demo-company">
              Company / Business Name <span className="req">*</span>
            </label>{" "}
            <LegacyInput id="demo-company" name="company" type="text" placeholder="Your company name" required />{" "}
          </div>
          <div className="demo-field">
            {" "}
            <label htmlFor="demo-website">Website URL (optional)</label>{" "}
            <LegacyInput id="demo-website" name="website" type="url" placeholder="https://yourcompany.com" />{" "}
          </div>
          <div className="demo-field">
            {" "}
            <label htmlFor="demo-industry">
              Industry <span className="req">*</span>
            </label>{" "}
            <NiceSelect
              id="demo-industry"
              name="industry"
              required
              defaultValue=""
              options={[
                { value: "", label: "Select your industry", disabled: true },
                { value: "E-commerce & Retail", label: "E-commerce & Retail" },
                { value: "Education & EdTech", label: "Education & EdTech" },
                { value: "Healthcare", label: "Healthcare" },
                { value: "Restaurants & Hospitality", label: "Restaurants & Hospitality" },
                { value: "Marketing Agency", label: "Marketing Agency" },
                { value: "Real Estate", label: "Real Estate" },
                { value: "Travel & Hospitality", label: "Travel & Hospitality" },
                { value: "Professional Services", label: "Professional Services" },
                { value: "Other", label: "Other" },
              ]}
            />{" "}
          </div>
          <div className="demo-field demo-field--full">
            {" "}
            <span className="demo-field-label">What are you looking to achieve with WhatsApp?</span>
            <div className="demo-choice-grid">
              {" "}
              <label className="demo-choice-item">
                {" "}
                <input type="checkbox" name="goals" defaultValue="WhatsApp Business API setup" />{" "}
                <span>WhatsApp Business API setup</span>{" "}
              </label>{" "}
              <label className="demo-choice-item">
                {" "}
                <input type="checkbox" name="goals" defaultValue="Marketing campaigns & broadcasts" />{" "}
                <span>Marketing campaigns &amp; broadcasts</span>{" "}
              </label>{" "}
              <label className="demo-choice-item">
                {" "}
                <input type="checkbox" name="goals" defaultValue="Chatbot & workflow automation" />{" "}
                <span>Chatbot &amp; workflow automation</span>{" "}
              </label>{" "}
              <label className="demo-choice-item">
                {" "}
                <input type="checkbox" name="goals" defaultValue="Shared team inbox" />{" "}
                <span>Shared team inbox</span>{" "}
              </label>{" "}
              <label className="demo-choice-item">
                {" "}
                <input type="checkbox" name="goals" defaultValue="AI-powered customer communication" />{" "}
                <span>AI-powered customer communication</span>{" "}
              </label>{" "}
              <label className="demo-choice-item">
                {" "}
                <input type="checkbox" name="goals" defaultValue="Complete WhatsApp communication platform" />{" "}
                <span>Complete WhatsApp communication platform</span>{" "}
              </label>{" "}
            </div>{" "}
          </div>
          <div className="demo-field demo-field--full">
            {" "}
            <span className="demo-field-label">
              Are you currently using WhatsApp Business API? <span className="req">*</span>
            </span>
            <div className="demo-choice-grid">
              {" "}
              <label className="demo-choice-item">
                {" "}
                <input type="radio" name="apiStatus" defaultValue="Yes, with another provider" required />{" "}
                <span>Yes, with another provider</span>{" "}
              </label>{" "}
              <label className="demo-choice-item">
                {" "}
                <input type="radio" name="apiStatus" defaultValue="Yes, through our own setup" required />{" "}
                <span>Yes, through our own setup</span>{" "}
              </label>{" "}
              <label className="demo-choice-item">
                {" "}
                <input type="radio" name="apiStatus" defaultValue="Using WhatsApp Business App" required />{" "}
                <span>Using WhatsApp Business App</span>{" "}
              </label>{" "}
              <label className="demo-choice-item">
                {" "}
                <input type="radio" name="apiStatus" defaultValue="Not yet" required /> <span>Not yet</span>{" "}
              </label>{" "}
            </div>{" "}
          </div>{" "}
        </div>
        <Honeypot inputRef={hp} />
        <FormError message={error} />
        <div className="demo-submit-wrap">
          {" "}
          <Button
            variant="fintech"
            size="fintech"
            type="submit"
            disabled={busy}
            className="shrink gap-0 thm-btn fintech-btn demo-submit-btn"
          >
            Book My Demo
          </Button>{" "}
          <p className="demo-form-note">Our team will contact you to coordinate a suitable demo time.</p>{" "}
        </div>{" "}
      </form>
      <div
        id="demoFormSuccess"
        className={cn("demo-form-success", submitted && "is-visible")}
        role="status"
        aria-live="polite"
      >
        <div className="demo-form-success-icon">
          <i className="fa-solid fa-check" aria-hidden="true"></i>
        </div>{" "}
        <h3>Demo Request Received</h3>{" "}
        <p>We have received your request.</p>{" "}
        <Button
          variant="fintechOutline"
          size="fintech"
          type="button"
          id="demoFormReset"
          onClick={onReset}
          className="shrink gap-0 thm-btn fintech-btn fintech-btn--white"
        >
          Submit Another Request
        </Button>{" "}
      </div>
    </>
  );
}
