// CAN improve LCP: convert remaining images to WebP/AVIF on CDN server.
// Hero image (first active entry) was converted from 2MB PNG to JPG — do not revert.
// CAN improve cache: set Cache-Control headers on CDN (currently external, not ours).
window.donationForms = {
    // "akshaya-tritiya": {
    //     label: "Akshaya Tritiya",
    //     tagline: "Welcome the Akshaya Tritiya with devotion",
    //     description: "Celebrate Akshaya Tritiya with Kunkuma Archana to Lakshmi Devi. May Sri Krishna Balaram bless you and your family with fortune and happiness.",
    //     price: "",
    //     img: "https://secure.kbmandir.org/neon/resource/ihf/images/akshaya_tritiya_2026jpeg.jpeg",
    //     vpf: "https://secure.kbmandir.org/forms/akshaya-tritiya-vpf",
    //     ihf: "https://secure.kbmandir.org/forms/akshaya-tritiya-ihf",
    //     bgColor: "#FFD700",
    //     icon: "🕉️"
    // },
    "kbm-festival": {
        label: "",
        tagline: "Celebrate New Year 2027 with devotion",
        description: "Begin the New Year on January 1, 2027 with the blessings of Sri Krishna Balaram. Sponsor a seva for the day's festivities.",
        price: "",
        img: "https://secure.kbmandir.org/neon/resource/ihf/images/NewYear2027-Flyer-Landscape.jpg",
        vpf: "https://secure.kbmandir.org/forms/kbm-festival-seva-vpf",
        ihf: "https://secure.kbmandir.org/forms/kbm-festival-seva-ihf",
        bgColor: "#FFE5B4",
        icon: "🕉️"
    },
    // "janmashtami-2026": {
    //     label: "",
    //     tagline: "Celebrate Sri Krishna Janmashtami with devotion",
    //     description: "Celebrate Sri Krishna Janmashtami filled with devotion and spiritual festivities",
    //     price: "",
    //     img: "https://secure.kbmandir.org/neon/resource/ihf/images/jnm_2026_landscape.jpg",
    //     vpf: "https://secure.kbmandir.org/forms/janmashtami-2026-vpf",
    //     ihf: "https://secure.kbmandir.org/forms/janmashtami-2026-ihf",
    //     bgColor: "#FFE5B4",
    //     icon: "🕉️"
    // },
    "sastra-seva": {
        label: "Gita Dana Seva",
        tagline: "Spread sacred knowledge",
        description: "Sponsor the distribution of Bhagavad Gita and other sacred texts.",
        price: "",
        img: "https://secure.kbmandir.org/neon/resource/ihf/images/gita_jayanti_donate.jpg",
        vpf: "https://secure.kbmandir.org/forms/book-distribution-vpf",
        ihf: "https://secure.kbmandir.org/forms/book-distribution-ihf",
        bgColor: "#FFB347",
        icon: "📖"
    },
    "goshala-project": {
        label: "Goshala Project",
        tagline: "Help build mother cow's home!",
        description: "Once in a lifetime opportunity! Sponsor from just 1 sq ft. One-time, monthly, or yearly options available.",
        price: "",
        img: "https://d2r0txsugik6oi.cloudfront.net/neon/resource/ihf/images/goshala_project.jpg",
        vpf: "https://secure.kbmandir.org/forms/goshala-project-vpf",
        ihf: "https://secure.kbmandir.org/forms/goshala-project-ihf",
        bgColor: "#87CEEB",
        icon: "🐄"
    },
    // "new-temple-project": {
    //     label: "New Temple Project",
    //     tagline: "Build Krishna's eternal home",
    //     description: "Support the construction of a magnificent new temple for Lord Krishna.",
    //     price: "",
    //     img: "https://www.kbmandir.org/wp-content/uploads/2017/11/nvw-scaled.jpg",
    //     vpf: "https://secure.kbmandir.org/forms/new-temple-project-donations-vpf",
    //     ihf: "https://secure.kbmandir.org/forms/new-temple-project-donations-ihf",
    //     bgColor: "#B19CD9",
    //     icon: "🛕"
    // },
    "sunday-feast": {
        label: "Sunday Feast",
        tagline: "Sponsor weekly prasadam",
        description: "Sponsor Sunday feast prasadam for hundreds of devotees and community members.",
        price: "",
        img: "https://secure.kbmandir.org/neon/resource/ihf/images/sunday_feast.JPG",
        vpf: "https://secure.kbmandir.org/forms/sunday-feast-sponsorship-vpf",
        ihf: "https://secure.kbmandir.org/forms/sunday-feast-sponsorship-ihf",
        bgColor: "#FFD1A4",
        icon: "🍛"
    },
    "sri-lakshmi-narasimha-homa": {
        label: "Sri Lakshmi Narasimha Homa",
        tagline: "Sacred fire ceremony",
        description: "Sponsor Sri Lakshmi Narasimha Homa for spiritual protection and divine blessings.",
        price: "",
        img: "https://secure.kbmandir.org/neon/resource/ihf/images/narsimha_homa.jpg",
        vpf: "https://secure.kbmandir.org/forms/sri-lakshmi-narasimha-homa-vpf",
        ihf: "https://secure.kbmandir.org/forms/sri-lakshmi-narasimha-homa-ihf",
        bgColor: "#FF6B6B",
        icon: "🔥"
    },
    "garland-seva": {
        label: "Deity Garland Seva",
        tagline: "Adorn the deities",
        description: "Sponsor fresh flower garlands for the daily worship of Sri Krishna Balaram.",
        price: "",
        img: "https://secure.kbmandir.org/neon/resource/ihf/images/garland_seva.JPG",
        vpf: "https://secure.kbmandir.org/forms/garland-sevas-vpf",
        ihf: "https://secure.kbmandir.org/forms/garland-sevas-ihf",
        bgColor: "#FFB6D9",
        icon: "🌺"
    },
    "nitya-prasada-seva": {
        label: "Nitya Prasada Seva",
        tagline: "Daily food offerings",
        description: "Sponsor daily naivedya food offerings prepared with devotion for the deities.",
        price: "",
        img: "https://secure.kbmandir.org/neon/resource/ihf/images/_J1A2922.JPG",
        vpf: "https://secure.kbmandir.org/forms/nitya-prasada-seva-sponsorships-vpf",
        ihf: "https://secure.kbmandir.org/forms/nitya-prasada-seva-sponsorships-ihf",
        bgColor: "#F7DC6F",
        icon: "🥘"
    },
    "deity-seva": {
        label: "Daily Deity Seva",
        tagline: "Serve the deities every day",
        description: "Support daily archana, arati, and worship services for Sri Krishna Balaram.",
        price: "",
        img: "https://www.kbmandir.org/wp-content/uploads/2022/03/2022_14.jpg",
        vpf: "https://secure.kbmandir.org/forms/deity-sevas-vpf",
        ihf: "https://secure.kbmandir.org/forms/deity-sevas-ihf",
        bgColor: "#A8E6CF",
        icon: "🙏"
    },
    "cow-feeding-seva": {
        label: "Cow Feeding Seva",
        tagline: "Protect and serve mother cow",
        description: "Sponsor daily feeding of cows at the goshala. Serving cows is one of the highest forms of devotion and brings immense spiritual merit.",
        price: "",
        img: "https://secure.kbmandir.org/neon/resource/ihf/images/WhatsApp%20Image%202025-01-25%20at%2018_32_50.jpeg",
        vpf: "https://secure.kbmandir.org/forms/cow-feeding-seva-vpf",
        ihf: "https://secure.kbmandir.org/forms/cow-feeding-seva-ihf",
        bgColor: "#98D8C8",
        icon: "🐄"
    },
    "gopuja": {
        label: "Gopuja Seva",
        tagline: "Worship and honor mother cow",
        description: "Sponsor the sacred Gopuja ceremony to honor and worship the cows. A deeply spiritual act of gratitude and devotion.",
        price: "",
        img: "https://www.kbgoshala.org/wp-content/uploads/2017/11/km.jpg",
        vpf: "https://secure.kbmandir.org/forms/gopuja-vpf",
        ihf: "https://secure.kbmandir.org/forms/gopuja-ihf",
        bgColor: "#FFD700",
        icon: "🐄"
    },
    "general-donation": {
        label: "General Donation",
        tagline: "Support where needed most",
        description: "Your contribution supports all temple activities including worship and community programs.",
        price: "",
        img: "https://secure.kbmandir.org/neon/resource/ihf/images/general_donations.jpeg",
        vpf: "https://secure.kbmandir.org/forms/general-donation-vpf",
        ihf: "https://secure.kbmandir.org/forms/general-donation-ihf",
        bgColor: "#F4A460",
        icon: "💝"
    }
};
