/** Lesson builder: समझें (concept) · मुख्य बातें (bullets) · उदाहरण (example) · Exam में (exam angle). */
export const L = (concept: string, points: string[], example: string, exam: string) =>
  `## समझें\n${concept}\n## मुख्य बातें\n${points.map((p) => '- ' + p).join('\n')}\n## उदाहरण\n${example}\n## Exam में\n${exam}`;
