-- Add workflow columns to ipms.ideas for detailed tracking
ALTER TABLE ipms.ideas
ADD COLUMN IF NOT EXISTS idea_creation_start TIMESTAMP,
ADD COLUMN IF NOT EXISTS idea_creation_end TIMESTAMP,
ADD COLUMN IF NOT EXISTS approach_notes_start TIMESTAMP,
ADD COLUMN IF NOT EXISTS approach_notes_end TIMESTAMP,
ADD COLUMN IF NOT EXISTS approval_pending_start TIMESTAMP,
ADD COLUMN IF NOT EXISTS approval_pending_end TIMESTAMP,
ADD COLUMN IF NOT EXISTS conceptualization_completed_start TIMESTAMP,
ADD COLUMN IF NOT EXISTS conceptualization_completed_end TIMESTAMP,
ADD COLUMN IF NOT EXISTS rework_required_start TIMESTAMP,
ADD COLUMN IF NOT EXISTS rework_required_end TIMESTAMP;

-- Optionally, add a trigger to keep these columns in sync with ipms.stage_history
-- (not implemented here, but can be added for automation)
