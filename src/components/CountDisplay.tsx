/**
 * - Відображає текст з поточним значенням count
 * - Рендериться у App
 */

interface Props {
  value: number;
  
}

export default function CountDisplay({value}: Props) {
  return <div>The current counter value is {value}</div>;
}
