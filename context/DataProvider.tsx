
import React, { createContext, useContext, useState } from 'react';
import { AppContextType, Destination, Review, SiteSettings, TeamMember, BlogPost, Language } from '../types';

const defaultSettings: SiteSettings = {
  siteName: "Kasoko Travels",
  primaryColor: "#e69b13",
  contactEmail: "info@kasokotravels.com",
  contactPhone: "+255 744 355 769 / 0789 515 769",
  socialLinks: {
    facebook: "https://facebook.com/kasokotravels",
    instagram: "https://instagram.com/kasokotravels",
    youtube: "https://youtube.com/kasokotravels"
  }
};

// Translation Dictionary
const translations: Record<Language, Record<string, string>> = {
  en: {
    nav_home: "Home",
    nav_destinations: "Destinations",
    nav_about: "About Us",
    nav_reviews: "Reviews",
    nav_contact: "Contact",
    nav_studio: "AI Studio",
    btn_book: "Book Now",
    btn_view: "View",
    btn_details: "Details",
    hero_title_1: "Experience the Soul of Tanzania",
    hero_subtitle_1: "From the endless plains of the Serengeti to the majestic peaks of Kilimanjaro. Your journey begins here.",
    hero_title_2: "Witness the Kings of the Savannah",
    hero_subtitle_2: "Encounter prides of lions, leopards, and cheetahs in their natural habitat with our expert guides.",
    hero_title_3: "Relax on Pristine Zanzibar Beaches",
    hero_subtitle_3: "Unwind on white sands and swim in crystal clear turquoise waters after your safari adventure.",
    hero_title_4: "The Great Migration",
    hero_subtitle_4: "Witness millions of wildebeest and zebras in the world's greatest wildlife spectacle with Kasoko Travels.",
    hero_search_dest: "Destination",
    hero_search_type: "Type",
    hero_search_btn: "Search",
    hero_search_placeholder: "Serengeti, Zanzibar...",
    hero_option_all: "All Adventures",
    hero_option_safari: "Safari",
    hero_option_beach: "Beach Holiday",
    hero_option_mountain: "Mountain Trek",
    section_why: "Why Choose Us",
    section_why_title: "Experience Tanzania Like Never Before",
    why_guides: "Expert Guides",
    why_guides_desc: "Our local guides have 10+ years experience and deep knowledge of Tanzanian wildlife.",
    why_tailored: "Tailored Itineraries",
    why_tailored_desc: "We craft personalized trips to match your travel style and budget perfectly.",
    why_safe: "Safe & Secure",
    why_safe_desc: "Your safety is our priority. We provide 24/7 support throughout your journey.",
    why_eco: "Eco-Friendly",
    why_eco_desc: "We support sustainable tourism that benefits local communities and conservation.",
    section_top_dest: "Top Destinations",
    section_pop_adv: "Popular Adventures",
    view_all: "View All",
    from: "From",
    per_person: "/ person",
    footer_desc: "Discover the heart of Africa with Kasoko Travels. From the plains of Serengeti to the beaches of Zanzibar, we craft unforgettable journeys tailored just for you.",
    quick_links: "Quick Links",
    contact_us: "Contact Us",
    top_destinations: "Top Destinations",
    rights_reserved: "All rights reserved.",
    dest_hero_title: "Explore Tanzania",
    dest_hero_desc: "Discover the most breathtaking spots Tanzania has to offer with Kasoko Travels.",
    filter_all: "All",
    highlights: "Highlights",
    starting_price: "Starting Price",
    duration_days: "5-7 Days",
    no_dest_found: "No destinations found in this category.",
    test_title: "The trip of a lifetime! Everything was organized flawlessly. We saw the Big Five on day one!",
    test_author: "Sarah & James",
    test_date: "Travelled in June 2023",
    detail_about: "About this Destination",
    detail_gallery: "Gallery",
    detail_activities: "Things to Do",
    detail_location: "Location",
    detail_view_map: "View on Google Maps",
    detail_book: "Book This Trip",
    detail_download: "Download Itinerary",
    detail_free_cancel: "Free Cancellation",
    detail_cancel_policy: "Cancel up to 24 hours in advance for a full refund.",
    detail_duration: "Duration",
    detail_group: "Group Size",
    detail_max_people: "Max 6 People",
    detail_guide: "Guide",
    detail_guide_lang: "English & Swahili",
    detail_best_time: "Best time:",
    reviews_header: "Traveler Reviews",
    reviews_sub: "Read about the unforgettable experiences of our guests from around the world.",
    reviews_recent: "Recent Feedback",
    reviews_verified: "Verified Reviews",
    reviews_write: "Write a Review",
    reviews_share_story: "Share Your Story",
    about_header: "About Kasoko Travels",
    about_sub: "Connecting you with the untamed beauty of Tanzania through sustainable and unforgettable travel experiences.",
    about_mission: "Our Mission",
    about_mission_text1: "At Kasoko Travels, our mission is to share the breathtaking wonders of our homeland with the world while preserving its natural beauty for future generations.",
    about_mission_text2: "Founded in 2010, we have grown from a local family passion into a leading safari operator, providing thousands of travelers with the journey of a lifetime.",
    about_years_exp: "Years Experience",
    about_happy_travelers: "Happy Travelers",
    about_meet_team: "Meet Our Team",
    about_team_sub: "The experts making your dream trip happen.",
    contact_header: "Get In Touch",
    contact_sub: "We'd love to hear from you. Fill out the form below or reach out directly to our team.",
    contact_send_msg: "Send a Message",
    form_fname: "First Name",
    form_lname: "Last Name",
    form_email: "Email Address",
    form_subject: "Subject",
    form_msg: "Message",
    btn_submit: "Submit Review",
    btn_send_msg: "Send Message",
    contact_phone: "Phone",
    contact_email: "Email",
    contact_office: "Office",
    dest_not_found: "Destination not found",
    back_to_dest: "Back to Destinations"
  },
  sw: {
    nav_home: "Nyumbani",
    nav_destinations: "Maeneo",
    nav_about: "Kuhusu Sisi",
    nav_reviews: "Maoni",
    nav_contact: "Wasiliana",
    nav_studio: "Studio ya AI",
    btn_book: "Weka Nafasi",
    btn_view: "Angalia",
    btn_details: "Maelezo",
    hero_title_1: "Furahia Roho ya Tanzania",
    hero_subtitle_1: "Kutoka nyanda za Serengeti hadi kilele cha Kilimanjaro. Safari yako inaanzia hapa.",
    hero_title_2: "Shuhudia Wafalme wa Savana",
    hero_subtitle_2: "Kutana na simba, chui, na duma katika makazi yao ya asili na waongoza safari wetu mahiri.",
    hero_title_3: "Pumzika kwenye Fukwe za Zanzibar",
    hero_subtitle_3: "Jipumuze kwenye mchanga mweupe na kuogelea kwenye maji safi ya bluu baada ya safari yako.",
    hero_title_4: "Uhamaji Mkubwa",
    hero_subtitle_4: "Shuhudia mamilioni ya nyumbu na punda milia katika onyesho kubwa la wanyamapori duniani ukiwa na Kasoko Travels.",
    hero_search_dest: "Eneo",
    hero_search_type: "Aina",
    hero_search_btn: "Tafuta",
    hero_search_placeholder: "Serengeti, Zanzibar...",
    hero_option_all: "Safari Zote",
    hero_option_safari: "Safari",
    hero_option_beach: "Mapumziko Fukweni",
    hero_option_mountain: "Kupanda Mlima",
    section_why: "Kwa Nini Chagua Kasoko Travels",
    section_why_title: "Jionee Tanzania kwa Namna ya Kipekee",
    why_guides: "Waongoza Safari Mahiri",
    why_guides_desc: "Waongoza wetu wana uzoefu wa miaka 10+ na ujuzi wa kina wa wanyamapori wa Tanzania.",
    why_tailored: "Safari Zilizopangwa Kwako",
    why_tailored_desc: "Tunatengeneza safari kulingana na matakwa yako na bajeti yako kikatifu.",
    why_safe: "Salama na Uhakika",
    why_safe_desc: "Usalama wako ni kipaumbele chetu. Tunatoa msaada wa saa 24/7 wakati wote wa safari yako.",
    why_eco: "Utalii wa Kiikolojia",
    why_eco_desc: "Tunasaidia utalii endelevu unaofaidi jamii za wenyeji na uhifadhi.",
    section_top_dest: "Maeneo Bora",
    section_pop_adv: "Safari Maarufu",
    view_all: "Ona Yote",
    from: "Kuanzia",
    per_person: "/ mtu",
    footer_desc: "Gundua moyo wa Afrika pamoja na Kasoko Travels. Kutoka nyanda za Serengeti hadi fukwe za Zanzibar, tunakuandalia safari zisizosahaulika.",
    quick_links: "Viungo vya Haraka",
    contact_us: "Wasiliana Nasi",
    top_destinations: "Maeneo Maarufu",
    rights_reserved: "Haki zote zimehifadhiwa.",
    dest_hero_title: "Gundua Tanzania",
    dest_hero_desc: "Gundua maeneo ya kuvutia zaidi Tanzania pamoja nasi.",
    filter_all: "Yote",
    highlights: "Vivutio",
    starting_price: "Bei ya Kuanzia",
    duration_days: "Siku 5-7",
    no_dest_found: "Hakuna maeneo yaliyopatikana katika kundi hili.",
    test_title: "Safari ya maisha! Kila kitu kilipangwa kwa usahihi mkubwa. Tuliona 'Big Five' siku ya kwanza!",
    test_author: "Sarah & James",
    test_date: "Walisafiri Juni 2023",
    detail_about: "Kuhusu Eneo Hili",
    detail_gallery: "Picha",
    detail_activities: "Mambo ya Kufanya",
    detail_location: "Mahali",
    detail_view_map: "Angalia kwenye Ramani",
    detail_book: "Weka Nafasi Sasa",
    detail_download: "Pakua Ratiba",
    detail_free_cancel: "Kufuta Bila Malipo",
    detail_cancel_policy: "Futa hadi saa 24 kabla ya safari urejeshewe pesa kamili.",
    detail_duration: "Muda",
    detail_group: "Ukubwa wa Kundi",
    detail_max_people: "Upeo Watu 6",
    detail_guide: "Kiongozi",
    detail_guide_lang: "Kiingereza & Kiswahili",
    detail_best_time: "Wakati mzuri:",
    reviews_header: "Maoni ya Wasafiri",
    reviews_sub: "Soma kuhusu uzoefu usiosahaulika wa wageni wetu kutoka duniani kote.",
    reviews_recent: "Maoni ya Hivi Karibuni",
    reviews_verified: "Maoni Yaliyothibitishwa",
    reviews_write: "Andika Maoni",
    reviews_share_story: "Shiriki Hadithi Yako",
    about_header: "Kuhusu Kasoko Travels",
    about_sub: "Tunakuunganisha na uzuri wa asili wa Tanzania kupitia safari endelevu na zisizosahaulika.",
    about_mission: "Dhumuni Letu",
    about_mission_text1: "Katika Kasoko Travels, dhamira yetu ni kushiriki maajabu ya nchi yetu na ulimwengu huku tukihifadhi uzuri wake wa asili kwa vizazi vijavyo.",
    about_mission_text2: "Ilianzishwa mwaka 2010, tumekua kutoka shauku ya familia ya wenyeji hadi kuwa kampuni inayoongoza ya safari.",
    about_years_exp: "Miaka ya Uzoefu",
    about_happy_travelers: "Wasafiri Wenye Furaha",
    about_meet_team: "Kutana na Timu Yetu",
    about_team_sub: "Wataalamu wanaofanya safari yako ya ndoto itimie.",
    contact_header: "Wasiliana Nasi",
    contact_sub: "Tungependa kusikia kutoka kwako. Jaza fomu hapa chini au wasiliana nasi moja kwa moja.",
    contact_send_msg: "Tuma Ujumbe",
    form_fname: "Jina la Kwanza",
    form_lname: "Jina la Ukoo",
    form_email: "Barua Pepe",
    form_subject: "Kichwa",
    form_msg: "Ujumbe",
    btn_submit: "Wasilisha",
    btn_send_msg: "Tuma Ujumbe",
    contact_phone: "Simu",
    contact_email: "Barua Pepe",
    contact_office: "Ofisi",
    dest_not_found: "Eneo halikupatikana",
    back_to_dest: "Rudi kwenye Maeneo"
  }
};

