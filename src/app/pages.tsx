/* SPDX-License-Identifier: MIT */
import type { Path } from "./routes.ts";
import site from "./config/site.json";
import credits from "./credits.generated.json";
import type { Credit } from "../content/collect.ts";

function Contact() {
  const c = site.rightsContact;
  return c.status === "active" ? (
    <p>
      Rights and corrections: <a href={`mailto:${c.address}`}>{c.address}</a>
    </p>
  ) : (
    <p>A contact route for rights questions and corrections is pending. No address is available yet.</p>
  );
}

export const pages: Record<Path, () => React.JSX.Element> = {
  "/": () => (
    <>
      <p>MATHVERSE is being built as a free place to explore mathematics interactively.</p>
      <p>No lessons or visualizations are published yet.</p>
    </>
  ),
  "/explore": () => <p>There is nothing to explore yet. Topics will appear here after they pass review.</p>,
  "/about": () => (
    <>
      <p>MATHVERSE is an early-stage project by Karthikeyan.</p>
      <Contact />
    </>
  ),
  "/privacy": () => (
    <>
      <p>MATHVERSE has no accounts, analytics or advertising, and its own code sends no personal data.</p>
      <p>Your theme choice is stored in your own browser.</p>
      <p>
        The site is hosted by Vercel. When you visit, Vercel receives information such as your IP address, an
        approximate location derived from it, and details of your device or browser. See the{" "}
        <a href="https://vercel.com/legal/privacy-notice">Vercel Privacy Notice</a>.
      </p>
    </>
  ),
  "/accessibility": () => (
    <>
      <p>
        MATHVERSE aims to be usable by everyone. No formal accessibility audit has been done, so it does not
        claim to conform to any standard.
      </p>
      <p>
        Automated checks run on the pages in light and dark themes at a narrow screen width. A skip link and
        focus movement after navigation are also tested.
      </p>
      <p>The site has not yet been tested with a screen reader.</p>
      <Contact />
    </>
  ),
  "/credits": () => (
    <>
      <p>Copyright &copy; 2026 Karthikeyan.</p>
      <p>
        Original MATHVERSE educational content, when published, is licensed under{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" rel="license">
          CC BY 4.0
        </a>
        . This does not cover third-party material, which keeps its own licence.
      </p>
      {(credits as Credit[]).length === 0 ? (
        <p>No third-party content is published.</p>
      ) : (
        <ul>
          {(credits as Credit[]).map((c, i) => (
            <li key={i}>
              <a href={c.source}>{c.title}</a> by {c.creator}, <a href={c.licenseUrl}>{c.licenseId}</a>.{" "}
              {c.attribution}
            </li>
          ))}
        </ul>
      )}
      <p>
        <a href="/third-party-notices.txt">Third-party software notices</a>
      </p>
      <Contact />
    </>
  ),
};
