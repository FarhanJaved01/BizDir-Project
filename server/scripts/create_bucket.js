const supabase = require('../src/config/supabase');

async function createBucket() {
    console.log('Attempting to create "images" bucket...');
    try {
        // Check if bucket exists first to avoid error
        const { data: buckets, error: listError } = await supabase.storage.listBuckets();

        if (listError) {
            console.error('Error listing buckets:', listError);
            return;
        }

        const existingBucket = buckets.find(b => b.name === 'images');
        if (existingBucket) {
            console.log('Bucket "images" already exists.');
            return;
        }

        const { data, error } = await supabase
            .storage
            .createBucket('images', {
                public: true,
                fileSizeLimit: 10485760, // 10MB
                allowedMimeTypes: ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp']
            });

        if (error) {
            console.error('Error creating bucket:', error);
        } else {
            console.log('Bucket "images" created successfully:', data);
        }
    } catch (err) {
        console.error('Unexpected error:', err);
    }
}

createBucket();