const initialDestinations: Destination[] = [
  {
    id: '1',
    title: 'Serengeti Lion Kingdom',
    category: 'National Parks',
    description: 'Witness the kings of the savannah in their natural kingdom. The Serengeti offers the best opportunity to see prides of lions, cheetahs, and leopards in action against the backdrop of the endless plains.',
    imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
    price: 2500,
    location: 'Serengeti National Park',
    bestTime: 'June - October',
    activities: ['Game Drive', 'Big Cat Tracking', 'Camping'],
    gallery: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549480017-d76466a4b7e8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519066629447-267fffa62d4b?auto=format&fit=crop&w=1200&q=80'
    ],
    coordinates: { lat: -2.3333, lng: 34.8333 }
  },
  {
    id: '2',
    title: 'Nungwi Beach Paradise',
    category: 'Beaches',
    description: 'Relax on the pristine white sands of Nungwi. Crystal clear turquoise waters await you at the northern tip of Zanzibar. Perfect for diving and sunset cruises.',
    imageUrl: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=1200&q=80',
    price: 1200,
    location: 'Nungwi, Zanzibar',
    bestTime: 'All Year',
    activities: ['Snorkeling', 'Sunset Cruise', 'Diving'],
    gallery: [
      'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1534759846116-57995775d243?auto=format&fit=crop&w=1200&q=80'
    ],
    coordinates: { lat: -5.7258, lng: 39.2974 }
  },
  {
    id: '3',
    title: 'Kilimanjaro Summit',
    category: 'Mountains',
    description: 'Experience the majestic view of Mount Kilimanjaro, the roof of Africa. Trek through diverse ecological zones to reach the snow-capped Uhuru Peak.',
    imageUrl: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&w=1200&q=80',
    price: 3000,
    location: 'Mount Kilimanjaro',
    bestTime: 'January - March',
    activities: ['Hiking', 'Photography', 'Wildlife Viewing'],
    gallery: [
      'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1632223783938-2a8a5c1032df?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1547721064-da6cfb341d50?auto=format&fit=crop&w=1200&q=80'
    ],
    coordinates: { lat: -3.0674, lng: 37.3556 }
  },
  {
    id: '4',
    title: 'Tarangire Giants',
    category: 'National Parks',
    description: 'Famous for its high density of elephants and baobab trees. Walk among the gentle giants in this beautiful and less crowded park.',
    imageUrl: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=80',
    price: 1800,
    location: 'Tarangire National Park',
    bestTime: 'June - October',
    activities: ['Game Drive', 'Bird Watching', 'Walking Safari'],
    gallery: [
      'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1449452198679-05c7fd30f416?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1489396160835-82520587353a?auto=format&fit=crop&w=1200&q=80'
    ],
    coordinates: { lat: -3.9500, lng: 36.0000 }
  },
  {
    id: '5',
    title: 'Ngorongoro Rhino Search',
    category: 'National Parks',
    description: 'Descend into the crater to find the endangered Black Rhino. This self-contained ecosystem is teeming with wildlife and flamingos.',
    imageUrl: 'https://images.unsplash.com/photo-1523805081326-ed9602f5b714?auto=format&fit=crop&w=1200&q=80',
    price: 2200,
    location: 'Ngorongoro Conservation Area',
    bestTime: 'All Year',
    activities: ['Game Drive', 'Masai Village Visit', 'Picnic'],
    gallery: [
      'https://images.unsplash.com/photo-1523805081326-ed9602f5b714?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523657138515-9a2125043b76?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551009175-8a68da93d5f9?auto=format&fit=crop&w=1200&q=80'
    ],
    coordinates: { lat: -3.2397, lng: 35.4875 }
  },
  {
    id: '6',
    title: 'Luxury Kendwa Retreat',
    category: 'Beaches',
    description: 'Experience ultimate luxury on the sunset coast of Zanzibar. Perfect for honeymooners and peace seekers.',
    imageUrl: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80',
    price: 2800,
    location: 'Kendwa, Zanzibar',
    bestTime: 'All Year',
    activities: ['Spa', 'Swimming', 'Fine Dining'],
    gallery: [
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1596436807771-7a34f98857bb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80'
    ],
    coordinates: { lat: -5.7500, lng: 39.2883 }
  }
];

