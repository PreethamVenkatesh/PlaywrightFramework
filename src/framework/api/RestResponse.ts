import test from "@playwright/test";
import jp from "jsonpath";

/**
 * RestResponse class
 * -------------------
 * Represents a standard REST API response within Playwright-based tests.
 * 
 * It provides utility methods to:
 *  - Extract specific data from the JSON body using JSONPath.
 *  - Retrieve response headers, body, or status code.
 *  - Convert the raw response into JSON for validation.
 * 
 * Each method wraps its logic in a Playwright `test.step()` call
 * for cleaner step reporting in test execution logs.
 */
export default class RestResponse {
    /**
     * Constructs a new RestResponse instance.
     * 
     * @param headers - The HTTP response headers.
     * @param body - The raw response body as a string.
     * @param status - The HTTP status code (e.g., 200, 404).
     * @param description - A short description of the request/response context, used for logging.
     */
    public constructor(private headers: any, private body: string, private status: number, private description: string) {

    }

    /**
     * Extracts a specific value from the JSON response body using a JSONPath expression.
     * 
     * Example:
     * ```ts
     * const value = await response.getTagContentByJsonPath('$.user.name', 'User name');
     * console.log(value); // "John Doe"
     * ```
     * 
     * @param jsonPath - The JSONPath expression (e.g. `$.data.id`).
     * @param description - A label used for step logging.
     * @returns The extracted value as a string.
     */
    public async getTagContentByJsonPath(jsonPath: string, description: string): Promise<String> {
        let text: string;
        await test.step(`Getting content of ${description}`,async () => {
            text = jp.query(JSON.parse(this.body), jsonPath)[0];
        });
        return text;
    }

    /**
     * Retrieves a specific header value by its key.
     * 
     * Example:
     * ```ts
     * const contentType = await response.getHeaderValuebyKey('content-type');
     * console.log(contentType); // "application/json"
     * ```
     * 
     * @param key - The header name to retrieve.
     * @returns The header value as a string.
     */
    public async getHeaderValuebyKey(key: string): Promise<string> {
        let value: string;
        await test.step(`Getting header value of ${key}`,async () => {
            const jsonHeaders = await JSON.parse(JSON.stringify(this.headers));
            value = jsonHeaders[key];
        });
        return value;
    }

    /**
     * Returns the HTTP status code from the response.
     * 
     * Example:
     * ```ts
     * const statusCode = await response.getStatusCode();
     * expect(statusCode).toBe(200);
     * ```
     * 
     * @returns The numeric status code (e.g., 200, 404, 500).
     */
    public async getStatusCode(): Promise<number> {
        let status: number;
        await test.step(`Getting status code of ${this.description}`,async () => {
            status = this.status;
        });
        return status;
    }

    /**
     * Returns the raw response body as a string.
     * 
     * Example:
     * ```ts
     * const body = await response.getBody();
     * console.log(body);
     * ```
     * 
     * @returns The unparsed response body string.
     */
    public async getBody(): Promise<string> {
        let body: string;
        await test.step(`Getting response body of ${this.description}`,async () => {
            body = this.body;
        });
        return body;
    }

    /**
     * Returns all response headers as a JSON string.
     * 
     * Example:
     * ```ts
     * const headers = await response.getHeaders();
     * console.log(headers);
     * ```
     * 
     * @returns A stringified version of the response headers.
     */
    public async getHeaders(): Promise<string> {
        let headers: string;
        await test.step(`Getting response headers of ${this.description}`,async () => {
            headers = this.headers;
        });
        return headers;
    }

    /**
     * Parses and returns the response body as a JSON object.
     * 
     * This is useful when performing assertions on structured response data.
     * 
     * Example:
     * ```ts
     * const json = await response.getBodyAsJson();
     * expect(json.data.id).toBe(1);
     * ```
     * 
     * @returns A parsed JavaScript object representation of the response body.
     */
    public async getBodyAsJson(): Promise<any> {
        let json: any;
        await test.step(`Parsing response body of ${this.description} as JSON`,async () => {
           json = JSON.parse(this.body);
        });
        return json;
    }
}