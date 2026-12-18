import { z } from "zod";

export const PREDICTION_TYPE_OPTIONS = [
  { value: "", label: "All types" },
  { value: "placement", label: "Placement" },
  { value: "attrition", label: "Attrition" },
];

export const PAGE_SIZE_OPTIONS = [10, 20, 50];

export const predictionHistoryFilterSchema = z
  .object({
    type: z.enum(["", "placement", "attrition"]),
    from: z.string(),
    to: z.string(),
  })
  .refine(
    (values) => {
      if (!values.from || !values.to) return true;
      return values.from <= values.to;
    },
    {
      path: ["to"],
      message: "End date cannot be earlier than start date.",
    },
  );