const initialReviews: Review[] = [
  {
    id: '1',
    author: 'Sarah Jenkins',
    location: 'Serengeti Safari',
    rating: 5,
    date: '2023-11-15',
    content: 'Absolutely breathtaking! Seeing the lions up close with Kasoko Travels was a dream come true. The guides were incredibly knowledgeable.',
    imageUrl: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    author: 'Michael & Emma',
    location: 'Zanzibar Honeymoon',
    rating: 5,
    date: '2023-12-02',
    content: 'The perfect honeymoon destination. The team took care of every detail. The beaches in Nungwi are exactly like the postcards.',
    imageUrl: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    author: 'David Chen',
    location: 'Kilimanjaro Trek',
    rating: 4,
    date: '2023-10-10',
    content: 'A tough climb but the feeling at the summit is indescribable. The porters are the real heroes.',
    imageUrl: 'https://images.unsplash.com/photo-1609198092458-38a293c7ac4b?auto=format&fit=crop&w=800&q=80'
  }
];

const initialTeam: TeamMember[] = [
  { id: '1', name: 'Juma Mosses', role: 'Senior Guide', imageUrl: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=400&q=80' },
  { id: '2', name: 'Alice Mdee', role: 'Travel Consultant', imageUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80' },
];

const initialBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Top 5 Secret Spots in Serengeti',
    excerpt: 'Discover the hidden gems of the Serengeti that most tourists miss. From secluded waterholes to private kopjes.',
    content: 'Full content here...',
    author: 'Juma Mosses',
    date: '2023-12-15',
    imageUrl: 'https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?auto=format&fit=crop&w=800&q=80',
    tags: ['Safari', 'Guides']
  },
  {
    id: '2',
    title: 'Zanzibar Cultural Guide',
    excerpt: 'Immerse yourself in the rich history and culture of Stone Town. Spices, architecture, and music.',
    content: 'Full content here...',
    author: 'Alice Mdee',
    date: '2024-01-10',
    imageUrl: 'https://images.unsplash.com/photo-1576487248805-cf45f6bcc67f?auto=format&fit=crop&w=800&q=80',
    tags: ['Culture', 'Travel Tips']
  }
];

