import { NextResponse } from "next/server";
import { sendRecruitmentApplicationEmails } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";
import { createSupabaseServiceClient } from "@/lib/supabase/server";
import { recruitmentApplicationSchema } from "@/lib/validation";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "anonymous";
    const rate = checkRateLimit(`app:${ip}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many application submissions. Please retry after ${rate.retryAfterSeconds}s.`,
        },
        { status: 429 }
      );
    }

    const contentType = request.headers.get("content-type") || "";
    let rawPayload: Record<string, unknown> = {};
    let resumeFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      rawPayload = {
        campaign_id: formData.get("campaign_id")?.toString() || null,
        full_name: formData.get("full_name")?.toString() || "",
        email: formData.get("email")?.toString() || "",
        register_number: formData.get("register_number")?.toString() || "",
        department: formData.get("department")?.toString() || "",
        year_of_study: formData.get("year_of_study")?.toString() || "",
        phone: formData.get("phone")?.toString() || "",
        preferred_domain: formData.get("preferred_domain")?.toString() || "",
        secondary_domain: formData.get("secondary_domain")?.toString() || "",
        statement_of_interest:
          formData.get("statement_of_interest")?.toString() || "",
        portfolio_url: formData.get("portfolio_url")?.toString() || "",
      };
      const fileEntry = formData.get("resume");
      if (fileEntry instanceof File && fileEntry.size > 0) {
        resumeFile = fileEntry;
      }
    } else {
      rawPayload = await request.json();
    }

    const parsed = recruitmentApplicationSchema.safeParse(rawPayload);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check your application fields.",
        },
        { status: 400 }
      );
    }

    if (resumeFile) {
      if (resumeFile.size > MAX_RESUME_BYTES) {
        return NextResponse.json(
          { error: "Resume file must be 5 MB or smaller." },
          { status: 400 }
        );
      }
      if (!ALLOWED_MIME_TYPES.has(resumeFile.type)) {
        return NextResponse.json(
          { error: "Resume must be a PDF or Word (.doc/.docx) document." },
          { status: 400 }
        );
      }
    }

    const serviceClient = createSupabaseServiceClient();
    if (!serviceClient) {
      return NextResponse.json(
        {
          error:
            "Application database is not connected yet. Configure Supabase environment variables to accept live student applications.",
        },
        { status: 503 }
      );
    }

    const data = parsed.data;
    const normalizedEmail = data.email.toLowerCase().trim();

    let campaignTitle = "Student Chapter Domain & Research Interest Intake";
    let validCampaignId: string | null = null;

    if (data.campaign_id) {
      const { data: camp } = await serviceClient
        .from("recruitment_campaigns")
        .select("id, title, is_open, published")
        .eq("id", data.campaign_id)
        .maybeSingle();

      if (camp) {
        if (!camp.published || !camp.is_open) {
          return NextResponse.json(
            { error: "This recruitment campaign is currently closed." },
            { status: 400 }
          );
        }
        validCampaignId = camp.id;
        campaignTitle = camp.title;
      }
    }

    // Duplicate protection
    const dupQuery = serviceClient
      .from("applications")
      .select("id")
      .eq("email", normalizedEmail);

    const { data: existing } = validCampaignId
      ? await dupQuery.eq("campaign_id", validCampaignId).maybeSingle()
      : await dupQuery.is("campaign_id", null).maybeSingle();

    if (existing) {
      return NextResponse.json(
        {
          error:
            "An application with this email has already been submitted for this cycle.",
        },
        { status: 409 }
      );
    }

    let resumePath: string | null = null;
    if (resumeFile) {
      const ext = resumeFile.name.split(".").pop()?.toLowerCase() || "pdf";
      const safeName = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
      const buffer = Buffer.from(await resumeFile.arrayBuffer());

      const { error: uploadError } = await serviceClient.storage
        .from("application-resumes")
        .upload(safeName, buffer, {
          contentType: resumeFile.type,
          upsert: false,
        });

      if (uploadError) {
        return NextResponse.json(
          { error: "Failed to securely upload resume file." },
          { status: 500 }
        );
      }
      resumePath = safeName;
    }

    const { data: created, error: insertError } = await serviceClient
      .from("applications")
      .insert({
        campaign_id: validCampaignId,
        full_name: data.full_name,
        email: normalizedEmail,
        register_number: data.register_number.toUpperCase().trim(),
        department: data.department,
        year_of_study: data.year_of_study,
        phone: data.phone,
        preferred_domain: data.preferred_domain,
        secondary_domain: data.secondary_domain || null,
        statement_of_interest: data.statement_of_interest,
        portfolio_url: data.portfolio_url || null,
        resume_path: resumePath,
        status: "submitted",
      })
      .select("id")
      .single();

    if (insertError) {
      return NextResponse.json(
        { error: "Unable to record application. Please retry." },
        { status: 500 }
      );
    }

    await sendRecruitmentApplicationEmails({
      fullName: data.full_name,
      email: normalizedEmail,
      registerNumber: data.register_number.toUpperCase().trim(),
      department: data.department,
      preferredDomain: data.preferred_domain,
      campaignTitle,
    });

    return NextResponse.json({
      ok: true,
      application_id: created.id,
      message: "Your application has been submitted! A confirmation email has been sent.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error submitting application." },
      { status: 500 }
    );
  }
}
