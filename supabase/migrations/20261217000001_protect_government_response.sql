-- Ensure is_admin() qualifies its parameter name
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

-- Prevent non-admin users from modifying government response fields on processes
CREATE OR REPLACE FUNCTION protect_process_government_response()
RETURNS TRIGGER AS $$
BEGIN
  IF (
    NEW.government_response IS DISTINCT FROM OLD.government_response OR
    NEW.government_response_ur IS DISTINCT FROM OLD.government_response_ur OR
    NEW.response_date IS DISTINCT FROM OLD.response_date
  ) AND NOT is_admin() THEN
    RAISE EXCEPTION 'Only administrators can publish or update a government response';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS protect_process_government_response_trigger ON processes;
CREATE TRIGGER protect_process_government_response_trigger
  BEFORE UPDATE ON processes
  FOR EACH ROW
  EXECUTE FUNCTION protect_process_government_response();