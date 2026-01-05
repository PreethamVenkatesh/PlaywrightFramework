import { Locator, test } from "@playwright/test";

/**
 * DropDownActions class
 * --------------------
 * Utility class for interacting with dropdown (select) elements in Playwright tests.
 * 
 * Features:
 *  - Select options by value, visible text (label), or index.
 *  - Retrieve all options or only selected options.
 *  - Supports descriptive logging via `test.step()`.
 *  - Provides a fluent API for method chaining.
 */
export default class DropDownActions {
    private locator: Locator;
    private description: string;

    /**
     * Sets the Locator and description for the dropdown element.
     * 
     * @param locator - The Playwright Locator object representing the dropdown.
     * @param description - A descriptive name for logging and test reporting.
     * @returns The current instance for method chaining.
     * 
     * @example
     * ```ts
     * const dropDown = new DropDownActions().setLocator(page.locator("#country"), "Country dropdown");
     * ```
     */
    public setLocator(locator: Locator, description: string): DropDownActions {
        this.locator = locator;
        this.description = description;
        return this;
    }

    /**
     * Selects an option by its value attribute.
     * 
     * @param value - The value of the option to select.
     * @returns The current instance for method chaining.
     */
    public async selectByValue(value: string) {
        await test.step(`Selecting value ${value} from ${this.description}`, async () => {
            await this.locator.selectOption({ value });
        });
        return this;
    }

    /**
     * Selects an option by its visible text (label).
     * 
     * @param text - The label of the option to select.
     * @returns The current instance for method chaining.
     */
    public async selectByVisibleText(text: string) {
        await test.step(`Selecting text ${text} from ${this.description}`, async () => {
            await this.locator.selectOption({ label: text });
        });
        return this;
    }

    /**
     * Selects an option by its index in the dropdown.
     * 
     * @param index - The zero-based index of the option to select.
     * @returns The current instance for method chaining.
     */
    public async selectByIndex(index: number) {
        await test.step(`Selecting text ${index} from ${this.description}`, async () => {
            await this.locator.selectOption({ index});
        });
        return this;
    }

    /**
     * Retrieves the text of all available options in the dropdown.
     * 
     * @returns An array of strings representing the option labels.
     * 
     * @example
     * ```ts
     * const options = await dropDown.getAllOptions();
     * console.log(options); // ["USA", "Canada", "Mexico"]
     * ```
     */
    public async getAllOptions(): Promise<string[]> {
        let selectOptions: string[];
        await test.step(`Getting all the options of ${this.description}`, async () => {
            selectOptions = await this.locator.locator("option").allTextContents();
        });
        return selectOptions;
    }

    /**
     * Retrieves the text of all currently selected options in the dropdown.
     * 
     * Supports multi-select dropdowns.
     * 
     * @returns An array of strings representing the selected option labels.
     * 
     * @example
     * ```ts
     * const selected = await dropDown.getAllSelectedOptions();
     * console.log(selected); // ["USA"]
     * ```
     */
    public async getAllSelectedOptions(): Promise<string[]> {
        let selectOptions: string[];
        await test.step(`Getting all the options of ${this.description}`, async () => {
            selectOptions = await this.locator.locator("option[selected='selected']").allTextContents();
        });
        return selectOptions;
    }
}