import { initBotId } from "botid/client/core";

// Must list every route that calls checkBotId() on the server, otherwise its
// requests carry no BotID headers and are treated as bots.
initBotId({
  protect: [{ path: "/api/send", method: "POST" }],
});
