# Command Pattern

```mermaid
classDiagram
    class Bulb {
        +turnOnBulb(): void
        +turnOffBulb(): void
    }

    class Command {
        <<interface>>
        +pressSwitch(): void
    }

    class TurnOnCommand {
        -bulb: Bulb
        +pressSwitch(): void
    }

    class TurnOffCommand {
        -bulb: Bulb
        +pressSwitch(): void
    }

    class RemoteInvoker {
        -command: Command
        +setCommand(command: Command): void
        +pressButton(): void
    }

    class Client {
        +main(): void
    }

    Command <|.. TurnOnCommand
    Command <|.. TurnOffCommand

    RemoteInvoker --> Command

    Client --> Bulb
    Client --> RemoteInvoker
```
