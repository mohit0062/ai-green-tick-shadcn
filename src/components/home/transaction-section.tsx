import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Marquee } from "./marquee";
import { getSection } from "@/lib/cms/get-section";
import { HOME_TRANSACTIONS_DEFAULTS } from "@/cms/sections/home-transactions";

type Tx = { name: string; avatar: string; bg: string; amount: string };

/** Content comes from the CMS section "home.transactions" (sample data, not real orders). */
function TransactionRow({ items, label }: { items: Tx[]; label: string }) {
  return (
    <div className="fs-transaction-row">
      {items.map((t, i) => (
        <div key={i} className="fs-transaction-item ul_li_between">
          <div className="xb-item--author ul_li">
            <Avatar className={cn("xb-item--avatar after:hidden", t.bg)}>
              <AvatarImage
                src={`/assets/img/avatar/transaction_avatar${t.avatar}.png`}
                alt=""
                className="aspect-auto size-auto rounded-none object-contain"
              />
            </Avatar>
            <div className="xb-item--holder">
              <h3 className="xb-item--name">{t.name}</h3>
              <p className="xb-item--desig">{label}</p>
            </div>
          </div>
          <h2 className="xb-item--price">{t.amount}</h2>
        </div>
      ))}
    </div>
  );
}

export async function TransactionSection() {
  const c = await getSection("home.transactions", HOME_TRANSACTIONS_DEFAULTS);
  return (
    <section className="transaction-feed pos-rel">
      <div className="container mxw-1330">
        <div className="fs-transaction-wrapper">
          <div className="fs-transaction-inner">
            <Marquee className="fs-transaction-marquee marquee-left" direction="left">
              <TransactionRow items={c.rowOne} label={c.label} />
            </Marquee>
          </div>
          <div className="fs-transaction-inner">
            <Marquee className="fs-transaction-marquee marquee-right" direction="right">
              <TransactionRow items={c.rowTwo} label={c.label} />
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
}
