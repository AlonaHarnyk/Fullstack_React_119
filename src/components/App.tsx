const accItems = [
  { title: "Section 1", content: "Content of section 1" },
  { title: "Section 2", content: "Content of section 2" },
  { title: "Section 3", content: "Content of section 3" },
  { title: "Section 4", content: "Content of section 4" },
  { title: "Section 5", content: "Content of section 5" },
];

import { useState } from "react";
import Button from "./Button";
import CountDisplay from "./CountDisplay";
import Accordion from "./Accordion";
import TagManager from "./TagManager/TagManager";

export default function App() {
  const [value, setValue] = useState(0);
  const [isVisible, setIsVisible] = useState(true);


  const handleVisibility = () => {
    setIsVisible(!isVisible)
  }

  const handleCounterClick = () => {
    setValue(value + 1);
  };

  return (
    <>
      <Button handleClick={handleVisibility} textContent="Change visibility"/>
      {isVisible && <CountDisplay value={value} />}
      <Button handleClick={handleCounterClick} textContent="Click 1" />
      <Button handleClick={handleCounterClick} textContent="Click 2" />
      <Button handleClick={handleCounterClick} textContent="Click 3" />
      <h1>State in React</h1>
      <Accordion items={accItems}/>
      <TagManager/>
    </>
  );
}
