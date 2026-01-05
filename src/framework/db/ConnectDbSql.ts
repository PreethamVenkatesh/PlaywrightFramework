import sql from 'mssql';

/**
 * Database connection configuration.
 * 
 * Update the values below with your actual SQL Server credentials.
 * `encrypt` and `trustServerCertificate` are commonly used for SSL/TLS settings:
 *  - `encrypt: true` should generally be used for production and Azure connections.
 *  - `trustServerCertificate: false` ensures the server’s certificate is validated.
 */
const config: sql.config = {
    user: 'USER_NAME',
    password: 'PASSWORD',
    server: 'SERVER_NAME',
    database: 'DB_NAME',
    options: {
        encrypt: true,
        trustServerCertificate: false,
    },
};

/**
 * Tests the connection to the SQL Server and executes a sample query.
 * 
 * This method is useful for verifying connectivity and credentials.
 * Logs the query result or the error in the console.
 */
export async function testConnection() {
    try {
        const pool = await sql.connect(config);
        const result = await pool.request().query("QUERY");
        console.log('Query result: ', result.recordset);
        await pool.close();
    } catch (error) {
        console.log('SQL Server Connection failed: ', error);
    }
}

/**
 * Executes a SQL query and returns the result as a typed array.
 * 
 * Example:
 * ```ts
 * const users = await runQuery<User>('SELECT * FROM Users');
 * console.log(users[0].username);
 * ```
 * 
 * @template T - Generic type for query result rows
 * @param query - SQL query string to be executed
 * @returns Promise<T[]> - Array of typed records (rows)
 */
export async function runQuery<T = any>(query: string): Promise<T[]> {
    try {
        const pool = await sql.connect(config);
        const result = await pool.request().query<T>(query);
        await pool.close();
        return result.recordset;
    } catch (error) {
        console.error('Database query failed: ', error);
        throw error;
    }
}