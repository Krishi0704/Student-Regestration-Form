const app = require("./api/index");
require("dotenv").config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("==================================================");
  console.log(`🚀 Student Registration Server running locally!`);
  console.log(`🌐 Local URL: http://localhost:${PORT}`);
  console.log(`📋 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`👥 Students List: http://localhost:${PORT}/api/students`);
  console.log("==================================================");
});