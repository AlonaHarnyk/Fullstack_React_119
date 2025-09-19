import { useState } from "react";

interface AccordionItem {
  title: string;
  content: string;
}

interface Props {
  items: AccordionItem[];
}

export default function Accordion({ items }: Props) {
  const [activeIdx, setActiveIdx] = useState<null | number>(null);

  const changeIdx = (elIdx: number) => {
    setActiveIdx(activeIdx === elIdx ? null : elIdx);
  };

  return (
    <div>
      {items.map(({ title, content }, index) => {
        return (
          <div key={index}>
            <button onClick={() => changeIdx(index)}>{title}</button>
            {activeIdx === index && <p>{content}</p>}
          </div>
        );
      })}
    </div>
  );
}
