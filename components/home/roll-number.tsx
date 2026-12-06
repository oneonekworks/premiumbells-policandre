import type {CSSProperties} from 'react';

/**
 * A hero figure as a mechanical counter: each digit is a strip of the digits
 * from 0 up to its own (the last digit of a two-digit number goes round once
 * more), drawn by CSS from data-seq, so the text stays the one number for
 * readers and search. CSS shows every strip at its final digit; the motion
 * script (`[data-roll]` in components/site/motion-script.tsx) rolls them up
 * from 0 when the figures enter the window. `.roll-digit` in globals.css.
 */
export function RollNumber({text}: {text: string}) {
  const digits = [...text].filter((char) => /\d/.test(char)).length;
  let position = digits;
  return (
    <>
      {[...text].map((char, index) => {
        if (!/\d/.test(char)) return char;
        position -= 1;
        const target = Number(char);
        // The units of a number of two or more digits spin a full turn first.
        const steps = target + (position === 0 && digits > 1 ? 10 : 0);
        const seq = Array.from({length: steps + 1}, (_, step) => String(step % 10)).join('\n');
        return <span key={index} className="roll-digit" data-seq={seq} style={{'--to': steps} as CSSProperties}>{char}</span>;
      })}
    </>
  );
}
