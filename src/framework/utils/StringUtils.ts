/**
 * StringUtils
 * ------------
 * Utility class for string formatting and template replacement.
 * 
 * Provides methods to replace placeholders in strings with dynamic values.
 */
export default class StringUtils {

    /**
     * Replaces numbered placeholders in a string with values from an array.
     * 
     * Example:
     * ```ts
     * const template = "Hello {0}, your score is {1}";
     * const result = StringUtils.formatString(template, ["Alice", "95"]);
     * // result: "Hello Alice, your score is 95"
     * ```
     * 
     * @param str - The template string containing numbered placeholders like `{0}`, `{1}`, etc.
     * @param replacevalue - Array of values to replace the placeholders.
     * @returns The formatted string with placeholders replaced.
     */
    public static formatString(str: string, replacevalue: string[]): string {
        for (let i = 0; i < replacevalue.length; i++) {
            str = str.split(`{${i}}`).join(replacevalue[i]);
        }
        return str;
    }

    /**
     * Replaces named placeholders in a string with values from an object.
     * 
     * Example:
     * ```ts
     * const template = "Hello {name}, your score is {score}";
     * const result = StringUtils.formatStringValue(template, { name: "Alice", score: 95 });
     * // result: "Hello Alice, your score is 95"
     * ```
     * 
     * @param str - The template string containing named placeholders like `{name}`, `{score}`, etc.
     * @param replacevalue - Object containing key-value pairs where the key matches the placeholder name.
     * @returns The formatted string with placeholders replaced.
     */
    public static formatStringValue(str: string, replacevalue: any): string {
        for (const [key, value] of Object.entries(replacevalue)) {
            str = str.split(`{${key}}`).join(`${value}`);
        }
        return str;
    }

    
}