import type { Bulb } from "./Bulb.js";
import type { Command } from "./Command.js";

export class TurnOffCommand implements Command {
  constructor(private bulb: Bulb) {}

  pressSwitch(): void {
    this.bulb.turnOffBulb();
  }
}
