import { ChevronLeft, CircleAlert, TriangleAlert } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LinkButton } from "./cta-buttons";
import { WhatsAppIcon } from "./icons";

function ChartBox({
  variant,
  count,
  responseTime,
  openRate,
  children,
}: {
  variant: "problem" | "solution";
  count: string;
  responseTime: string;
  openRate: string;
  children: React.ReactNode;
}) {
  const isSolution = variant === "solution";
  const shapes = isSolution
    ? ["solution_shape05", "solution_shape06", "solution_shape07", "solution_shape08", "circle-blur03", "circle-blur03"]
    : ["solution_shape01", "solution_shape02", "solution_shape03", "solution_shape04", "circle-blur02", "circle-blur02"];

  return (
    <div className={isSolution ? "fs-solution-chart_box fa-chart-two" : "fs-solution-chart_box"}>
      <div className="xb-item--holder">
        <div className="xb-item--chart_img">
          <img src={`/assets/img/shape/${isSolution ? "chart-circle02" : "chart-circle"}.png`} alt="" />
        </div>
        <p className="xb-item--content">Messages Delivered</p>
        <h2 className="xb-item--number xb-odm">
          <span className="suffix">$</span>
          <span className="xbo" data-count={count}>
            00
          </span>
        </h2>
        <ul className="xb-item--meta ul_li">
          <li>
            Average response time:{" "}
            <span>
              {" "}
              <ChevronLeft className="gt-fa" strokeWidth={3} />
              {responseTime}{" "}
            </span>{" "}
          </li>
          <li>
            Open rate: <span>{openRate}</span>
          </li>
        </ul>
      </div>
      <div className="fs-tag-list">{children}</div>
      <div className="xb-item--shape">
        {shapes.map((s, i) => (
          <div key={i} className={`shape shape--${i + 1}`}>
            <img src={`/assets/img/shape/${s}.png`} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}

const Circle = () => <CircleAlert className="gt-fa" strokeWidth={2.5} />;
const Triangle = () => <TriangleAlert className="gt-fa" strokeWidth={2.5} />;

export function SolutionSection() {
  return (
    <section className="solution" id="solution">
      <div className="container mxw-1330">
        <div className="fs-solution-wrapper plr-20">
          <div className="sec-title text-center mb-65">
            <h2 className="title wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
              Your Problem Our Solutions
            </h2>
          </div>
          <div className="row mt-none-30">
            <div className="col-lg-6 mt-30">
              <div className="fs-solution-item wow fadeInUp" data-wow-delay="0ms" data-wow-duration="600ms">
                <h2 className="xb-title">The Problems</h2>
                <p className="xb-content">
                  Managing multiple providers leads to errors, delays, and hidden costs that make operations slower
                  and harder to control.
                </p>
                <ChartBox variant="problem" count="12,450" responseTime="3m" openRate="49.9%">
                  <div className="xb-item--warning_img">
                    <img src="/assets/img/shape/warning.png" alt="" />
                  </div>
                  <div className="xb-item--list_box">
                    <ul className="xb-item--list ul_li_between">
                      <li><span><Circle /></span>Limited Control</li>
                      <li><span><Triangle /></span>Hidden Costs</li>
                    </ul>
                    <ul className="xb-item--list ul_li_between justify-content-center">
                      <li><span><Triangle /></span>Slow Integrations</li>
                    </ul>
                    <ul className="xb-item--list ul_li_between">
                      <li><span><Circle /></span>Fragmented Providers</li>
                      <li><span><Circle /></span>No Standard System</li>
                    </ul>
                  </div>
                </ChartBox>
              </div>
            </div>
            <div className="col-lg-6 mt-30">
              <div className="fs-solution-item wow fadeInUp" data-wow-delay="150ms" data-wow-duration="600ms">
                <h2 className="xb-title">The Solutions</h2>
                <p className="xb-content">
                  AI GreenTick gives you one platform to manage providers, keep costs under control, and run
                  workflows smoothly all in one place.
                </p>
                <ChartBox variant="solution" count="12,550" responseTime="3s" openRate="99.9%">
                  <div className="xb-item--list_box ul_li">
                    <ul className="xb-item--list ul_li">
                      <li><span><img src="/assets/img/icon/sol-icon01.svg" alt="" /></span>All-in-One Platform</li>
                      <li><span><img src="/assets/img/icon/sol-icon02.svg" alt="" /></span>Cost Transparency</li>
                      <li><span><img src="/assets/img/icon/sol-icon03.svg" alt="" /></span>Fast Integrations</li>
                      <li><span><img src="/assets/img/icon/sol-icon04.svg" alt="" /></span>Simplified System</li>
                    </ul>
                    <ul className="xb-item--list ul_li">
                      <li><span><img src="/assets/img/icon/sol-icon05.svg" alt="" /></span>Full Control Dashboard</li>
                      <li className="logo-img"><img src="/assets/img/solution/logo.png" alt="" /></li>
                    </ul>
                  </div>
                </ChartBox>
              </div>
            </div>
          </div>
          <div className="row mt-40">
            <div className="col-12">
              <Card className="gt-featured-solution p-4 rounded-4 ul_li_between flex-wrap">
                <div className="d-flex align-items-center gap-3">
                  <div className="gt-featured-solution__icon">
                    <WhatsAppIcon />
                  </div>
                  <div>
                    <span className="d-block text-uppercase fw-bold gt-featured-solution__eyebrow">Featured Solution</span>
                    <h3 className="gt-featured-solution__title">WhatsApp Sales &amp; Customer Communication (AI GreenTick)</h3>
                    <p className="gt-featured-solution__text">
                      Broadcasts, automated order notifications, shared team inbox, and chatbot workflows.
                    </p>
                  </div>
                </div>
                <div>
                  <LinkButton href="/ecommerce">View WhatsApp Solution</LinkButton>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
