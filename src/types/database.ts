export type EventCategory =
  | "ceremony"
  | "keynote"
  | "workshop"
  | "reading_circle"
  | "code_sprint"
  | "symposium";

export type EventDisplayStatus = "upcoming" | "ongoing" | "completed";

export interface EventDignitary {
  roleLabel: string;
  name: string;
  designation: string;
}

export interface ChapterEvent {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: EventCategory;
  starts_at: string;
  ends_at: string | null;
  venue: string;
  chief_guest: string | null;
  chief_guest_title: string | null;
  theme: string | null;
  department: string;
  poster_url: string | null;
  dignitaries: EventDignitary[];
  capacity: number;
  registration_open: boolean;
  published: boolean;
  archived: boolean;
  registered_count?: number;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  full_name: string;
  role: string;
  domain: string;
  category: "faculty" | "student";
  designation: string | null;
  department: string;
  quote: string | null;
  bio: string | null;
  image_url: string;
  linkedin_url: string | null;
  github_url: string | null;
  display_order: number;
  published: boolean;
}

export interface ChapterActivity {
  id: string;
  pillar_number: string;
  domain_tag: string;
  title: string;
  track_label: string;
  summary: string;
  bullets: string[];
  display_order: number;
  published: boolean;
}

export interface ChapterProject {
  id: string;
  slug: string;
  title: string;
  domain: string;
  status: "planned" | "active" | "completed" | "archived";
  summary: string;
  technologies: string[];
  lead_team: string;
  repo_url: string | null;
  published: boolean;
  created_at: string;
}

export interface ChapterAchievement {
  id: string;
  source_badge: string;
  survey_name: string;
  year: string;
  highlight_rank: string;
  highlight_label: string;
  category: "institutional_ranking" | "accreditation" | "chapter_milestone";
  breakdown: { category: string; rank: string }[];
  display_order: number;
  published: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: "ceremony" | "workshop" | "team" | "campus";
  image_url: string;
  event_id: string | null;
  captured_on: string | null;
  published: boolean;
  display_order: number;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  badge: string;
  link_url: string | null;
  link_label: string | null;
  is_active: boolean;
  priority: number;
  created_at: string;
}

export interface RecruitmentCampaign {
  id: string;
  title: string;
  cycle_label: string;
  description: string;
  domains: string[];
  deadline: string | null;
  is_open: boolean;
  published: boolean;
  created_at: string;
}

export interface EventRegistration {
  id: string;
  event_id: string;
  full_name: string;
  email: string;
  register_number: string;
  department: string;
  year_of_study: string;
  phone: string | null;
  ieee_member_id: string | null;
  notes: string | null;
  status: "confirmed" | "cancelled";
  checked_in: boolean;
  checked_in_at: string | null;
  created_at: string;
}

export interface RecruitmentApplication {
  id: string;
  campaign_id: string | null;
  full_name: string;
  email: string;
  register_number: string;
  department: string;
  year_of_study: string;
  phone: string;
  preferred_domain: string;
  secondary_domain: string | null;
  statement_of_interest: string;
  portfolio_url: string | null;
  resume_path: string | null;
  status: "submitted" | "under_review" | "shortlisted" | "accepted" | "rejected";
  reviewer_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContactInquiry {
  id: string;
  full_name: string;
  email: string;
  register_number_or_dept: string | null;
  message: string | null;
  status: "new" | "reviewed" | "resolved";
  created_at: string;
}

export interface SiteSettings {
  id: string;
  chapter_name: string;
  chapter_subtitle: string;
  institution_name: string;
  department_name: string;
  school_name: string;
  ieee_section: string;
  theme_motto: string;
  hero_headline: string;
  hero_lead: string;
  contact_email: string;
  contact_address: string;
  office_location: string;
  linkedin_url: string;
  instagram_url: string;
  ieee_madras_url: string;
  srm_url: string;
  gallery_placeholder_note: string;
  updated_at: string;
}
