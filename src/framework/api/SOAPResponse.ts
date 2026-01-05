import test from "@playwright/test";
import XMLParseUtil from "../utils/XMLParseUtil";

/**
 * SOAPResponse class
 * ------------------
 * Encapsulates a SOAP API response and provides utility methods
 * to extract data from the response body and headers.
 * 
 * Features:
 *  - Extract XML tag content using XPath expressions.
 *  - Extract XML attribute values using XPath.
 *  - Retrieve response headers and status codes.
 *  - Wraps all operations in Playwright `test.step()` for structured logging.
 */
export default class SOAPResponse {
    /**
     * Constructs a new SOAPResponse instance.
     * 
     * @param headers - The HTTP response headers as an object.
     * @param body - The raw SOAP response body (XML string).
     * @param status - The HTTP status code of the response (e.g., 200, 500).
     * @param description - A short description of the SOAP request, used for logging.
     */
    public constructor(private headers: any, private body: any, private status: number, private description: string) {

    }

    /**
     * Extracts the text content of an XML tag using an XPath expression.
     * 
     * @param xpathExpression - The XPath expression to locate the XML tag.
     * @param description - A description of the tag for logging purposes.
     * @returns The extracted text content as a string.
     * 
     * @example
     * ```ts
     * const value = await response.getTagContentByXPath("//User/Name", "User Name");
     * console.log(value); // "John Doe"
     * ```
     */
    public async getTagContentByXPath(xpathExpression: string, description: string): Promise<string> {
        let text: string = "";
        await test.step(`Getting tag value of action ${description}`,async () => {
            text = XMLParseUtil.getTagContentByXpath(this.body, xpathExpression);
        });
        return text;
    }   

    /**
     * Extracts the value of an XML attribute using an XPath expression.
     * 
     * @param xpathExpression - The XPath expression pointing to the attribute.
     * @param description - A description of the attribute for logging purposes.
     * @returns The attribute value as a string.
     * 
     * @example
     * ```ts
     * const attrValue = await response.getAttributeValueByXpath("//User/@id", "User ID");
     * console.log(attrValue); // "12345"
     * ```
     */
    public async getAttributeValueByXpath(xpathExpression: string, description: string): Promise<string> {
        let text: string = "";
        await test.step(`Getting attribute value of action ${description}`,async () => {
            text = XMLParseUtil.getAttributeValueByXpath(this.body, xpathExpression);
        });
        return text;
    }

    /**
     * Retrieves the value of a specific HTTP response header by key.
     * 
     * @param key - The name of the header to retrieve.
     * @returns The header value as a string.
     * 
     * @example
     * ```ts
     * const contentType = await response.getHeaderValueByKey("Content-Type");
     * console.log(contentType); // "text/xml;charset=UTF-8"
     * ```
     */
    public async getHeaderValueByKey(key: string): Promise<string> {
        let value: string = "";
        await test.step(`Getting header value of ${key}`,async () => {
            const jsonHeaders = await JSON.parse(JSON.stringify(this.headers));
            value = jsonHeaders[key];
        });
        return value;
    }

    /**
     * Retrieves the HTTP status code of the SOAP response.
     * 
     * @returns The status code as a number.
     * 
     * @example
     * ```ts
     * const statusCode = await response.getStatusCode();
     * console.log(statusCode); // 200
     * ```
     */
    public async getStatusCode(): Promise<number> {
        let status: number = 0;
        await test.step(`Getting status code of ${this.description}`,async () => {
            status = this.status;
        });
        return status;
    }

    /**
     * Returns the raw SOAP response body as a string.
     * 
     * @returns The response body (XML string).
     */
    public async getBody(): Promise<string> {
        let body: string = "";
        await test.step(`Getting response body of ${this.description}`,async () => {
            body = this.body;
        });
        return body;
    }

    /**
     * Returns the SOAP response headers as a JSON string.
     * 
     * @returns The response headers as a stringified JSON object.
     */
    public async getHeaders(): Promise<string> {
        let headers: string = "";
        await test.step(`Getting response body of ${this.description}`,async () => {
            headers = JSON.stringify(this.headers);
        });
        return headers;
    }

}