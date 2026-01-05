import { APIResponse, Page, test } from "@playwright/test";
import fs from 'fs';
import CommonConstants from "../constants/CommonConstants";
import StringUtils from "../utils/StringUtils";
import RestResponse from "./RestResponse";
import { json } from "stream/consumers";
import fetchToCurl from "fetch-to-curl";

/**
 * RestRequest class
 * -----------------
 * Provides utility methods to perform REST API requests (GET, POST, PUT, PATCH, DELETE)
 * within Playwright tests. It also handles request/response logging and response parsing
 * into `RestResponse` objects for easy assertions and debugging.
 * 
 * This class abstracts common HTTP request logic to keep tests clean and maintainable.
 */
export default class RestRequest {

    /**
     * @param page - Playwright Page instance, used to access the built-in `page.request` context
     *               for sending HTTP requests in Playwright.
     */
    constructor(private page: Page) {
        
    }

    /**
     * Reads and formats a JSON request body from a file.
     * 
     * This method loads a JSON file from a predefined directory, replaces placeholders
     * in the file using a custom `StringUtils.formatStringValue()` function, and returns
     * the final JSON string ready to send in the request.
     * 
     * @param jsonFileName - The name of the JSON request template file.
     * @param data - Key-value pairs used to replace placeholders in the JSON template.
     * @returns A Promise that resolves to the formatted JSON string.
     */
    public async createRequestBody(jsonFileName: string, data: any): Promise<string> {
        let json = fs.readFileSync(CommonConstants.REST_JSON_REQUEST_PATH + jsonFileName, 'utf-8');
        json = StringUtils.formatStringValue(json, data);
        return json;
    }

    /**
     * Sends a POST request.
     * 
     * @param endpoint - The target API endpoint.
     * @param requestHeader - The HTTP headers to send with the request.
     * @param jsonAsString - The request body in JSON string format.
     * @param description - A short description used for logging and test reporting.
     * @returns A Promise that resolves to a `RestResponse` object.
     */
    public async post(endpoint: string, requestHeader: any, jsonAsString: string, description: string): Promise<RestResponse> {
        const headersAsJson = JSON.parse(JSON.stringify(requestHeader));
        let restResponse: RestResponse;
        await test.step(`Making POST request for ${description}`,async () => {
            this.printRequest(endpoint, headersAsJson, jsonAsString, 'post');
            const response = await this.page.request.post(endpoint, {
                headers: headersAsJson, data: JSON.parse(jsonAsString) });
            restResponse = await this.setRestResponse(response, description);
        })
        return restResponse;
    }

    /**
     * Sends a PUT request.
     * 
     * @param endpoint - The target API endpoint.
     * @param requestHeader - The HTTP headers to send with the request.
     * @param jsonAsString - The request body in JSON string format.
     * @param description - A short description used for logging and test reporting.
     * @returns A Promise that resolves to a `RestResponse` object.
     */
    public async put(endpoint: string, requestHeader: any, jsonAsString: string, description: string): Promise<RestResponse> {
        const headersAsJson = JSON.parse(JSON.stringify(requestHeader));
        let restResponse: RestResponse;
        await test.step(`Making PUT request for ${description}`,async () => {
            this.printRequest(endpoint, headersAsJson, jsonAsString, 'put');
            const response = await this.page.request.put(endpoint, {
                headers: headersAsJson, data: JSON.parse(jsonAsString) });
            restResponse = await this.setRestResponse(response, description);
        })
        return restResponse;
    }

