import app from "./app.js";
import mongoose from "mongoose";

import connectDB  from "./config/db.js";
import  env  from "./config/env.js";

const startServer = async () => {
    try {
        await connectDB();

        const server = app.listen(env.PORT, () => {
            console.log(
                `Server running on port ${env.PORT}`
            );
        });

        let shuttingDown = false;

        const shutdown = () => {
            if (shuttingDown) return;

            shuttingDown = true;

            const timeout = setTimeout(() => {
                process.exit(1);
            }, 10000);

            timeout.unref();

            server.close(async (error) => {
                try {
                    await mongoose.disconnect();
                    clearTimeout(timeout);
                    process.exit(error ? 1 : 0);
                } catch {
                    process.exit(1);
                }
            });
        };

        process.on("SIGTERM", shutdown);
        process.on("SIGINT", shutdown);

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();