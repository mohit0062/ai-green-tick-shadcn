// Generated from sastik-frontend/restaurants.html — markup ported to JSX with shadcn components.
import { CtaSection } from "@/components/shared/cta-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LegacyCard } from "@/components/legacy/legacy-ui";

export function RestaurantsContent() {
  return (
    <div id="education-page" className="solution-page healthcare-page restaurants-page">
      <section id="restaurants" className="ed-section ed-hero">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-hero-grid">
              <div className="ed-hero-copy">
                <span className="ed-pill">WhatsApp Automation for Restaurants &amp; Food Businesses</span>
                <h1>Turn Conversations into Orders. Give Customers More Reasons to Come Back.</h1>
                <p className="ed-lead">
                  Make it easier for customers to discover your menu, enquire about your offerings, and stay connected
                  with your food business.
                </p>
                <p className="">
                  AI GreenTick helps restaurants, cafés, cloud kitchens, and food brands automate customer
                  communication, promote their offerings, and build lasting customer relationships through WhatsApp.
                </p>
                <div className="ed-actions">
                  <Button
                    variant="fintech"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn"
                    nativeButton={false}
                    render={<Link href="/contact" />}
                  >
                    Get Started <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                  </Button>
                  <Button
                    variant="fintechOutline"
                    size="fintech"
                    className="shrink gap-0 thm-btn fintech-btn fintech-btn--white"
                    nativeButton={false}
                    render={<Link href="/contact" />}
                  >
                    Talk to Our Team
                  </Button>
                </div>
                <p className="ed-note">
                  More meaningful conversations. Better customer experiences. More opportunities to grow.
                </p>
              </div>
              <figure className="hc-hero-art">
                <img
                  src="/assets/img/hero/restaurant-whatsapp.webp"
                  width="1440"
                  height="1080"
                  fetchPriority="high"
                  decoding="async"
                  alt="Restaurant owner checking a phone beside a takeaway order"
                />
                <div className="hc-hero-message">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                  <div>
                    <strong>Order ready for pickup</strong>
                    <small>Your family meal is ready at the counter.</small>
                  </div>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section id="solution" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>From the First Craving to the Next Order</h2>
            </div>
            <div className="ed-intro-copy">
              <p className="">
                A customer wants to explore your menu. Another has a question about delivery. A regular customer
                hasn&apos;t ordered in weeks.
              </p>
              <p className="">Every interaction is an opportunity to bring them closer to your business.</p>
              <p className="">
                AI GreenTick helps you stay connected throughout the customer journey with timely communication and
                automation.
              </p>
            </div>
            <div className="ed-problem-grid">
              <LegacyCard className="ed-problem-card">
                <h3>Get Discovered</h3>
                <p className="">
                  Make it easier for customers to connect with your business, enquire about your menu, and explore your
                  offerings.
                </p>
                <span className="ed-enquiry-icon ed-enquiry-icon--discover" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>Make Ordering Easier</h3>
                <p className="">
                  Respond to food enquiries, share relevant information, and guide customers through the ordering
                  process using your available communication workflows.
                </p>
                <span className="ed-enquiry-icon ed-enquiry-icon--utensils" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>Keep Customers Updated</h3>
                <p className="">
                  Communicate important order information, operating hours, delivery updates, and other relevant
                  notifications.
                </p>
                <span className="ed-enquiry-icon ed-enquiry-icon--bell" aria-hidden="true"></span>
              </LegacyCard>
              <LegacyCard className="ed-problem-card">
                <h3>Bring Customers Back</h3>
                <p className="">
                  Share new menu launches, special offers, seasonal favourites, and relevant promotions with customers
                  who have opted in to receive messages.
                </p>
                <span className="ed-enquiry-icon ed-enquiry-icon--repeat" aria-hidden="true"></span>
              </LegacyCard>
            </div>
            <p className="hc-summary">
              Make every customer interaction an opportunity to serve better and grow your business.
            </p>
          </div>
        </div>
      </section>
      <section id="feature" className="ed-section ed-soft">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Everything You Need to Keep Your Food Business Connected</h2>
            </div>
            <p className="hc-intro">
              From customer enquiries to repeat-order campaigns, manage everyday communication through one easy-to-use
              platform.
            </p>
            <div className="ed-feature-grid">
              <LegacyCard className="ed-feature-card">
                <h3>WhatsApp Campaigns &amp; Broadcasts</h3>
                <p className="">
                  Promote new dishes, announce seasonal menus, share special offers, and let customers know about
                  exciting additions to your menu.
                </p>
                <div className="ed-dashboard-stage">
                  <picture>
                    <source
                      media="(prefers-reduced-motion: reduce)"
                      srcSet="/assets/img/feature/restaurant-campaigns.webp"
                    />
                    <img
                      src="/assets/img/feature/restaurant-campaigns.gif"
                      width="1440"
                      height="820"
                      loading="lazy"
                      decoding="async"
                      alt="Campaign dashboard opens the setup for a new WhatsApp broadcast"
                    />
                  </picture>
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Automated Customer Responses</h3>
                <p className="">
                  Answer frequently asked questions about your menu, business hours, location, delivery options, and
                  other essential information through automated conversations.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/restaurant-chatbot.webp"
                    width="940"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    alt="Chatbot Manager dashboard showing automated reply tools"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Order-Related Notifications</h3>
                <p className="">
                  Keep customers informed with relevant order confirmations, preparation updates, delivery
                  notifications, and other transactional messages where supported by your setup.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/restaurant-orders.webp"
                    width="940"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    alt="Food Ordering dashboard showing order management"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Chatbots &amp; Automated Workflows</h3>
                <p className="">
                  Automate repetitive conversations and guide customers through predefined interactions, helping your
                  team manage enquiries more efficiently.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/restaurant-workflows.webp"
                    width="940"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    alt="Dashboard chatbot templates for common customer workflows"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Shared Team Inbox</h3>
                <p className="">
                  Bring customer conversations into one place so your team can manage enquiries, respond efficiently,
                  and coordinate customer support.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/restaurant-inbox.webp"
                    width="940"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    alt="Restaurant support team coordinating a pickup enquiry in the shared inbox"
                  />
                </div>
              </LegacyCard>
              <LegacyCard className="ed-feature-card">
                <h3>Customer Engagement &amp; Follow-Ups</h3>
                <p className="">
                  Reconnect with existing customers through relevant offers, new menu announcements, feedback requests,
                  and repeat-order campaigns.
                </p>
                <div className="ed-dashboard-stage">
                  <img
                    src="/assets/img/feature/restaurant-engagement.webp"
                    width="1440"
                    height="780"
                    loading="lazy"
                    decoding="async"
                    alt="Campaign dashboard showing sample restaurant promotions and broadcast performance"
                  />
                </div>
              </LegacyCard>
            </div>
          </div>
        </div>
      </section>
      <section id="audience" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>One Platform. Different Ways to Serve Your Customers.</h2>
            </div>
            <p className="hc-intro">
              Whether you run a neighbourhood café or a growing food brand, AI GreenTick helps you simplify customer
              communication and stay connected beyond the counter.
            </p>
            <div className="hc-card-grid">
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-utensils" aria-hidden="true"></i>
                </span>
                <h3>Restaurants &amp; Dine-In Experiences</h3>
                <p className="">
                  Respond to customer enquiries, share menu information, announce special events, and communicate
                  updates about your restaurant.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-mug-hot" aria-hidden="true"></i>
                </span>
                <h3>Cafés &amp; Bakeries</h3>
                <p className="">
                  Promote seasonal favourites, new launches, festive collections, and limited-time offers to keep your
                  customers interested in what&apos;s next.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-box" aria-hidden="true"></i>
                </span>
                <h3>Cloud Kitchens &amp; Takeaway Businesses</h3>
                <p className="">
                  Manage incoming enquiries, communicate relevant order information, and reach previous customers with
                  timely updates and promotions.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-burger" aria-hidden="true"></i>
                </span>
                <h3>Quick-Service Restaurants</h3>
                <p className="">
                  Share combo offers, highlight popular items, announce new menu additions, and communicate updates
                  efficiently during busy periods.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-motorcycle" aria-hidden="true"></i>
                </span>
                <h3>Food Delivery Businesses</h3>
                <p className="">
                  Keep customers informed about relevant service updates and delivery information while making it easier
                  to manage incoming enquiries.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-bottle-water" aria-hidden="true"></i>
                </span>
                <h3>Food &amp; Beverage Brands</h3>
                <p className="">
                  Promote new products, introduce seasonal offerings, communicate availability, and build ongoing
                  relationships with your customer base.
                </p>
              </LegacyCard>
            </div>
          </div>
        </div>
      </section>
      <section id="repeat-orders" className="ed-section ed-mint">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Your Next Order Could Come from a Customer Who Already Knows You.</h2>
            </div>
            <p className="hc-intro">
              Winning a new customer takes effort. Giving an existing customer a reason to return can be just as
              valuable.
            </p>
            <p className="hc-intro">
              With AI GreenTick, you can keep your food business on your customers&apos; radar through timely, relevant
              communication.
            </p>
            <div className="hc-card-grid food-repeat-grid">
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-book-open" aria-hidden="true"></i>
                </span>
                <h3>Promote New Menu Additions</h3>
                <p className="">
                  Introduce new dishes, beverages, desserts, and seasonal specials to interested customers.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-rotate-left" aria-hidden="true"></i>
                </span>
                <h3>Bring Back Inactive Customers</h3>
                <p className="">
                  Reconnect with customers who haven&apos;t ordered recently through relevant campaigns and offers.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-calendar-day" aria-hidden="true"></i>
                </span>
                <h3>Make Every Occasion an Opportunity</h3>
                <p className="">
                  Promote festive menus, weekend specials, family meal deals, and other timely offerings.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-comment-dots" aria-hidden="true"></i>
                </span>
                <h3>Encourage Customer Feedback</h3>
                <p className="">
                  Invite customers to share their experience after an interaction or order, helping your team understand
                  what works and what needs attention.
                </p>
              </LegacyCard>
              <LegacyCard className="hc-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-heart" aria-hidden="true"></i>
                </span>
                <h3>Build Lasting Customer Relationships</h3>
                <p className="">
                  Stay connected with your audience beyond a single purchase through useful updates and relevant
                  communication.
                </p>
              </LegacyCard>
            </div>
            <p className="hc-summary">
              Turn one-time interactions into opportunities for lasting customer relationships.
            </p>
          </div>
        </div>
      </section>
      <section id="automation" className="ed-section ed-soft">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-inbox-grid">
              <div className="food-automation-copy">
                <div className="ed-section-heading">
                  <h2>Let Automation Handle the Routine.</h2>
                </div>
                <p className="">
                  Your team has food to prepare, orders to manage, and customers to serve. Repetitive messages
                  shouldn&apos;t take up more time than necessary.
                </p>
                <p className="">
                  AI GreenTick helps automate everyday communication so your team can focus on running the business.
                </p>
              </div>
              <figure className="hc-inbox-art">
                <picture>
                  <source
                    media="(prefers-reduced-motion: reduce)"
                    srcSet="/assets/img/feature/restaurant-inbox-tour.webp"
                  />
                  <img
                    src="/assets/img/feature/restaurant-inbox-tour.gif"
                    width="1440"
                    height="820"
                    loading="lazy"
                    decoding="async"
                    alt="Dashboard opens Restaurant Support and shows the team coordinating an order pickup"
                  />
                </picture>
                <figcaption>Sample restaurant conversation</figcaption>
              </figure>
            </div>
            <dl className="food-tasks">
              <div>
                <dt>Answer Common Questions</dt>
                <dd>
                  Provide automated responses to frequently asked questions about your menu, location, timings, and
                  services.
                </dd>
              </div>
              <div>
                <dt>Manage Incoming Enquiries</dt>
                <dd>Bring customer conversations together and make it easier for your team to respond.</dd>
              </div>
              <div>
                <dt>Share Timely Updates</dt>
                <dd>
                  Automate relevant notifications and communication workflows based on your business requirements.
                </dd>
              </div>
              <div>
                <dt>Run Campaigns Efficiently</dt>
                <dd>Reach opted-in customers with new launches, special offers, and seasonal promotions.</dd>
              </div>
              <div>
                <dt>Simplify Follow-Ups</dt>
                <dd>Create workflows for repetitive interactions and customer engagement.</dd>
              </div>
            </dl>
            <div className="food-automation-summary">
              <p className="">Less time spent on repetitive messages. More time focused on your customers.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="support" className="ed-section ">
        <div className="container mxw-1330">
          <div className="fs-education-wrapper plr-20">
            <div className="ed-section-heading">
              <h2>Get Started Without the Technical Headache.</h2>
            </div>
            <p className="hc-intro">
              You don&apos;t need to be a technology expert to improve how your food business communicates.
            </p>
            <p className="hc-intro">
              AI GreenTick combines an intuitive platform with guided onboarding and dedicated support to help you get
              started.
            </p>
            <div className="ed-support-grid">
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-map" aria-hidden="true"></i>
                </span>
                <h3>Guided Onboarding</h3>
                <p className="">Understand the platform and identify the features most relevant to your business.</p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-sliders" aria-hidden="true"></i>
                </span>
                <h3>Setup Assistance</h3>
                <p className="">Get help configuring your account and setting up suitable communication workflows.</p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-headset" aria-hidden="true"></i>
                </span>
                <h3>Dedicated Support</h3>
                <p className="">
                  Work with a team that can explain the platform, answer your questions, and guide you through its
                  features.
                </p>
              </LegacyCard>
              <LegacyCard className="ed-support-card">
                <span className="ed-icon">
                  <i className="fa-solid fa-table-columns" aria-hidden="true"></i>
                </span>
                <h3>Easy-to-Use Dashboard</h3>
                <p className="">
                  Manage campaigns, conversations, contacts, and automations through a simple, accessible interface.
                </p>
              </LegacyCard>
            </div>
            <p className="hc-summary">
              You focus on serving your customers. We&apos;ll help you get comfortable with the technology.
            </p>
          </div>
        </div>
      </section>
      <CtaSection
        title={"Ready to Serve Better and Grow Your Customer Base?"}
        paragraphs={["Make customer communication simpler, promote your menu more effectively, and create more opportunities for customers to return.", "With AI GreenTick, bring WhatsApp communication and automation together to help your food business build stronger customer relationships."]}
        primary={{ label: "Get Started with AI GreenTick", href: "https://ai-greentick-dashboard-one.vercel.app/signup" }}
        secondary={{ label: "Talk to Our Team", href: "/contact" }}
      />{" "}
    </div>
  );
}
