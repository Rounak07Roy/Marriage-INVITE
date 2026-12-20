"use client";

import React, { useState } from "react";
import { AmbientBackdrop } from "./components/AmbientBackdrop";
import { BackgroundMusic } from "./components/BackgroundMusic";
import { EnvelopeIntro } from "./components/EnvelopeIntro";
import { WeddingCard } from "./components/WeddingCard";

export default function HomePage() {
  const [opened, setOpened] = useState(false);
  const [musicTrigger, setMusicTrigger] = useState(0);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <AmbientBackdrop />
      {!opened ? (
        <EnvelopeIntro
          onStartOpen={() => setMusicTrigger((n) => n + 1)}
          onOpen={() => setOpened(true)}
        />
      ) : (
        <WeddingCard />
      )}
      <BackgroundMusic startTrigger={musicTrigger} />
    </main>
  );
}
