export interface TourPackage {
  id: string;
  tag: string;
  title: string;
  duration: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  route: string[];
  idealFor: string;
  includedVehicle: string;
}

export interface Destination {
  id: string;
  region: string;
  name: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface VehicleOption {
  id: string;
  tag: string;
  name: string;
  description: string;
  capacityLabel: string;
  image: string;
  imageAlt: string;
}

export interface WhyChoosePillar {
  icon: string;
  title: string;
  description: string;
}

export interface CustomInterest {
  label: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  caption: string;
  location: string;
  image: string;
  imageAlt: string;
}

export interface GuestReview {
  id: string;
  rating: number;
  comment: string;
  name: string;
  origin: string;
  tour: string;
}

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDb2OCbtvQTlIjbQH0WpRTwPSEOkHHCgXBCdJ3g9_v9zGbzLLtf7buxB3wMJsp1E46TQd1bZhjfa88UVqFMkQ9PDbexIL1RZGemH5OFMjAZlb2K4x3Mj4FqF0biIbXVG2h1-Bwp44ud8nP9PGumuusW6nRqgjlZFiHZ_jdtM9cICeFnJWAH08ChJ21Xjy5A9Qhp-qqtKqj0_aVNlQKarmi2fVMkqP1CcsH7qdii1qrC-TOzguLwu3Ffct6S',
  heroSigiriya: 'https://lh3.googleusercontent.com/aida/ALJJyrBnH-orFpLX_2ndkIdn9ng9EOr6EulAPQL-Yk3zRNFp9hwKkSvD-QRo3q3_Y1NsRbXmDb0wuBbEyirT0W-bTm0hnNVwMkoWPg_9siQ75W-IFuuvn4sIOpfayuEQWdNcxDJmKvNU9Ej2hKWLP-nufRp05jsuyBKGFUZCqAPQUrYlj514NQHPhDT81QWVaEB3bdTwm4zE4Reidl8ghSxxW6p6jtnJC-vpmoWxUTMtUAZOmG1vvW3ETwRn',
  heroSigiriyaMini: 'https://lh3.googleusercontent.com/aida/ALJJyrCXr2NPv_5K7PGUNzgNd8vRQhtUk2K_53iFJqUnmpnUuUOoBaaaBDX2yWnrmpQkqwr-mcvgC6fKbXwGI25RvYRPZo0e_loQp_uXfCUKywH_5ZgXU2Zpf86N20Y-paQu60yH6-VlWYIWvKM3pICkW_-k79w6QObobmmfgHleUY5695L_7VL_zLrkO7Euw7-EuQ440D6mo57zj51OUUH3Nfuh1aA0uoXpS5Qc6-C8sdY8UxZ_W60xpZ21bjkQ93w',
  aboutStiltFishing: 'https://lh3.googleusercontent.com/aida/ALJJyrBgWKFjRVBv21_LuhQs2nB91M41fjWdyYk8KqleJnAZKeP4bz7WHjM0hntFtzO5SZTJ_D434ebr6xwAAxsn2afhnObTsOj0u4G0ggKPpKA76WCa3zk2S335CqxJ6x3P5-abVkLZTBUzPme0tiByE-xIF8tWtG6c7idIn-sRNZSuxwyK9a-3d6q5_66AdPT38pxs7LCLYoGaFRzKq0LHE9LclEyEr55VwBinx8xDb8Y20kdxqBwZh00ErfQzPoHO',
  pkgHoneymoon: 'https://lh3.googleusercontent.com/aida/ALJJyrBOkr7mUlajiu9de9MQTbUdiKPe_h9sq6uD6OAtKQynGv8r-aXqMVvP7JUG79ZDPdkSwKVo7mdKaJvl-GIujMuy4rJbn0orJ-M9B7kTSC_RRY_zxZ5YZ6L7MHrMhT9XqF8-hnVBpIfaJ0GRT3s8pX5LudVnsilovpgEz4fq5V3pI3Tc84DkYhHTPhV9zkOZz1gI1jYaiDgODYDq5fcYQ6C_ZsC8PvEFAZjGwL3BrntCuX_y3aS8qJP1',
  pkgCultural: 'https://lh3.googleusercontent.com/aida/ALJJyrAtEcLKDmWA0uabC6-yX0e1KKeij-be8RICAGn7w_e5vuIY0Q8TbKDIK84ZMqag9IJSEshGCUXCJEtkxTSeihf4JX8ZTXgz4a-qi7Bu2dtSwZGmgdKocKG7rMtAkR0t19k2Iu6rDjP38VMh6iCYpvhDinntya7BkSgJ3f_XD9C7akzw824Sq1kraI8wzXczGmf1AUGdUxpmW6-rB07L4tpC2WHG4tO2rE67RJ7fg18kI8fab8zVFA',
  pkgWildlife: 'https://lh3.googleusercontent.com/aida/ALJJyrD_zcRB5CTA1qlFhHS9MethTes3fI13V_QRj41Wxudvc3ruOvquSS_0nd4xSO6-qm20pt9mg_cRZ78s-syds7zuxW8zIHdMkAXIbCLl5iztd1oQReDySDbwWEVd4alNu2_rzoF4KzBTDh2H7xYdqzcKOD93rnQUmxQN5cam82SOw_P8AwkQq6u13xgaVm2XSw1OdPVYnP6k5JObyOwDLG_Tb4dtr5aAobsllk83FnnGqcUWz_QIbQ',
  pkgHillCountry: 'https://lh3.googleusercontent.com/aida/ALJJyrCScnBr6krESHH1yef6kPuFm0RtJ_HHWCUUueD_Qz1BCA_FPPlwapf-KpKPsgI_UEUaU2eID6AsVC9HXVp80fYA6O8d1hr1pQuLs80AsmFFPyaOvcRkSXM2SwYZ9J8rMezryW6NhsYtA2j4Zxvk-WZmqI_zTr8ipBLmFeG4HWudrnTt03VIqY-GJH6WJHTzezxwbVSvlS0j5ll-rYNkiemFb4Xp5SS09sYPLS8RW4auStGM8RxBsIUTRjsC',
  pkgBeach: 'https://lh3.googleusercontent.com/aida/ALJJyrDF7NjHeZQDa4dM6oJN1x-OM7kHp9lMfqxlyz51RCglYmmL-2YCpwdcPDgyAqeTdT1Hj5OnTuGRytAgBBcyJj8EhZoP3eJSy35wM719X6Khsh16zxbzX1Q1hry1gvRAO2ZlHwOrIHh-lpQt5JhrqHG5g6JM8d4Rw1rsfYyl4MeTL1xa0nms4YjGEbfqLJElNaPjnEOAF3HOON6nLhUJNyRDRslkkHgoRvCN7mHLxvV_tcpLZQ',
  pkgFamily: 'https://lh3.googleusercontent.com/aida/ALJJyrAoq9O-7uNj-jO0W-DWO5hcPkb4JaEm2EMxOdsZcC_l4gmYOXcbpW07ziKa9UydBqabwE2MQOA9XIjwrulA8Sb6U7IugFuwW0BkYaHekR-BcqnLwf_b0rQ7O4OywE3rIK1l6VUbnXEf-_3jqzbU3HYbsnRa_0cr0Oud3aW2mQcjjQh3oCAOEhuMLuTORyE79aGC_AaTm3wBa8t2Yx0VyDrEEJFBc7lf1o_nwPe3K0qTwFesxVU',
  destNuwaraEliya: 'https://lh3.googleusercontent.com/aida/ALJJyrBISejOyWPRgIpnDSbuUE51GSsUkpHyxF0dC99WrEa6UIhZdmFlVgFgnKvJPbS2coqkXeua-fHNCrExte4XzPdbVAOBAjRJs_g0-QyZ04dP3XktO7OMAwjCuhsp84zqEgLMxus68AE78mjwn6eFmIrj88YBZqLCXgKyRPBosK7BXsX9VDxyBjRGBT3hG7UzZLM7AWoljGeBtxB1u7BmgEMO9aBzp-9dg-lxUGhan9SLRhX1BAHO9A1kR4jo9A',
  destGalle: 'https://lh3.googleusercontent.com/aida/ALJJyrAYsKYEuaJs1jr6Hi_0c1bvJbSU0b6LYUIn6mOxI3nBflrt9yZIeNx03zI9S8u_tyI4wfiCMPGIWibTIlXawAXMBIxUMY-DlKOobUvWmPBEX1oLtXt_p6DmpM0YN1x0AuRd8fk3CY0RV2kFFu9-m1MtbyVX8Pl7ZqrS8dwhi6c5eMxoKuIOsJd5RQz2FHbApCIMf37bmVS5-2QIbysPREXDnKiyYwOix1EZQh07esZHh5zmYc0',
  destDambulla: 'https://lh3.googleusercontent.com/aida/ALJJyrDVUTcsrACspCXrS86gIQO65g2YnOZAOXAwNy9rOjlkg6ATqcyTi8a7AhjH5YoFJgpICZdu6DZuAAAjuHFOX0I00fniYUIRdKxCKIyepgcKNTQwV6qfND2TpBuEUz7I9HY4nS-b8v7n9Ps8uetZcW8YIAbq5YdtlhlPVP8nMwIM5GB_5j2hv69i1qOEJ18xOK09SciZBrXeNscfwsNWGn99EjZc-_GCJlKE2rzF8jITV8zl80H4crk',
  heroSuvDriver: 'https://lh3.googleusercontent.com/aida/ALJJyrA36lqcSqGMgbmBIa4AiDzDnAJs--0d5fxp9xdZCjt9Qm4gv_hZBeAsViiJ61cBaxKlwep92i6r5w4jCW9TCcKiGC6BBEaXm2fB-4PtQKxlqfFPee0jKfrjv7UG7JWl19VmtpuFkSEPpSswcxPaVoWUS5kRs1MxIxzJx0GSwFlNdC8OfC50YXcLIRicqOfVahQXWhGKbnPo2e2Yb03iN9PBR6qer3cj2dxWe7Wzgk44fAdcLMKL0pPmiuU',
  vehicleSuv: 'https://lh3.googleusercontent.com/aida/ALJJyrCB2yzJ5F5U3fArHWiGUbFH9BMQt0dRgta7UH5c_8OfTrY8WuFqrxV_IeCV699aIC4Ewgs9sVq3QSW8LUoE59FPHgwK9aFQZr6YP65CDTTxJSyJ5xVZkoNuvt0WuE_lzD6WKucALAaTlDdDqOezxn3UEqmgSAeaQdok9GhLvjjVM9a0BU0QTh6vhnd0OjcW9nm2dckusy1ebwFSVrBrPFDwJBOvLapGT10SBrROPZG3n_PEQmguSFOxZfw',
  vehiclePrius: 'https://lh3.googleusercontent.com/aida/ALJJyrDYm2thw2HE1EFYxB5r0DiwmVW9XOBRii-P_fcBaQ8gAVqJVCVJdHGG8m1-KmeF7U2hsFNgYyFOL-OIR-A3eBz18aigPuhzpl9_7V_FZprcRI1Fl1SN7Xxe9L3LpuV3a3rLNio-okDb7ZbTC_WpQJZaIXdavvzRQcWWBXNpCwR52HZqUfXoV14MYL0HZ5Eg9KyC_wERzBzOCfJ9TqcEAW4dAduY-RmXwdw8W3gcvE3AtxGdI02S5hCN',
  vehicleKdh: 'https://lh3.googleusercontent.com/aida/ALJJyrC968IdyVSj-Td3nr9E_ucCljg-rTwzHeB5RFZ7nRiNxTnPN6PetFyiSeUuAger5ferrP_NXhiUynHo-eoCWz-4b_Hx_Hq1dk8SNVMD2L7b7eeVD3NAYlh-eRiMqkzAiA-Ugm7ncHPOrB79NIZBRMkpXQ2weiHMeTBFFv6GceXKwrDnLZYbhc78ecXDG2I49cFwSrRJvNIE9Mgu9xGydhFCzCgl32cui7ItWc5fTi3itFXxhogYM5wjNw4',
  galleryScenicRoad: 'https://lh3.googleusercontent.com/aida/ALJJyrASTuwN6pwU65uYN8u6Lek4bMsJ0Nol50gYAjEElKVIdWItJFbMvQVRs4y_sNUh1458ziGs8UWWP_KB-TDIC2Ochi184p-vGSWh2pDrR24bBgJLka6lH7gbtJCkdJ55JB9eS1Huxm5SnB-ncnHFjm7NnwJRct2YbICo3XSiNa3EyQ73vTE4FpyUtJ-B1fFYAfyS0rJWVhoM35W3arEWqBU6Q1DqmRBcXZ7mfkqqL_lYiROgMYmSCEHSgU5P-BhS',
  galleryTeaHills: 'https://lh3.googleusercontent.com/aida/ALJJyrCWpp378-vUOQYlDZInzPI0w9YY2k7AkdwFM5dENQ2qbPPqPag0U4AssSVnE-EQmOLe1fXqgVwr4YL0h13UeFY7NKOQy74hAFLUMBB-r7AsmL_CHHsmJ3eIR99ntWa3kB6G5GpvCzRdNr8GWlCTh695i9t4CS_jVRiwP-3QHnxvjLWcY3NwQotaKgrZp-ZewzGyvNvfLvmvZj6qUruePZ_OsyMHlkmrZzTbDUuIFv1fSCU1QvEVEwKJ0vA',
};

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'honeymoon',
    tag: 'Romantic Escape • 8 Days',
    title: 'Honeymoon in Paradise',
    duration: '8 Days / 7 Nights',
    summary:
      'Candlelit coastal villas, misty highland retreats, and private scenic drives crafted for unforgettable newlywed moments.',
    image: IMAGES.pkgHoneymoon,
    imageAlt: 'Romantic clifftop resort overlooking the Indian Ocean in southern Sri Lanka',
    route: ['Negombo', 'Kandy', 'Nuwara Eliya', 'Ella', 'Bentota / Galle'],
    highlights: [
      'Private sunset dinner by the Indian Ocean',
      'First-class scenic train ride through emerald tea country',
      'Couples Ayurveda spa ritual in the misty highlands',
      'Boutique clifftop and heritage villa stays',
    ],
    idealFor: 'Couples & Newlyweds',
    includedVehicle: 'Luxury SUV or Toyota Prius Hybrid with private chauffeur',
  },
  {
    id: 'cultural',
    tag: 'Ancient Kingdoms • 7 Days',
    title: 'Cultural Heritage Tour',
    duration: '7 Days / 6 Nights',
    summary:
      "Journey through Sigiriya, Dambulla Cave Temple, and Kandy's sacred shrines with deep historical storytelling along the way.",
    image: IMAGES.pkgCultural,
    imageAlt: 'Temple of the Sacred Tooth Relic in Kandy illuminated at dusk',
    route: ['Negombo', 'Anuradhapura', 'Sigiriya', 'Dambulla', 'Kandy'],
    highlights: [
      'Sunrise ascent of UNESCO Sigiriya Lion Rock fortress',
      'Guided exploration of Dambulla Cave Temple murals',
      'Evening ceremony at the Temple of the Sacred Tooth Relic',
      'Polonnaruwa ancient royal citadel cycling or drive',
    ],
    idealFor: 'History & Architecture Enthusiasts',
    includedVehicle: 'Executive SUV or Toyota KDH with licensed heritage guide',
  },
  {
    id: 'wildlife',
    tag: 'Wild Expeditions • 6 Days',
    title: 'Wildlife Safari Adventure',
    duration: '6 Days / 5 Nights',
    summary:
      'Track leopards in Yala, witness wild elephants in Udawalawe, and stay in serene safari lodges with private transfers.',
    image: IMAGES.pkgWildlife,
    imageAlt: 'Sri Lankan leopard resting on a tree branch in Yala National Park',
    route: ['Colombo', 'Minneriya', 'Udawalawe', 'Yala', 'South Coast'],
    highlights: [
      'Dawn & dusk private 4x4 jeep safaris in Yala National Park',
      'Wild elephant gathering observation in Udawalawe',
      'Birdwatching & wetland cruise in Bundala',
      'Tent-camp & eco-lodge stays beside the reserve',
    ],
    idealFor: 'Nature Photographers & Wildlife Lovers',
    includedVehicle: 'Luxury SUV + dedicated private safari 4x4 jeeps',
  },
  {
    id: 'hill-country',
    tag: 'Tea & Mountains • 5 Days',
    title: 'Hill Country Escape',
    duration: '5 Days / 4 Nights',
    summary:
      'Breathe crisp mountain air in Nuwara Eliya and Ella, visit heritage tea estates, and ride the famous highland railway.',
    image: IMAGES.pkgHillCountry,
    imageAlt: 'Scenic blue train crossing Nine Arch Bridge in Ella Sri Lanka',
    route: ['Kandy', 'Nuwara Eliya', 'Horton Plains', 'Ella'],
    highlights: [
      'Reserved scenic train journey from Nanu Oya to Ella',
      'Private single-origin Ceylon tea factory tasting',
      'Morning hike to Little Adam’s Peak & Nine Arch Bridge',
      'Colonial highland bungalow stay overlooking tea valleys',
    ],
    idealFor: 'Scenic Travelers & Tea Connoisseurs',
    includedVehicle: 'Luxury SUV or Toyota Prius Hybrid with mountain chauffeur',
  },
  {
    id: 'beach',
    tag: 'Southern Coast • 6 Days',
    title: 'Tropical Beach Holiday',
    duration: '6 Days / 5 Nights',
    summary:
      "Unwind along Mirissa's golden bays, go whale watching at dawn, and stroll Galle Fort's historic oceanfront ramparts.",
    image: IMAGES.pkgBeach,
    imageAlt: 'Palm-fringed golden beach and turquoise ocean waves in Mirissa Sri Lanka',
    route: ['Bentota', 'Galle Fort', 'Weligama', 'Mirissa', 'Tangalle'],
    highlights: [
      'Morning blue whale & dolphin cruise off Mirissa',
      'Guided sunset walking tour of 17th-century Galle Fort',
      'Private beachfront relaxation & snorkeling in Unawatuna',
      'Traditional stilt fishermen viewing along the southern coast',
    ],
    idealFor: 'Sun Seekers & Coastal Explorers',
    includedVehicle: 'Luxury SUV or Toyota Prius Hybrid',
  },
  {
    id: 'family',
    tag: 'All-Ages Discovery • 10 Days',
    title: 'Family Sri Lanka Tour',
    duration: '10 Days / 9 Nights',
    summary:
      'A balanced blend of gentle safaris, cultural wonders, and calm beaches with spacious SUV seating for the whole family.',
    image: IMAGES.pkgFamily,
    imageAlt: 'Happy international family walking along a serene Sri Lankan beach at sunset',
    route: ['Negombo', 'Sigiriya', 'Kandy', 'Ella', 'Udawalawe', 'Bentota'],
    highlights: [
      'Paced daily drive times tailored for children and grandparents',
      'Turtle hatchery visit and calm lagoon boat safari',
      'Elephant Transit Home feeding & gentle Udawalawe safari',
      'Interactive village cooking experience & spice garden walk',
    ],
    idealFor: 'Families & Multi-Generational Groups',
    includedVehicle: 'Spacious Toyota KDH High-Roof Van or Luxury SUV',
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'sigiriya',
    region: 'Cultural Triangle',
    name: 'Sigiriya',
    summary: 'UNESCO Lion Rock fortress & royal water gardens.',
    image: IMAGES.heroSigiriya,
    imageAlt: 'Sigiriya Lion Rock in Sri Lanka',
  },
  {
    id: 'ella',
    region: 'Misty Highlands',
    name: 'Ella',
    summary: "Nine Arch Bridge, Little Adam's Peak & cloud-forest views.",
    image: IMAGES.pkgHillCountry,
    imageAlt: 'Nine Arch Bridge in Ella Sri Lanka',
  },
  {
    id: 'nuwara-eliya',
    region: 'Tea Country',
    name: 'Nuwara Eliya',
    summary: 'Emerald Ceylon tea plantations & cool highland charm.',
    image: IMAGES.destNuwaraEliya,
    imageAlt: 'Tea estates and colonial bungalow in Nuwara Eliya',
  },
  {
    id: 'kandy',
    region: 'Royal Capital',
    name: 'Kandy',
    summary: 'Sacred Temple of the Tooth & serene lakeside botanicals.',
    image: IMAGES.pkgCultural,
    imageAlt: 'Temple of the Sacred Tooth Relic in Kandy',
  },
  {
    id: 'galle',
    region: 'Heritage Coast',
    name: 'Galle',
    summary: '17th-century Dutch fort, cobblestone lanes & ocean sunsets.',
    image: IMAGES.destGalle,
    imageAlt: 'Historic Galle Fort ramparts and lighthouse at sunset',
  },
  {
    id: 'yala',
    region: 'Premier Safari',
    name: 'Yala National Park',
    summary: 'Renowned leopard territory, sloth bears & wild elephants.',
    image: IMAGES.pkgWildlife,
    imageAlt: 'Leopard in Yala National Park Sri Lanka',
  },
  {
    id: 'mirissa',
    region: 'Southern Paradise',
    name: 'Mirissa',
    summary: 'Palm-lined golden coves & blue whale watching cruises.',
    image: IMAGES.pkgBeach,
    imageAlt: 'Tropical beach in Mirissa Sri Lanka',
  },
  {
    id: 'dambulla',
    region: 'Sacred Caves',
    name: 'Dambulla',
    summary: 'Ancient rock-temple sanctuaries & gilded murals.',
    image: IMAGES.destDambulla,
    imageAlt: 'Golden Buddha statues inside Dambulla Cave Temple',
  },
];

