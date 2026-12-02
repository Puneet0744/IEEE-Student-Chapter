import {
  SEED_ACHIEVEMENTS,
  SEED_ACTIVITIES,
  SEED_ANNOUNCEMENTS,
  SEED_EVENTS,
  SEED_GALLERY,
  SEED_PROJECTS,
  SEED_RECRUITMENT_CAMPAIGNS,
  SEED_SITE_SETTINGS,
  SEED_TEAM_MEMBERS,
} from "@/data/ieee-srm-seed";
import {
  createSupabasePublicClient,
  createSupabaseServiceClient,
} from "./supabase/server";
import type {
  Announcement,
  ChapterAchievement,
  ChapterActivity,
  ChapterEvent,
  ChapterProject,
  GalleryItem,
  RecruitmentCampaign,
  SiteSettings,
  TeamMember,
} from "@/types/database";

export async function getPublicSiteSettings(): Promise<SiteSettings> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return SEED_SITE_SETTINGS;

  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error || !data) return SEED_SITE_SETTINGS;
    return data as SiteSettings;
  } catch {
    return SEED_SITE_SETTINGS;
  }
}

export async function getPublicEvents(): Promise<ChapterEvent[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return SEED_EVENTS;

  try {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("published", true)
      .eq("archived", false)
      .order("starts_at", { ascending: false });

    if (error || !data || data.length === 0) return SEED_EVENTS;

    const events = data as ChapterEvent[];
    const serviceClient = createSupabaseServiceClient();
    if (serviceClient) {
      const { data: counts } = await serviceClient
        .from("event_registrations")
        .select("event_id")
        .eq("status", "confirmed");

      if (counts) {
        const countMap = new Map<string, number>();
        for (const row of counts) {
          countMap.set(row.event_id, (countMap.get(row.event_id) ?? 0) + 1);
        }
        return events.map((evt) => ({
          ...evt,
          registered_count: countMap.get(evt.id) ?? 0,
        }));
      }
    }

    return events;
  } catch {
    return SEED_EVENTS;
  }
}

export async function getPublicEventBySlug(slug: string): Promise<ChapterEvent | null> {
  const events = await getPublicEvents();
  return events.find((e) => e.slug === slug) ?? null;
}

export async function getPublicTeamMembers(): Promise<TeamMember[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return SEED_TEAM_MEMBERS;

  try {
    const { data, error } = await supabase
      .from("team_members")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return SEED_TEAM_MEMBERS;
    return data as TeamMember[];
  } catch {
    return SEED_TEAM_MEMBERS;
  }
}

export async function getPublicActivities(): Promise<ChapterActivity[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return SEED_ACTIVITIES;

  try {
    const { data, error } = await supabase
      .from("activities")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return SEED_ACTIVITIES;
    return data as ChapterActivity[];
  } catch {
    return SEED_ACTIVITIES;
  }
}

export async function getPublicProjects(): Promise<ChapterProject[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return SEED_PROJECTS;

  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("published", true)
      .neq("status", "archived")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return SEED_PROJECTS;
    return data as ChapterProject[];
  } catch {
    return SEED_PROJECTS;
  }
}

export async function getPublicAchievements(): Promise<ChapterAchievement[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return SEED_ACHIEVEMENTS;

  try {
    const { data, error } = await supabase
      .from("achievements")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return SEED_ACHIEVEMENTS;
    return data as ChapterAchievement[];
  } catch {
    return SEED_ACHIEVEMENTS;
  }
}

export async function getPublicGallery(): Promise<GalleryItem[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return SEED_GALLERY;

  try {
    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) return SEED_GALLERY;
    return data as GalleryItem[];
  } catch {
    return SEED_GALLERY;
  }
}

export async function getPublicAnnouncements(): Promise<Announcement[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return SEED_ANNOUNCEMENTS;

  try {
    const { data, error } = await supabase
      .from("announcements")
      .select("*")
      .eq("is_active", true)
      .order("priority", { ascending: true });

    if (error || !data || data.length === 0) return SEED_ANNOUNCEMENTS;
    return data as Announcement[];
  } catch {
    return SEED_ANNOUNCEMENTS;
  }
}

export async function getPublicRecruitmentCampaigns(): Promise<RecruitmentCampaign[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return SEED_RECRUITMENT_CAMPAIGNS;

  try {
    const { data, error } = await supabase
      .from("recruitment_campaigns")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) return SEED_RECRUITMENT_CAMPAIGNS;
    return data as RecruitmentCampaign[];
  } catch {
    return SEED_RECRUITMENT_CAMPAIGNS;
  }
}
