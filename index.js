const app = require("express")();

app.get("/api", (req, res) => {
    res.send(`<h1>Hello from Express</h1><p>You are at: ${req.path}</p>`);
});

app.listen(8080);
