const fs = require("fs-extra");

try {
  fs.removeSync("./node_modules");
  fs.removeSync("./package-lock.json");
  console.log("Deleted node_modules and package-lock.json successfully!");
} catch (err) {
  console.error("Error deleting files:", err);
}
