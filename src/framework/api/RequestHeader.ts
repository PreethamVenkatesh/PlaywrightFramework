/**
 * RequestHeader class
 * -------------------
 * A lightweight utility for building and managing HTTP request headers
 * in a structured and chainable way.
 * 
 * This class simplifies creating consistent header objects
 * for REST or SOAP API requests within automated tests.
 */
export default class RequestHeader {
    /**
     * Internal map used to store header key-value pairs.
     * 
     * Example:
     * ```
     * {
     *   "Content-Type": "application/json",
     *   "Authorization": "Bearer <token>"
     * }
     * ```
     */
    private map = new Map<string, any>();

    /**
     * Adds or updates a header key-value pair.
     * 
     * This method supports chaining, allowing multiple headers
     * to be set in a fluent, readable way.
     * 
     * Example:
     * ```ts
     * const headers = new RequestHeader()
     *   .set("Content-Type", "application/json")
     *   .set("Authorization", `Bearer ${token}`);
     * ```
     * 
     * @param key - The HTTP header name (e.g., `"Content-Type"`, `"Authorization"`).
     * @param value - The value of the header.
     * @returns The current `RequestHeader` instance (for method chaining).
     */
    public set(key: string, value: any): RequestHeader {
        this.map.set(key, value);
        return this;
    }

    /**
     * Converts the internal header map into a plain JavaScript object.
     * 
     * This is often used when sending requests with libraries
     * such as Playwright, Axios, or Fetch, which expect
     * headers in standard object form.
     * 
     * Example output:
     * ```js
     * {
     *   "Content-Type": "application/json",
     *   "Authorization": "Bearer token123"
     * }
     * ```
     * 
     * @returns An object representation of the stored headers.
     */
    public get() {
        return Object.fromEntries(this.map);
    }
}