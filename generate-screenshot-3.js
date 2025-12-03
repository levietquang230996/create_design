/**
 * Generate screenshot of EVNSPC screen 3 - CCDC List
 * Output: 2064 x 2752 pixels
 */

const puppeteer = require('puppeteer');
const path = require('path');

async function generateScreenshot() {
    console.log('Starting screenshot generation for screen 3...');
    
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    
    // Set viewport to exact size
    await page.setViewport({
        width: 2064,
        height: 2752,
        deviceScaleFactor: 1
    });
    
    // Load the HTML file
    const htmlPath = path.join(__dirname, 'evnspc-screen-3.html');
    await page.goto(`file://${htmlPath}`, {
        waitUntil: 'networkidle0'
    });
    
    // Take screenshot
    const outputPath = path.join(__dirname, 'evnspc-screen-3-2064x2752.png');
    await page.screenshot({
        path: outputPath,
        type: 'png',
        clip: {
            x: 0,
            y: 0,
            width: 2064,
            height: 2752
        }
    });
    
    console.log(`Screenshot saved to: ${outputPath}`);
    console.log('Size: 2064 x 2752 pixels');
    
    await browser.close();
}

generateScreenshot().catch(err => {
    console.error('Error:', err);
    process.exit(1);
});
