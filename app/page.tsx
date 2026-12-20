"use client";

import React, { useState } from "react";
import { AmbientBackdrop } from "./components/AmbientBackdrop";
import { EnvelopeIntro } from "./components/EnvelopeIntro";
import { WeddingCard } from "./components/WeddingCard";

export default function HomePage() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <AmbientBackdrop />
      {!opened ? (
        <EnvelopeIntro onOpen={() => setOpened(true)} />
      ) : (
        <WeddingCard />
      )}
    </main>
  );
}
