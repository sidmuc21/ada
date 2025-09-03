import { createConnection } from '$lib/db/mysql';
import { redirect } from '@sveltejs/kit';
 
export async function load({ params }) {
    const id = params.id;
    const connection = await createConnection();
 
    // Fetch menu_items
    const [rows] = await connection.execute(
        'SELECT * FROM menu_items WHERE item_id = ?', [item_id]
    );
 
 
    return {
        menu_items: rows
    };
}