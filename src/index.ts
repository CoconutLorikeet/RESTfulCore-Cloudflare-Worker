import { Hono } from "hono";

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.get("/message", (c) => {
  return c.json({
    message: "Hello Hono!",
  });
});

export default app;
