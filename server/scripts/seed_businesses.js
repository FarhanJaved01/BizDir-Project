const supabase = require('../src/config/supabase');

const sampleBusinesses = [
    {
        name: "Gourmet Burger Kitchen",
        description: "Authentic handmade burgers with secret sauce and fresh ingredients. Best burgers in town!",
        category: "Restaurant",
        location: "31.5204, 74.3587", // Near Liberty Market, Lahore
        opening_time: "11:00",
        closing_time: "23:00",
        contact_info: "+92 300 1234567",
        image_url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        website: "https://gourmetburger.pk"
    },
    {
        name: "Tech Fix Solution",
        description: "Expert laptop and mobile repair services. We fix what others can't. Quick turnaround time.",
        category: "Services",
        location: "31.4805, 74.3239", // Near Model Town, Lahore
        opening_time: "10:00",
        closing_time: "20:00",
        contact_info: "+92 321 9876543",
        image_url: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80",
        website: "https://techfix.com.pk"
    },
    {
        name: "FitLife Gym & Spa",
        description: "Premium fitness center with state-of-the-art equipment, personal trainers, and sauna.",
        category: "Health & Fitness",
        location: "31.4697, 74.2728", // Near Johar Town, Lahore
        opening_time: "06:00",
        closing_time: "22:00",
        contact_info: "+92 42 35555555",
        image_url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
        website: "https://fitlifegym.pk"
    },
    {
        name: "Chapter One Bookstore",
        description: "A cozy haven for book lovers. Wide range of fiction, non-fiction, and academic books.",
        category: "Retail",
        location: "31.5709, 74.3079", // Near Mall Road, Lahore
        opening_time: "10:00",
        closing_time: "21:00",
        contact_info: "+92 333 4445555",
        image_url: "https://images.unsplash.com/photo-1507842217121-9e9628376272?auto=format&fit=crop&w=800&q=80",
        website: "https://chapterone.pk"
    },
    {
        name: "Green Valley Nursery",
        description: "Indoor and outdoor plants, gardening tools, and expert landscaping advice.",
        category: "Home & Garden",
        location: "31.5497, 74.3436", // Near DHA, Lahore
        opening_time: "08:00",
        closing_time: "18:00",
        contact_info: "+92 345 6667777",
        image_url: "https://images.unsplash.com/photo-1416879895648-5d433970b32f?auto=format&fit=crop&w=800&q=80",
        website: ""
    },
    {
        name: "Speedy Auto Workshop",
        description: "Complete car maintenance and detailing services. Oil change, tuning, and denting painting.",
        category: "Automotive",
        location: "31.5042, 74.3315", // Near Ferozepur Road, Lahore
        opening_time: "09:00",
        closing_time: "19:00",
        contact_info: "+92 312 8889999",
        image_url: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=800&q=80",
        website: "https://speedyauto.pk"
    }
];

const seedBusinesses = async () => {
    console.log('Starting migration...');
    try {
        const { data, error } = await supabase
            .from('businesses')
            .insert(sampleBusinesses)
            .select();

        if (error) {
            throw error;
        }

        console.log('Successfully seeded businesses:', data.length);
        console.log('Inserted Data:', JSON.stringify(data, null, 2));

    } catch (error) {
        console.error('Error seeding businesses:', error);
    }
};

seedBusinesses();
