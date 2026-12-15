"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { Button } from "@/components/ui/Button";

type RoleOption = "volunteer" | "csr" | "partner";

export function VolunteerPartnerModal() {
  const { t } = useLanguage();
  const { isVolunteerModalOpen, closeVolunteerModal } = useModal();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [role, setRole] = useState<RoleOption>("volunteer");
  const [details, setDetails] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isVolunteerModalOpen) return null;

  const resetAndClose = () => {
    setStep(1);
    setSubmitted(false);
    setDetails("");
    setName("");
    setEmail("");
    setPhone("");
    closeVolunteerModal();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) return;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="volunteer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-sm border border-[var(--border)] bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2 id="volunteer-modal-title" className="text-xl font-semibold text-[var(--text-primary)]">
              {t.modal.title}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">{t.modal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={t.modal.close}
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 text-sm font-medium text-[var(--text-muted)]">
          {t.modal.stepLabel} {step} {t.modal.ofLabel} 3
        </div>

        {submitted ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-[#B7E0D3] bg-[#E6F4EF] p-4 text-sm text-[#08523F]">
              <p className="font-semibold">{t.modal.confirmationTitle}</p>
              <p className="mt-1">{t.modal.confirmationBody}</p>
            </div>
            <div className="flex justify-end">
              <Button onClick={resetAndClose}>{t.modal.close}</Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-5">
            {step === 1 && (
              <div className="space-y-2.5">
                {(["volunteer", "csr", "partner"] as RoleOption[]).map((option) => (
                  <label
                    key={option}
                    className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors duration-200 ${
                      role === option
                        ? "border-[var(--accent)] bg-[#E6F4EF]/60 text-[var(--text-primary)]"
                        : "border-[var(--border)] bg-white text-[var(--text-muted)] hover:bg-[var(--surface-secondary)]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={option}
                      checked={role === option}
                      onChange={() => setRole(option)}
                      className="mt-1 accent-[var(--accent)]"
                    />
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {t.modal.roles[option]}
                      </div>
                      <div className="mt-0.5 text-sm text-[var(--text-muted)]">
                        {t.modal.roleDescriptions[option]}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[var(--text-primary)]">
                  {t.modal.roles[role]}
                </label>
                <p className="text-sm text-[var(--text-muted)]">{t.modal.fields.scopeLabel}</p>
                <textarea
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={
                    role === "volunteer"
                      ? t.modal.fields.volunteerPlaceholder
                      : t.modal.fields.orgPlaceholder
                  }
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-white p-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-[var(--text-primary)]">
                    {t.modal.fields.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.modal.fields.namePlaceholder}
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-[var(--text-primary)]">
                    {t.modal.fields.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.modal.fields.emailPlaceholder}
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-[var(--text-primary)]">
                    {t.modal.fields.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.modal.fields.phonePlaceholder}
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
              {step > 1 ? (
                <Button
                  variant="outline"
                  onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                >
                  {t.modal.back}
                </Button>
              ) : (
                <span />
              )}

              {step < 3 ? (
                <Button
                  key="next-btn"
                  type="button"
                  onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
                >
                  {t.modal.next}
                </Button>
              ) : (
                <Button key="submit-btn" type="submit">
                  {t.modal.submit}
                </Button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
