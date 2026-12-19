import { App } from "@slack/bolt";
import { config } from "dotenv";

config({ path: "src/.env" });

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret:process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> Welcome to the channel!`);
        }
    });

    app.message("printer", async ({ message, say }) => {
        if (message.channel === process.env.CHANNEL_ID) {
            await say("Make sure that it is 3d...");
        }
    });

    app.message("hackathon", async ({ message, client }) => {
        if (message.channel === process.env.CHANNEL_ID) {
            await client.reactions.add({
                channel: message.channel,
                name: "ultrafastparrot",
                timestamp: message.ts,
            });
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info("Nodax is runnning!");
})();