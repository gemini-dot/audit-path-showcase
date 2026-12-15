CREATE TABLE public.family_tickets (
 id uuid PRIMARY KEY,
 reference text NOT NULL UNIQUE,
 recipient text NOT NULL CHECK (recipient IN ('gemini','roshni','hayden')),
 sender_name text NOT NULL CHECK (char_length(sender_name) BETWEEN 1 AND 100),
 sender_email text NOT NULL CHECK (char_length(sender_email) BETWEEN 3 AND 254),
 subject text NOT NULL CHECK (char_length(subject) BETWEEN 1 AND 160),
 message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 5000),
 client_hash text NOT NULL,
 notification_status text NOT NULL DEFAULT 'pending' CHECK (notification_status IN ('pending','sent','unavailable','suppressed')),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.family_tickets TO service_role;
REVOKE ALL ON public.family_tickets FROM anon, authenticated;
ALTER TABLE public.family_tickets ENABLE ROW LEVEL SECURITY;
CREATE INDEX family_tickets_client_created_idx ON public.family_tickets(client_hash, created_at DESC);
CREATE INDEX family_tickets_email_created_idx ON public.family_tickets(sender_email, created_at DESC);
CREATE FUNCTION public.submit_family_ticket(p_id uuid, p_recipient text, p_name text, p_email text, p_subject text, p_message text, p_client_hash text)
RETURNS TABLE(ticket_reference text, is_new boolean)
LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE existing_reference text; new_reference text;
BEGIN
 PERFORM pg_advisory_xact_lock(hashtextextended('family-client:' || p_client_hash, 0));
 PERFORM pg_advisory_xact_lock(hashtextextended('family-email:' || p_email, 0));
 SELECT reference INTO existing_reference FROM public.family_tickets WHERE id = p_id;
 IF existing_reference IS NOT NULL THEN RETURN QUERY SELECT existing_reference, false; RETURN; END IF;
 IF (SELECT count(*) FROM public.family_tickets WHERE client_hash = p_client_hash AND created_at > now() - interval '1 hour') >= 5
 OR (SELECT count(*) FROM public.family_tickets WHERE sender_email = p_email AND created_at > now() - interval '1 hour') >= 5 THEN
 RAISE EXCEPTION 'family_rate_limited' USING ERRCODE = 'P0001';
 END IF;
 new_reference := 'FAM-' || upper(replace(p_id::text, '-', ''));
 INSERT INTO public.family_tickets(id, reference, recipient, sender_name, sender_email, subject, message, client_hash)
 VALUES(p_id, new_reference, p_recipient, p_name, p_email, p_subject, p_message, p_client_hash);
 RETURN QUERY SELECT new_reference, true;
END;
$$;
REVOKE ALL ON FUNCTION public.submit_family_ticket(uuid,text,text,text,text,text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_family_ticket(uuid,text,text,text,text,text,text) TO service_role;