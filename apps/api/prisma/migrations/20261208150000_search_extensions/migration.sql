-- Tìm kiếm không dấu (FN-09): unaccent + pg_trgm.
CREATE EXTENSION IF NOT EXISTS unaccent;
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- unaccent không IMMUTABLE nên bọc lại để dùng được trong chỉ mục.
CREATE OR REPLACE FUNCTION immutable_unaccent(text) RETURNS text
  LANGUAGE sql IMMUTABLE PARALLEL SAFE STRICT
  AS $$ SELECT public.unaccent('public.unaccent', $1) $$;

CREATE INDEX "Job_title_trgm_idx" ON "Job"
  USING GIN (immutable_unaccent(lower("title")) gin_trgm_ops);
CREATE INDEX "Job_description_trgm_idx" ON "Job"
  USING GIN (immutable_unaccent(lower(coalesce("description", ''))) gin_trgm_ops);
