import { _ } from "~/lib/i18n";
import { parseTextMarker } from "~/lib/sentences";

export default function TaggedText({ value }: { value: string }) {
  const { text, marker } = parseTextMarker(value);
  if (!marker) return <>{text}</>;

  const accessibleLabel =
    marker === "feminine"
      ? _("Feminine")
      : marker === "masculine"
        ? _("Masculine")
        : _("Formal");
  const label =
    marker === "feminine"
      ? "♀"
      : marker === "masculine"
        ? "♂"
        : accessibleLabel;

  return (
    <>
      <span
        aria-label={accessibleLabel}
        title={accessibleLabel}
        style={{
          display: "inline-block",
          verticalAlign: "0.08em",
          marginRight: "0.45em",
          padding: marker === "formal" ? "0.1em 0.35em" : "0 0.2em",
          border: "1px solid currentColor",
          borderRadius: "0.35em",
          fontSize: marker === "formal" ? "0.7em" : "0.85em",
          lineHeight: "1.3",
          fontWeight: "bold",
        }}
      >
        {label}
      </span>
      {text}
    </>
  );
}
