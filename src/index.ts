import { Bulb } from "./classes/Bulb.js";
import { RemoteInvoker } from "./classes/RemoteInvoker.js";
import { TurnOffCommand } from "./classes/TurnOffCommand.js";
import { TurnOnCommand } from "./classes/TurnOnCommand.js";

const bulb = new Bulb();
const remote = new RemoteInvoker();

// commands
const onCmd = new TurnOnCommand(bulb);
const offCmd = new TurnOffCommand(bulb);

remote.setCommand(onCmd);
remote.pressButton();

remote.setCommand(offCmd);
remote.pressButton();