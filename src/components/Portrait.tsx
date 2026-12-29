import { Braces, Server } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "../data";

export function Portrait() {
  const [photoReady, setPhotoReady] = useState(false);

  useEffect(() => {
    const image = new Image();
    image.onload = () => setPhotoReady(true);
    image.onerror = () => setPhotoReady(false);
    image.src = profile.photo;
  }, []);

  return (
    <div className="portrait-wrap">
      <div aria-hidden="true" className="portrait-glow" />
      <div className="portrait-frame">
        {photoReady ? (
          <img alt={profile.name} className="portrait-photo" src={profile.photo} />
        ) : (
          <div aria-label={profile.name} className="portrait-fallback">DM</div>
        )}
      </div>
      <span className="float-chip chip-backend"><Server size={15} /> Backend</span>
      <span className="float-chip chip-code"><Braces size={15} /> Full stack</span>
    </div>
  );
}
