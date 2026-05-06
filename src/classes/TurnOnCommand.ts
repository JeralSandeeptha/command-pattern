import type { Bulb } from "./Bulb.js";
import type { Command } from "./Command.js";

export class TurnOnCommand implements Command {
    constructor(private bulb: Bulb) {}

    pressSwitch(): void {
        this.bulb.turnOnBulb();
    }
    
};
