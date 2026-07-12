import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Header } from "./Features";

type Plan = {
  name: string;
  desc: string;
  monthly: number;
  features: string[];
  highlight?: boolean;
  cta: string;
};

const plans: Plan[] = [
  {
    name: "Starter",
    desc: "For individuals getting started.",
    monthly: 0,
    features: ["Up to 1,000 events / mo", "Basic analytics", "Community support", "1 workspace"],
    cta: "Start free",
  },
  {
    name: "Professional",
    desc: "For growing teams and creators.",
    monthly: 29,
    features: ["Unlimited events", "Advanced analytics", "Priority support", "5 workspaces", "Instant payouts", "Referral program"],
    highlight: true,
    cta: "Start 14-day trial",
  },
  {
    name: "Enterprise",
    desc: "For companies operating at scale.",
    monthly: 99,
    features: ["Everything in Pro", "SSO & audit logs", "Dedicated manager", "Unlimited workspaces", "Custom SLAs", "Onboarding included"],
    cta: "Contact sales",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Header
          eyebrow="Pricing"
          title="Simple, transparent pricing."
          desc="Start free. Upgrade when you're ready. Cancel anytime."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={`relative rounded-3xl border p-8 card-hover ${
                p.highlight
                  ? "border-transparent bg-ink text-white shadow-glow lg:-my-4 lg:scale-[1.03]"
                  : "border-border bg-card"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">
                  <Sparkles className="size-3" /> Most popular
                </span>
              )}
              <h3 className={`text-xl font-bold ${p.highlight ? "text-white" : "text-ink"}`}>{p.name}</h3>
              <p className={`mt-1.5 text-sm ${p.highlight ? "text-white/70" : "text-subtle"}`}>{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className={`text-5xl font-extrabold tracking-tight ${p.highlight ? "text-white" : "text-ink"}`}>
                  ${p.monthly}
                </span>
                <span className={`text-sm ${p.highlight ? "text-white/60" : "text-subtle"}`}>
                  /month
                </span>
              </div>
              <a
                href="#cta"
                className={`mt-6 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                  p.highlight
                    ? "bg-lime text-ink hover:opacity-95"
                    : "bg-brand-gradient text-white hover:opacity-95"
                }`}
              >
                {p.cta}
              </a>
              <ul className={`mt-6 space-y-3 text-sm ${p.highlight ? "text-white/85" : "text-foreground/85"}`}>
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full ${
                        p.highlight ? "bg-lime text-ink" : "bg-brand/12 text-brand"
                      }`}
                    >
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
