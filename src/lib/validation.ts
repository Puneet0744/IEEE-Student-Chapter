import { z } from "zod";

export const eventRegistrationSchema = z.object({
  event_id: z.string().min(1, "Event selection is required"),
  full_name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(120, "Full name is too long"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(180),
  register_number: z
    .string()
    .trim()
    .min(5, "Enter your SRM Register Number")
    .max(40, "Register number is too long"),
  department: z
    .string()
    .trim()
    .min(2, "Department is required")
    .max(100),
  year_of_study: z.enum(["1st Year", "2nd Year", "3rd Year", "4th Year", "PG / PhD"]),
  phone: z
    .string()
    .trim()
    .max(25)
    .optional()
    .or(z.literal("")),
  ieee_member_id: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(z.literal("")),
  notes: z.string().trim().max(600).optional().or(z.literal("")),
});

export const recruitmentApplicationSchema = z.object({
  campaign_id: z.string().optional().nullable(),
  full_name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(120),
  email: z.string().trim().email("Enter a valid college or personal email").max(180),
  register_number: z
    .string()
    .trim()
    .min(5, "Register number is required")
    .max(40),
  department: z.string().trim().min(2, "Department is required").max(100),
  year_of_study: z.enum(["1st Year", "2nd Year", "3rd Year", "4th Year", "PG / PhD"]),
  phone: z.string().trim().min(8, "Enter a valid contact number").max(25),
  preferred_domain: z.string().trim().min(2, "Select your preferred domain").max(80),
  secondary_domain: z.string().trim().max(80).optional().or(z.literal("")),
  statement_of_interest: z
    .string()
    .trim()
    .min(25, "Please share at least 25 characters about your interest or background")
    .max(2000),
  portfolio_url: z
    .string()
    .trim()
    .url("Provide a valid https:// URL")
    .optional()
    .or(z.literal("")),
});

export const contactInquirySchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email address is required").max(180),
  register_number_or_dept: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export type EventRegistrationInput = z.infer<typeof eventRegistrationSchema>;
export type RecruitmentApplicationInput = z.infer<typeof recruitmentApplicationSchema>;
export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
