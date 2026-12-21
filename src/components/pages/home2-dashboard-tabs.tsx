"use client";

import * as React from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export function Home2DashboardTabs() {
  const [tab, setTab] = React.useState(0);
  // Original: tabs auto-advance every 3s.
  React.useEffect(() => {
    const id = window.setInterval(() => setTab((t) => (t + 1) % 5), 3000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <Tabs
      value={tab}
      onValueChange={(v) => setTab(Number(v))}
      className="fs-dashboard-wrapper xbFadeUpItem block gap-0"
    >
      <TabsList className="fs-dashboard-nav xb-corner-shape ul_li nav nav-pills h-auto w-auto rounded-none text-inherit group-data-horizontal/tabs:h-auto">
        <li className="nav-item" role="presentation">
          {" "}
          <TabsTrigger
            value={0}
            className={cn(
              "nav-link h-auto flex-none whitespace-normal group-data-horizontal/tabs:after:hidden",
              tab === 0 && "active",
            )}
          >
            {" "}
            <img src="/assets/img/icon/das_icon01.svg" alt="" /> Fund controls{" "}
          </TabsTrigger>{" "}
        </li>
        <li className="nav-item" role="presentation">
          {" "}
          <TabsTrigger
            value={1}
            className={cn(
              "nav-link h-auto flex-none whitespace-normal group-data-horizontal/tabs:after:hidden",
              tab === 1 && "active",
            )}
          >
            {" "}
            <img src="/assets/img/icon/das_icon02.svg" alt="" /> Checkout setup{" "}
          </TabsTrigger>{" "}
        </li>
        <li className="nav-item" role="presentation">
          {" "}
          <TabsTrigger
            value={2}
            className={cn(
              "nav-link h-auto flex-none whitespace-normal group-data-horizontal/tabs:after:hidden",
              tab === 2 && "active",
            )}
          >
            {" "}
            <img src="/assets/img/icon/das_icon03.svg" alt="" /> Performance insights{" "}
          </TabsTrigger>{" "}
        </li>
        <li className="nav-item" role="presentation">
          {" "}
          <TabsTrigger
            value={3}
            className={cn(
              "nav-link h-auto flex-none whitespace-normal group-data-horizontal/tabs:after:hidden",
              tab === 3 && "active",
            )}
          >
            {" "}
            <img src="/assets/img/icon/das_icon04.svg" alt="" /> Smart routing{" "}
          </TabsTrigger>{" "}
        </li>
        <li className="nav-item" role="presentation">
          {" "}
          <TabsTrigger
            value={4}
            className={cn(
              "nav-link h-auto flex-none whitespace-normal group-data-horizontal/tabs:after:hidden",
              tab === 4 && "active",
            )}
          >
            {" "}
            <img src="/assets/img/icon/das_icon05.svg" alt="" /> AI assistance{" "}
          </TabsTrigger>{" "}
        </li>{" "}
      </TabsList>
      <div className="tab-content fs-dashboard-img-wrap" id="pills-tabContent">
        <div className={cn("tab-pane fade", tab === 0 && "show active")} role="tabpanel" aria-hidden={tab !== 0}>
          <div>
            <img src="/assets/img/dashboard/img01.jpg" alt="Fund controls in the dashboard" />
          </div>{" "}
        </div>
        <div className={cn("tab-pane fade", tab === 1 && "show active")} role="tabpanel" aria-hidden={tab !== 1}>
          <div>
            <img src="/assets/img/dashboard/img02.jpg" alt="Checkout setup screen in the dashboard" />
          </div>{" "}
        </div>
        <div className={cn("tab-pane fade", tab === 2 && "show active")} role="tabpanel" aria-hidden={tab !== 2}>
          <div>
            <img src="/assets/img/dashboard/img03.jpg" alt="Performance insights in the dashboard" />
          </div>{" "}
        </div>
        <div className={cn("tab-pane fade", tab === 3 && "show active")} role="tabpanel" aria-hidden={tab !== 3}>
          <div>
            <img src="/assets/img/dashboard/img04.jpg" alt="Smart routing screen in the dashboard" />
          </div>{" "}
        </div>
        <div className={cn("tab-pane fade", tab === 4 && "show active")} role="tabpanel" aria-hidden={tab !== 4}>
          <div>
            <img src="/assets/img/dashboard/img05.jpg" alt="AI assistance screen in the dashboard" />
          </div>{" "}
        </div>{" "}
      </div>
      <div className="xb-section-shape dashboard-shape">
        <div className="shape shape--1">
          <img src="/assets/img/shape/das_shape03.png" alt="" />
        </div>
        <div className="shape shape--2">
          <img src="/assets/img/shape/das_shape04.png" alt="" />
        </div>
        <div className="shape shape--3">
          <img src="/assets/img/shape/das_shape01.png" alt="" />
        </div>
        <div className="shape shape--4">
          <img src="/assets/img/shape/das_shape02.png" alt="" />
        </div>
        <div className="shape shape--5">
          <img src="/assets/img/shape/circle-blur.png" alt="" />
        </div>{" "}
      </div>{" "}
    </Tabs>
  );
}
