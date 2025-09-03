import { createConnection } from '$lib/db/mysql';
import { redirect } from '@sveltejs/kit';

// Load function runs when the page loads
export async function load({ locals }) {
	// Check if user is logged in and is an admin
	if (!locals.user || locals.user.role !== 'admin') {
		redirect(302, '/login'); // Redirect to login if not admin
	}

	// Connect to the database
	let connection = await createConnection();

	// Fetch all menu_items from the database
	let [rows] = await connection.execute(
		'SELECT * FROM menu_items'
	);

	// Return menu_items to be used in the frontend
	return {
		menu_items: rows
	};
}

// Handle form actions (delete menu_item)
export const actions = {
	deletemenu_item: async ({ request }) => {
		const formData = await request.formData();       // Get form data
		const id = formData.get('id');                   // Get menu_item ID to delete

		const connection = await createConnection();     // Connect to DB

		// Delete the menu_item with the given ID
		const [result] = await connection.execute(
			'DELETE FROM menu_items WHERE id = ?',
			[id]
		);
	}
};