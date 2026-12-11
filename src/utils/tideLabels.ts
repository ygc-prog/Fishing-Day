

import type { TideEvent } from "../types/condition";

export const TIDE_EVENT_LABELS: Record<TideEvent["type"], string> ={
  high: "満潮",
  low: "干潮"
};