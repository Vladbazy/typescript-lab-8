export function applyPipeline<Input, First>(value: Input, first: (value: Input) => First): First;
export function applyPipeline<Input, First, Second>(
  value: Input,
  first: (value: Input) => First,
  second: (value: First) => Second,
): Second;
export function applyPipeline<Input, First, Second, Third>(
  value: Input,
  first: (value: Input) => First,
  second: (value: First) => Second,
  third: (value: Second) => Third,
): Third;
export function applyPipeline<Input, First, Second, Third>(
  value: Input,
  first: (value: Input) => First,
  second?: (value: First) => Second,
  third?: (value: Second) => Third,
): First | Second | Third {
  const firstResult = first(value);
  if (!second) return firstResult;

  const secondResult = second(firstResult);
  return third ? third(secondResult) : secondResult;
}

const double = (value: number) => value * 2;
const toText = (value: number) => `Число: ${value}`;
const emphasize = (value: string) => `${value}!`;

const oneStep: number = applyPipeline(3, double);
const twoSteps: string = applyPipeline(3, double, toText);
const threeSteps: string = applyPipeline(3, double, toText, emphasize);

console.log("Один шаг:", oneStep);
console.log("Два шага:", twoSteps);
console.log("Три шага:", threeSteps);

// applyPipeline(3, double, emphasize);
// double возвращает number, а emphasize принимает string.
