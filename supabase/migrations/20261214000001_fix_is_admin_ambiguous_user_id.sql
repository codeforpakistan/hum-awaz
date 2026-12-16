-- Qualify parameter name in is_admin() and is_government_admin() to avoid ambiguous user_id in PL/pgSQL
CREATE OR REPLACE FUNCTION is_admin(user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM user_roles ur
    WHERE ur.user_id = COALESCE(is_admin.user_id, auth.uid())
    AND ur.role IN ('government_admin', 'moderator')
    AND ur.is_active = true
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION is_government_admin(user_id UUID DEFAULT auth.uid())
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM user_roles ur
    WHERE ur.user_id = COALESCE(is_government_admin.user_id, auth.uid())
    AND ur.role = 'government_admin'
    AND ur.is_active = true
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Allow trigger to update processes.current_signatures when citizens sign/withdraw
CREATE OR REPLACE FUNCTION update_process_signature_count()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE processes
  SET current_signatures = (
    SELECT COUNT(*)
    FROM process_signatures
    WHERE process_id = COALESCE(NEW.process_id, OLD.process_id)
    AND signature_type = 'support'
  )
  WHERE id = COALESCE(NEW.process_id, OLD.process_id);

  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;