const DataContext = createContext<AppContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [destinations, setDestinations] = useState<Destination[]>(initialDestinations);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [team] = useState<TeamMember[]>(initialTeam);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(initialBlogPosts);
  const [language, setLanguage] = useState<Language>('en');

  const addReview = (review: Review) => setReviews([review, ...reviews]);
  
  const addDestination = (dest: Destination) => setDestinations([...destinations, dest]);
  const updateDestination = (dest: Destination) => setDestinations(destinations.map(d => d.id === dest.id ? dest : d));
  const deleteDestination = (id: string) => setDestinations(destinations.filter(d => d.id !== id));

  const addBlogPost = (post: BlogPost) => setBlogPosts([post, ...blogPosts]);
  const updateBlogPost = (post: BlogPost) => setBlogPosts(blogPosts.map(p => p.id === post.id ? post : p));
  const deleteBlogPost = (id: string) => setBlogPosts(blogPosts.filter(p => p.id !== id));

  const updateSettings = (newSettings: SiteSettings) => setSettings(newSettings);
  const toggleAdmin = () => { console.log("Toggle Admin"); };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <DataContext.Provider value={{
      destinations, reviews, settings, team, blogPosts,
      language, setLanguage, t,
      addReview,
      addDestination, updateDestination, deleteDestination,
      addBlogPost, updateBlogPost, deleteBlogPost,
      updateSettings, toggleAdmin
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within DataProvider");
  return context;
};
