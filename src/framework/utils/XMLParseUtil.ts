const Dom = require('xmldom').DOMParser;
const xpath = require('xpath');

/**
 * XMLParseUtil
 * ------------
 * Utility class for parsing XML strings and extracting content or attribute values using XPath expressions.
 */
export default class XMLParseUtil {

    /**
     * Retrieves the text content of the first node matching the XPath expression.
     * 
     * Example:
     * ```ts
     * const xml = "<root><name>John</name></root>";
     * const value = XMLParseUtil.getTagContentByXpath(xml, "/root/name");
     * // value: "John"
     * ```
     * 
     * @param xml - XML string to parse.
     * @param xPathExpression - XPath expression to locate the desired node.
     * @returns The text content of the first matching node, or an empty string if no node is found.
     */
    public static getTagContentByXpath(xml: string, xPathExpression: string): string {
        const doc = new Dom().parseFromString(xml);
        const text = xpath.select(`string(${xPathExpression})`, doc);
        return text;
    }

    /**
     * Retrieves the value of an attribute from the first node matching the XPath expression.
     * 
     * Example:
     * ```ts
     * const xml = "<root><user id='123'>John</user></root>";
     * const value = XMLParseUtil.getAttributeValueByXpath(xml, "/root/user/@id");
     * // value: "123"
     * ```
     * 
     * @param xml - XML string to parse.
     * @param xPathExpression - XPath expression to locate the attribute (e.g., "/root/user/@id").
     * @returns The attribute value of the first matching node, or an empty string if not found.
     */
    public static getAttributeValueByXpath(xml: string, xPathExpression: string): string {
        const doc = new Dom().parseFromString(xml);
        const text = xpath.select1(xPathExpression, doc).value;
        return text;
    }
}