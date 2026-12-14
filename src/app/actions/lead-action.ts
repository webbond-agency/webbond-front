"use server";

import { z } from "zod";
import { sendNotification } from "./telegram-action";

const SERVICES = ["website", "seo", "logo", "ads", "other"] as const;

const LeadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().default(""),
  service: z.enum(SERVICES),
  message: z.string().trim().max(3000).optional().default(""),
  locale: z.enum(["da", "en"]),
  // Honeypot: real visitors never fill this hidden field.
  website: z.string().max(0).optional().default(""),
});

export type LeadInput = z.input<typeof LeadSchema>;

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function submitLead(
  input: LeadInput,
): Promise<{ ok: true } | { ok: false; error: "invalid" | "failed" }> {
  const parsed = LeadSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };
  const d = parsed.data;

  const lines = [
    "<b>🔔 New request from webbond.dk</b>",
    `<b>Name:</b> ${escapeHtml(d.name)}`,
    `<b>Email:</b> ${escapeHtml(d.email)}`,
    d.phone && `<b>Phone:</b> ${escapeHtml(d.phone)}`,
    `<b>Service:</b> ${d.service}`,
    `<b>Site language:</b> ${d.locale}`,
    d.message && `<b>Message:</b>\n${escapeHtml(d.message)}`,
  ].filter(Boolean);

  try {
    await sendNotification(lines.join("\n"), { parseMode: "HTML" });
    return { ok: true };
  } catch (error) {
    console.error("Lead notification failed:", error);
    return { ok: false, error: "failed" };
  }
}
