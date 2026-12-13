import { MAIN_COLOR, RED } from "~/lib/theme";
import { _ } from "~/lib/i18n";
import { formatTime } from "~/lib/dateutil";
import type { CSSProperties } from "react";

import NoDragImg from "~/components/NoDragImg";
import ConfirmModal from "./ConfirmModal";
import styles from "./ResultsModal.module.css";

const CHEST_BEAM_COUNT = 7;

type Props = {
  time: number;
  xp: number;
  onFireXp: number;
  timeBonus?: TimeOfDayBonus | null;
  accuracy: number;
  [key: string]: any;
};

export default function ResultsModal({
  time,
  xp,
  onFireXp,
  timeBonus,
  accuracy,
  ...props
}: Props) {
  const divStyle = {
    display: "flex",
    flexDirection: "row" as "row",
    justifyContent: "space-between",
    marginTop: "1em",
  };
  const accuracyColor =
    accuracy >= 90 ? MAIN_COLOR : accuracy < 50 ? RED : undefined;
  return (
    <ConfirmModal {...props}>
      <div>
        <div style={{ marginBottom: "2em" }}>
          {_("ROUND COMPLETED!")}
          <hr />
        </div>
        <div style={{ textAlign: "center" }}>
          {onFireXp > 0 && (
            <>
              <div className={styles.chestContainer}>
                <div aria-hidden className={styles.chestFlare}>
                  {Array.from({ length: CHEST_BEAM_COUNT }).map((_, i) => (
                    <span
                      key={i}
                      className={styles.chestFlareBeam}
                      style={
                        {
                          "--beam-rotation": `${(360 / CHEST_BEAM_COUNT) * i}deg`,
                        } as CSSProperties
                      }
                    />
                  ))}
                </div>
                <NoDragImg
                  src={"/chest.png"}
                  aria-hidden
                  className={styles.chestImage}
                />
              </div>
              <div style={{ marginTop: "0.5em", marginBottom: "1em" }}>
                {_("+{{x}}xp").replace("{{x}}", String(onFireXp))}
              </div>
              <hr />
            </>
          )}

          <div style={divStyle}>
            <span>{_("Time:")}</span>
            <span>{formatTime(time)}</span>
          </div>

          <div style={divStyle}>
            <span>{_("Accuracy:")}</span>
            <span style={{ color: accuracyColor }}>{accuracy}%</span>
          </div>

          {timeBonus && timeBonus.xp > 0 && (
            <div style={divStyle}>
              <span>
                {_(
                  timeBonus.skill === "earlyBird" ? "Early Bird" : "Night Owl",
                )}
              </span>
              <span>
                {_("+{{x}}xp").replace("{{x}}", String(timeBonus.xp))}
              </span>
            </div>
          )}

          <div style={divStyle}>
            <span>{_("Total XP:")}</span>
            <span>+{xp}</span>
          </div>
        </div>
      </div>
    </ConfirmModal>
  );
}
