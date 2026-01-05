import fs from 'fs';
import test from '@playwright/test';
import CommonConstants from '../constants/CommonConstants';
import StringUtils from '../utils/StringUtils';
import format from 'xml-formatter';
import SOAPResponse from "./SOAPResponse";
import soapRequest from "easy-soap-request";

/**
 * SOAPRequest class
 * -----------------
 * Handles the creation and execution of SOAP API requests.
 * 
 * Features:
 *  - Dynamically generates SOAP request bodies from XML templates.
 *  - Replaces placeholders within XML files using provided data.
 *  - Sends SOAP POST requests and returns a `SOAPResponse` instance.
 *  - Logs well-formatted SOAP requests and responses for debugging.
 */
export default class SOAPRequest {

    /**
     * Creates a SOAP request body by reading and formatting an XML template file.
     * 
     * This method:
     *  - Loads an XML request template from the defined constant path.
     *  - Replaces placeholder variables with actual data values.
     *  - Logs the final formatted XML for debugging purposes.
     * 
     * @param xmlFileName - The name of the XML file (e.g., `GetUserDetails.xml`).
     * @param data - A key-value map of placeholders and their replacement values.
     * 
     * @returns A formatted XML string ready for the SOAP request.
     * 
     * @example
     * ```ts
     * const xml = await createRequestBody("GetUser.xml", { USER_ID: "12345" });
     * console.log(xml);
     * ```
     */
    private async createRequestBody(xmlFileName: string, data: any): Promise<string> {
        let xml = fs.readFileSync(CommonConstants.SOAP_XML_REQUEST_PATH + xmlFileName, 'utf-8');
        xml = StringUtils.formatStringValue(xml, data);
        console.log(`Soap request : \n${format(xml, { collapseContent: true })}`);
        return xml;
    }

    /**
     * Sends a SOAP POST request to the specified endpoint.
     * 
     * This method:
     *  - Builds the complete SOAP endpoint URL.
     *  - Generates the XML request body using a template file.
     *  - Sends the request with `easy-soap-request`.
     *  - Parses the response and wraps it in a `SOAPResponse` object.
     *  - Logs both the formatted request and response for easier debugging.
     * 
     * Each request is wrapped in a Playwright `test.step()` block for
     * structured test reporting.
     * 
     * @param endPoint - The relative SOAP endpoint (e.g., `/customerInfoService`).
     * @param requestHeader - The SOAP request headers (e.g., `Content-Type`, `SOAPAction`).
     * @param fileName - The name of the XML template file for the request body.
     * @param requestData - The data to replace within the XML template.
     * @param description - A short description of the request, shown in test logs.
     * 
     * @returns A `SOAPResponse` instance containing the headers, body, and status code.
     * 
     * @example
     * ```ts
     * const soapReq = new SOAPRequest();
     * const headers = {
     *   'Content-Type': 'text/xml;charset=UTF-8',
     *   'SOAPAction': 'GetUserDetails'
     * };
     * 
     * const response = await soapReq.post(
     *   '/UserService',
     *   headers,
     *   'GetUserDetails.xml',
     *   { USER_ID: '12345' },
     *   'Fetch user details'
     * );
     * 
     * const statusCode = await response.getStatusCode();
     * console.log(statusCode); // 200
     * ```
     */
    public async post(endPoint: string, requestHeader: any, fileName: string, requestData: any, description: string): Promise<SOAPResponse> {
        let soapResponse: SOAPResponse;
        await test.step(`Making SOAP Request for ${description}`,async () => {
            const url = process.env.SOAP_API_BASE_URL + endPoint;
            console.log(`URL: ${url}`);
            const xml = await this.createRequestBody(fileName, requestData);
            const { response } = await soapRequest({ url: url, headers: requestHeader, xml: xml });
            const { headers, body, statusCode } = response;
            soapResponse = new SOAPResponse(headers, body, statusCode, description);
            console.log(`SOAP Response: \n${format(body, { collapseContent: true })}`);
        });
        return soapResponse;
    }
 }