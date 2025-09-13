-- Procedure: Create Idea (SAM)
CREATE OR REPLACE FUNCTION ipms.create_idea_sam(
    p_title TEXT,
    p_benefit_description TEXT,
    p_interaction_id VARCHAR,
    p_partner_name TEXT,
    p_created_by VARCHAR,
    p_expected_end_date DATE,
    p_category TEXT,
    p_status TEXT DEFAULT 'Ideas in Conceptualization',
    p_current_stage TEXT DEFAULT 'Idea Creation',
    p_approach_note TEXT DEFAULT NULL
) RETURNS VOID AS $$
BEGIN
    INSERT INTO ipms.ideas (
        title, benefit_description, interaction_id, partner_name, created_by, expected_end_date, category, status, current_stage, approach_note, assigned_to_pmo
    ) VALUES (
        p_title, p_benefit_description, p_interaction_id, p_partner_name, p_created_by, p_expected_end_date, p_category, p_status, p_current_stage, p_approach_note, NULL
    );
END;
$$ LANGUAGE plpgsql;

-- Procedure: Submit Idea for PMO Review
CREATE OR REPLACE FUNCTION ipms.submit_idea_to_pmo(
    p_interaction_id VARCHAR
) RETURNS VOID AS $$
DECLARE
    pmo_id VARCHAR(100);
BEGIN
    -- Find a random PMO user
    SELECT id INTO pmo_id FROM ipms.users WHERE role = 'Business PMO' ORDER BY random() LIMIT 1;
    -- Update idea status and assign to PMO
    UPDATE ipms.ideas
    SET status = 'Approach Notes Awaited',
        current_stage = 'Review & Approach Note Creation',
        assigned_to_pmo = pmo_id
    WHERE interaction_id = p_interaction_id;
END;
$$ LANGUAGE plpgsql;
