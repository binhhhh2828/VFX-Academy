import { NextResponse } from "next/server";
import { z } from "zod";

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Họ tên tối thiểu 2 ký tự").max(100),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s.-]/g, ""))
    .refine(
      (v) => /^(\+84|0)[0-9]{8,10}$/.test(v),
      "Số điện thoại không hợp lệ"
    ),
  course: z.enum(["trial", "basic", "advanced", "career", "undecided"]),
  shift: z.enum(["sang", "chieu", "linh-hoat"]).default("sang"),
  note: z.string().trim().max(500).optional().default(""),
  website: z.string().optional().default(""),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Thông tin chưa hợp lệ.",
        },
        { status: 400 }
      );
    }

    // Honeypot check — âm thầm chấp nhận nếu bot điền
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true, id: "accepted" });
    }

    const record = {
      id: `VFX-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      fullName: parsed.data.fullName,
      phone: parsed.data.phone,
      course: parsed.data.course,
      shift: parsed.data.shift,
      note: parsed.data.note,
    };

    // Sẵn sàng gắn Webhook CRM / Google Sheets / Telegram qua biến môi trường
    const webhookUrl = process.env.VFX_ACADEMY_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      }).catch((err) => {
        console.error("[VFX ACADEMY] Webhook forwarding error:", err);
      });
    }

    console.info("[VFX ACADEMY] New consultation lead:", record);

    return NextResponse.json({ ok: true, id: record.id });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Yêu cầu không hợp lệ. Vui lòng thử lại." },
      { status: 400 }
    );
  }
}