    /**
     * Sends a PATCH request.
     * 
     * @param endpoint - The target API endpoint.
     * @param requestHeader - The HTTP headers to send with the request.
     * @param jsonAsString - The request body in JSON string format.
     * @param description - A short description used for logging and test reporting.
     * @returns A Promise that resolves to a `RestResponse` object.
     */
    public async patch(endpoint: string, requestHeader: any, jsonAsString: string, description: string): Promise<RestResponse> {
        const headersAsJson = JSON.parse(JSON.stringify(requestHeader));
        let restResponse: RestResponse;
        await test.step(`Making PATCH request for ${description}`,async () => {
            this.printRequest(endpoint, headersAsJson, jsonAsString, 'patch');
            const response = await this.page.request.patch(endpoint, {
                headers: headersAsJson, data: JSON.parse(jsonAsString) });
            restResponse = await this.setRestResponse(response, description);
        })
        return restResponse;
    }

    /**
     * Helper method that wraps an APIResponse into a RestResponse object
     * for easier logging, parsing, and assertions in tests.
     * 
     * @param response - The Playwright `APIResponse` object.
     * @param description - A short label for contextual logging.
     * @returns A `RestResponse` object with parsed body, headers, and status.
     */
    private async setRestResponse(response: APIResponse, description: string): Promise<RestResponse> {
        const body = await response.text();
        const headers = response.headers();
        const statusCode = response.status();
        const restResponse: RestResponse = new RestResponse(headers, body, statusCode, description);
        console.log(`Response body: ${JSON.stringify(JSON.parse(body), undefined, 2)}`);
        return restResponse;
    }

    /**
     * Sends a GET request.
     * 
     * @param endPoint - The target API endpoint.
     * @param requestHeader - The HTTP headers to send with the request.
     * @param description - A short description used for logging and test reporting.
     * @returns A Promise that resolves to a `RestResponse` object.
     */
    public async get(endPoint: string, requestHeader: any, description: string): Promise<RestResponse> {
        const headersAsJson = JSON.parse(JSON.stringify(requestHeader));
        let restResponse: RestResponse;
        await test.step(`Making GET request for ${description}`,async () => {
            this.printRequest(endPoint, headersAsJson, null, 'get');
            const response = await this.page.request.get(endPoint, { headers: headersAsJson});
            restResponse = await this.setRestResponse(response, description);
        })
        return restResponse;
    }

    /**
     * Sends a DELETE request.
     * 
     * @param endPoint - The target API endpoint.
     * @param requestHeader - The HTTP headers to send with the request.
     * @param description - A short description used for logging and test reporting.
     * @returns A Promise that resolves to a `RestResponse` object.
     */
    public async delete(endPoint: string, requestHeader: any, description: string): Promise<RestResponse> {
        const headersAsJson = JSON.parse(JSON.stringify(requestHeader));
        let restResponse: RestResponse;
        await test.step(`Making DELETE request for ${description}`,async () => {
            this.printRequest(endPoint, headersAsJson, null, 'delete');
            const response = await this.page.request.delete(endPoint, { headers: headersAsJson});
            restResponse = await this.setRestResponse(response, description);
        })
        return restResponse;
    }

    /**
     * Logs the outgoing HTTP request as an equivalent cURL command for debugging.
     * 
     * This method prints the request details (endpoint, headers, body, and method)
     * in a clean and readable `curl` format using the `fetch-to-curl` library.
     * 
     * Example console output:
     * ```
     * Request: curl -X POST 'https://api.example.com/users' \
     *   -H 'Content-Type: application/json' \
     *   -d '{ "id": 1, "name": "John" }'
     * ```
     * 
     * @param endPoint - The target API endpoint.
     * @param requestHeader - Headers to include in the request.
     * @param jsonRequestBody - Optional JSON body for POST/PUT/PATCH requests.
     * @param method - The HTTP method (GET, POST, PUT, PATCH, DELETE).
     */
    private printRequest(endPoint: string, requestHeader: any, jsonRequestBody: string, method: string) {
        let requestBody = jsonRequestBody;
        if (jsonRequestBody !== null) {
            requestBody = JSON.stringify(JSON.parse(jsonRequestBody), undefined, 2);
        }
        console.log("Request: ", fetchToCurl({
            url: endPoint,
            headers: requestHeader,
            body: requestBody,
            method: method,
        }));
    }
}
