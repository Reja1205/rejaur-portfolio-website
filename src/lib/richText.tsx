/** Turn `**highlight**` in a string into styled spans. */
export function richLine(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <span key={i} className="font-medium text-indigo-700 dark:text-violet-300">
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
}
