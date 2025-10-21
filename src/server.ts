import app from "./app";
import { config } from "./config/env";


const PORT = process.env.PORT || 3000;

app.listen(config.PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
