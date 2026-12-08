import { useEffect, useRef, createContext, useContext } from "react";

import styles from "./Modal.module.css";

export const ModalContext = createContext<{
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
}>(
  // @ts-ignore
  null,
);

type Props = {
  children: React.ReactNode;
  [key: string]: any;
};

export function Modal({ children, ...props }: Props) {
  const { isOpen, setOpen } = useContext(ModalContext);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const content = contentRef.current;
    if (!dialog || !content) return;

    const close = () => setOpen(false);
    const stopPropagation = (event: MouseEvent) => event.stopPropagation();

    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }

    dialog.addEventListener("click", close);
    dialog.addEventListener("cancel", close);
    dialog.addEventListener("close", close);
    content.addEventListener("click", stopPropagation);

    return () => {
      dialog.removeEventListener("click", close);
      dialog.removeEventListener("cancel", close);
      dialog.removeEventListener("close", close);
      content.removeEventListener("click", stopPropagation);
    };
  }, [isOpen, setOpen]);

  return (
    <dialog ref={dialogRef} className={styles.modal}>
      <div ref={contentRef} {...props}>
        {children}
      </div>
    </dialog>
  );
}
