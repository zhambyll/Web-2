
const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.post("/calculate-bmi", (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (
        req.body.weight === undefined ||
        req.body.height === undefined ||
        req.body.weight.trim() === "" ||
        req.body.height.trim() === "" ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send("Invalid weight or height!");
    }

    const bmi = weight / (height * height);

    let category;

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal Weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    
let resultColor;

if (category === "Underweight") {
    resultColor = "#0ea5e9";
} else if (category === "Normal Weight") {
    resultColor = "#16a34a";
} else if (category === "Overweight") {
    resultColor = "#eab308";
} else {
    resultColor = "#dc2626";
}

res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BMI Result</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <div class="container">
            <h1>BMI Result</h1>

            <h2 style="text-align:center; margin:25px 0;">
                ${bmi.toFixed(2)}
            </h2>

            <h2 style="text-align:center; color:${resultColor};">
                ${category}
            </h2>

            <br>
            <a href="/" style="display:block; text-align:center;">
                Calculate Again
            </a>
        </div>
    </body>
    </html>
`);

});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
