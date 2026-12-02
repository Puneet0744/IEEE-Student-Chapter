import { NextResponse } from "next/server";
import { sendEventRegistrationEmails } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";
import { createSupabaseServiceClient } from "@/lib/supabase/server";
import { formatEventDate } from "@/lib/utils";
import { eventRegistrationSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "anonymous";
    const rate = checkRateLimit(`reg:${ip}`, 6, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many registration attempts. Please try again in ${rate.retryAfterSeconds}s.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = eventRegistrationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid registration details.",
        },
        { status: 400 }
      );
    }

    const serviceClient = createSupabaseServiceClient();
    if (!serviceClient) {
      return NextResponse.json(
        {
          error:
            "Registration database is not connected yet. Configure Supabase environment variables to accept live registrations.",
        },
        { status: 503 }
      );
    }

    const input = parsed.data;

    const { data: rpcResult, error: rpcError } = await serviceClient.rpc(
      "register_for_event_atomic",
      {
        p_event_id: input.event_id,
        p_full_name: input.full_name,
        p_email: input.email,
        p_register_number: input.register_number,
        p_department: input.department,
        p_year_of_study: input.year_of_study,
        p_phone: input.phone || null,
        p_ieee_member_id: input.ieee_member_id || null,
        p_notes: input.notes || null,
      }
    );

    if (rpcError) {
      return NextResponse.json(
        { error: "Unable to process registration right now." },
        { status: 500 }
      );
    }

    const result = rpcResult as {
      ok: boolean;
      code?: string;
      message?: string;
      registration_id?: string;
      remaining?: number;
    };

    if (!result?.ok) {
      const status =
        result?.code === "CAPACITY_FULL" || result?.code === "DUPLICATE_REGISTRATION"
          ? 409
          : result?.code === "EVENT_NOT_FOUND"
          ? 404
          : 400;

      return NextResponse.json(
        { error: result?.message || "Registration could not be completed." },
        { status }
      );
    }

    const { data: eventRow } = await serviceClient
      .from("events")
      .select("title, venue, starts_at")
      .eq("id", input.event_id)
      .maybeSingle();

    if (eventRow) {
      await sendEventRegistrationEmails({
        fullName: input.full_name,
        email: input.email,
        registerNumber: input.register_number.toUpperCase(),
        department: input.department,
        eventTitle: eventRow.title,
        eventVenue: eventRow.venue,
        eventDateFormatted: formatEventDate(eventRow.starts_at),
      });
    }

    return NextResponse.json({
      ok: true,
      registration_id: result.registration_id,
      remaining: result.remaining,
      message: "Registration confirmed! Check your email for event details.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error while submitting registration." },
      { status: 500 }
    );
  }
}
