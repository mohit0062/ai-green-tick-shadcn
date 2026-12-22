import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Marquee } from "./marquee";

type Tx = { name: string; avatar: string; bg: string; amount: string };

const rowOne: Tx[] = [
  { name: "Rahul Sharma", avatar: "01", bg: "bg-Pale2", amount: "₹1,499" },
  { name: "Sneha Iyer", avatar: "02", bg: "bg-sky", amount: "₹2,850" },
  { name: "Vikram Singh", avatar: "03", bg: "bg-brown", amount: "₹12,400" },
  { name: "Rohan Mehta", avatar: "04", bg: "bg-Pale", amount: "₹45,999" },
];

const rowTwo: Tx[] = [
  { name: "Aditya Joshi", avatar: "05", bg: "bg-Pale2", amount: "₹3,299" },
  { name: "Karan Malhotra", avatar: "06", bg: "bg-sky", amount: "₹8,750" },
  { name: "Priya Patel", avatar: "07", bg: "bg-brown", amount: "₹6,999" },
  { name: "Amit Verma", avatar: "01", bg: "bg-Pale", amount: "₹18,500" },
];

function TransactionRow({ items }: { items: Tx[] }) {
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
              <p className="xb-item--desig">Verified Order</p>
            </div>
          </div>
          <h2 className="xb-item--price">{t.amount}</h2>
        </div>
      ))}
    </div>
  );
}

export function TransactionSection() {
  return (
    <section className="transaction-feed pos-rel">
      <div className="container mxw-1330">
        <div className="fs-transaction-wrapper">
          <div className="fs-transaction-inner">
            <Marquee className="fs-transaction-marquee marquee-left" direction="left">
              <TransactionRow items={rowOne} />
            </Marquee>
          </div>
          <div className="fs-transaction-inner">
            <Marquee className="fs-transaction-marquee marquee-right" direction="right">
              <TransactionRow items={rowTwo} />
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
}
