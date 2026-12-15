"use client";

import React, { createContext, useContext, useState } from "react";

interface ModalContextValue {
  isVolunteerModalOpen: boolean;
  openVolunteerModal: () => void;
  closeVolunteerModal: () => void;
}

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);

  return (
    <ModalContext.Provider
      value={{
        isVolunteerModalOpen,
        openVolunteerModal: () => setIsVolunteerModalOpen(true),
        closeVolunteerModal: () => setIsVolunteerModalOpen(false),
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return ctx;
}
