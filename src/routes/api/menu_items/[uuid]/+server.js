import { createConnection } from "$lib/db/mysql.js"; 
import { BASIC_AUTH_USER, BASIC_AUTH_PASSWORD } from "$env/static/private";

// Helper function to handle Basic Auth
async function authenticate(request) {
    const authHeader = request.headers.get('authorization');

    // If no auth header is present, request login
    if (!authHeader){
        return new Response(null, {
            status: 401,
            headers: { 'WWW-Authenticate': 'Basic realm="Secure Area"' }
        });
    }

    // Decode credentials
    const base64Credentials = authHeader.split(' ')[1];
    const credentials = atob(base64Credentials);
    const [username, password] = credentials.split(':');

    // Validate credentials
    if (username !== BASIC_AUTH_USER || password !== BASIC_AUTH_PASSWORD){
        return new Response(JSON.stringify({ message: 'Access denied' }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    return null; // Auth successful
}

export async function GET({ params }) {
    const { uuid } = params; 

    try {
        const connection = await createConnection();
        const [rows] = await connection.execute(
            'SELECT * FROM menu_items WHERE item_id = ?', [uuid]
        );

        if (rows.length === 0) {
            return new Response(JSON.stringify({ error: 'Menu item not found' }), {
                status: 404,
                headers: { 'content-type': 'application/json' }
            });
        }

        return new Response(JSON.stringify(rows[0]), {
            status: 200,
            headers: { 'content-type': 'application/json' }
        });

    } catch (err) {
        console.error(err); // Log DB error
        return new Response(JSON.stringify({ error: 'Database connection failed' }), {
            status: 500,
            headers: { 'content-type': 'application/json' }
        });
    }
}

export async function PUT({ params, request }) {
    const auth = await authenticate(request); 
    if (auth) return auth;

    const connection = await createConnection();
    const { uuid } = params;
    const data = await request.json(); 

    await connection.execute(
        `UPDATE menu_items SET name = ?, description = ?, price = ?, category_id = ?, image_path = ? WHERE item_id = ?`,
    [data.name, data.description, data.price, data.category_id, data.image_path, itemId]
    );

    await connection.end(); 

    return new Response(JSON.stringify(data), {
        status: 200,
        headers: { 'content-type': 'application/json' }
    });
}

export async function DELETE({ params, request }) {
    const auth = await authenticate(request); 
    if (auth) return auth;

    const { uuid } = params;

    try {
        const connection = await createConnection();

        const [result] = await connection.execute(
            'DELETE FROM menu_items WHERE item_id = ?', [uuid]
        );

        if (result.affectedRows === 0) {
            return new Response(JSON.stringify({ error: 'Menu item not found' }), {
                status: 404,
                headers: { 'content-type': 'application/json' }
            });
        }

        // Return success with no content
        return new Response(null, { status: 204 });

    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({ error: 'Database connection failed' }), {
            status: 500,
            headers: { 'content-type': 'application/json' }
        });
    }
}