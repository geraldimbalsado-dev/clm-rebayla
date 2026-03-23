import type { Metadata } from "next";
import { PROJECTS } from "@/content/projects";
import { PropertiesGrid } from "@/components/property";

export const metadata: Metadata = {
  title: "Cebu Landmasters Residential Properties",
  description:
    "Browse available Cebu Landmasters residential properties across Cebu. Find the right home for your budget and lifestyle.",
};

export default function PropertiesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div>
        <p className="text-sm font-semibold text-accent">Cebu Landmasters Properties</p>
        <h1 className="mt-1 text-3xl font-bold">Available Properties</h1>
        <p className="mt-2 text-muted-foreground">
          {PROJECTS.length} communities · Toledo · Danao · Cebu City · Mandaue
        </p>
      </div>

      <PropertiesGrid />
    </div>
  );
}
