import Image from "next/image";

import { profile } from "../../../content/profile";

/** Renders nothing until `profile.photo` is set, so the layout stays intact. */
export default function ProfilePhoto() {
  if (!profile.photo) return null;

  return (
    <Image
      className="profile-photo"
      src={profile.photo.src}
      width={profile.photo.width}
      height={profile.photo.height}
      alt="Tito Agudelo"
      priority
    />
  );
}
