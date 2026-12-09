CREATE OR REPLACE FUNCTION public.match_career_documents(query_embedding vector, query_model text, match_count integer DEFAULT 5)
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
  ORDER BY d.embedding_gemini <=> query_embedding
  LIMIT LEAST(GREATEST(COALESCE(match_count, 5), 1), 20);
$function$
