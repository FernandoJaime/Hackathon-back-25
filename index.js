const express = require("express");
const routes = require("./src/routes");

const app = express();
const port = process.env.PORT;

app.use(express.json());

app.use("/api", routes);

app.listen(port, () => {
  console.log(`🚀 API en http://localhost:${port}`);
});