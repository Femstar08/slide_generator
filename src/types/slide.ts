export interface ChartData {
  type: "pie" | "bar" | "scatter";
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor?: string[];
    }[];
  };
  options?: Record<string, unknown>;
}

export interface SlideBlueprint {
  type: "title" | "kpi-grid" | "timeline" | "two-column" | "process-flow";
  title: string;
  content: Record<string, unknown>;
  chartData?: ChartData;
}

export interface PresentationBlueprint {
  title: string;
  slides: SlideBlueprint[];
  brandId: string;
}