import { Plus } from "lucide-react";
import { useState } from "react";
import { experience } from "../data";

export function ExperienceAccordion() {
  const [openRole, setOpenRole] = useState(0);

  return (
    <div className="roles">
      {experience.map((job, index) => {
        const open = openRole === index;
        return (
          <article className={`role ${open ? "is-open" : ""}`} key={job.title}>
            <h3>
              <button aria-controls={`role-${index}`} aria-expanded={open} onClick={() => setOpenRole(open ? -1 : index)} type="button">
                <span className="role-period">{job.period}</span>
                <span className="role-title">{job.title}</span>
                {index === 0 ? <span className="role-now"><i className="status-dot" /> Current</span> : null}
                <span className="role-toggle"><Plus aria-hidden="true" size={20} /></span>
              </button>
            </h3>
            <div aria-hidden={!open} className="role-body" id={`role-${index}`}>
              <div>
                <div className="role-content">
                  <p><strong>{job.company}</strong>{job.description}</p>
                  <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