export const VEHICLES: VehicleOption[] = [
  {
    id: 'suv',
    tag: 'Up to 4 Guests • Executive',
    name: 'Luxury SUV',
    description:
      'Commanding road presence, plush leather seating, and elevated views for effortless highland and coastal touring.',
    capacityLabel: '4 Suitcases • Dual A/C',
    image: IMAGES.vehicleSuv,
    imageAlt: 'Sleek black luxury SUV on a scenic Sri Lankan coastal overlook at golden hour',
  },
  {
    id: 'prius',
    tag: 'Up to 3 Guests • Hybrid Sedan',
    name: 'Toyota Prius',
    description:
      'Whisper-quiet hybrid efficiency and smooth suspension—an ideal private ride for couples and solo explorers.',
    capacityLabel: '2–3 Suitcases • Climate A/C',
    image: IMAGES.vehiclePrius,
    imageAlt: 'Modern Toyota Prius hybrid sedan on a scenic Sri Lankan coastal road',
  },
  {
    id: 'kdh',
    tag: 'Up to 9 Guests • High-Roof Van',
    name: 'Toyota KDH',
    description:
      'Generous headroom, individual reclining seats, and expansive luggage capacity built for families and small groups.',
    capacityLabel: '8+ Suitcases • Rear A/C',
    image: IMAGES.vehicleKdh,
    imageAlt: 'Modern pearl-white Toyota KDH high-roof luxury tourist van beside Sri Lankan tea hills',
  },
];

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    icon: 'badge',
    title: 'Professional Driver Service',
    description:
      'Tourist-board certified chauffeur-guides who prioritize road safety, discretion, and genuine local insight.',
  },
  {
    icon: 'directions_car',
    title: 'Comfortable Private Transportation',
    description:
      'Exclusive use of spacious, impeccably maintained luxury SUVs—never shared with strangers.',
  },
  {
    icon: 'map',
    title: 'Customized Tour Packages',
    description:
      'Every route, hotel tier, and excursion is crafted around your travel dates and personal passions.',
  },
  {
    icon: 'schedule',
    title: 'Flexible Travel Plans',
    description:
      'Pause for a scenic tea tasting or linger longer at sunset—your itinerary adapts effortlessly on the road.',
  },
  {
    icon: 'support_agent',
    title: 'Friendly Customer Support',
    description:
      'Direct WhatsApp and phone concierge support before you land and throughout your stay in Sri Lanka.',
  },
  {
    icon: 'explore',
    title: 'Explore Sri Lanka at Your Own Pace',
    description:
      'Enjoy unhurried mornings, handpicked stops, and authentic cultural encounters free from rigid schedules.',
  },
];

