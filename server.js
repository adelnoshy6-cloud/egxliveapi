const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/api/:symbol", async (req, res) => {

    try {

        const symbol = req.params.symbol;

        const response = await fetch(
            "https://scanner.tradingview.com/egypt/scan",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    symbols: {
                        tickers: [`EGX:${symbol}`],
                        query: { types: [] }
                    },
                    columns: [
                        "open",
                        "close",
                        "high",
                        "low",
                        "volume"
                    ]
                })
            }
        );

        const data = await response.json();

        res.json(data);

    } catch(err) {

        res.status(500).json({
            error: err.message
        });

    }

});

app.listen(process.env.PORT || 3000);
