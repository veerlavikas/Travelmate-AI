const express = require('express');
const cors = require('cors');
const { scrapeHotels, scrapeFlights, scrapeTrains, scrapeBuses } = require('./scraper');

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 3005;

app.post('/mcp/execute', async (req, res) => {
    const { tool, arguments: toolArgs } = req.body;
    // Format city nicely (e.g., "arambol" -> "Arambol")
    let city = toolArgs?.city || "Hyderabad";
    city = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();

    console.log(`\n[MCP Server] 🤖 Triggering Browser Automation: ${tool} for ${city}`);

    try {
        let results = [];

        if (tool === 'getHotels') {
            results = await scrapeHotels(city);
        } 
        else if (tool === 'getFlights') {
            results = await scrapeFlights(city);
        } 
        else if (tool === 'getTrains') {
            results = await scrapeTrains(city);
        } 
        else if (tool === 'getBuses') {
            results = await scrapeBuses(city);
        } 
        else {
            return res.status(404).json({ error: "Automation tool not recognized." });
        }

        console.log(`[MCP Server] ✅ Successfully generated cards for ${city}`);
        return res.json({ result: results });

    } catch (error) {
        console.error(`[MCP Server] 🚨 Execution Failed for ${tool}:`, error.message);
        return res.status(500).json({ error: "Browser automation failed" });
    }
});

app.listen(PORT, () => {
    console.log("==================================================");
    console.log(`🚀 Pure Playwright MCP Server running on Port ${PORT}`);
    console.log("🕸️  Ready to scrape real data for any destination!");
    console.log("==================================================");
});