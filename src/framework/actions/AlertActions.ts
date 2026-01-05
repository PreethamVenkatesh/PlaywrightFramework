import { Page } from "@playwright/test";

/**
 * AlertActions class
 * ------------------
 * Utility class to handle browser dialogs (alerts, prompts, confirms) in Playwright tests.
 * 
 * Features:
 *  - Accepts or dismisses alerts, confirms, and prompts.
 *  - Optionally provides text for prompt dialogs.
 *  - Returns the dialog message for verification or logging.
 */
export default class AlertActions {
    /**
     * Constructs a new AlertActions instance.
     * 
     * @param page - The Playwright Page instance, used to listen for dialog events.
     */
    constructor(private page: Page) {

    }

    /**
     * Accepts a browser dialog (alert, confirm, or prompt).
     * 
     * If the dialog is a prompt, it can optionally provide a value to submit.
     * Returns the message text of the dialog after it is handled.
     * 
     * @param promptText - Optional text to enter if the dialog is a prompt.
     * @returns The dialog message as a trimmed string.
     * 
     * @example
     * ```ts
     * const alertMessage = await alertActions.accept("My input");
     * expect(alertMessage).toBe("Please enter your name:");
     * ```
     */
    public async accept(promptText?: string): Promise<string> {
        return this.page.waitForEvent("dialog").then(async (dialog) => {
            if (dialog.type() === "prompt") {
                await dialog.accept(promptText);
            } else {
                await dialog.accept();
            }
            return dialog.message().trim();
        });
    }

    /**
     * Dismisses a browser dialog (alert, confirm, or prompt).
     * 
     * Returns the message text of the dialog after it is dismissed.
     * 
     * @returns The dialog message as a trimmed string.
     * 
     * @example
     * ```ts
     * const alertMessage = await alertActions.dismiss();
     * expect(alertMessage).toBe("Are you sure you want to leave?");
     * ```
     */
    public async dismiss(): Promise<string> {
        return this.page.waitForEvent("dialog").then(async (d) => {
            await d.dismiss();
            return d.message().trim();
        })
    }
}