import { supabase } from "@/integrations/supabase/client";

export const STAGES = [
  "SME",
  "Peer Review",
  "Legal/Policy Review",
  "Medical Review",
  "CQO",
  "Survey",
  "Outline",
  "In Development",
  "Testing w/ Peer",
  "Testing w/ LMS Coordinator",
  "Published",
] as const;

export type StageName = (typeof STAGES)[number];

export interface Course {
  id: string;
  name: string;
  quarter: string | null;
  vertical: string | null;
  date_assigned: string | null;
  start_date: string | null;
  due_date: string | null;
  sme: string | null;
  sme_email: string | null;
  voice_over_artist: string | null;
  legal_review_contact: string | null;
  technical_tools: string | null;
  comments: string | null;
  lesson_plan: string | null;
  course_outline: string | null;
  uploaded_to_lms: string | null;
  progress_note: string | null;
  sharepoint_link: string | null;
  created_at: string;
  updated_at: string;
}

export interface CourseStage {
  id: string;
  course_id: string;
  stage_name: StageName;
  completed: boolean;
  completed_at: string | null;
  notes: string | null;
}

export interface CourseWithStages extends Course {
  stages: CourseStage[];
}

export async function fetchCourses(includePrivateDetails = false): Promise<CourseWithStages[]> {
  if (includePrivateDetails) {
    const { data: courses, error } = await supabase
      .from("courses")
      .select("*, course_stages(*)")
      .order("due_date", { ascending: true, nullsFirst: false });
    if (error) throw error;
    return (courses ?? []).map((c: any) => ({
      ...c,
      stages: (c.course_stages ?? []) as CourseStage[],
    }));
  }

  const [coursesResult, stagesResult] = await Promise.all([
    supabase
      .from("public_courses")
      .select("*")
      .order("due_date", { ascending: true, nullsFirst: false }),
    supabase.from("public_course_stages").select("*"),
  ]);
  if (coursesResult.error) throw coursesResult.error;
  if (stagesResult.error) throw stagesResult.error;

  const stagesByCourse = new Map<string, CourseStage[]>();
  const publicStages = (stagesResult.data ?? []) as unknown as CourseStage[];
  for (const stage of publicStages) {
    const courseStages = stagesByCourse.get(stage.course_id) ?? [];
    courseStages.push(stage);
    stagesByCourse.set(stage.course_id, courseStages);
  }

  const publicCourses = (coursesResult.data ?? []) as unknown as Array<Omit<Course, "sme_email">>;
  return publicCourses.map((course) => ({
    ...course,
    sme_email: null,
    stages: stagesByCourse.get(course.id) ?? [],
  }));
}

export async function fetchCourse(id: string, includePrivateDetails = false): Promise<CourseWithStages | null> {
  if (includePrivateDetails) {
    const { data, error } = await supabase
      .from("courses")
      .select("*, course_stages(*)")
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    return { ...(data as any), stages: ((data as any).course_stages ?? []) as CourseStage[] };
  }

  const [courseResult, stagesResult] = await Promise.all([
    supabase.from("public_courses").select("*").eq("id", id).maybeSingle(),
    supabase.from("public_course_stages").select("*").eq("course_id", id),
  ]);
  if (courseResult.error) throw courseResult.error;
  if (stagesResult.error) throw stagesResult.error;
  if (!courseResult.data) return null;
  return {
    ...(courseResult.data as unknown as Omit<Course, "sme_email">),
    sme_email: null,
    stages: (stagesResult.data ?? []) as unknown as CourseStage[],
  };
}

export function progressOf(stages: CourseStage[]): { done: number; total: number; pct: number } {
  const total = STAGES.length;
  const done = stages.filter((s) => s.completed).length;
  return { done, total, pct: Math.round((done / total) * 100) };
}

export function formatDate(d: string | null | undefined): string {
  if (!d) return "—";
  try {
    // Parse YYYY-MM-DD as a local calendar date to avoid UTC->local day shift
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d);
    const date = m
      ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
      : new Date(d);
    return date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return d;
  }
}