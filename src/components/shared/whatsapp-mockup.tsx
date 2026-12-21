import { CheckCheck, BadgeCheck, Phone, Video, Zap } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";

export interface ChatMessage {
  sender: "user" | "bot";
  text: string;
  time: string;
}

interface WhatsAppMockupProps {
  businessName?: string;
  status?: string;
  avatarSrc?: string;
  messages: ChatMessage[];
}

export function WhatsAppMockup({
  businessName = "AI GreenTick Store",
  status = "Official Business Account",
  avatarSrc = "/assets/img/avatar/img01.png",
  messages,
}: WhatsAppMockupProps) {
  return (
    <Card className="overflow-hidden rounded-2xl border border-[#e2e8f0] shadow-lg p-0">
      {/* Header */}
      <div className="flex items-center justify-between bg-[#059669] px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 border border-white/25">
            <AvatarImage src={avatarSrc} alt={businessName} />
            <AvatarFallback className="bg-[#047857] text-white text-xs font-bold">
              AG
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-white">
              {businessName}
              <BadgeCheck className="h-4 w-4 text-[#10b981] fill-[#10b981]/20" />
            </div>
            <p className="text-[11px] text-white/80">{status}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-white/80">
          <Video className="h-4 w-4" />
          <Phone className="h-4 w-4" />
        </div>
      </div>

      {/* Chat Canvas */}
      <div className="whatsapp-chat-canvas p-4 space-y-3 min-h-[240px]">
        {messages.map((msg, idx) =>
          msg.sender === "user" ? (
            <div key={idx} className="flex justify-end">
              <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-3.5 py-2.5 text-sm text-[#0f172a] shadow-xs">
                <p className="leading-snug">{msg.text}</p>
                <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#475569]">
                  <span>{msg.time}</span>
                  <CheckCheck className="h-3.5 w-3.5 text-[#53bdeb]" />
                </div>
              </div>
            </div>
          ) : (
            <div key={idx} className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-sm text-[#0f172a] shadow-xs border border-[#e2e8f0]/60">
                <div className="mb-1 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                  <Zap className="h-3 w-3 fill-[#10b981] text-[#047857]" />
                  AI GreenTick Bot
                </div>
                <p className="leading-snug whitespace-pre-line">{msg.text}</p>
                <div className="mt-1 text-right text-[10px] text-[#64748b]">{msg.time}</div>
              </div>
            </div>
          )
        )}
      </div>
    </Card>
  );
}
