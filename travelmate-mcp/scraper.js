const { chromium } = require('playwright');

// Fake User-Agent to bypass basic bot blockers
const USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

async function launchBrowser() {
    return await chromium.launch({ headless: true });
}

// ==========================================
// 🏨 1. HOTELS (Booking.com)
// ==========================================
async function scrapeHotels(city) {
    const browser = await launchBrowser();
    const context = await browser.newContext({ userAgent: USER_AGENT });
    const page = await context.newPage();
    const targetUrl = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(city)}`;

    try {
        await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
        const hotels = await page.evaluate((url) => {
            const cards = Array.from(document.querySelectorAll('[data-testid="property-card"]')).slice(0, 3);
            return cards.map(card => {
                const title = card.querySelector('[data-testid="title"]')?.innerText || "Hotel";
                const price = card.querySelector('[data-testid="price-and-discounted-price"]')?.innerText || "Live Price";
                return { type: "HOTEL", title, price, imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500", bookingUrl: url };
            });
        }, targetUrl);
        await browser.close();
        return hotels.length ? hotels : fallbackCard("HOTEL", `Stays in ${city}`, targetUrl);
    } catch (e) {
        await browser.close();
        return fallbackCard("HOTEL", `Explore Hotels in ${city}`, targetUrl);
    }
}

// ==========================================
// ✈️ 2. FLIGHTS (Google Flights Aggregator)
// ==========================================
async function scrapeFlights(city) {
    const browser = await launchBrowser();
    const context = await browser.newContext({ userAgent: USER_AGENT });
    const page = await context.newPage();
    // Searches Google Flights directly from HYD to the requested city
    const targetUrl = `https://www.google.com/search?q=flights+from+HYD+to+${encodeURIComponent(city)}`;

    try {
        await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 15000 });
        const flights = await page.evaluate((url, dest) => {
            // Google Flights widget extraction (selectors change often, so we wrap in try/catch)
            try {
                const elements = Array.from(document.querySelectorAll('.B7bAdb, .k3yb0c')).slice(0, 2);
                if (elements.length === 0) throw new Error("No widget");
                return elements.map(el => {
                    const price = el.innerText.match(/₹[\d,]+/)?.[0] || "Check Live Price";
                    return { type: "FLIGHT", title: `Flight HYD → ${dest}`, price, imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500", bookingUrl: url };
                });
            } catch { return []; }
        }, targetUrl, city);

        await browser.close();
        return flights.length ? flights : fallbackCard("FLIGHT", `Flights to ${city}`, targetUrl);
    } catch (e) {
        await browser.close();
        return fallbackCard("FLIGHT", `Flights HYD to ${city}`, targetUrl);
    }
}

// ==========================================
// 🚂 3. TRAINS (Ixigo Deep-Linking)
// ==========================================
async function scrapeTrains(city) {
    // IRCTC completely blocks headless browsers. We use Ixigo (Aggregator)
    // We instantly generate a deep link because train scraping requires exact dates and station codes.
    const targetUrl = `https://www.ixigo.com/trains/Hyderabad-to-${encodeURIComponent(city)}`;
    
    return [
        {
            type: "TRAIN",
            title: `Trains: HYD to ${city}`,
            price: "Check Seat Availability",
            imageUrl: "https://images.unsplash.com/photo-1532289745714-11b34360e2ce?w=500",
            bookingUrl: targetUrl
        }
    ];
}

// ==========================================
// 🚌 4. BUSES (RedBus Search)
// ==========================================
async function scrapeBuses(city) {
    const targetUrl = `https://www.redbus.in/bus-tickets/hyderabad-to-${encodeURIComponent(city).toLowerCase()}`;
    
    return [
        {
            type: "BUS",
            title: `Volvo/Sleeper Buses to ${city}`,
            price: "Check Live Fares",
            imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500",
            bookingUrl: targetUrl
        }
    ];
}

// --- HELPER: Generates a card if scraping fails, ensuring the UI always works ---
function fallbackCard(type, title, url) {
    const images = {
        "HOTEL": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500",
        "FLIGHT": "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500"
    };
    return [{ type, title, price: "Tap to view live prices", imageUrl: images[type], bookingUrl: url }];
}

module.exports = { scrapeHotels, scrapeFlights, scrapeTrains, scrapeBuses };