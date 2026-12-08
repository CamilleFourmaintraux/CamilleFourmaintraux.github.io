/**
 * Every usual way of typing a complexity, so that "O(n²)", "O(n^2)",
 * "n*n" or "Θ(n^2)" are all accepted. `core` is written with ^, such as
 * "n^3" or "n log n".
 */
const SQUARES: Record<string, string> = { "2": "²", "3": "³" };

export function bigO(core: string): string[] {
  const forms = new Set<string>([core, core.replace(/\^\{?(\d)\}?/g, "^$1")]);
  for (const form of [...forms]) {
    forms.add(
      form.replace(
        /\^(\d)/g,
        (_, digit: string) => SQUARES[digit] ?? `^${digit}`,
      ),
    );
    forms.add(form.replace(/\^(\d)/g, "^{$1}"));
    forms.add(form.replace(/\^(\d)/g, (_, digit: string) => `**${digit}`));
    forms.add(
      form.replace(/n\^(\d)/g, (_, digit: string) =>
        Array(Number(digit)).fill("n").join("*"),
      ),
    );
    forms.add(form.replace(/\s+/g, ""));
  }
  const answers = new Set<string>();
  for (const form of forms)
    for (const wrap of ["O", "Θ"]) {
      answers.add(form);
      answers.add(`${wrap}(${form})`);
    }
  return [...answers];
}
