"use client";

import { ApplicationStatus } from "@/lib/settings/types";
import { useSettings } from "@/lib/settings/hooks";
import GatedContentWrapper from "@/components/GatedContentWrapper";

export default function ProductGatingWrapper({
  children,
  showWhileLoading = false,
}: {
  children: React.ReactNode;
  // The server sets this for a visitor who is not signed in, so the landing,
  // sign-in and sign-up pages are in the first HTML and not blank until the
  // settings arrive.
  showWhileLoading?: boolean;
}) {
  const settings = useSettings();
  const status = settings.application_status;

  if (settings.isLoading && !showWhileLoading) return null;

  if (
    status === ApplicationStatus.GATED_ACCESS ||
    status === ApplicationStatus.SEAT_LIMIT_EXCEEDED
  ) {
    return <GatedContentWrapper>{children}</GatedContentWrapper>;
  }

  return children;
}
