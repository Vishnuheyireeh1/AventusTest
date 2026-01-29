export const appConfig = {
theme: {
    primary: "bg-[#5C3D2E]", // Deep Earthy Brown
    accent: "text-[#B8860B]",  // Dark Gold
    fontPrimary: "font-serif",
    transition: "duration-500 transition-all ease-in-out"
  },
  labels: {
    searchPlaceholder: "Search collection...",
    categoryHeading: "Categories",
    noResults: "No products found matching your selection.",
    itemsCount: "Items"
  },

  layout: {
    
    header: {
      logo: "AVENTUS",
      searchPlaceholder: "Search premium products...",
      profileLink: "/profile",
      profileIcon: "👤",
      themeIcons: { light: "☀️", dark: "🌙" }
    },

footer: {
      companyName: "AVENTUS",
      tagline: "Consider it solved.",
      copyright: "© 2026 Aventus Informatics",
      handcraftedLabel: "Handcrafted for Excellence",
      sections: [
        {
          title: "Navigation",
          links: [
            { label: "Home", path: "/home" },
            { label: "Products", path: "/products" },
            { label: "Profile", path: "/profile" }
          ]
        },
        {
          title: "Connect",
          socials: ["Instagram", "LinkedIn", "Twitter"]
        }
      ]
    }
  },
  pages: {
    home: {
      title: "Home",
      sections: [
        {
          type: "hero",
          heading: "Shop by New Arrivals",
          subheading: "Explore our latest premium collection",
          containerClass: "rounded-3xl bg-stone-100 dark:bg-stone-800 p-12 text-center my-8 shadow-inner"
        },
        {
          type: "productGrid",
          title: "New Arrivals",
          source: "featuredProducts",
          cta: { label: "View All Products", path: "/products" }
        },
      ],
    },
    products: {
      title: "Products",
      sections: [
        { type: "productGrid", title: "Our Full Collection", source: "allProducts", cta: null },
    
      ],
    },
    
profile: {
    title: "Account Overview",
    sections: [
      { 
        type: "profileInfo", 
        labels: { 
          name: "Customer Name", 
          email: "Registered Email", 
        } 
      },
      { 
        type: "orderHistory", 
        title: "Recent Purchases" 
      }
    ],
  }
  },
  data: {
    
    featuredProducts: [
      { id: 1, name: "Pant chain", price: "₹249", category: "Necklaces", image: "https://img4.dhresource.com/webp/m/0x0/f3/albu/jc/l/30/29f593b9-1c08-4e49-a62d-2dada2f05a39.jpg" },
      { id: 2, name: "Rayban", price: "₹109", category: "Specs", image: "https://india.ray-ban.com/media/wysiwyg/Rb-M-sunglasses_clp_opti/08_Sunglasses_Page_Hero_Banner_Mobile_-_675x1200px.jpg" },
    ],
allProducts: [
  { id: 1, name: "Cuban Link Chain", price: "₹249", category: "Necklaces", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtiu0Gw_O-aLx-IX0uuwUPsKq2KjPivzn3wQ&s" },
  { id: 2, name: "Heritage Aviator", price: "₹1,099", category: "Eyewear", image: "https://www.thementhing.com/cdn/shop/files/the-men-thing-sunglasses-2164-heritage-square-aviator-style-hd-polarised-sunglasses-for-men-uv400-protection-stainless-steel-frame-1170972591.png?v=1748903047" },
  { id: 3, name: "Onyx Rectangle", price: "₹999", category: "Eyewear", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9CAO5lQJ9f-1Xwb_bvPG-DojPQHTZ7FqVRg&s" },
  { id: 4, name: "Midnight Spec", price: "₹899", category: "Eyewear", image: "https://cdn-images.farfetch-contents.com/22/09/95/34/22099534_52001551_600.jpg" },
  { id: 5, name: "Chronos Gold", price: "₹4,500", category: "Watches", image: "https://dam.helzberg.com/transform/52c9250b-f6cb-412c-b1cd-7f3d8681df68/image-diamond-cut-cuban-link-chain-in-14k-yellow-and-white-gold-24-Chains-Scale-PDP-jpg?io=transform%3Afit%2Cwidth%3A990%2Cheight%3A990" },
  { id: 6, name: "Silver Curb Bracelet", price: "₹550", category: "Jewelry", image: "https://19rings.com/cdn/shop/products/SilverCurbBracelet6mm.jpg?v=1668762751&width=1920" },
  { id: 7, name: "Obsidian Ring", price: "₹320", category: "Jewelry", image: "https://moonmagic.com/cdn/shop/files/Copy_of_MM22112023-POM_STARTER_KIT_GARNET-01_sil.jpg?v=1722848636&width=770" },
  { id: 8, name: "Titanium Frame", price: "₹1,250", category: "Eyewear", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw0602uaizmbFvtXbESuiDJMY_lRdTxv43Lw&s" },
  { id: 9, name: "Minimalist Wallet", price: "₹150", category: "Leather", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCInAMyB_d8W6EsO1zGhJklEQO7kg6UWKAyQ&s" },
  { id: 10, name: "Classic Tote", price: "₹2,100", category: "Bags", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGTwb7WuTf-GqaeEYpqa0JW3wOmBsPRvHNjQ&s" }
],
user: { 
    name: "Vishnudev", 
    email: "vishnu@aventus.com", 
  },
  purchaseHistory: [
    { id: "ORD-9921", date: "Jan 12, 2024", item: "Heritage Aviator", status: "Delivered", price: "₹1,099" },
    { id: "ORD-8842", date: "Dec 28, 2023", item: "Cuban Link Chain", status: "Delivered", price: "₹249" },
    { id: "ORD-7710", date: "Dec 15, 2023", item: "Midnight Spec", status: "Shipped", price: "₹899" }
  ]
  },

};