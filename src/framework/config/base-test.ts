// =======================================================
// base-test.ts
// -------------------------------------------------------
// This file extends Playwright's built-in "test" object
// to add reusable fixtures and global configurations.
//
// Why?
// - To centralize shared test setup logic (like constants, data, hooks)
// - To keep test files clean and consistent
// =======================================================
import { test as base} from '@playwright/test';

// -------------------------------------------------------
// Extend Playwright's base test
// We rename the imported `test` as `base` to avoid confusion
// and then extend it to add custom fixtures and data.
// -------------------------------------------------------
export const test = base.extend<{ MyFixtures }, { gData: Map<string, any>}>({

    // -------------------------------------------------------
    // gData Fixture (Global Data Map)
    // -------------------------------------------------------
    // - Creates a shared Map object with key/value pairs.
    // - This data can be used by any test or fixture in your framework.
    // - Example use: store reusable symbols, test constants, or environment flags.
    // - The fixture scope is 'worker', meaning it is created once per worker
    //   (not per test), improving efficiency for shared read-only data.
    // -------------------------------------------------------
    gData:  [
        async ({ }, use) => {
            const data = new Map<string, any>();        // Create a new Map to hold global constants
            data.set("SPACE", " ");                     // Add reusable symbols or separators
            data.set("HYPHEN", "-");
            data.set("UNDERSCORE", "_");
            await use(data);                            // Pass the Map to all tests or fixtures that use gData
        }, { scope: 'worker'}],                         // Fixture runs once per Playwright worker

    // -------------------------------------------------------
    // page Fixture (Customized Page)
    // -------------------------------------------------------
    // - Optionally extends Playwright's default "page" fixture.
    // - This lets you pre-configure the browser page globally,
    //   such as adding cookies, logging, authentication, etc.
    // - Currently, it just uses the default page, but this hook
    //   makes it easy to add setup steps later if needed.
    // -------------------------------------------------------
    page: async ({ page, gData }, use) => {
        await use(page);        // Make the page available to tests
    },
});

// -------------------------------------------------------
// Export Playwright's `expect`
// -------------------------------------------------------
// - Re-exporting `expect` allows test files to import everything
//   from this one file (no need to import directly from Playwright).
// - Keeps your test files consistent and clean:
//   import { test, expect } from "../config/base-test";
// -------------------------------------------------------
export { expect } from "@playwright/test";