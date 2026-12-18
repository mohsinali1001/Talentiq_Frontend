import { z } from "zod";
import { academicProfileSchema } from "../../profile/schemas/profile.schema.js";

export const SUPPORTED_ALGORITHMS = [
  {
    value: "astar",
    label: "A* Search",
    summary: "Heuristic-guided shortest effort path",
  },
  {
    value: "ucs",
    label: "Uniform Cost Search",
    summary: "Minimum total effort weeks",
  },
  {
    value: "bfs",
    label: "Breadth-First Search",
    summary: "Fewest intermediate skill steps",
  },
  {
    value: "greedy",
    label: "Greedy Best-First Search",
    summary: "Fast hop-distance guided search",
  },
];

export const ALGORITHM_LABELS = Object.fromEntries(
  SUPPORTED_ALGORITHMS.map((item) => [item.value, item.label]),
);

export const careerPathSearchSchema = z.object({
  role_slug: z
    .string()
    .trim()
    .min(1, "Please select a target career role.")
    .max(100, "Role slug must be 100 characters or fewer."),
  algorithm: z.enum(["ucs", "bfs", "astar", "greedy"], {
    error: "Please select a supported search algorithm.",
  }),
});

export const careerPathCompareSchema = z.object({
  role_slug: z
    .string()
    .trim()
    .min(1, "Please select a target career role.")
    .max(100, "Role slug must be 100 characters or fewer."),
});

export const placementWhatIfSchema = z.object({
  baseline: academicProfileSchema,
  simulated: academicProfileSchema,
});
