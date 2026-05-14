"use client";

import { motion } from "framer-motion";
import { Monitor } from "lucide-react";
import type { ServiceTone } from "@/data/content";

const toneText: Record<ServiceTone, string> = {
  teal: "text-accent-teal",
  violet: "text-accent-violet",
  blue: "text-accent-blue",
  pink: "text-accent-pink",
  cyan: "text-accent-cyan",
  amber: "text-accent-amber",
};

function Window({
  title,
  tone,
  children,
}: {
  title: string;
  tone: ServiceTone;
  children: React.ReactNode;
}) {
  return (
    <div className="relative rounded-2xl border border-white/[0.08] bg-[#0c0f17] overflow-hidden">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <div className="flex-1 flex justify-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-white/55">
            <Monitor className={`h-3 w-3 ${toneText[tone]}`} />
            {title}
          </span>
        </div>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export function SuiviMockup() {
  const items = [
    { label: "Devis #1042 — Relance J+2", status: "Envoyé", tone: "green" },
    { label: "RDV demain 9h — Rappel SMS", status: "Planifié", tone: "violet" },
    { label: "Post-service — Demande avis", status: "Envoyé", tone: "green" },
    { label: "Devis #1039 — Relance J+5", status: "En attente", tone: "amber" },
  ] as const;
  const statusStyles = {
    green: "bg-emerald-400/12 text-emerald-300 border-emerald-400/20",
    violet: "bg-violet-400/12 text-violet-300 border-violet-400/20",
    amber: "bg-amber-400/12 text-amber-300 border-amber-400/20",
  };
  return (
    <Window title="Automance — Suivi client" tone="teal">
      <div className="space-y-2">
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center justify-between rounded-xl border border-white/[0.05] bg-white/[0.02] px-3.5 py-3 text-[13px]"
          >
            <span className="text-white/85">{it.label}</span>
            <span className={`text-[11px] rounded-full px-2 py-0.5 border ${statusStyles[it.tone]}`}>
              {it.status}
            </span>
          </motion.div>
        ))}
      </div>
    </Window>
  );
}

export function LeadsMockup() {
  return (
    <Window title="Automance — Capture de leads" tone="violet">
      <div className="space-y-2.5">
        <Bubble who="bot" tone="violet">
          Bonjour ! Quel type de service recherchez-vous ?
        </Bubble>
        <Bubble who="user" tone="violet">
          Besoin d&apos;un plombier pour une urgence fuite d&apos;eau
        </Bubble>
        <Bubble who="bot" tone="violet">
          Compris ! Quelle est votre adresse ? Je vous réserve un créneau dès ce soir.
        </Bubble>
      </div>
    </Window>
  );
}

