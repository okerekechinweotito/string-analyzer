import { Hono } from "hono";
import { cors } from "hono/cors";
import { prettyJSON } from "hono/pretty-json";
import stringRoutes from "./routes/strings.route.ts";
import { logger } from "hono/logger";

const app = new Hono();

app.use("*", cors());
app.use("*", prettyJSON());
app.use("*", logger());

app.get("/", (c) => {
  return c.json({
    status: 200,
    message: "Welcome to StringAnalyzer API!",
  });
});

app.route("/strings", stringRoutes);

export default app;
