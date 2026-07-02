"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

interface CreditCalculatorProps {
  vehiclePrice: number;
  vehicleName: string;
}

export default function CreditCalculator({ vehiclePrice, vehicleName }: CreditCalculatorProps) {
  const { t, lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  // Calculator state
  const [downPayment, setDownPayment] = useState(vehiclePrice * 0.2); // 20% default
  const [loanTerm, setLoanTerm] = useState(36); // 36 months default
  const [interestRate, setInterestRate] = useState(16); // 16% annual

  // Calculated values
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);

  useEffect(() => {
    const loanAmount = vehiclePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm;

    if (loanAmount <= 0) {
      setMonthlyPayment(0);
      setTotalPayment(0);
      setTotalInterest(0);
      return;
    }

    // EMI formula: M = P * [r(1+r)^n] / [(1+r)^n - 1]
    const monthly = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                    (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    const total = monthly * numberOfPayments;
    const interest = total - loanAmount;

    setMonthlyPayment(monthly);
    setTotalPayment(total);
    setTotalInterest(interest);
  }, [downPayment, loanTerm, interestRate, vehiclePrice]);

  const formatCurrency = (num: number) => {
    return num.toLocaleString(lang === "UZ" ? "en-US" : lang === "RU" ? "ru-RU" : "en-US");
  };

  return (
    <div className="border border-line bg-steel/60 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between bg-steel hover:bg-steel-2 transition-colors"
      >
        <span className="font-display uppercase text-lg text-gold">
          {t("calculator.title")}
        </span>
        <span className="text-2xl">{isOpen ? "−" : "+"}</span>
      </button>

      {isOpen && (
        <div className="p-6 flex flex-col gap-6">
          {/* Vehicle info */}
          <div className="text-sm text-paper-dim">
            {vehicleName} — ${formatCurrency(vehiclePrice)}
          </div>

          {/* Sliders */}
          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-2">
              <div className="flex justify-between text-sm">
                <span className="text-mute uppercase tracking-wider">{t("calculator.downPayment")}</span>
                <span className="font-mono text-gold">${formatCurrency(downPayment)}</span>
              </div>
              <input
                type="range"
                min={vehiclePrice * 0.1}
                max={vehiclePrice * 0.5}
                step={500}
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full accent-gold"
              />
              <div className="flex justify-between text-xs text-mute font-mono">
                <span>10%</span>
                <span>50%</span>
              </div>
            </label>

            <label className="flex flex-col gap-2">
              <div className="flex justify-between text-sm">
                <span className="text-mute uppercase tracking-wider">{t("calculator.loanTerm")}</span>
                <span className="font-mono text-gold">{loanTerm} {t("calculator.months")}</span>
              </div>
              <input
                type="range"
                min={12}
                max={60}
                step={12}
                value={loanTerm}
                onChange={(e) => setLoanTerm(Number(e.target.value))}
                className="w-full accent-gold"
              />
              <div className="flex justify-between text-xs text-mute font-mono">
                <span>12</span>
                <span>60</span>
              </div>
            </label>

            <label className="flex flex-col gap-2">
              <div className="flex justify-between text-sm">
                <span className="text-mute uppercase tracking-wider">{t("calculator.interestRate")}</span>
                <span className="font-mono text-gold">{interestRate}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={25}
                step={0.5}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-gold"
              />
              <div className="flex justify-between text-xs text-mute font-mono">
                <span>10%</span>
                <span>25%</span>
              </div>
            </label>
          </div>

          {/* Results */}
          <div className="border-t border-line pt-6 mt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-ink p-4 rounded text-center">
                <div className="text-xs text-mute uppercase tracking-wider mb-1">
                  {t("calculator.monthlyPayment")}
                </div>
                <div className="font-display text-2xl text-gold">
                  ${formatCurrency(Math.round(monthlyPayment))}
                </div>
              </div>
              <div className="bg-ink p-4 rounded text-center">
                <div className="text-xs text-mute uppercase tracking-wider mb-1">
                  {t("calculator.totalInterest")}
                </div>
                <div className="font-display text-2xl text-paper">
                  ${formatCurrency(Math.round(totalInterest))}
                </div>
              </div>
            </div>

            <div className="mt-4 text-center text-sm text-paper-dim">
              {t("calculator.totalAmount")}:{" "}
              <span className="font-mono text-paper">${formatCurrency(Math.round(totalPayment))}</span>
            </div>
          </div>

          {/* CTA */}
          <a
            href="/#contact"
            className="btn-gold justify-center text-sm"
          >
            {t("calculator.applyNow")}
          </a>
        </div>
      )}
    </div>
  );
}
