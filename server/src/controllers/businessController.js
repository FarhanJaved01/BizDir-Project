const supabase = require('../config/supabase');

// Create a new business
const createBusiness = async (req, res) => {
    try {
        const { name, description, category, location, opening_time, closing_time, contact_info, image_url, website } = req.body;

        const { data, error } = await supabase
            .from('businesses')
            .insert([
                { name, description, category, location, opening_time, closing_time, contact_info, image_url, website }
            ])
            .select();

        if (error) throw error;

        res.status(201).json({ message: 'Business registered successfully', data });
    } catch (error) {
        console.error('Error creating business:', error);
        res.status(500).json({ error: error.message });
    }
};

// Get all businesses with optional search and location filtering
const getAllBusinesses = async (req, res) => {
    try {
        const { search, lat, lng, radius = 20 } = req.query;

        let query = supabase
            .from('businesses')
            .select('*')
            .order('created_at', { ascending: false });

        // Text search filter
        if (search) {
            // Using ilike for case-insensitive partial match on name, category, or description
            // Note: Supabase/PostgREST 'or' syntax: column.operator.value,column.operator.value
            query = query.or(`name.ilike.%${search}%,category.ilike.%${search}%,description.ilike.%${search}%`);
        }

        const { data, error } = await query;

        if (error) throw error;

        let results = data;

        // Location filtering (client-side for now as we store location as string/mixed)
        if (lat && lng) {
            const userLat = parseFloat(lat);
            const userLng = parseFloat(lng);

            results = results.filter(business => {
                if (!business.location) return false;

                // Check if location is in "lat, lng" format
                const parts = business.location.split(',');
                if (parts.length === 2) {
                    const busLat = parseFloat(parts[0].trim());
                    const busLng = parseFloat(parts[1].trim());

                    if (!isNaN(busLat) && !isNaN(busLng)) {
                        const distance = calculateDistance(userLat, userLng, busLat, busLng);
                        return distance <= parseFloat(radius);
                    }
                }
                // If location is just text (e.g. "Lahore"), we can't filter by distance easily without geocoding
                // For now, we include it if there's a text search match, or exclude if strictly location searching
                // But the requirement implies "select location" -> show nearby.
                // So we exclude if it doesn't match coordinates.
                return false;
            });
        }

        res.status(200).json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Helper to calculate Haversine distance in km
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
}

function deg2rad(deg) {
    return deg * (Math.PI / 180);
}

// Get business by ID
const getBusinessById = async (req, res) => {
    try {
        const { id } = req.params;
        const { data, error } = await supabase
            .from('businesses')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update business
const updateBusiness = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const { data, error } = await supabase
            .from('businesses')
            .update(updates)
            .eq('id', id)
            .select();

        if (error) throw error;

        res.status(200).json({ message: 'Business updated successfully', data });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete business
const deleteBusiness = async (req, res) => {
    try {
        const { id } = req.params;

        const { error } = await supabase
            .from('businesses')
            .delete()
            .eq('id', id);

        if (error) throw error;

        res.status(200).json({ message: 'Business deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createBusiness,
    getAllBusinesses,
    getBusinessById,
    updateBusiness,
    deleteBusiness
};
