const app = require("./src/app");
const { connectDB } = require("./src/config/mySql-connection");

const PORT = process.env.PORT || 3000;

(async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
  });
})();
