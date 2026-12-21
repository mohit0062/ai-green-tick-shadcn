import "./legacy-overrides.css";
import { HomeEffects } from "@/components/home/home-effects";

/**
 * The original sastik-frontend page wrapper (by default the 1460px bordered frame
 * with the side line-pattern) plus the scroll effects. `scope` is the class the page's
 * generated *.legacy.css is scoped to.
 */
export function LegacyShell({
  scope,
  frame = true,
  children,
}: {
  scope: string;
  /** `false` for the original "inner-page" layout, which has no bordered 1460px frame. */
  frame?: boolean;
  children: React.ReactNode;
}) {
  if (!frame) {
    return (
      <div className={`gt-legacy ${scope}`}>
        <div className="body_wrap">{children}</div>
        <HomeEffects root={`.${scope}`} />
      </div>
    );
  }
  return (
    <div className={`gt-legacy ${scope}`}>
      <div className="body_wrap">
        <div className="body-container m-auto mxw-1460">
          <div className="xb-line-pattern">
            <img src="/assets/img/shape/line-pattern.png" alt="" />
            <img src="/assets/img/shape/line-pattern.png" alt="" />
          </div>
          <div className="body-inner" style={{ backgroundColor: "#fff" }}>
            {children}
          </div>
        </div>
      </div>
      <HomeEffects root={`.${scope}`} />
    </div>
  );
}
