import { Page } from "@playwright/test";
import RestRequest from "./RestRequest";
import RequestHeader from "./RequestHeader";

/**
 * APIActions class
 * ----------------
 * Acts as a high-level helper or "facade" for performing API-related actions 
 * within Playwright tests. 
 * 
 * It provides convenient access to:
 *  - REST request operations (via RestRequest)
 *  - Common or reusable request headers (via RequestHeader)
 * 
 * This makes API test steps cleaner, avoiding repeated imports or setup code 
 * throughout your test files.
 */
export default class APIActions {
    /**
     * Creates a new APIActions instance.
     * 
     * @param page - The Playwright Page instance, passed from the test context.
     *               Although REST calls are not strictly tied to a browser page,
     *               it can be used to log or trigger browser-based API flows if needed.
     */
    constructor(private page: Page) {
        
    }

    /**
     * Getter for RestRequest
     * -----------------------
     * Returns a new RestRequest object, allowing the caller to 
     * send RESTful API calls (GET, POST, PUT, DELETE, etc.)
     * using standardized logic defined in the RestRequest class.
     * 
     * @returns A RestRequest instance
     */
    public get rest(): RestRequest {
        return new RestRequest(this.page);
    }

    /**
     * Getter for RequestHeader
     * -------------------------
     * Returns a new RequestHeader object, which provides
     * methods to build or retrieve standard HTTP headers 
     * for API requests (like content-type, authorization, etc.).
     * 
     * @returns A RequestHeader instance
     */
    public get header(): RequestHeader {
        return new RequestHeader();
    }
}