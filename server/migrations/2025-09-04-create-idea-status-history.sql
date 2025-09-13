-- Table: ipms.idea_status_history
CREATE TABLE IF NOT EXISTS ipms.idea_status_history (
    id SERIAL PRIMARY KEY,
    idea_id INTEGER REFERENCES ipms.ideas(id) ON DELETE CASCADE,
    status TEXT NOT NULL,
    changed_by VARCHAR(100) NOT NULL,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT
);

-- Usage:
-- Insert a new row whenever an idea's status changes, capturing who changed it and when.