export const CUSTOM_INTERESTS: CustomInterest[] = [
  {
    label: 'Cultural Heritage',
    image: IMAGES.pkgCultural,
    imageAlt: 'Cultural Heritage temples in Kandy, Sri Lanka',
  },
  {
    label: 'Wildlife Safari',
    image: IMAGES.pkgWildlife,
    imageAlt: 'Leopard wildlife safari in Yala National Park',
  },
  {
    label: 'Hill Country & Tea',
    image: IMAGES.pkgHillCountry,
    imageAlt: 'Nine Arch Bridge and tea hills in Ella',
  },
  {
    label: 'Luxury Beaches',
    image: IMAGES.pkgBeach,
    imageAlt: 'Golden tropical beach in Mirissa, Sri Lanka',
  },
  {
    label: 'Honeymoon',
    image: IMAGES.pkgHoneymoon,
    imageAlt: 'Romantic oceanfront resort in southern Sri Lanka',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'beaches',
    caption: 'Southern Beaches',
    location: 'Mirissa & Weligama Coast',
    image: IMAGES.pkgBeach,
    imageAlt: 'Tropical golden beach in Mirissa, Sri Lanka',
  },
  {
    id: 'mountains',
    caption: 'Misty Mountains',
    location: 'Nuwara Eliya & Horton Plains',
    image: IMAGES.galleryTeaHills,
    imageAlt: 'Misty tea mountains in Sri Lanka highlands',
  },
  {
    id: 'wildlife',
    caption: 'Island Wildlife',
    location: 'Yala National Park',
    image: IMAGES.pkgWildlife,
    imageAlt: 'Wild leopard in Yala National Park',
  },
  {
    id: 'culture',
    caption: 'Living Culture',
    location: 'Sigiriya Citadel',
    image: IMAGES.heroSigiriya,
    imageAlt: 'Ancient Sigiriya rock fortress',
  },
  {
    id: 'temples',
    caption: 'Sacred Temples',
    location: 'Dambulla Rock Sanctuary',
    image: IMAGES.destDambulla,
    imageAlt: 'Sacred Dambulla Cave Temple',
  },
  {
    id: 'roads',
    caption: 'Scenic Highland Roads',
    location: 'Central Highlands',
    image: IMAGES.galleryScenicRoad,
    imageAlt: 'Scenic winding mountain road in Sri Lanka',
  },
];

