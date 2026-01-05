import { Locator, test } from "@playwright/test";
import UIElementActions from "./UIElementActions";

/**
 * EditBoxActions class
 * -------------------
 * Utility class for interacting with input/edit box elements in Playwright tests.
 * 
 * Inherits from `UIElementActions` to reuse common element handling logic.
 * Provides methods to fill or type text into input fields, optionally sending a Tab key.
 * Supports method chaining and structured logging using `test.step()`.
 */
export default class EditBoxActions extends UIElementActions {

    /**
     * Sets the selector and description for the edit box element.
     * 
     * @param selector - The CSS or XPath selector for the input field.
     * @param description - Descriptive name used in logs and test reporting.
     * @returns The current instance for method chaining.
     * 
     * @example
     * ```ts
     * const editBox = new EditBoxActions().setEditBox("#username", "Username field");
     * ```
     */
    public setEditBox(selector: string, description: string): EditBoxActions {
        this.setElement(selector, description);
        return this;
    }

    /**
     * Sets the Playwright Locator and description directly.
     * 
     * @param locator - The Playwright Locator object representing the input element.
     * @param description - Descriptive name used in logs and test reporting.
     * @returns The current instance for method chaining.
     */
    public setLocator(locator: Locator, description: string): EditBoxActions {
        super.setLocator(locator, description);
        return this;
    }

    /**
     * Fills the input field with the specified value.
     * 
     * @param value - The text to enter into the field.
     * @returns The current instance for method chaining.
     */
    public async fill(value: string) {
        await test.step(`Entering ${this.description} as ${value}`, async () => {
            await this.getLocator().fill(value);
        });
        return this;
    }

    /**
     * Types the specified value into the input field, simulating keyboard typing.
     * 
     * @param value - The text to type into the field.
     * @returns The current instance for method chaining.
     */
    public async type(value: string) {
        await test.step(`Entering ${this.description} as ${value}`, async () => {
            await this.getLocator().type(value);
        });
        return this;
    }

    /**
     * Fills the input field with the specified value and presses the Tab key.
     * Useful for triggering blur/focus events in forms.
     * 
     * @param value - The text to enter into the field.
     * @returns The current instance for method chaining.
     */
    public async fillAndTab(value: string) {
        await test.step(`Entering ${this.description} as ${value} and Tab`, async () => {
            await this.getLocator().fill(value);
            await this.getLocator().press("Tab");
        });
        return this;
    }

    /**
     * Types the specified value into the input field and presses the Tab key.
     * Useful for triggering blur/focus events in forms.
     * 
     * @param value - The text to type into the field.
     * @returns The current instance for method chaining.
     */
    public async typeAndTab(value: string) {
        await test.step(`Entering ${this.description} as ${value} and Tab`, async () => {
            await this.getLocator().type(value);
            await this.getLocator().press("Tab");
        });
        return this;
    }
}