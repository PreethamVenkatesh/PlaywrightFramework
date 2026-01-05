import { Page, test } from "@playwright/test";
import AlertActions from "./AlertActions";
import CheckBoxActions from "./CheckBoxActions";
import DropDownActions from "./DropDownActions";
import EditBoxActions from "./EditBoxActions";
import UIElementActions from "./UIElementActions";

/**
 * UIActions class
 * -----------------
 * High-level utility class to manage UI interactions in Playwright tests.
 * 
 * Features:
 *  - Provides access to common UI actions: alerts, edit boxes, checkboxes, dropdowns, and generic elements.
 *  - Wraps Playwright navigation, keyboard, and page operations in `test.step()` for structured logging.
 *  - Supports fluent API for sub-actions like `editBox()`, `checkbox()`, and `dropdown()`.
 */
export default class UIActions {
    private elementAction: UIElementActions;
    private editBoxActions: EditBoxActions;
    private checkBoxActions:  CheckBoxActions;
    private dropdownActions: DropDownActions;
    private alertActions: AlertActions;

    /**
     * Constructs a new UIActions instance.
     * 
     * @param page - The Playwright Page object to interact with the browser.
     */
    constructor(private page: Page) {
        this.elementAction = new UIElementActions(page);
        this.editBoxActions = new EditBoxActions(page);
        this.checkBoxActions = new CheckBoxActions();
        this.dropdownActions = new DropDownActions();
        this.alertActions = new AlertActions(this.page);
    }   

    /**
     * Returns the current Playwright Page instance.
     */
    public getPage(): Page {
        return this.page;
    }

    /**
     * Sets a new Playwright Page instance and reinitializes element and alert actions.
     * 
     * @param page - The new Page object.
     */
    public setPage(page: Page) {
        this.page = page;
        this.elementAction = new UIElementActions(page);
        this.editBoxActions = new EditBoxActions(page);
        this.alertActions = new AlertActions(page);
    }

    /**
     * Closes the current page.
     */
    public closePage() {
        this.page.close();
    }

    /**
     * Returns an instance of AlertActions for handling browser dialogs.
     */
    public alert() {
        return this.alertActions;
    }

    /**
     * Returns an EditBoxActions instance for the specified input field.
     * 
     * @param selector - CSS or XPath selector for the input element.
     * @param description - Descriptive name for logging.
     */
    public editBox(selector: string, description: string) {
        return this.editBoxActions.setEditBox(selector, description);
    }

    /**
     * Returns a UIElementActions instance for the specified element.
     * 
     * @param selector - CSS or XPath selector for the element.
     * @param description - Descriptive name for logging.
     */
    public element(selector:string, description: string) {
        return this.elementAction.setElement(selector, description);
    }

    /**
     * Returns a DropDownActions instance for the specified dropdown element.
     * 
     * @param selector - CSS or XPath selector for the dropdown.
     * @param description - Descriptive name for logging.
     */
    public dropdown(selector: string, description: string) {
        return this.dropdownActions.setLocator(this.elementAction.setElement(selector, description).getLocator(), description);
    }

    /**
     * Returns a CheckBoxActions instance for the specified checkbox element.
     * 
     * @param selector - CSS or XPath selector for the checkbox.
     * @param description - Descriptive name for logging.
     */
    public checkbox(selector:string, description: string) {
        return this.checkBoxActions.setLocator(this.elementAction.setElement(selector, description).getLocator(), description);
    }

    /**
     * Navigates the page to the specified URL.
     * 
     * @param URL - The URL to navigate to.
     * @param description - Descriptive name for logging.
     */
    public async goto(URL: string, description: string) {
        await test.step(`Navigate to ${description}`, async () => {
            await this.page.goto(URL);
        });
    }

    /**
     * Navigates back in browser history.
     * 
     * @param URL - Not used; kept for signature consistency.
     * @param description - Descriptive name for logging.
     */
    public async goBack(URL: string, description: string) {
        await test.step(`Go to the previous ${description}`, async () => {
            await this.page.goBack();
        });
    }

    /**
     * Navigates forward in browser history.
     * 
     * @param URL - Not used; kept for signature consistency.
     * @param description - Descriptive name for logging.
     */
    public async goForward(URL: string, description: string) {
        await test.step(`Go to the next ${description}`, async () => {
            await this.page.goForward();
        });
    }

    /**
     * Reloads the current page.
     */
    public async pageRefresh() {
        await test.step(`Page Refresh`, async () => {
            await this.page.reload();
        });
    }

    /**
     * Presses a specified key on the page keyboard.
     * 
     * @param key - Key to press (e.g., "Enter", "Tab").
     * @param description - Descriptive name for logging.
     */
    public async keyPress(key: string, description: string) {
        await test.step(`Pressing ${description}`, async () => {
            await this.page.keyboard.press(key);
        });
    }

    /**
     * Waits for a navigation event to complete.
     */
    public async waitForNavigation() {
        await test.step(`Waiting for navigation`, async () => {
            await this.page.waitForNavigation();
        });
    }

    /**
     * Waits for the page load event.
     */
    public async waitForLoadState() {
        await test.step(`Waiting for load event`, async () => {
            await this.page.waitForLoadState();
        });
    }

    /**
     * Waits for the DOMContentLoaded event with a timeout of 5 seconds.
     */
    public async waitForDomContentLoaded() {
        await test.step(`Waiting for load event`, async () => {
            await this.page.waitForLoadState("domcontentloaded", { timeout: 5000 });
        });
    }

    /**
     * Clicks an element and waits for a new window (tab/page) to open.
     * 
     * @param selector - Selector of the element that opens a new window.
     * @param description - Descriptive name for logging.
     * @returns The new Page object representing the opened window.
     */
    public async switchToNewWindow(selector: string, description: string): Promise<Page> {
        let [newPage] = [this.page];
        await test.step(`Opening ${description} Window`, async () => {
            [newPage] = await Promise.all([
                this.page.context().waitForEvent("page"),
                await this.elementAction.setElement(selector, description).click(),
            ]);
            await newPage.waitForLoadState("domcontentloaded");
        });
        return newPage;
    }

}