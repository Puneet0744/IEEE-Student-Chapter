"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, TicketCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatedButton } from "@/components/motion/AnimatedButton";
import {
  eventRegistrationSchema,
  type EventRegistrationInput,
} from "@/lib/validation";

export function EventRegistrationForm({
  eventId,
  eventTitle,
  registrationOpen,
  seatsRemaining,
}: {
  eventId: string;
  eventTitle: string;
  registrationOpen: boolean;
  seatsRemaining: number;
}) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EventRegistrationInput>({
    resolver: zodResolver(eventRegistrationSchema),
    defaultValues: {
      event_id: eventId,
      full_name: "",
      email: "",
      register_number: "",
      department: "Department of Computing Technologies (CTECH)",
      year_of_study: "2nd Year",
      phone: "",
      ieee_member_id: "",
      notes: "",
    },
  });

  const onSubmit = async (values: EventRegistrationInput) => {
    setServerError(null);
    setConfirmed(null);
    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || "Unable to complete registration.");
        return;
      }
      setConfirmed(
        json.message || `Your registration for ${eventTitle} is confirmed.`
      );
      reset({ ...values, full_name: "", email: "", register_number: "", phone: "", ieee_member_id: "", notes: "" });
    } catch {
      setServerError("Network error while submitting registration.");
    }
  };

  if (!registrationOpen || seatsRemaining <= 0) {
    return (
      <div className="rounded-2xl border border-[#A7B39A]/22 bg-[#1D211C] p-6">
        <p className="font-mono text-xs tracking-widest text-[#C4774A] uppercase">
          Registration Status
        </p>
        <h3 className="mt-1 font-display text-xl font-bold text-[#F3EFE5]">
          {seatsRemaining <= 0 ? "Capacity Reached" : "Registration Closed"}
        </h3>
        <p className="mt-2 text-sm text-[#C2BEB3]">
          Registrations are currently closed for {eventTitle}. You can still
          download the `.ics` calendar file or review the official dignitaries
          and poster.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-[#C4774A]/35 bg-[#1D211C] p-6 sm:p-7"
      noValidate
    >
      <input type="hidden" {...register("event_id")} />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A7B39A]/15 pb-4">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-[#C4774A] uppercase">
            No Account Required
          </p>
          <h3 className="mt-0.5 font-display text-xl font-bold text-[#F3EFE5]">
            Register for {eventTitle}
          </h3>
        </div>
        <span className="rounded-full border border-[#A7B39A]/30 bg-[#171A17] px-3 py-1 font-mono text-xs text-[#A7B39A]">
          {seatsRemaining} seats left
        </span>
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-[#C4774A]/60 bg-[#C4774A]/15 px-4 py-3 text-xs text-[#F3EFE5]"
        >
          {serverError}
        </div>
      )}

      {confirmed && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-[#A7B39A]/50 bg-[#343B32]/85 px-4 py-3 text-xs text-[#F3EFE5]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A7B39A]" />
          <span>{confirmed}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="reg-name"
            className="mb-1.5 block font-mono text-xs text-[#F3EFE5]"
          >
            Full Name *
          </label>
          <input
            id="reg-name"
            type="text"
            placeholder="Your full name"
            {...register("full_name")}
            className="w-full rounded-xl border border-[#A7B39A]/25 bg-[#171A17] px-3.5 py-2.5 text-sm text-[#F3EFE5] focus:border-[#C4774A] focus:outline-none"
          />
          {errors.full_name && (
            <p className="mt-1 text-xs text-[#E3A077]">
              {errors.full_name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-email"
            className="mb-1.5 block font-mono text-xs text-[#F3EFE5]"
          >
            College Email *
          </label>
          <input
            id="reg-email"
            type="email"
            placeholder="name@srmist.edu.in"
            {...register("email")}
            className="w-full rounded-xl border border-[#A7B39A]/25 bg-[#171A17] px-3.5 py-2.5 text-sm text-[#F3EFE5] focus:border-[#C4774A] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#E3A077]">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="reg-number"
            className="mb-1.5 block font-mono text-xs text-[#F3EFE5]"
          >
            SRM Register Number *
          </label>
          <input
            id="reg-number"
            type="text"
            placeholder="e.g. RA2311003010..."
            {...register("register_number")}
            className="w-full rounded-xl border border-[#A7B39A]/25 bg-[#171A17] px-3.5 py-2.5 text-sm text-[#F3EFE5] focus:border-[#C4774A] focus:outline-none"
          />
          {errors.register_number && (
            <p className="mt-1 text-xs text-[#E3A077]">
              {errors.register_number.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-year"
            className="mb-1.5 block font-mono text-xs text-[#F3EFE5]"
          >
            Year of Study *
          </label>
          <select
            id="reg-year"
            {...register("year_of_study")}
            className="w-full rounded-xl border border-[#A7B39A]/25 bg-[#171A17] px-3.5 py-2.5 text-sm text-[#F3EFE5] focus:border-[#C4774A] focus:outline-none"
          >
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
            <option value="PG / PhD">PG / PhD</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="reg-dept"
            className="mb-1.5 block font-mono text-xs text-[#F3EFE5]"
          >
            Department *
          </label>
          <input
            id="reg-dept"
            type="text"
            {...register("department")}
            className="w-full rounded-xl border border-[#A7B39A]/25 bg-[#171A17] px-3.5 py-2.5 text-sm text-[#F3EFE5] focus:border-[#C4774A] focus:outline-none"
          />
          {errors.department && (
            <p className="mt-1 text-xs text-[#E3A077]">
              {errors.department.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-ieee-id"
            className="mb-1.5 block font-mono text-xs text-[#F3EFE5]"
          >
            IEEE Member ID (Optional)
          </label>
          <input
            id="reg-ieee-id"
            type="text"
            placeholder="If already an IEEE member"
            {...register("ieee_member_id")}
            className="w-full rounded-xl border border-[#A7B39A]/25 bg-[#171A17] px-3.5 py-2.5 text-sm text-[#F3EFE5] focus:border-[#C4774A] focus:outline-none"
          />
        </div>
      </div>

      <AnimatedButton
        type="submit"
        disabled={isSubmitting}
        variant="copper"
        size="lg"
        icon="none"
        className="w-full"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Confirming Seat...</span>
          </>
        ) : (
          <>
            <TicketCheck className="h-4 w-4" />
            <span>Confirm Event Registration</span>
          </>
        )}
      </AnimatedButton>
    </form>
  );
}
