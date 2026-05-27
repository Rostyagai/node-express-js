const express = require("express");
const app = express();
const port = 3000;


app.use(express.static("public"));
app.get("/api/hello", (req, res) => {
  res.json({
    firstName: "Oleksandr",
    lastName: "Rostiahai",
    indexNumber: "77350",
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

