import { Download, ExternalLink, Minus, Plus, RotateCcw } from "lucide-react";
import { useState } from "react";
import { PageIntro } from "../components/PageIntro";
import { Seo } from "../components/Seo";
import { profile } from "../data";
import { resumeDownloadUrl, resumePreviewUrl } from "../lib/resume";

const MIN_ZOOM = 0.7;
const MAX_ZOOM = 1.8;
const STEP = 0.1;

export function ResumePage() {
  const [zoom, setZoom] = useState(1);
  const preview = resumePreviewUrl();

  function changeZoom(next: number) {
    setZoom(Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(next.toFixed(2)))));
  }

  return (
    <main>
      <Seo
        description={`View, zoom, and download the resume of ${profile.name}, a ${profile.role.toLowerCase()} at ${profile.company}.`}
        path="/resume"
        title="Resume"
      />
      <PageIntro
        description="Read the resume here, zoom in or out, download it, or open the original file in a new tab."
        title={<>My resume,<br /><span>ready to view.</span></>}
      />
      <section className="section container resume-page">
        <div className="resume-toolbar">
          <div className="resume-zoom" role="group" aria-label="Zoom controls">
            <button aria-label="Zoom out" className="icon-button" onClick={() => changeZoom(zoom - STEP)} type="button">
              <Minus size={18} />
            </button>
            <span aria-live="polite">{Math.round(zoom * 100)}%</span>
            <button aria-label="Zoom in" className="icon-button" onClick={() => changeZoom(zoom + STEP)} type="button">
              <Plus size={18} />
            </button>
            <button aria-label="Reset zoom" className="icon-button" onClick={() => setZoom(1)} type="button">
              <RotateCcw size={16} />
            </button>
          </div>
          <div className="resume-actions">
            <a className="button button-primary" download href={resumeDownloadUrl()} rel="noreferrer" target="_blank">
              Download <Download size={16} />
            </a>
            <a className="button button-secondary" href={profile.resumeUrl} rel="noreferrer" target="_blank">
              Open in new tab <ExternalLink size={16} />
            </a>
          </div>
        </div>
        <div className="resume-frame">
          <div className="resume-zoom-layer" style={{ transform: `scale(${zoom})`, width: `${100 / zoom}%`, height: `${100 / zoom}%` }}>
            <iframe src={preview} title={`${profile.name} resume`} />
          </div>
        </div>
        <p className="resume-note">
          If the preview does not load, use Download or Open in new tab. The original file is hosted on Google Drive.
        </p>
      </section>
    </main>
  );
}
