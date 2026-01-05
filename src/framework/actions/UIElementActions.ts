import { Locator, Page, test } from "@playwright/test";

/**
 * UIElementActions class
 * ---------------------
 * Utility class for interacting with generic UI elements in Playwright.
 * 
 * Features:
 *  - Provides common actions: click, fill, hover, scroll, wait for visibility/invisibility, double click, keyboard operations.
 *  - Retrieves element properties: text content, innerHTML, innerText, attributes, input values, count, visibility, editability, and enabled state.
 *  - Supports JS click and mouse click for scenarios where normal click may fail.
 *  - Wraps all actions in `test.step()` for structured logging and reporting.
 */
export default class UIElementActions {
    protected locator: Locator;
    protected description: string;
    protected selector: string;

    constructor(private page: Page) {

    }

    /**
     * Returns the first matching locator element.
     */
    public getLocator(): Locator {
        return this.locator.first();
    }

    /**
     * Returns all matching locator elements.
     */
    public getLocators(): Locator {
        return this.locator;
    }

    /**
     * Sets the element locator using a selector and description.
     * 
     * @param selector - CSS or XPath selector.
     * @param description - Descriptive name for logging.
     * @returns The current instance for method chaining.
     */
    public setElement(selector: string, description: string): UIElementActions {
        this.selector = selector;
        this.locator = this.page.locator(this.selector);
        this.description = description;
        return this;
    }

    /**
     * Sets the locator directly.
     * 
     * @param locator - Playwright Locator object.
     * @param description - Descriptive name for logging.
     */
    public setLocator(locator: Locator, description: string): UIElementActions {
        this.locator = locator;
        this.description = description;
        return this;
    }

    /**
     * Clicks the element.
     */
    public async click() {
        await test.step(`Clicking on ${this.description}`,async () => {
            await this.getLocator().click();
        });
        return this;
    }

    /**
     * Fills the element with a given value.
     * 
     * @param value - Text to fill into the element.
     */
    public async fill(value: string) {
        await test.step(`Clicking on ${this.description}`,async () => {
            await this.getLocator().fill(value);
        });
        return this;
    }

    /**
     * Double clicks the element.
     */
    public async doubleClick() {
        await test.step(`Double-clicking on ${this.description}`, async () => {
            await this.getLocator().dblclick();
        });
        return this;
    }

    /**
     * Scrolls the element into view.
     */
    public async scrollIntoView() {
        await test.step(`Scrolling ${this.description} into view`, async () => {
            await this.getLocator().scrollIntoViewIfNeeded();
        });
        return this;
    }

    /**
     * Waits until the element becomes hidden.
     */
    public async waitTillInvisible() {
        await test.step(`Waiting for ${this.description} is invisible`, async () => {
            await this.getLocator().waitFor({ state: "hidden" });
        });
        return this;
    }

    /**
     * Waits until the element is detached from the DOM.
     */
    public async waitTillDetached() {
        await test.step(`Waiting for ${this.description} is detached from DOM`, async () => {
            await this.getLocator().waitFor({ state: "detached"});
        });
        return this;
    }   

    /**
     * Waits until the element is present in the DOM.
     */
    public async waitForPresent() {
        await test.step(`Waiting for ${this.description} to be present`, async () => {
            await this.getLocator().waitFor({ state: "attached" });
        });
        return this;
    }   

    /**
     * Waits until the element is visible with a specified timeout.
     * 
     * @param sec - Timeout in seconds.
     */
    public async waitTillVisible(sec: number) {
        await test.step(`Waiting for ${this.description} to be present`, async () => {
            await this.getLocator().waitFor({ state: "visible", timeout: sec * 1000 });
        });
        return this;
    }

    /**
     * Hovers over the element.
     */
    public async hover() {
        await test.step(`Hovering over ${this.description}`, async () => {
            await this.getLocator().hover();
        });
        return this;
    }

    /**
     * Gets the text content of the element.
     */
    public async getTextContent(): Promise<string> {
        let content: string;
        await test.step(`Getting text content of ${this.description}`, async () => {
            const element = this.getLocator();
            await element.waitFor();
            content = (await element.textContent()).trim();
        });
        return content;
    }

