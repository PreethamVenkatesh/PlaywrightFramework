import { MongoClient, Db } from "mongodb";

/**
 * MongoDB Connection Utility
 *
 * Provides:
 *  - Automatic connection management
 *  - A common query executor function
 */

const uri = "mongodb://localhost:27017"; //  Replace with your MongoDB URI
const dbName = "DB_NAME";                //  Replace with your database name

let client: MongoClient | null = null;
let db: Db | null = null;

/**
 * Establishes a connection to MongoDB if not already connected.
 */
export async function testConnection(): Promise<void> {
    try {
        if (client && db) {
            return;
        }
        client = new MongoClient(uri);
        await client.connect();
        db = client.db(dbName);
        console.log(`Connected to MongoDB: ${dbName}`);
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        throw error;
    }
}

/**
 * Executes a MongoDB operation on a given collection.
 *
 * Automatically ensures that a connection is established
 * before running the query.
 *
 * @param collectionName - Name of the MongoDB collection.
 * @param operation - A callback function that receives the collection object
 *                    and performs any MongoDB operation (find, insert, update, etc.)
 *
 * @returns Result of the MongoDB operation.
 *
 * Example:
 * ```ts
 * const users = await runQuery("users", (col) => col.find({ active: true }).toArray());
 * ```
 */
export async function runQuery<T = any>(collectionName: string, operation: (collection: any) => Promise<T>): Promise<T> {
    try {
        await testConnection();

        const collection = db!.collection(collectionName);
        const result = await operation(collection);
        return result;
    } catch (error) {
        console.error("MongoDB query failed:", error);
        throw error;
    }
}
