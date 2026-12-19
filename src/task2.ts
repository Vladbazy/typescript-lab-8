export type RGBColor = [number, number, number];

export enum ColorName {
  Red = "Red",
  Green = "Green",
  Blue = "Blue",
}

const colors: Record<ColorName, RGBColor> = {
  [ColorName.Red]: [255, 0, 0],
  [ColorName.Green]: [0, 128, 0],
  [ColorName.Blue]: [0, 0, 255],
};

export function rgbToHex(color: RGBColor): string {
  const hexChannels = color.map(channel => {
    if (!Number.isInteger(channel) || channel < 0 || channel > 255) {
      throw new RangeError("Канал RGB должен быть целым числом от 0 до 255.");
    }

    return channel.toString(16).padStart(2, "0");
  });

  return `#${hexChannels.join("")}`;
}

export function getColor(name: ColorName): { rgb: RGBColor; hex: string } {
  const rgb: RGBColor = [...colors[name]];
  return { rgb, hex: rgbToHex(rgb) };
}

for (const name of Object.values(ColorName)) {
  console.log(name, JSON.stringify(getColor(name)));
}

console.log("Ведущие нули:", rgbToHex([0, 7, 15]));

const invalidColors: RGBColor[] = [[-1, 0, 0], [0, 256, 0], [0, 0, 1.5]];
for (const color of invalidColors) {
  try {
    console.log(rgbToHex(color));
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    console.log("Ошибка RGB:", JSON.stringify(color), error.name, error.message);
  }
}
