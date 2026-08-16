"use client";

import { CircleRoom } from "@/components/rooms/CircleRoom";

export default function CollectivePage() {
  return (
    <CircleRoom
      onNext={() => {
        window.location.href = "/reflection";
      }}
    />
  );
}
