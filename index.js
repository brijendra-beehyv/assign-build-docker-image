const app = require("express")();

app.get("/", (req, res) => {
    res.send("<h1>Hello from Express</h1>");
});

app.listen(8080);
