const supabase = require('../config/supabase');

// Get all users (Admin only)
// Note: Supabase JS client doesn't expose auth.users().select() directly for security.
// We usually need to use the service_role key to access auth.users via admin api.
// However, supabase-js admin api usage: supabase.auth.admin.listUsers()

const getAllUsers = async (req, res) => {
    try {
        console.log('Attempting to fetch users...');
        const { data, error } = await supabase.auth.admin.listUsers();

        if (error) {
            console.error('Supabase Admin API Error:', error);
            throw error;
        }

        console.log('Users fetched successfully:', data.users.length);
        res.status(200).json(data.users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: error.message });
    }
};

// Update user (Admin only)
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body; // e.g. { email, password, user_metadata }

        const { data: { user }, error } = await supabase.auth.admin.updateUserById(
            id,
            updates
        );

        if (error) throw error;

        res.status(200).json({ message: 'User updated successfully', user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete user (Admin only)
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const { error } = await supabase.auth.admin.deleteUser(id);

        if (error) throw error;

        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getAllUsers,
    updateUser,
    deleteUser
};
