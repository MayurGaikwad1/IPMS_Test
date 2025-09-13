import express from "express";

const router = express.Router();

// Demo users
const samTeamMembers = [
  {
    id: "user-sam-1",
    name: "Archisman Chattaraj",
    email: "archisman.chattaraj@company.com",
    role: "Sales Account Manager",
    is_active: true,
    last_login_at: new Date().toISOString(),
    total_ideas: 7,
    conceptualization_count: 3,
    approach_notes_count: 2,
    approval_pending_count: 1,
    completed_count: 1,
  },
  {
    id: "user-sam-2",
    name: "Chayan Chakraborty",
    email: "chayan.chakraborty@company.com",
    role: "Sales Account Manager",
    is_active: true,
    last_login_at: new Date().toISOString(),
    total_ideas: 5,
    conceptualization_count: 2,
    approach_notes_count: 1,
    approval_pending_count: 1,
    completed_count: 1,
  },
  {
    id: "user-sam-3",
    name: "Pradipta Ghoshal",
    email: "pradipta.ghoshal@company.com",
    role: "Sales Account Manager",
    is_active: true,
    last_login_at: new Date().toISOString(),
    total_ideas: 4,
    conceptualization_count: 1,
    approach_notes_count: 2,
    approval_pending_count: 0,
    completed_count: 1,
  },
];

const pmoTeamMembers = [
  {
    id: "user-pmo-1",
    name: "Srilekha Reddy",
    email: "srilekha.reddy@company.com",
    role: "Business PMO",
    is_active: true,
    last_login_at: new Date().toISOString(),
    total_ideas: 6,
    conceptualization_count: 2,
    approach_notes_count: 2,
    approval_pending_count: 1,
    completed_count: 1,
  },
  {
    id: "user-pmo-2",
    name: "Mayur Gaikwad",
    email: "mayur.gaikwad@company.com",
    role: "Business PMO",
    is_active: true,
    last_login_at: new Date().toISOString(),
    total_ideas: 5,
    conceptualization_count: 1,
    approach_notes_count: 2,
    approval_pending_count: 1,
    completed_count: 1,
  },
];

const TLs = [
  {
    id: "user-sam-tl-1",
    name: "Ram",
    email: "ram.samtl@company.com",
    role: "Sales Account Manager TL",
    is_active: true,
    last_login_at: new Date().toISOString(),
    team_members: samTeamMembers,
  },
  {
    id: "user-pmo-tl-1",
    name: "Ayushi",
    email: "ayushi.pmotl@company.com",
    role: "Business PMO TL",
    is_active: true,
    last_login_at: new Date().toISOString(),
    team_members: pmoTeamMembers,
  },
];

function aggregateTeamData(teamMembers) {
  const total_ideas = teamMembers.reduce((sum, m) => sum + m.total_ideas, 0);
  const conceptualization_count = teamMembers.reduce((sum, m) => sum + m.conceptualization_count, 0);
  const approach_notes_count = teamMembers.reduce((sum, m) => sum + m.approach_notes_count, 0);
  const approval_pending_count = teamMembers.reduce((sum, m) => sum + m.approval_pending_count, 0);
  const completed_count = teamMembers.reduce((sum, m) => sum + m.completed_count, 0);
  return {
    total_ideas,
    conceptualization_count,
    approach_notes_count,
    approval_pending_count,
    completed_count,
  };
}

router.get("/:userId", (req, res) => {
  const { userId } = req.params;
  const tl = TLs.find((t) => t.id === userId);
  if (!tl) return res.status(404).json({ error: "TL not found" });
  const teamStats = aggregateTeamData(tl.team_members);
  const ideas_by_status = [
    { status: "Conceptualization", count: teamStats.conceptualization_count, percentage: Math.round((teamStats.conceptualization_count / teamStats.total_ideas) * 100) },
    { status: "Approach Notes", count: teamStats.approach_notes_count, percentage: Math.round((teamStats.approach_notes_count / teamStats.total_ideas) * 100) },
    { status: "Approval Pending", count: teamStats.approval_pending_count, percentage: Math.round((teamStats.approval_pending_count / teamStats.total_ideas) * 100) },
    { status: "Completed", count: teamStats.completed_count, percentage: Math.round((teamStats.completed_count / teamStats.total_ideas) * 100) },
  ];
  const recent_assignments = [
    {
      id: 1,
      interaction_id: "INT-2025-001",
      title: "Partner Onboarding Automation",
      assigned_to_name: tl.team_members[0].name,
      assigned_by_name: tl.name,
      status: "Assigned",
      priority: "High",
      assigned_at: new Date().toISOString(),
      due_date: null,
    },
    {
      id: 2,
      interaction_id: "INT-2025-002",
      title: "Compliance Update",
      assigned_to_name: tl.team_members[1].name,
      assigned_by_name: tl.name,
      status: "In_Progress",
      priority: "Medium",
      assigned_at: new Date().toISOString(),
      due_date: null,
    },
  ];
  res.json({
    team_lead: tl,
    team_members: tl.team_members,
    total_ideas: teamStats.total_ideas,
    ideas_by_status,
    recent_assignments,
  });
});

export default router;
