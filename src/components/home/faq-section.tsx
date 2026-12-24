"use client";

import * as React from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { JsonLd, nodeText } from "@/components/analytics/json-ld";
import { faqPage } from "@/lib/cms/jsonld";
import "./faq-section.css";

const faqs = [
  {
    q: "What is AI GreenTick?",
    a: (
      <>
        AI GreenTick is a WhatsApp Business API and customer communication platform that helps businesses manage
        campaigns, customer conversations, chatbots and messaging workflows from one place.
      </>
    ),
  },
  {
    q: "What is the WhatsApp Business API?",
    a: (
      <>
        The WhatsApp Business API, also known as the WhatsApp Business Platform, enables businesses to manage customer
        communication at scale through software, team inboxes, approved messaging templates and automation.
      </>
    ),
  },
  {
    q: "How is the WhatsApp Business API different from the WhatsApp Business App?",
    a: (
      <>
        The WhatsApp Business App is designed primarily for smaller businesses managing conversations directly through
        the app. The API enables businesses to connect WhatsApp with software platforms for team-based communication,
        campaigns and automation.
      </>
    ),
  },
  {
    q: "Can I use my existing WhatsApp number?",
    a: (
      <>
        An eligible existing number may be connected or migrated to the WhatsApp Business API. Our team can help you
        understand the eligibility requirements and migration process.
      </>
    ),
  },
  {
    q: "Does AI GreenTick help with WhatsApp API setup?",
    a: (
      <>
        <span>Yes.</span> You can complete the setup yourself or get assistance from our team with account creation,
        number verification and onboarding. There is no separate setup assistance fee.
      </>
    ),
  },
  {
    q: "Can I send WhatsApp campaigns and broadcasts?",
    a: (
      <>
        AI GreenTick provides campaign and broadcast capabilities for business communication. Businesses must follow
        WhatsApp&apos;s messaging policies, obtain the required customer consent and use approved templates where
        applicable.
      </>
    ),
  },
  {
    q: "Can I build WhatsApp chatbots without coding?",
    a: (
      <>
        <span>Yes.</span> AI GreenTick&apos;s visual chatbot builder supports drag-and-drop blocks, interactive
        messages, conditional branching and AI-generated responses.
      </>
    ),
  },
  {
    q: "Can a chatbot conversation be transferred to a human agent?",
    a: (
      <>
        <span>Yes.</span> When a customer requests human assistance or a conversation requires personal attention, the
        chatbot can hand over the conversation to a human agent through the Shared Team Inbox.
      </>
    ),
  },
  {
    q: "Do I need technical knowledge to use AI GreenTick?",
    a: (
      <>
        The chatbot builder and communication workflows are designed to be managed through a visual interface. Our team
        can also assist with WhatsApp API onboarding.
      </>
    ),
  },
  {
    q: "How much does AI GreenTick cost?",
    a: (
      <>
        AI GreenTick offers subscription plans and its own messaging pricing. Visit the{" "}
        <Link href="/pricing">pricing page</Link> for the latest subscription details and applicable messaging rates.
      </>
    ),
  },
];

export type FaqEntry = { q: string; a: React.ReactNode };

/** Optional title and side pictures: only the Home page (CMS section "home.faq") sets them. */
export function FaqSection({
  items,
  title = "Frequently Asked Questions About AI GreenTick.",
  image = "/assets/img/pricing/img01.png",
  chatImage = "/assets/img/pricing/faq-chat.png",
}: { items?: FaqEntry[]; title?: string; image?: string; chatImage?: string } = {}) {
  const custom = !!items;
  const list = items ?? faqs;
  const [open, setOpen] = React.useState<number[]>([0]);

  return (
    <section className="faq gt-faq pt-130" id="faq">
      <JsonLd data={faqPage(list.map((f) => ({ q: f.q, a: nodeText(f.a).replace(/\s+/g, " ").trim() })))} />
      <div className="container mxw-1330">
        <div className="fs-faq-wrapper pos-rel plr-20">
          <div className="row mt-none-50">
            <div className="col-lg-5 mt-50">
              <div className="xb-faq-left">
                <div className="sec-title">
                  <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                    {title}
                  </h2>
                </div>
                <div className="fs-faq-image">
                  <img src={image} alt="image shape" />
                  <div className="img">
                    {/* Floating AI GreenTick chat card (scripts/faq-chat.html) on the original rock image. */}
                    <img
                      className="updown-2"
                      src={chatImage}
                      alt="AI GreenTick WhatsApp chat answering a question"
                      width={400}
                      height={225}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-7 mt-50">
              <div className="xb-faq xb-desk-faq fs-faq">
                {/* Single-open accordion, first item open — same as the original jQuery accordion. */}
                <Accordion
                  value={open}
                  onValueChange={(v) => setOpen((v as number[]).slice(-1))}
                  className="accordion_box clearfix list-unstyled"
                >
                  {list.map((f, i) => {
                    const isOpen = open.includes(i);
                    return (
                      <AccordionItem
                        key={f.q}
                        value={i}
                        className={cn("accordion block", isOpen && "active-block")}
                      >
                        <AccordionTrigger
                          className={cn(
                            "acc-btn w-full items-center rounded-none border-0 hover:no-underline focus-visible:ring-0 **:data-[slot=accordion-trigger-icon]:hidden",
                            isOpen && "active"
                          )}
                        >
                          {f.q}
                          <span className="arrow" aria-hidden="true">
                            {isOpen ? <Minus /> : <Plus />}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="content h-(--accordion-panel-height) pb-0">
                          {custom && typeof f.a !== "string" ? f.a : <p>{f.a}</p>}
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
