// Generated from sastik-frontend/team.html — markup ported to JSX with shadcn components.
// Text, photos and emails come from the CMS sections team.hero, team.members and team.contact.
import type { TeamContact } from "@/cms/sections/team-contact";
import type { TeamHero } from "@/cms/sections/team-hero";
import type { TeamMembers } from "@/cms/sections/team-members";

export function TeamContent({ hero, members, contact }: { hero: TeamHero; members: TeamMembers; contact: TeamContact }) {
  return (
    <div>
      <section className="breadcrumb pos-rel z-1 pb-65">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="breadcrumb--wrap text-center">
                {" "}
                <h2 className="breadcrumb--title xbFadeUpItem" data-animation-delay="0ms">
                  {hero.title}
                </h2>{" "}
                <p className="breadcrumb--content xbFadeUpItem" data-animation-delay="100ms">
                  {hero.description}
                </p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>
        <div className="breadcrumb-shape">
          <div className="shape shape--1">
            <img src="/assets/img/shape/leftUp-shape01.png" alt="" />
          </div>
          <div className="shape shape--2">
            <img src="/assets/img/shape/rightUp-shape03.png" alt="" />
          </div>
          <div className="shape shape--3"></div>{" "}
        </div>{" "}
      </section>
      <section className="team-section">
        <div className="container">
          <div className="xb-team-wrap">
            <div className="row mt-none-30">
              {members.members.map((m, i) => (
                <div key={i} className="col-xl-3 col-lg-4 col-md-6 col-sm-6 mt-30">
                  <div className="xb-team-item xbFadeUpItem" data-animation-delay={`${(i % 4) * 100}ms`}>
                    <div className="xb-item--img">
                      {" "}
                      <img src={m.image} alt={members.alt} />{" "}
                    </div>
                    <div className="xb-item--holder">
                      {" "}
                      <h2 className="xb-item--name">{m.name}</h2> <p className="xb-item--desig">{m.role}</p>{" "}
                      {/* TODO real URL: LinkedIn */}
                      <span className="xb-item--link" role="img" aria-label="LinkedIn">
                        <i className="fa-brands fa-linkedin-in"></i>
                      </span>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>
              ))}{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <div className="team-group-section">
        <section className="contact pt-120 pb-120">
          <div className="container">
            <div className="xb-footer-contact">
              <div className="row mt-none-10">
                <div className="col-lg-6 col-md-6 mt-10">
                  <div className="xb-contact-item team-contact-item xbFadeUpItem" data-animation-delay="100ms">
                    <div className="xb-icon ul_li">
                      {" "}
                      <i className="fa-solid fa-envelope" aria-hidden="true"></i> {contact.supportLabel}{" "}
                    </div>{" "}
                    <h3 className="contact-method">
                      <a href={`mailto:${contact.supportEmail}`}>{contact.supportEmail}</a>
                    </h3>{" "}
                  </div>{" "}
                </div>
                <div className="col-lg-6 col-md-6 mt-10">
                  <div className="xb-contact-item team-contact-item xbFadeUpItem" data-animation-delay="200ms">
                    <div className="xb-icon ul_li">
                      {" "}
                      <i className="fa-solid fa-headset" aria-hidden="true"></i> {contact.salesLabel}{" "}
                    </div>{" "}
                    <h3 className="contact-method">
                      <a href={`mailto:${contact.salesEmail}`}>{contact.salesEmail}</a>
                    </h3>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
      </div>{" "}
    </div>
  );
}
