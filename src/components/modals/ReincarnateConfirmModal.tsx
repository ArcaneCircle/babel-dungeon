import { useCallback, useContext } from "react";

import { _ } from "~/lib/i18n";
import { BG_SECONDARY, RED, TEXT_PRIMARY } from "~/lib/theme";

import { ModalContext } from "~/components/modals/Modal";
import { Modal } from "~/components/modals/Modal";
import MenuButton from "~/components/MenuButton";

type Props = {
  bonusSkillPoints: number;
  onConfirm: () => void;
  [key: string]: any;
};

export default function ReincarnateConfirmModal({
  bonusSkillPoints,
  onConfirm,
  ...props
}: Props) {
  const { setOpen } = useContext(ModalContext);
  const confirm = useCallback(() => {
    onConfirm();
    setOpen(false);
  }, [onConfirm, setOpen]);

  return (
    <Modal {...props}>
      <div style={{ textAlign: "center", lineHeight: 1.6 }}>
        <div style={{ marginBottom: "1em", color: RED }}>
          {_("Reincarnate?")}
        </div>
        <div>
          {_(
            "Your level will reset to 1, your XP to 0, and all skills except Reincarnate will be reset.",
          )}
        </div>
        <div style={{ marginTop: "1em" }}>
          {_(
            "You will receive 1 free skill point plus {{x}} bonus skill points.",
          ).replace("{{x}}", String(bonusSkillPoints))}
        </div>
        <div style={{ display: "flex", gap: "0.75em", marginTop: "2em" }}>
          <MenuButton
            onClick={() => setOpen(false)}
            style={{ backgroundColor: BG_SECONDARY, color: TEXT_PRIMARY }}
          >
            {_("Cancel")}
          </MenuButton>
          <MenuButton
            onClick={confirm}
            style={{ backgroundColor: RED, color: TEXT_PRIMARY }}
          >
            {_("Reincarnate")}
          </MenuButton>
        </div>
      </div>
    </Modal>
  );
}
