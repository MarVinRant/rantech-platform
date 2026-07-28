import type { ServiceType } from "@/types/service";

export type PortfolioCase = {
  id: string;
  title: string;
  segment: string;
  type: ServiceType;
  summary: string;
};
