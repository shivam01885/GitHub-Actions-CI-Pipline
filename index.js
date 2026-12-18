
const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Hello Boss! GitHub Actions is working!",
        status: "Success"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy"
    });
});

module.exports = app;

if (require.main === module) {
    const PORT = process.env.PORT || 8000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}
