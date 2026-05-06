import type { Command } from "./Command.js";

export class RemoteInvoker {
    private command?: Command;

    public setCommand(command: Command): void {
        this.command = command;
    }

    public pressButton(): void {
        this.command?.pressSwitch();
    }
};
