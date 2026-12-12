
import React from "react";
import ArchGallery from "../components/ArchGallery";

function Dashboard({ student, analysis, loading, error }) {

  if (loading) {
    return (
      <main className="dashboard-page">
        <h2>Analyzing your skills...</h2>
        <p>Please wait while your dashboard loads.</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="dashboard-page">
        <h2>Unable to load analysis</h2>
        <p>{error}</p>
      </main>
    );
  }

  if (!analysis) {
    return (
      <main className="dashboard-page">
        <h2>Welcome to SkillBridge</h2>
        <p>Your AI skill analysis will appear here.</p>
      </main>
    );
  }

  return (
    <main className="dashboard-page">

      <header className="dashboard-header">
        <h1>SkillBridge Dashboard</h1>
        <p>Welcome, {student?.name || "Student"}</p>
      </header>

      {/* YOUR LEARNED SKILLS */}
      <section className="dashboard-section">
        <ArchGallery
          currentSkills={analysis.currentSkills}
        />
      </section>

    </main>
  );
}

export default Dashboard;
