"use client";

import * as React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/** Campaign Overview / Retargeting / Schedule switcher from the original Campaigns hero mock, on shadcn Tabs. */
export function CampaignPreviewTabs() {
  const [tab, setTab] = React.useState("overview");

  return (
    <Tabs
      value={tab}
      onValueChange={(v) => setTab(String(v))}
      className="cmp-main block gap-0"
    >
      <div className="cmp-topbar">
        {" "}
        <h3>Smart Campaign Manager</h3>{" "}
        <span className="cmp-badge-live">Meta API Active</span>{" "}
      </div>
      <TabsList
        className="cmp-tabs h-auto w-auto justify-start rounded-none bg-transparent p-0 text-inherit group-data-horizontal/tabs:h-auto"
        aria-label="Campaign views"
      >
        <TabsTrigger
          value="overview"
          className={cn(
            "cmp-tab h-auto flex-none group-data-horizontal/tabs:after:hidden",
            tab === "overview" && "is-active",
          )}
        >
          Campaign Overview
        </TabsTrigger>
        <TabsTrigger
          value="retargeting"
          className={cn(
            "cmp-tab h-auto flex-none group-data-horizontal/tabs:after:hidden",
            tab === "retargeting" && "is-active",
          )}
        >
          Retargeting
        </TabsTrigger>
        <TabsTrigger
          value="schedule"
          className={cn(
            "cmp-tab h-auto flex-none group-data-horizontal/tabs:after:hidden",
            tab === "schedule" && "is-active",
          )}
        >
          Schedule
        </TabsTrigger>
      </TabsList>
      <div className="cmp-kpis">
        <div className="cmp-kpi">
          <span>Sent</span>
          <strong>12,480</strong>
        </div>
        <div className="cmp-kpi">
          <span>Delivered</span>
          <strong>99.2%</strong>{" "}
        </div>
        <div className="cmp-kpi">
          <span>Read Rate</span>
          <strong>84.6%</strong>{" "}
        </div>
        <div className="cmp-kpi">
          <span>Clicked</span>
          <strong>38.4%</strong>{" "}
        </div>{" "}
      </div>
      <div className="cmp-body-grid">
        <div className="cmp-panel">
          <TabsContent
            value="overview"
            className={cn("cmp-tab-pane flex-none text-[length:inherit]", tab === "overview" && "is-active")}
          >
            <div className="cmp-panel-title">
              Active Broadcasts <small>Click Tracking</small>
            </div>
            <div className="cmp-row">
              <div>
                <strong>Festive Offer Broadcast</strong>
                <small>VIP Customers • 4,820 contacts</small>
              </div>{" "}
              <span className="cmp-pill">Completed</span>{" "}
            </div>
            <div className="cmp-row">
              <div>
                <strong>Product Launch Update</strong>
                <small>Opted-in Leads • 3,200 contacts</small>
              </div>{" "}
              <span className="cmp-pill">Active</span>{" "}
            </div>
            <div className="cmp-row">
              <div>
                <strong>Weekend Flash Sale</strong>
                <small>Repeat Buyers • 2,520 contacts</small>
              </div>{" "}
              <span className="cmp-pill cmp-pill--muted">Scheduled</span>{" "}
            </div>{" "}
          </TabsContent>
          <TabsContent
            value="retargeting"
            className={cn("cmp-tab-pane flex-none text-[length:inherit]", tab === "retargeting" && "is-active")}
          >
            <div className="cmp-panel-title">
              Retargeting Audiences <small>Smart Segments</small>{" "}
            </div>
            <div className="cmp-row">
              <div>
                <strong>Read, Not Replied</strong>
                <small>Follow-up template • 1,180 users</small>
              </div>{" "}
              <span className="cmp-pill">Ready</span>{" "}
            </div>
            <div className="cmp-row">
              <div>
                <strong>Cart Abandoners (24h)</strong>
                <small>Discount reminder • 640 users</small>
              </div>{" "}
              <span className="cmp-pill">Active</span>{" "}
            </div>
            <div className="cmp-row">
              <div>
                <strong>Link Clicked</strong>
                <small>High-intent buyers • 920 users</small>
              </div>{" "}
              <span className="cmp-pill">Synced</span>{" "}
            </div>{" "}
          </TabsContent>
          <TabsContent
            value="schedule"
            className={cn("cmp-tab-pane flex-none text-[length:inherit]", tab === "schedule" && "is-active")}
          >
            <div className="cmp-panel-title">
              Campaign Scheduler <small>Queued</small>{" "}
            </div>
            <div className="cmp-row">
              <div>
                <strong>New Arrivals Alert</strong>
                <small>Tomorrow, 10:30 AM IST</small>
              </div>{" "}
              <span className="cmp-pill cmp-pill--muted">Scheduled</span>{" "}
            </div>
            <div className="cmp-row">
              <div>
                <strong>VIP Early Access</strong>
                <small>Friday, 06:00 PM IST</small>
              </div>{" "}
              <span className="cmp-pill cmp-pill--muted">Scheduled</span>{" "}
            </div>
            <div className="cmp-row">
              <div>
                <strong>Monthly Newsletter</strong>
                <small>1st of Month, 09:00 AM IST</small>
              </div>{" "}
              <span className="cmp-pill">Approved</span>{" "}
            </div>{" "}
          </TabsContent>{" "}
        </div>
        <div className="cmp-panel">
          <div className="cmp-panel-title">
            Template Preview <small>Verified</small>{" "}
          </div>
          <div className="cmp-wa-preview">
            <div className="cmp-wa-bubble">
              {" "}
              <strong>
                AI GreenTick Store{" "}
                <i className="fa-solid fa-circle-check" aria-hidden="true"></i>
              </strong>{" "}
              Hi Rahul! Our festive collection is now live. Enjoy 25% off on
              your next order today.{" "}
            </div>
            <div className="cmp-wa-cta">
              <i
                className="fa-solid fa-arrow-up-right-from-square"
                aria-hidden="true"
              ></i>{" "}
              Shop Now
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </Tabs>
  );
}
