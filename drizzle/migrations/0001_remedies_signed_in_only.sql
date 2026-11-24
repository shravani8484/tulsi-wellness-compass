DROP POLICY IF EXISTS "Anyone can read remedies" ON public.remedies;
REVOKE SELECT ON public.remedies FROM anon;
CREATE POLICY "Signed-in users read remedies" ON public.remedies FOR SELECT TO authenticated USING (auth.uid() IS NOT NULL);