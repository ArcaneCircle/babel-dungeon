import { useState, useRef } from "react";
import PixelRefreshSolid from "~icons/pixel/refresh-solid";

import { clickSfx } from "~/lib/sounds";
import { getSFXEnabled } from "~/lib/storage";
import {
  CARD_BG_COLOR,
  CARD_INNER_BORDER_COLOR,
  CARD_OUTER_BORDER_COLOR,
} from "~/lib/theme";

import BorderedCard from "~/components/BorderedCard";
import TaggedText from "~/components/TaggedText";

const switchBtnStyle = {
  background: "white",
  color: "black",
  border: "none",
  padding: "0.4em",
  fontWeight: "bold",
  marginTop: "0.3em",
};

export default function Meanings({
  meanings,
  onChange,
}: {
  meanings: string[];
  onChange?: (index: number) => void;
}) {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const count = meanings.length;
  const onSwitch = () => {
    if (getSFXEnabled()) clickSfx.play();
    const nextIndex = (indexRef.current + 1) % count;
    indexRef.current = nextIndex;
    setIndex(nextIndex);
    onChange?.(nextIndex);
  };
  const fontSize = meanings[index].length > 80 ? "0.9em" : undefined;

  return (
    <BorderedCard
      textColor="black"
      backgroundColor={CARD_BG_COLOR}
      innerBorderColor={CARD_INNER_BORDER_COLOR}
      outerBorderColor={CARD_OUTER_BORDER_COLOR}
    >
      <span className="selectable" style={{ fontSize, lineHeight: "1.5em" }}>
        <TaggedText value={meanings[index]} />
      </span>{" "}
      {count > 1 ? (
        <button
          className={"pixel-corners4"}
          style={switchBtnStyle}
          onClick={onSwitch}
        >
          [{index + 1}/{count}]
          <PixelRefreshSolid />
        </button>
      ) : (
        ""
      )}
    </BorderedCard>
  );
}
