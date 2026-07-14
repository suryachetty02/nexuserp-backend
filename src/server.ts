import dotenv from "dotenv";

dotenv.config();

import app from "./app";
import connectDatabase from "./database";
import { getEnv } from "./config/env";

const env = getEnv();

const startServer = async () => {
  try {
    await connectDatabase();

    app.listen(env.port, () => {
      console.log(`
==================================================
🚀 NexusERP Backend Started Successfully
🌐 Server      : http://localhost:${env.port}
📦 Environment : ${env.nodeEnv}
==================================================
`);
    });
  } catch (error) {
    console.error(error);
  }
};

startServer();