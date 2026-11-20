import "./SectionTitle.scss";

// Gradient script heading shared by most sections
export default function SectionTitle({ children, as: Tag = "h2", className = "" }) {
  return <Tag className={`section-title ${className}`.trim()}>{children}</Tag>;
}
