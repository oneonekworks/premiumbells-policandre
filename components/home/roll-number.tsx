/**
 * A hero figure that ticks up like a counter. Each digit is drawn by CSS from
 * data-d (`.roll-digit::before`, the real digit keeps the width but is not
 * painted), so the text stays the one number for readers and search, and
 * without scripts the number simply stands. The motion script
 * (`[data-roll]` in components/site/motion-script.tsx) counts the figure up
 * from 0 (00, 01 … 72), fast then slowing; each digit that changes rises
 * 0.22em as it fades in, all within the number's own line.
 */
export function RollNumber({text}: {text: string}) {
  return (
    <>
      {[...text].map((char, index) => (/\d/.test(char)
        ? <span key={index} className="roll-digit" data-d={char}>{char}</span>
        : char))}
    </>
  );
}
