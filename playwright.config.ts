/**
 * ===========================
 * PLAYWRIGHT CONFIGURATION FILE
 * ===========================
 * This file defines how Playwright runs your tests — including
 * browser setup, timeouts, retries, parallel execution, and reporting.
 *
 * It pulls dynamic values from the .env file to allow flexible
 * configuration between local, CI, and staging environments.
 */
import { PlaywrightTestConfig } from "@playwright/test";
import Browser from "./src/framework/manager/Browser";
import dotenv from "dotenv";

dotenv.config();        // Load environment variables from .env file into process.env

const timeInMin: number = 60 * 1000;        // Constant to convert minutes to milliseconds

/**
 * Main Playwright configuration object.
 * TypeScript ensures correct structure via PlaywrightTestConfig type.
 */
const config: PlaywrightTestConfig = {

    // --------------------------
    // Test File Configuration
    // --------------------------
    testDir: './src/tests',             // Folder where all test files are stored
    testMatch: "*.test.ts",             // Pattern to match test files (TypeScript files ending in .test.ts)

    // --------------------------
    // Shared Test Settings
    // --------------------------
    use : {
        /**
         * Browser configuration
         * Dynamically selects the browser type and channel based on .env
         */
        browserName: Browser.type(process.env.BROWSER?.toLowerCase()) as 'chromium' | 'firefox' | 'webkit',
        headless: false,                                                    // Run in headed mode (visible browser)
        channel: Browser.channel(process.env.BROWSER?.toLowerCase()),       // Use browser channel like 'chrome' or 'msedge'

        /**
         * Launch options for browser instance
         * These options define how the browser starts
         */
        launchOptions: {
            args: ["--start-maximized", "--disable-extensions", "--disable-plugins"],   // Custom browser launch arguments
            headless: false,                                                            // Force browser window to be visible
            timeout: Number.parseInt(process.env.BROWSER_LAUNCH_TIMEOUT, 10),           // Launch timeout from .env
            slowMo: 100,                                                                // Add 100ms delay between actions for debugging
            downloadsPath: "./test-results/downloads",                                  // Folder to store downloaded files
        },

        /**
         * Context options
         * Defines browser context (like screen size, viewport, etc.)
         */
        contextOptions: {
            screen: {
                width: 1920,
                height: 1080,           // 1080p resolution
            },
        },
        viewport: null,                 // Use full available screen size (disable viewport resizing)
        ignoreHTTPSErrors: true,        // Ignore SSL/TLS certificate errors
        acceptDownloads: true,          // Automatically accept file downloads

        /**
         * Timeout configuration for actions and navigation
         */
        actionTimeout: Number.parseInt(process.env.ACTION_TIMEOUT, 10) * timeInMin,             // Max wait for actions (e.g., click, fill)
        navigationTimeout: Number.parseInt(process.env.NAVIGATION_TIMEOUT, 10) * timeInMin,     // Max wait for navigation

        /**
         * Debugging & Artifact collection
         */
        trace: 'on-first-retry',            // Collect trace only on first retry (helps debugging failures)
        screenshot: {
            mode: "only-on-failure",        // Capture screenshots only on failure
            fullPage: true,                 // Capture full-page screenshots
        },
        video: "retain-on-failure",         // Record video only for failed tests
    },

    // --------------------------
    // Test Execution Settings
    // --------------------------
    outputDir: "./test-results/failure",                                // Directory for storing failure artifacts (traces, screenshots)
    retries: Number.parseInt(process.env.RETRIES, 10),                  // Number of retries for failed tests
    preserveOutput: "failures-only",                                    // Keep output only for failed tests
    reportSlowTests: null,
    timeout: Number.parseInt(process.env.TEST_TIMEOUT, 10) * timeInMin, // Global test timeout (per test)
    workers: Number.parseInt(process.env.PARALLEL_THREAD, 13),          // Parallel threads (number of concurrent browser workers)

    // --------------------------
    // Reporters Configuration
    // --------------------------
    reporter: [
        /**
         * Dot Reporter - Minimal console output (1 dot per test)
         */
        ["dot"],

        /**
         * Allure Reporter - Generates rich, interactive HTML reports
         */
        ["allure-playwright",
        {
            detail: false,                                  // Whether to show step details (false = cleaner report)
            suiteTitle: false,                              // Disable redundant suite title in report
            environmentInfo: {
                OS: process.platform.toUpperCase(),             // Operating system info
                BROWSER: process.env.BROWSER.toUpperCase(),     // Browser used in tests
                BASE_URL: process.env.BASE_URL,                 // Base URL from environment variables
            },
        },
        ],

        /**
         * HTML Reporter - Default Playwright HTML report
         */
        ["html", {
            open: "never",                                  // Do not auto-open the report after test run
            outputFolder: "./test-results/report"           // Folder to save HTML report
        }],

        /**
         * Custom Reporter/Listener - Handles custom logging, screenshots, events, etc.
         */
        ["./src/framework/logger/TestListeners.ts"],
    ],

    // --------------------------
    // Project Configuration
    // --------------------------
    projects: [
        {
            name: "local",              // Project name (e.g., local, staging, CI)
            testMatch: ".test.ts"       // Pattern for matching test files
        },
    ],
};

export default config;


