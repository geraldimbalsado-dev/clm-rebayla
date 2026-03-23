"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { calcPaymentBreakdown } from "@/types";
import { formatPeso, formatPesoCompact, cn } from "@/lib/utils";
import { useTrack } from "@/modules/funnel";
import type { UnitModel } from "@/types";

interface Props {
  unitModels: UnitModel[];
  projectId: string;
}

export function PaymentCalculator({ unitModels, projectId }: Props) {
  const track = useTrack();
  const [selectedId, setSelectedId] = useState(unitModels[0]?.id ?? "");
  const [hasTracked, setHasTracked] = useState(false);

  if (unitModels.length === 0) return null;

  const selected = unitModels.find((u) => u.id === selectedId) ?? unitModels[0];
  const bd = calcPaymentBreakdown(selected.priceFrom, selected.downPaymentPercent / 100);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (!hasTracked) {
      track("payment_calculator_used", { projectId, unitModelId: id });
      setHasTracked(true);
    }
  };

  const rows = [
    { label: "Total Price", value: formatPesoCompact(bd.totalPrice) },
    {
      label: `Down Payment (${bd.downPaymentPercent * 100}%)`,
      value: formatPesoCompact(bd.downPaymentAmount),
    },
    { label: "Loan Amount", value: formatPesoCompact(bd.loanAmount) },
    { label: "Monthly Amortization", value: formatPeso(bd.monthlyAmortization) },
    { label: "Est. Misc Fees (dues + insurance)", value: formatPeso(bd.monthlyMiscFees) },
  ];

  return (
    <div>
      {/* Unit selector */}
      <div className="flex flex-wrap gap-2">
        {unitModels.map((u) => (
          <motion.button
            key={u.id}
            type="button"
            onClick={() => handleSelect(u.id)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className={cn(
              "rounded-xl border-2 px-4 py-2 text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
              selectedId === u.id
                ? "border-accent bg-accent/10 text-accent"
                : "border-border text-foreground hover:border-accent/40 hover:bg-accent/5"
            )}
          >
            {u.name} · {u.bedrooms}BR
          </motion.button>
        ))}
      </div>

      {/* Breakdown table */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-border">
        {rows.map(({ label, value }, i) => (
          <div
            key={label}
            className={cn(
              "flex items-center justify-between px-5 py-3 text-sm",
              i < rows.length - 1 ? "border-b border-border" : ""
            )}
          >
            <span className="text-muted-foreground">{label}</span>
            <span className="font-medium tabular-nums">{value}</span>
          </div>
        ))}

        {/* Total — highlighted */}
        <div className="flex items-center justify-between border-t-2 border-accent/30 bg-accent/10 px-5 py-4">
          <span className="font-semibold">Est. Total Monthly</span>
          <span className="text-xl font-bold text-accent tabular-nums">
            {formatPeso(bd.totalMonthly)}
          </span>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Based on {bd.downPaymentPercent * 100}% down payment, {bd.termYears}-year Pag-IBIG loan at
        ~{(bd.annualInterestRate * 100).toFixed(1)}% annual interest. Actual payment depends on
        income verification, appraisal, and the terms of the financing institution.
      </p>
    </div>
  );
}
