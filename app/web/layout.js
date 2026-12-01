import "./retro.css";

export const metadata = {
  title: "The Cyber Zone // CTF",
  description: "A three-part journey through the old web.",
};

export default function WebChallengeLayout({ children }) {
  return <div className="retro">{children}</div>;
}
