"use client";

import React from "react";
import { useEventPhase } from "@/lib/use-event-phase";

interface RegistrationGateProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Renders children only while Fighter Registration is open (<= 30 Nov 2026 23:59 WIB).
 * Automatically hides registration CTAs and displays optional fallback once closed.
 */
export default function RegistrationGate({
  children,
  fallback = null,
}: RegistrationGateProps) {
  const { fighterRegistrationOpen } = useEventPhase();
  return <>{fighterRegistrationOpen ? children : fallback}</>;
}
