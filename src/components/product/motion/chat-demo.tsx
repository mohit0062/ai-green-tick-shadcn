"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useInView, useStepper } from "./hooks";
import "./motion.css";

export type ChatMsg = {
  /** "bot" = business / chatbot (left, white) · "user" = customer (right, green) */
  from: "bot" | "user";
  text: React.ReactNode;
  tag?: string;
  buttons?: string[];
};

/** A WhatsApp conversation that plays itself out (typing dots before each business reply), then loops. */
export function ChatDemo({
  name,
  status = "online",
  avatarIcon = "fa-solid fa-robot",
  messages,
  className,
  height = 430,
}: {
  name: string;
  status?: string;
  avatarIcon?: string;
  messages: ChatMsg[];
  className?: string;
  height?: number;
}) {
  // timeline: each bot message is preceded by a "typing" frame
  const frames = React.useMemo(() => {
    const f: { upto: number; typing: boolean }[] = [];
    messages.forEach((m, i) => {
      if (m.from === "bot") f.push({ upto: i - 1, typing: true });
      f.push({ upto: i, typing: false });
    });
    return f;
  }, [messages]);
  const { ref, inView } = useInView<HTMLDivElement>(0.35);
  const step = useStepper(frames.length - 1, inView, 1150, 3200);
  const frame = frames[Math.min(step, frames.length - 1)];

  return (
    <div ref={ref} className={cn("relative w-full max-w-[360px] rounded-[40px] bg-ink p-3 shadow-[0_50px_90px_-30px_rgb(5_150_105/0.6)]", className)}>
      <div className="overflow-hidden rounded-[30px] bg-[#efeae2]">
        <div className="flex items-center gap-3 bg-brand px-4 py-3 text-white">
          <span className="flex size-9 items-center justify-center rounded-full bg-action text-brand">
            <i className={avatarIcon} aria-hidden />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="flex items-center gap-1.5 text-sm font-bold">
              {name}
              <i className="fa-solid fa-circle-check text-[11px] text-action" aria-hidden />
            </span>
            <span className="text-[11px] text-white/70">{frame.typing ? "typing…" : status}</span>
          </div>
        </div>
        <div
          className="flex flex-col justify-end gap-2.5 overflow-hidden bg-[radial-gradient(rgb(0_0_0/0.035)_1px,transparent_1px)] bg-[size:16px_16px] p-4 text-[13.5px] text-[#111b21]"
          style={{ height }}
          aria-live="off"
        >
          {messages.slice(0, frame.upto + 1).map((m, i) => (
            <Bubble key={i} m={m} />
          ))}
          {frame.typing && (
            <div className="gtm-pop gtm-typing flex w-fit items-center gap-1 self-start rounded-xl rounded-tl-none bg-white px-3.5 py-3 shadow-sm">
              <span />
              <span />
              <span />
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 bg-[#f0f2f5] px-3 py-2.5">
          <span className="flex-1 rounded-full bg-white px-4 py-2 text-[12px] text-[#8696a0]">Message</span>
          <span className="flex size-8 items-center justify-center rounded-full bg-[#00a884] text-[12px] text-white">
            <i className="fa-solid fa-paper-plane" aria-hidden />
          </span>
        </div>
      </div>
    </div>
  );
}

function Bubble({ m }: { m: ChatMsg }) {
  if (m.from === "user")
    return (
      <div className="gtm-pop max-w-[85%] self-end rounded-xl rounded-tr-none bg-[#d9fdd3] px-3 py-2 shadow-sm">
        {m.text}
        <span className="ml-2 text-[10px] text-[#667781]">
          <i className="fa-solid fa-check-double text-[#53bdeb]" aria-hidden />
        </span>
      </div>
    );
  return (
    <div className="gtm-pop flex max-w-[88%] flex-col gap-1.5 self-start">
      <div className="rounded-xl rounded-tl-none bg-white px-3 py-2 shadow-sm">
        {m.tag && (
          <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-[#f1edff] px-2 py-0.5 text-[10px] font-bold text-[#7c3aed]">
            <i className="fa-solid fa-sparkles" aria-hidden /> {m.tag}
          </span>
        )}
        <p className="!m-0">{m.text}</p>
      </div>
      {m.buttons?.map((b) => (
        <span key={b} className="rounded-lg bg-white px-3 py-2 text-center font-semibold text-teal shadow-sm">
          <i className="fa-solid fa-reply mr-1.5 text-[11px]" aria-hidden />
          {b}
        </span>
      ))}
    </div>
  );
}
