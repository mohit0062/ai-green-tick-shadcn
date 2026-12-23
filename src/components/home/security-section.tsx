import { Marquee } from "./marquee";
import { getSection } from "@/lib/cms/get-section";
import { HOME_SECURITY_DEFAULTS } from "@/cms/sections/home-security";

const logos = ["logo01", "logo02", "logo03", "logo04", "logo05", "logo01", "logo02", "logo03", "logo04", "logo05"];
const floatingShapes = [
  { src: "/assets/img/shape/sec_img01.png", anim: "updown-2" },
  { src: "/assets/img/shape/sec_img02.png", anim: "updown-2" },
  { src: "/assets/img/shape/sec_img03.png", anim: "updown-2" },
  { src: "/assets/img/shape/sec_img04.png", anim: "updown-2" },
  { src: "/assets/img/security/icon-chart-3d.png", anim: "updown-2", w: 88, h: 69 },
  { src: "/assets/img/security/icon-whatsapp-3d.png", anim: "updown", w: 79, h: 80 },
];

export async function SecuritySection() {
  const c = await getSection("home.security", HOME_SECURITY_DEFAULTS);
  return (
    <section className="security z-1 pt-120 pt-xs-125 pos-rel">
      <div className="container mxw-1330">
        <div className="fs-security-wrap o-hidden">
          <div className="xb-item--top text-center">
            <h2 className="xb-item--title">{c.title}</h2>
            <div className="xb-item--counter_box pos-rel">
              <h2 className="xb-item--number">{c.number}</h2>
              <span className="xb-item--text ul_li wow zoomIn" data-wow-delay="0ms" data-wow-duration="600ms">
                <img src="/assets/img/icon/profile.svg" alt="" />
                {c.tag}
              </span>
            </div>
            <div className="xb-item--earth">
              <video
                className="responsive-video"
                src="/assets/img/security/earth.mp4"
                loop
                muted
                playsInline
                autoPlay
                poster="/assets/img/security/earth.png"
              />
              <div className="cloud-shape">
                <img src="/assets/img/security/cloud.png" alt="" />
              </div>
            </div>
            <div
              className="fs-security-brand bg_img"
              style={{ backgroundImage: "url(/assets/img/security/bg-shape.png)" }}
            >
              <Marquee className="xb-item--list_wrap marquee-left">
                <ul className="xb-item--list ul_li">
                  {logos.map((l, i) => (
                    <li key={i}>
                      <img src={`/assets/img/security/${l}.png`} alt="" />
                    </li>
                  ))}
                </ul>
              </Marquee>
              <div className="xb-item--logo">
                <img src="/assets/img/security/logo06.png" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="xb-section-shape xb-security-shape">
          {floatingShapes.map((s, i) => (
            <div key={i} className={`shape shape--${i + 1}`}>
              <img className={s.anim} src={s.src} alt="" width={s.w} height={s.h} />
            </div>
          ))}
        </div>
        <div className="xb-dot-box">
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}