function Bubble({
  who,
  tone,
  children,
}: {
  who: "bot" | "user";
  tone: ServiceTone;
  children: React.ReactNode;
}) {
  const userBg = {
    teal: "bg-accent-teal/15 border-accent-teal/30 text-accent-teal",
    violet: "bg-accent-violet/15 border-accent-violet/30 text-accent-violet",
    blue: "bg-accent-blue/15 border-accent-blue/30 text-accent-blue",
    pink: "bg-accent-pink/15 border-accent-pink/30 text-accent-pink",
    cyan: "bg-accent-cyan/15 border-accent-cyan/30 text-accent-cyan",
    amber: "bg-accent-amber/15 border-accent-amber/30 text-accent-amber",
  }[tone];
  const isUser = who === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className={`flex items-end gap-2 ${isUser ? "justify-end" : ""}`}
    >
      {!isUser && (
        <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08]">
          <Monitor className="h-3.5 w-3.5 text-white/60" />
        </span>
      )}
      <div
        className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-[12.5px] leading-relaxed ${
          isUser
            ? userBg
            : "bg-white/[0.04] border border-white/[0.06] text-white/90"
        }`}
      >
        {children}
      </div>
      {isUser && (
        <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-white/[0.06] border border-white/[0.08] text-[11px] text-white/70 font-semibold">
          M
        </span>
      )}
    </motion.div>
  );
}

export function CrmMockup() {
  const columns = [
    {
      name: "Nouveau lead",
      count: 3,
      numClass: "text-accent-teal",
      cards: ["Martin D.", "Sophie L.", "Jean P."],
    },
    {
      name: "Devis envoyé",
      count: 5,
      numClass: "text-accent-violet",
      cards: ["Pierre R.", "Marie C."],
    },
    {
      name: "Confirmé",
      count: 2,
      numClass: "text-accent-amber",
      cards: ["Lucas M.", "Emma B."],
    },
  ];
  return (
    <Window title="Automance — CRM & pipeline" tone="amber">
      <div className="grid grid-cols-3 gap-3">
        {columns.map((col, ci) => (
          <div key={col.name} className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <span className="text-[10px] uppercase tracking-[0.16em] text-white/60 leading-tight">
                {col.name}
              </span>
              <span className={`text-sm font-semibold tabular-nums ${col.numClass}`}>
                {col.count}
              </span>
            </div>
            <div className="space-y-1.5">
              {col.cards.map((name, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 4 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: ci * 0.08 + i * 0.05 }}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-[12px] text-white/85"
                >
                  {name}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Window>
  );
}

export function AdminMockup() {
  const rows = [
    { ref: "FAC-2891", client: "Dupont SARL", amount: "1 240€", status: "Payé", tone: "green" },
    { ref: "FAC-2890", client: "Imm. Lafayette", amount: "3 890€", status: "Envoyé", tone: "blue" },
    { ref: "FAC-2889", client: "Café du Marché", amount: "560€", status: "Relance 1", tone: "amber" },
    { ref: "FAC-2888", client: "Boucherie Le Coq", amount: "2 130€", status: "Payé", tone: "green" },
  ] as const;
  const statusStyles = {
    green: "bg-emerald-400/12 text-emerald-300 border-emerald-400/20",
    blue: "bg-blue-400/12 text-blue-300 border-blue-400/20",
    amber: "bg-amber-400/12 text-amber-300 border-amber-400/20",
  };
  return (
    <Window title="Automance — Administration" tone="pink">
      <div className="space-y-1.5">
        {rows.map((r, i) => (
          <motion.div
            key={r.ref}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="grid grid-cols-12 items-center gap-2 rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2.5 text-[12px]"
          >
            <span className="col-span-3 text-white/50 font-mono text-[11px]">{r.ref}</span>
            <span className="col-span-5 text-white/85">{r.client}</span>
            <span className="col-span-2 text-right text-white font-semibold">{r.amount}</span>
            <span className="col-span-2 text-right">
              <span className={`text-[10px] rounded-full px-2 py-0.5 border ${statusStyles[r.tone]}`}>
                {r.status}
              </span>
            </span>
          </motion.div>
        ))}
      </div>
    </Window>
  );
}

export function PlanMockup() {
  const techs = [
    { name: "Karim", slots: [1, 3] },
    { name: "Léa", slots: [0, 2, 4] },
    { name: "Antoine", slots: [1, 4, 5] },
  ];
  const hours = ["8h", "10h", "12h", "14h", "16h", "18h"];
  return (
    <Window title="Automance — Planification" tone="cyan">
      <div className="space-y-2">
        {techs.map((t, ti) => (
          <div key={t.name} className="flex items-center gap-3">
            <div className="w-16 text-[12px] text-white/85">{t.name}</div>
            <div className="grid flex-1 grid-cols-6 gap-1">
              {hours.map((_, hi) => (
                <motion.div
                  key={hi}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: ti * 0.08 + hi * 0.04 }}
                  className={`h-8 rounded-md border border-white/[0.05] ${
                    t.slots.includes(hi)
                      ? "bg-accent-cyan/20 border-accent-cyan/30"
                      : "bg-white/[0.02]"
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="grid grid-cols-[64px_1fr] gap-3 mt-1">
          <span />
          <div className="grid grid-cols-6 gap-1 text-[10px] text-white/45 text-center">
            {hours.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}

export function RepMockup() {
  return (
    <Window title="Automance — Réputation" tone="amber">
      <div className="grid grid-cols-3 gap-2">
        {[5, 4.9, 4.8].map((r, i) => (
          <div
            key={i}
            className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-3 text-center"
          >
            <div className="flex justify-center gap-0.5">
              {Array.from({ length: 5 }).map((_, j) => (
                <span
                  key={j}
                  className={`text-[12px] ${
                    j < Math.floor(r) ? "text-amber-300" : "text-white/15"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <p className="mt-2 text-lg font-semibold">{r}</p>
            <p className="text-[10px] uppercase tracking-[0.14em] text-white/45">
              {["30j", "90j", "12 mois"][i]}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-accent-amber/20 bg-accent-amber/[0.05] px-3 py-2.5 text-[12px] text-white/85">
        3 demandes d&apos;avis envoyées · 2 reçues sous 24h
      </div>
    </Window>
  );
}

export const serviceMockups: Record<string, React.FC> = {
  suivi: SuiviMockup,
  leads: LeadsMockup,
  crm: CrmMockup,
  admin: AdminMockup,
  plan: PlanMockup,
  rep: RepMockup,
};
