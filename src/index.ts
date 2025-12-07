import { ParseClient, Client } from "seyfert";

const client = new Client();

// This will start the connection with the Discord gateway and load commands, events, components, and language (i18n)
client.start().then(() => {
  client.uploadCommands({ cachePath: "./commands.json" });
});

declare module "seyfert" {
  interface UsingClient extends ParseClient<Client<true>> {}
}
