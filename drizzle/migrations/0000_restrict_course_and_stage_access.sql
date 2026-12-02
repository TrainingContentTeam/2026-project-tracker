CREATE TYPE public.app_role AS ENUM ('admin', 'editor');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (user_id = (select auth.uid()));

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  );
$$;

REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'editor'::public.app_role
FROM auth.users
ON CONFLICT (user_id, role) DO NOTHING;

CREATE VIEW public.public_courses AS
SELECT
  id,
  name,
  quarter,
  vertical,
  date_assigned,
  start_date,
  due_date,
  sme,
  voice_over_artist,
  legal_review_contact,
  technical_tools,
  comments,
  lesson_plan,
  course_outline,
  uploaded_to_lms,
  progress_note,
  sharepoint_link,
  created_at,
  updated_at
FROM public.courses;

COMMENT ON VIEW public.public_courses IS 'Intentional public read-only projection of courses; excludes private SME email addresses.';

CREATE VIEW public.public_course_stages AS
SELECT
  id,
  course_id,
  stage_name,
  completed,
  completed_at,
  notes,
  created_at,
  updated_at
FROM public.course_stages;

COMMENT ON VIEW public.public_course_stages IS 'Intentional public read-only projection of course production stages.';

GRANT SELECT ON public.public_courses TO anon, authenticated;
GRANT SELECT ON public.public_course_stages TO anon, authenticated;

REVOKE SELECT ON public.courses FROM anon;
REVOKE SELECT ON public.course_stages FROM anon;

DROP POLICY "Anyone can read courses" ON public.courses;
DROP POLICY "Authenticated users can insert courses" ON public.courses;
DROP POLICY "Authenticated users can update courses" ON public.courses;
DROP POLICY "Authenticated users can delete courses" ON public.courses;

CREATE POLICY "Approved users can read private courses"
ON public.courses
FOR SELECT
TO authenticated
USING (
  (select public.has_role((select auth.uid()), 'editor'))
  OR (select public.has_role((select auth.uid()), 'admin'))
);

CREATE POLICY "Approved users can insert courses"
ON public.courses
FOR INSERT
TO authenticated
WITH CHECK (
  (select public.has_role((select auth.uid()), 'editor'))
  OR (select public.has_role((select auth.uid()), 'admin'))
);

CREATE POLICY "Approved users can update courses"
ON public.courses
FOR UPDATE
TO authenticated
USING (
  (select public.has_role((select auth.uid()), 'editor'))
  OR (select public.has_role((select auth.uid()), 'admin'))
)
WITH CHECK (
  (select public.has_role((select auth.uid()), 'editor'))
  OR (select public.has_role((select auth.uid()), 'admin'))
);

CREATE POLICY "Approved users can delete courses"
ON public.courses
FOR DELETE
TO authenticated
USING (
  (select public.has_role((select auth.uid()), 'editor'))
  OR (select public.has_role((select auth.uid()), 'admin'))
);

DROP POLICY "Anyone can read stages" ON public.course_stages;
DROP POLICY "Authenticated users can insert stages" ON public.course_stages;
DROP POLICY "Authenticated users can update stages" ON public.course_stages;
DROP POLICY "Authenticated users can delete stages" ON public.course_stages;

CREATE POLICY "Approved users can read private stages"
ON public.course_stages
FOR SELECT
TO authenticated
USING (
  (select public.has_role((select auth.uid()), 'editor'))
  OR (select public.has_role((select auth.uid()), 'admin'))
);

CREATE POLICY "Approved users can insert stages"
ON public.course_stages
FOR INSERT
TO authenticated
WITH CHECK (
  (select public.has_role((select auth.uid()), 'editor'))
  OR (select public.has_role((select auth.uid()), 'admin'))
);

CREATE POLICY "Approved users can update stages"
ON public.course_stages
FOR UPDATE
TO authenticated
USING (
  (select public.has_role((select auth.uid()), 'editor'))
  OR (select public.has_role((select auth.uid()), 'admin'))
)
WITH CHECK (
  (select public.has_role((select auth.uid()), 'editor'))
  OR (select public.has_role((select auth.uid()), 'admin'))
);

CREATE POLICY "Approved users can delete stages"
ON public.course_stages
FOR DELETE
TO authenticated
USING (
  (select public.has_role((select auth.uid()), 'editor'))
  OR (select public.has_role((select auth.uid()), 'admin'))
);