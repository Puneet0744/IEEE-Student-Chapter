"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import {
  contactInquirySchema,
  type ContactInquiryInput,
} from "@/lib/validation";

export function ContactInquiryForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInquiryInput>({
    resolver: zodResolver(contactInquirySchema),
    defaultValues: {
      full_name: "",
      email: "",
      register_number_or_dept: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactInquiryInput) => {
    setServerError(null);
    setSuccessMessage(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || "Unable to send inquiry.");
        return;
      }
      setSuccessMessage(json.message || "Message received!");
      reset();
    } catch {
      setServerError("Network error occurred. Please try again.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-[#A7B39A]/22 bg-[#1D211C]/95 p-6 sm:p-8"
      noValidate
    >
      <div>
        <p className="font-mono text-[11px] tracking-[0.16em] text-[#C4774A] uppercase">
          Connect With Us
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold text-[#F3EFE5]">
          Society Membership &amp; Event Inquiries
        </h3>
        <p className="mt-1.5 text-sm text-[#C2BEB3]">
          Fill in your details to register interest in society activities,
          projects, or events.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-[#C4774A]/60 bg-[#C4774A]/15 px-4 py-3 text-xs text-[#F3EFE5]"
        >
          {serverError}
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-[#A7B39A]/50 bg-[#343B32]/85 px-4 py-3 text-xs text-[#F3EFE5]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A7B39A]" />
          <span>{successMessage}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-full-name"
            className="mb-1.5 block font-mono text-xs text-[#F3EFE5]"
          >
            Full Name *
          </label>
          <input
            id="contact-full-name"
            type="text"
            placeholder="e.g. Alex Johnson"
            {...register("full_name")}
            className="w-full rounded-xl border border-[#A7B39A]/25 bg-[#171A17] px-3.5 py-2.5 text-sm text-[#F3EFE5] placeholder:text-[#A7B39A]/45 focus:border-[#C4774A] focus:outline-none"
          />
          {errors.full_name && (
            <p className="mt-1 text-xs text-[#E3A077]">
              {errors.full_name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-xs text-[#F3EFE5]"
          >
            College Email *
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="name@srmist.edu.in"
            {...register("email")}
            className="w-full rounded-xl border border-[#A7B39A]/25 bg-[#171A17] px-3.5 py-2.5 text-sm text-[#F3EFE5] placeholder:text-[#A7B39A]/45 focus:border-[#C4774A] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#E3A077]">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-reg"
          className="mb-1.5 block font-mono text-xs text-[#F3EFE5]"
        >
          Register Number / Department (Optional)
        </label>
        <input
          id="contact-reg"
          type="text"
          placeholder="e.g. RA2311003010..., CTECH"
          {...register("register_number_or_dept")}
          className="w-full rounded-xl border border-[#A7B39A]/25 bg-[#171A17] px-3.5 py-2.5 text-sm text-[#F3EFE5] placeholder:text-[#A7B39A]/45 focus:border-[#C4774A] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-xs text-[#F3EFE5]"
        >
          Message / Queries (Optional)
        </label>
        <textarea
          id="contact-message"
          rows={4}
          placeholder="e.g. Inquiring about student chapter membership or research tracks..."
          {...register("message")}
          className="w-full rounded-xl border border-[#A7B39A]/25 bg-[#171A17] px-3.5 py-2.5 text-sm text-[#F3EFE5] placeholder:text-[#A7B39A]/45 focus:border-[#C4774A] focus:outline-none"
        />
      </div>

      <AnimatedButton
        type="submit"
        disabled={isSubmitting}
        variant="copper"
        size="lg"
        icon="none"
        className="w-full sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Send Message</span>
          </>
        )}
      </AnimatedButton>
    </form>
  );
}
