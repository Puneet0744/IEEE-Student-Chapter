import { NextResponse } from "next/server";
import { sendContactNotificationEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";
import { createSupabaseServiceClient } from "@/lib/supabase/server";
import { contactInquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "anonymous";
    const rate = checkRateLimit(`contact:${ip}`, 6, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Please wait ${rate.retryAfterSeconds}s before sending another message.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactInquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Please check your inquiry fields.",
        },
        { status: 400 }
      );
    }

    const serviceClient = createSupabaseServiceClient();
    if (!serviceClient) {
      return NextResponse.json(
        {
          error:
            "Contact backend is not connected yet. Configure Supabase environment variables or email ieee.its.srm@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    const input = parsed.data;
    const { error } = await serviceClient.from("contact_inquiries").insert({
      full_name: input.full_name,
      email: input.email.toLowerCase().trim(),
      register_number_or_dept: input.register_number_or_dept || null,
      message: input.message || null,
    });

    if (error) {
      return NextResponse.json(
        { error: "Could not save your inquiry. Please try again." },
        { status: 500 }
      );
    }

    await sendContactNotificationEmail({
      fullName: input.full_name,
      email: input.email.toLowerCase().trim(),
      registerNumberOrDept: input.register_number_or_dept,
      message: input.message,
    });

    return NextResponse.json({
      ok: true,
      message: "Inquiry received! Our CTECH student chapter team will respond shortly.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error processing your message." },
      { status: 500 }
    );
  }
}
