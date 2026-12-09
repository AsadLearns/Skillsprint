export default function LivelyText({ text, className = "", startIndex = 0 }) {
  const words = text.split(" ");
  let charIndex = startIndex;

  return (
    <span className={className}>
      {words.map((word, wIdx) => (
        <span key={`w-${wIdx}`} className="inline-block whitespace-nowrap">
          {word.split("").map((ch) => {
            const i = charIndex++;
            return (
              <span
                key={`c-${i}`}
                className="lively-letter transition-transform duration-150"
                style={{ "--i": i }}
              >
                {ch}
              </span>
            );
          })}
          {wIdx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}
