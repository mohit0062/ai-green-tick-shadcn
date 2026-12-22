import { Contact, Layers, MessageCircleQuestion, Megaphone, type LucideIcon } from "lucide-react";

/* Section 04 — The challenge. Keeps id="solution" so /#solution still lands. */
const challenges: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Layers,
    title: "One Number. Too Many Conversations.",
    text: "When multiple employees handle chats across different devices, conversations become difficult to manage and follow up.",
  },
  {
    icon: Megaphone,
    title: "Campaigns Without Conversation Management.",
    text: "Sending a promotional message is only the beginning. Businesses also need a way to manage the responses and enquiries that follow.",
  },
  {
    icon: MessageCircleQuestion,
    title: "The Same Questions, Every Day.",
    text: "Your team spends valuable time answering repetitive questions about prices, products, services and availability.",
  },
  {
    icon: Contact,
    title: "Customer Information Everywhere.",
    text: "When contacts, conversations and customer details are disconnected, it becomes harder to understand and serve each customer.",
  },
];

export function SolutionSection() {
  return (
    <section className="solution" id="solution">
      <div className="container mxw-1330">
        <div className="fs-solution-wrapper plr-20">
          <div className="sec-title text-center gt-eco-head">
            <img className="gt-chal-img" src="/assets/img/shape/warning.png" alt="" />
            <p className="gt-eco-eyebrow">The challenge</p>
            <h2 className="title">Your Customers Are on WhatsApp. Is Your Business Ready for Every Conversation?</h2>
            <p className="gt-eco-lead">
              Customers use WhatsApp to discover products, ask questions, compare options and make purchase decisions.
              But managing all those conversations manually can quickly become difficult as your business grows.
            </p>
          </div>
          <div className="gt-chal-grid">
            {challenges.map(({ icon: Icon, title, text }) => (
              <div className="gt-chal-card" key={title}>
                <span className="gt-chal-icon">
                  <Icon aria-hidden="true" strokeWidth={2} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <p className="gt-chal-strip">
            AI GreenTick brings campaigns, conversations, chatbots and customer management together in one WhatsApp
            Business platform.
          </p>
        </div>
      </div>
    </section>
  );
}