export const INITIAL_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    rating: 5,
    comment:
      'Our 10-day honeymoon with Everwill Tour was effortless from start to finish. Our driver knew every quiet viewpoint in Ella and made us feel completely cared for.',
    name: 'Eleanor & James Whitfield',
    origin: 'London, United Kingdom',
    tour: 'Honeymoon Tour',
  },
  {
    id: 'rev-2',
    rating: 5,
    comment:
      'The SUV was spotless, spacious, and cool even in Yala. Having a private chauffeur meant we could explore Sigiriya at sunrise and stop whenever we wished.',
    name: 'Lukas & Clara Meier',
    origin: 'Zurich, Switzerland',
    tour: 'Cultural & Safari',
  },
  {
    id: 'rev-3',
    rating: 5,
    comment:
      'Traveling with two children in Sri Lanka was a breeze thanks to Everwill Tour. Friendly, punctual, and deeply knowledgeable about every region we visited.',
    name: 'Hannah & David Thornton',
    origin: 'Melbourne, Australia',
    tour: 'Family Tour',
  },
];

export const REVIEW_TOUR_OPTIONS = [
  'Honeymoon in Paradise',
  'Cultural Heritage Tour',
  'Wildlife Safari Adventure',
  'Hill Country Escape',
  'Tropical Beach Holiday',
  'Family Sri Lanka Tour',
  'Custom Private Tour',
];
