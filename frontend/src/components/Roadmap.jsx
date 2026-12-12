
import React, { useState } from "react";

function Roadmap({
  roadmap = [],
  missingSkills = [],
  recommendedCourses = [],
  careerGoal = "Your Career Goal",
}) {
  const [activeStep, setActiveStep] = useState(0);

  const normalizeSkill = (item) => {
    if (typeof item === "string") return item;
    return item?.skill || item?.name || item?.title || "";
  };

  const normalizeCourse = (item) => {
    if (typeof item === "string") {
      return { title: item, provider: "", url: "" };
    }

    return {
      title: item?.title || item?.name || "Recommended Course",
      provider: item?.provider || item?.platform || "",
      url: item?.url || item?.link || "",
    };
  };

  // Use AI roadmap stages as the main learning journey.
  const stages = roadmap.map((item, index) => ({
    title: item.title || item.name || `Learning Stage ${index + 1}`,
    description: item.description || item.details || "",
    duration: item.duration || "",
    skills: item.skills || [],
    courses: item.courses || [],
  }));

  // First stage: show what the student needs to learn.
  const foundationStage = {
    title: "Skills and Courses to Learn",
    description:
      "Start by learning the skills and courses recommended for your career goal.",
    duration: "Foundation",
    skills: missingSkills.map(normalizeSkill).filter(Boolean),
    courses: recommendedCourses.map(normalizeCourse),
  };

  // Add the foundation stage before the AI-generated roadmap.
  const allStages = [foundationStage, ...stages];

  const currentStage = allStages[activeStep];

  if (allStages.length === 1 && !currentStage.skills.length &&
      !currentStage.courses.length) {
    return (
      <section className="learning-roadmap">
        <h2>Your Learning Journey</h2>
        <p>AI roadmap information is not available yet.</p>
      </section>
    );
  }

  return (
    <section className="learning-roadmap">
      <div className="roadmap-heading">
        <div>
          <span className="roadmap-eyebrow">YOUR CAREER JOURNEY</span>
          <h2>Roadmap to {careerGoal}</h2>
          <p>
            Follow your personalized learning journey,
            one step at a time.
          </p>
        </div>

        <span className="roadmap-progress">
          {activeStep + 1} / {allStages.length}
        </span>
      </div>

      {/* Interactive step navigation */}
      <div className="roadmap-track">
        {allStages.map((stage, index) => (
          <React.Fragment key={`${stage.title}-${index}`}>
            <button
              type="button"
              className={`roadmap-dot ${
                index === activeStep ? "active" : ""
              } ${index < activeStep ? "completed" : ""}`}
              onClick={() => setActiveStep(index)}
              aria-current={index === activeStep ? "step" : undefined}
              aria-label={`Step ${index + 1}: ${stage.title}`}
            >
              {index < activeStep ? "✓" : index + 1}
            </button>

            {index < allStages.length - 1 && (
              <div
                className={`roadmap-line ${
                  index < activeStep ? "completed" : ""
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Current learning stage */}
      <article className="roadmap-stage">
        <div className="roadmap-stage-top">
          <span>STEP {String(activeStep + 1).padStart(2, "0")}</span>
          {currentStage.duration && (
            <span>{currentStage.duration}</span>
          )}
        </div>

        <h3>{currentStage.title}</h3>
        <p>{currentStage.description}</p>

        {/* Skills */}
        {currentStage.skills.length > 0 && (
          <div className="roadmap-content">
            <h4>Skills and Languages to Learn</h4>

            <div className="roadmap-skill-list">
              {currentStage.skills.map((item, index) => {
                const name = normalizeSkill(item);

                return name ? (
                  <div className="roadmap-skill" key={`${name}-${index}`}>
                    <span className="roadmap-skill-icon">
                      {name.substring(0, 1).toUpperCase()}
                    </span>
                    <span>{name}</span>
                  </div>
                ) : null;
              })}
            </div>
          </div>
        )}

        {/* Courses */}
        {currentStage.courses.length > 0 && (
          <div className="roadmap-content">
            <h4>Recommended Courses</h4>

            <div className="roadmap-course-list">
              {currentStage.courses.map((item, index) => {
                const course = normalizeCourse(item);

                return (
                  <div
                    className="roadmap-course"
                    key={`${course.title}-${index}`}
                  >
                    <div>
                      <strong>{course.title}</strong>
                      {course.provider && (
                        <p>{course.provider}</p>
                      )}
                    </div>

                    {course.url && (
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Course ↗
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {currentStage.skills.length === 0 &&
          currentStage.courses.length === 0 && (
            <p>No learning items are available for this stage.</p>
          )}
      </article>

      {/* Previous and next controls */}
      <div className="roadmap-controls">
        <button
          type="button"
          onClick={() =>
            setActiveStep((previous) => Math.max(0, previous - 1))
          }
          disabled={activeStep === 0}
        >
          ← Previous
        </button>

        {activeStep < allStages.length - 1 ? (
          <button
            type="button"
            className="roadmap-next"
            onClick={() =>
              setActiveStep((previous) =>
                Math.min(allStages.length - 1, previous + 1)
              )
            }
          >
            Next Step →
          </button>
        ) : (
          <span className="roadmap-finished">
            Final learning stage
          </span>
        )}
      </div>
    </section>
  );
}

export default Roadmap;
