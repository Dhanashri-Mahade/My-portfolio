import { useState } from "react";
import { expertise } from "../data";
import { TopicIcon } from "./TopicIcon";

/** Panels that expand sideways on desktop and act as an accordion on smaller screens. */
export function ExpertisePanels() {
  const [active, setActive] = useState(0);

  return (
    <div className="panels">
      {expertise.map((item, index) => {
        const open = index === active;
        return (
          <article
            className={`panel ${open ? "is-open" : ""}`}
            key={item.title}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
          >
            <h3>
              <button aria-controls={`panel-${index}`} aria-expanded={open} onClick={() => setActive(index)} type="button">
                <span className="panel-icon"><TopicIcon name={item.icon} size={22} /></span>
                <span className="panel-title">{item.title}</span>
              </button>
            </h3>
            <div aria-hidden={!open} className="panel-body" id={`panel-${index}`}>
              <div>
                <p>{item.description}</p>
                <div className="tag-list">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
