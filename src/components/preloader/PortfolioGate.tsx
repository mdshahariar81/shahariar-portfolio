
"use client";

import { useState, type ReactNode } from "react";
import Preloader from "./Preloader";

interface PortfolioGateProps {
  children: ReactNode;
}

export default function PortfolioGate({
  children,
}: PortfolioGateProps) {
  const [ready, setReady] = useState(false);

  return (
    <>
      {!ready && (
        <Preloader onComplete={() => setReady(true)} />
      )}

      {ready && children}
    </>
  );
}