    /**
     * Gets the text content of all matching elements.
     */
    public async getAllTextContent(): Promise<string[]> {
        let content: string[];
        await test.step(`Getting text content of ${this.description}`, async () => {
            const element = this.getLocator();
            await element.first().waitFor();
            content = await element.allTextContents();
        });
        return content;
    }

    /**
     * Gets the value of an input element.
     */
    public async getInputValue(): Promise<string> {
        let value: string;
        await test.step(`Getting input value of ${this.description}`, async () => {
            const element = this.getLocator();
            await element.waitFor();
            value = await element.inputValue();
        });
        return value;
    }

    /**
     * Gets the value of a specified attribute of the element.
     * 
     * @param attributeName - Name of the attribute to retrieve.
     */
    public async getAttribute(attributeName: string): Promise<string> {
        let value: string;
        await test.step(`Getting attribute value of ${this.description}`, async () => {
            const element = this.getLocator();
            await element.waitFor();
            value = (await element.getAttribute(attributeName)).trim();
        });
        return value;
    }

    /**
     * Gets the innerHTML of the element.
     */
    public async getInnerHTML(): Promise<string> {
        let text: string;
        await test.step(`Getting innerHTML of ${this.description}`, async () => {
            const element = this.getLocator();
            await element.waitFor();
            text = (await element.innerHTML()).trim();
        });
        return text;
    }

    /**
     * Gets the innerText of the element.
     */
    public async getInnerText(): Promise<string> {
        let text: string;
        await test.step(`Getting inner text of ${this.description}`, async () => {
            const element = this.getLocator();
            await element.waitFor();
            text = (await element.innerText()).trim();
        });
        return text;
    }

    /**
     * Checks if the element is editable.
     */
    public async isEditable(): Promise<boolean> {
        let status: boolean;
        await test.step(`Checking if ${this.description} is editable`, async () => {
            const element = this.getLocator();
            await element.waitFor();
            status = await element.isEditable();
        });
        return status;
    }

    /**
     * Checks if the element is enabled.
     */
    public async isEnabled(): Promise<boolean> {
        let status: boolean;
        await test.step(`Checking if ${this.description} is enabled`, async () => {
            const element = this.getLocator();
            await element.waitFor();
            status = await element.isEnabled();
        });
        return status;
    }

    /**
     * Checks if the element is visible with a specified timeout.
     * 
     * @param sec - Timeout in seconds.
     */
    public async isVisible(sec: number): Promise<boolean> {
        let visibility: boolean;
        await test.step(`Checking if ${this.description} is visible`, async () => {
            try {
                visibility = await this.getLocator().isVisible({ timeout: sec * 1000 })
            } catch (error) {
                visibility = false;
            }
        });
        return visibility;
    }

    /**
     * Presses a key on the element.
     * 
     * @param key - Key to press (e.g., "Enter", "Tab").
     */
    public async keyPress(key: string) {
        await test.step(`Pressing ${this.description}`, async () => {
            await this.getLocator().press(key);
        });
    }

    /**
     * Returns the count of matching elements.
     */
    public async getCouunt(): Promise<number> {
        let count: number;
        await test.step(`Getting the count of ${this.description}`, async () => {
            count = await this.getLocators().count();
        });
        return count;
    }

    /**
     * Clicks the element using mouse coordinates.
     */
    public async mouseClick() {
        await test.step(`Clicking on ${this.description}`, async () => {
            await this.getLocator().scrollIntoViewIfNeeded();
            const box = await this.getLocator().boundingBox();
            await this.page.mouse.click(
                box.x + box.width / 2,
                box.y + box.height / 2
            );
        });
        return this;
    }

    /**
     * Clicks the element using JavaScript evaluation.
     */
    public async jsClick() {
        await test.step(`Clicking on ${this.description}`, async () => {
            const ele = this.getLocator();
            await ele.waitFor();
            await ele.evaluate((node: HTMLElement) => {
                node.click();
            });
        });
        return this;
    }
}