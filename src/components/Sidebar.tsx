/**
 * - Додати обратник keydown при монтуванні
 * - Закривати по Escape
 * - Розібрати чому реєструється два слухача (Strict Mode)
 * - Очистити слухач при розмонтуванні
 */

import { useEffect } from "react";
import css from "./Sidebar.module.css";
import { createPortal } from "react-dom";

interface Props {
  onClose: () => void;
}

export default function Sidebar({ onClose }: Props) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      console.log(event.key);
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div className={css.wrapper}>
      <div className={css.sidebar}>
        <button onClick={onClose}>Close</button>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere
          voluptatum culpa modi? Quaerat repellat sit error officia dolore?
          Suscipit nisi aliquam voluptates accusamus repellat illo expedita
          necessitatibus laudantium animi quo?
        </p>
      </div>
    </div>,
    document.getElementById("sidebar") as HTMLDivElement
  );

  // return (
  // <div className={css.wrapper}>
  //   <div className={css.sidebar}>
  //     <button onClick={onClose}>Close</button>
  //     <p>
  //       Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere
  //       voluptatum culpa modi? Quaerat repellat sit error officia dolore?
  //       Suscipit nisi aliquam voluptates accusamus repellat illo expedita
  //       necessitatibus laudantium animi quo?
  //     </p>
  //   </div>
  // </div>
  // );
}
