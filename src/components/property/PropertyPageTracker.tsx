"use client";

import { useEffect } from "react";
import { useTrack } from "@/modules/funnel";

interface Props {
  projectId: string;
  projectName: string;
}

/** Null-render client component. Fires property_page_viewed once on mount. */
export function PropertyPageTracker({ projectId, projectName }: Props) {
  const track = useTrack();

  useEffect(() => {
    track("property_page_viewed", { projectId, projectName });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
