import { z } from "zod";

const flag = z
  .enum(["true", "false"])
  .default("false")
  .transform((value) => value === "true");

const schema = z.object({
  appName: z.string().min(1),
  appUrl: z.url().transform((value) => value.replace(/\/+$/, "")),
  apiUrl: z.url().transform((value) => value.replace(/\/+$/, "")),
  // Server only (login/refresh routes). Set it when the Next server reaches the backend at a
  // different address than the browser does, e.g. inside Docker. Optional.
  internalApiUrl: z
    .url()
    .transform((value) => value.replace(/\/+$/, ""))
    .optional(),
  skipNgrokWarning: flag,
  supportEmail: z.email(),
  maxImageMb: z.coerce.number().positive(),
});

const parsed = schema.safeParse({
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "Reelcast",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  apiUrl: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1",
  internalApiUrl: process.env.API_INTERNAL_URL || undefined,
  skipNgrokWarning: process.env.NEXT_PUBLIC_API_SKIP_NGROK_WARNING,
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "support@example.com",
  maxImageMb: process.env.NEXT_PUBLIC_MAX_IMAGE_MB ?? "10",
});

if (!parsed.success) {
  const issues = parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`);
  throw new Error(`Invalid environment configuration. ${issues.join("; ")}`);
}

export const env = parsed.data;