-- PROPOSAL, not applied yet.
--
-- Adds max_distance (cosine; NULL keeps the previous behaviour) and makes
-- query_model filter on documents.embedding_model. Callers that send
-- query_embedding, query_model and match_count keep working unchanged.
--
-- Rollback: first DROP FUNCTION public.match_career_documents(vector, text, integer, double precision);
-- then run the baseline. Running the baseline alone leaves two overloads and breaks the call.
-- Check the live function's grants before applying: the baseline does not record them.

BEGIN;

-- Stop if filtering by model would silently hide rows that are searched today.
DO $guard$
BEGIN
  IF EXISTS (
    SELECT 1 FROM public.documents
    WHERE embedding_gemini IS NOT NULL
      AND chunk_id IS NOT NULL
      AND embedding_model IS DISTINCT FROM 'gemini-embedding-001'
  ) THEN
    RAISE EXCEPTION 'Some rows with embedding_gemini are not tagged gemini-embedding-001. Fix embedding_model first.';
  END IF;
END
$guard$;

-- A new parameter changes the signature; replacing without a drop would leave two overloads.
DROP FUNCTION IF EXISTS public.match_career_documents(vector, text, integer);

CREATE FUNCTION public.match_career_documents(
  query_embedding vector,
  query_model text,
  match_count integer DEFAULT 5,
  max_distance double precision DEFAULT NULL
)
 RETURNS TABLE(chunk_id text, content text, source text, title text, category text, chunk_index integer, distance double precision)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public', 'extensions'
AS $function$
  SELECT
    d.chunk_id, d.content, d.source, d.title, d.category, d.chunk_index,
    (d.embedding_gemini <=> query_embedding)::double precision
  FROM public.documents d
  WHERE d.embedding_gemini IS NOT NULL
    AND d.chunk_id IS NOT NULL
    AND d.embedding_model = query_model
    AND (max_distance IS NULL OR (d.embedding_gemini <=> query_embedding) <= max_distance)
  ORDER BY d.embedding_gemini <=> query_embedding
  LIMIT LEAST(GREATEST(COALESCE(match_count, 5), 1), 20);
$function$;

-- Dropping the function also dropped its grants. Only the server (service role) calls it.
REVOKE ALL ON FUNCTION public.match_career_documents(vector, text, integer, double precision)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.match_career_documents(vector, text, integer, double precision)
  TO service_role;

NOTIFY pgrst, 'reload schema';

COMMIT;
