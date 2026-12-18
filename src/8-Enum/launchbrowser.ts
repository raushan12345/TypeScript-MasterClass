type Browser = "CHROME" | "CHROMIUM" | "FIREFOX"

enum BrowserInfo {
    CHROME = "CHROME",
    CHROMIUM = "CHROMIUM",
    FIREFOX = "FIREFOX"
}

function launchBrowser(browser: BrowserInfo) {
    console.log("LAUNCHING BROWSER ", browser)
}

launchBrowser(BrowserInfo.CHROME)
launchBrowser(BrowserInfo.FIREFOX)
