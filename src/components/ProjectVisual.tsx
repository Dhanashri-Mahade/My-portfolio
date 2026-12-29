export function ProjectVisual({ variant }: { variant: string }) {
  return (
    <div aria-hidden="true" className={`project-visual visual-${variant}`}>
      <div className="visual-topbar"><i /><i /><i /><span>workspace / overview</span></div>
      {variant === "proctor" ? (
        <div className="proctor-dashboard">
          <div className="visual-side"><b /><i /><i /><i /><i /></div>
          <div className="visual-main">
            <span className="visual-caption">EXAM OVERVIEW</span>
            <b className="visual-dash-title" />
            <div className="visual-stats"><i /><i /><i /></div>
            <div className="visual-chart"><span /><span /><span /><span /><span /><span /><span /><span /></div>
          </div>
        </div>
      ) : variant === "assets" ? (
        <div className="asset-dashboard">
          <div className="asset-card asset-card-wide"><span /><i /><i /><i /></div>
          <div className="asset-card"><span /><i /><i /></div>
          <div className="asset-card"><span /><i /><i /></div>
          <div className="asset-card asset-card-wide asset-chart"><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
      ) : (
        <div className="community-dashboard">
          <div className="community-post"><b /><i /><i /><i /><span /></div>
          <div className="community-post"><b /><i /><i /><span /></div>
          <div className="community-aside"><i /><i /><i /><i /></div>
        </div>
      )}
    </div>
  );
}
