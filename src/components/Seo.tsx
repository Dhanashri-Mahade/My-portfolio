import { Helmet } from "react-helmet-async";
import { profile } from "../data";
import { absoluteUrl } from "../lib/resume";

const SITE_NAME = "Dhanashri Mahade";

export function Seo({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile";
}) {
  const pageTitle = title === SITE_NAME ? `${SITE_NAME} | Software Developer` : `${title} | ${SITE_NAME}`;
  const url = absoluteUrl(path);
  const image = absoluteUrl("/dhanashri.webp");

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta content={description} name="description" />
      <link href={url} rel="canonical" />
      <meta content={type} property="og:type" />
      <meta content={pageTitle} property="og:title" />
      <meta content={description} property="og:description" />
      <meta content={url} property="og:url" />
      <meta content={image} property="og:image" />
      <meta content={profile.name} property="og:image:alt" />
      <meta content="summary_large_image" name="twitter:card" />
      <meta content={pageTitle} name="twitter:title" />
      <meta content={description} name="twitter:description" />
      <meta content={image} name="twitter:image" />
    </Helmet>
  );
}
