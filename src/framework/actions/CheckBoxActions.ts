import { Locator, test } from "@playwright/test";

/**
 * CheckBoxActions class
 * ---------------------
 * Utility class to handle checkbox interactions in Playwright tests.
 * 
 * Features:
 *  - Encapsulates common checkbox operations: check, uncheck, and status verification.
 *  - Supports descriptive logging for better test reporting using `test.step()`.
 *  - Provides a fluent API via method chaining.
 */
export default class CheckBoxActions {
    private locator: Locator;
    private description: string;

    /**
     * Sets the Locator and description for the checkbox element.
     * 
     * @param locator - The Playwright Locator object representing the checkbox.
     * @param description - A descriptive name for logging and test reports.
     * @returns The current instance for method chaining.
     * 
     * @example
     * ```ts
     * const checkBox = new CheckBoxActions().setLocator(page.locator("#agree"), "Agree checkbox");
     * ```
     */
    public setLocator(locator: Locator, description: string): CheckBoxActions {
        this.locator = locator;
        this.description = description;
        return this;
    }

    /**
     * Checks the checkbox element if it is not already checked.
     * Logs the action using `test.step()`.
     * 
     * @returns The current instance for method chaining.
     */
    public async check() {
        await test.step(`Check ${this.description}`, async () => {
            await this.locator.check();
        });
        return this;
    }

    /**
     * Unchecks the checkbox element if it is currently checked.
     * Logs the action using `test.step()`.
     * 
     * @returns The current instance for method chaining.
     */
    public async uncheck() {
        await test.step(`Uncheck ${this.description}`, async () => {
            await this.locator.uncheck();
        });
        return this;
    }

    /**
     * Determines whether the checkbox is currently checked.
     * Waits for the element to be attached to the DOM before checking its status.
     * Logs the action using `test.step()`.
     * 
     * @returns A boolean indicating the checked status of the checkbox.
     * 
     * @example
     * ```ts
     * const isChecked = await checkBox.isChecked();
     * expect(isChecked).toBe(true);
     * ```
     */
    public async isChecked() {
        let status: boolean;
        await test.step(`Checking status of checkbox ${this.description}`, async () => {
            const element = this.locator;
            await element.waitFor();
            status = await element.isChecked();
        });
        return status;
    }
}