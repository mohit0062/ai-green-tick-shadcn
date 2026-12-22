"use client";

import * as React from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "campaigns", label: "Campaign management", icon: "das_icon01.svg", img: "greentick-01.webp" },
  { id: "inbox", label: "Shared conversations", icon: "das_icon04.svg", img: "greentick-04.webp" },
  { id: "chatbot", label: "Chatbot flow builder", icon: "das_icon05.svg", img: "chatbot-triggers.webp" },
  { id: "contacts", label: "Customer contacts", icon: "das_icon02.svg", img: "inbox-overview.webp" },
];

const AUTO_ROTATE_MS = 3000;

export function DashboardSection() {
  const [active, setActive] = React.useState(tabs[0].id);

  // Original: tabs auto-advance every 3s.
  React.useEffect(() => {
    const id = window.setInterval(() => {
      setActive((current) => {
        const i = tabs.findIndex((t) => t.id === current);
        return tabs[(i + 1) % tabs.length].id;
      });
    }, AUTO_ROTATE_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="dashboard">
      <div className="container mxw-1330">
        <Tabs
          value={active}
          onValueChange={(v) => setActive(String(v))}
          className="fs-dashboard-wrapper xbFadeUpItem block gap-0"
          data-animation-delay="300ms"
        >
          <TabsList className="fs-dashboard-nav xb-corner-shape ul_li nav nav-pills h-auto w-auto rounded-none text-inherit group-data-horizontal/tabs:h-auto">
            {tabs.map((t) => (
              <TabsTrigger
                key={t.id}
                value={t.id}
                className={cn(
                  "nav-link h-auto flex-none whitespace-normal group-data-horizontal/tabs:after:hidden",
                  active === t.id && "active"
                )}
              >
                <img src={`/assets/img/icon/${t.icon}`} alt="" /> {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="tab-content fs-dashboard-img-wrap">
            {tabs.map((t) => (
              <div
                key={t.id}
                className={cn("tab-pane fade", active === t.id && "show active")}
                role="tabpanel"
                aria-hidden={active !== t.id}
              >
                <div>
                  <img src={`/assets/img/dashboard/${t.img}`} alt={`AI GreenTick dashboard: ${t.label}`} width={1702} height={866} style={{ width: "100%", height: "auto", display: "block" }} />
                </div>
              </div>
            ))}
          </div>
          <div className="xb-section-shape dashboard-shape">
            <div className="shape shape--1"><img src="/assets/img/shape/das_shape03.png" alt="" /></div>
            <div className="shape shape--2"><img src="/assets/img/shape/das_shape04.png" alt="" /></div>
            <div className="shape shape--3"><img src="/assets/img/shape/das_shape01.png" alt="" /></div>
            <div className="shape shape--4"><img src="/assets/img/shape/das_shape02.png" alt="" /></div>
            <div className="shape shape--5"><img src="/assets/img/shape/circle-blur.png" alt="" /></div>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
