export interface TourPackage {
  id: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FleetVehicle {
  id: string;
  value: 'Large SUV' | 'KDH Van' | 'Toyota Prius';
  kicker: string;
  title: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  category:
    | 'beaches'
    | 'wildlife'
    | 'mountains'
    | 'waterfalls'
    | 'culture'
    | 'roads'
    | 'travel-gallery';
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface GuestReview {
  id: string;
  name: string;
  country: string;
  tour: string;
  rating: number;
  text: string;
  verified?: boolean;
}

export const EVERWILL_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrB2PuiCoYWknNDX3wsNvTNChuWflxoCN-dBrjlz2MWq6l1_IEZpN_7rsxW3JxXvcHVPnpWoOe1kqT6BMzFple07tsLnTZPJCXkNcbpauaYlZN28IF3BeLNyjzxrxi1EsN2kwZtHlRVP0TJVqSVj0Z_v5B_3kKZZ69iR7ThrkHNKikyl0LB60IuCv_lUbphlr9WcCW1ZNcjp8neKsD1sZOqMuo13PnVVJ41dTQdEl7P1TrED5bFA',
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrAZcx43Wq9PzAdPbGrcEB3rv7tBi8x6Yh6B1nnFQQuul1ODHJgVTEjAkOKdxlbLoPzI8ruXoP1dyddiB0F9y9DRz91fdjJYwycm1QNNMppKCyK0wL5c2e4f9wNgAEcQCS2CGzBgt9j1Cdfk1vr7cJZ-ffgCrLMsEbobGfd_iCNdOh4zJvzTFuEpw-b6LUk9MgHf4MAGUpxDIWyzlmLsmQzKui9UK8AnJBV0UM_AIOj9OYN1uoMywERYaA',
  about: 'https://lh3.googleusercontent.com/aida/ALJJyrCW_syXMU5XktkwLKHrrpQWZPedccRSSXIhJo5pw5jT0O6L17frbcipX5zHE-5-2lgs9-HYgKYD8a-e_8xr9hMOnxf7Ug5gqNemRbig8xS4NxmfBqHOy4OMXWNHAjeCrNGSlFaNhwu6wvBZudqP7Gpkpn-JEJ_-yL93grNFdKbRjjARX2xuDCj0Jm8334QtUvgCt_-J16ehdqStcin4YfLcGEvCU-GHEa0_7o8aTQMZYkPdLJtDo74NKL0',
};

export const ABOUT_HIGHLIGHTS = [
  {
    icon: 'volunteer_activism',
    title: 'Friendly Service',
    description: 'Warm Sri Lankan hospitality from arrival to farewell.',
    fullWidth: false,
  },
  {
    icon: 'badge',
    title: 'Experienced Local Drivers',
    description: 'English-speaking chauffeurs with deep route knowledge.',
    fullWidth: false,
  },
  {
    icon: 'directions_car',
    title: 'Comfortable Private Vehicles',
    description: 'Modern, air-conditioned SUVs, KDH vans, and sedans.',
    fullWidth: false,
  },
  {
    icon: 'route',
    title: 'Customized Itineraries',
    description: 'Tailored day-by-day plans built around your interests.',
    fullWidth: false,
  },
  {
    icon: 'auto_awesome',
    title: 'Beautiful Sri Lankan Experiences',
    description:
      'Curated cultural ceremonies, tea tastings, wildlife safaris, and coastal sunsets.',
    fullWidth: true,
  },
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'honeymoon',
    kicker: 'Romance & Boutique Stays',
    title: 'Honeymoon in Paradise',
    description:
      'Intimate highland retreats, candlelit beach dinners, scenic train rides, and private villa escapes crafted for couples.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD_n-vis2jwHg8Ag0YSFUjjhgq3XsoBP-t54XMzcamAP4tpUvJceSUhZHg1PfdfAVood4_TnICt6AInyEVvNkJ3jpviSm19FXEjYduqGeXWJNzPZmD-6CLdA4u3K_4v0w6HL0KWQowglxr6W683Mma7dbXn2BGlQmppNUcpFBaea2CRk-d-Lvyayfbabq8LogeSuq2r0iORI3o3qX9SZbXBYur1gbbFwpsKpLcaFv6O43K7ctkQ',
    imageAlt: 'Honeymoon in Paradise luxury infinity pool in Sri Lanka',
  },
  {
    id: 'cultural',
    kicker: 'UNESCO Heritage & History',
    title: 'Cultural Heritage Tour',
    description:
      "Journey through the Cultural Triangle—Sigiriya, Dambulla, Polonnaruwa, and Kandy's Sacred Temple of the Tooth.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCgI0LAdnstJcsvUGXjIOAfT3p_EidM_1rolId4pF8PglvJA39Up2MnZiPdnFnQUSnwwWdRSP5g0fj2qjY3zg9xVGPhWYqN71ROtmPnDUD7E9GrC7it6nCHA2cLtgz75N0j8rYZXiREtkfxiMzwlhalUMp1OwCGaIv_0G8sjC7dvCryBLkwvyRbYm0MSDee5lawp6SegXpkS9wmQCrCejVTtV01371U18xvAj_-nr7_QkwjEJTHxeDsiw',
    imageAlt:
      'Cultural Heritage Tour at the Temple of the Sacred Tooth Relic in Kandy, Sri Lanka',
    imagePosition: 'object-center',
  },
  {
    id: 'wildlife',
    kicker: 'Safaris & National Parks',
    title: 'Wildlife & Safari Adventure',
    description:
      'Private 4x4 game drives in Yala and Udawalawe to spot leopards, wild elephants, sloth bears, and exotic birdlife.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC6PRaOKjndWXt3oA408rASP6iOIw_beF6H5pve63HNsG6H1Ngwv45ZeMCPBiB7BqC29W1NBUkPbnSpmBEa2QHkTG8ybTm1-kmOqVKgWb5nNJ_itH84ldMW-2z-bhtLidrBLXjzXICUKBbSKBjqNU-V9acklN0xLmmPsq17BGUgssaiK0CtgNrfH6Mv1F_xWhrGNGiVa5agLAesJf3EOKvAfzDDCIG_LzgnGjVakAltfSbJGnVxPYPa-A',
    imageAlt:
      'Wildlife and Safari Adventure featuring a herd of Sri Lankan elephants in a river',
    imagePosition: 'object-bottom',
  },
  {
    id: 'hill-country',
    kicker: 'Tea Estates & Waterfalls',
    title: 'Hill Country Escape',
    description:
      'Cool misty mornings in Nuwara Eliya and Ella, private tea factory tastings, waterfalls, and iconic highland vistas.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAahyNFmLLX6io0cnz1g4fKCqbiW8GLC2RsUfk85ceM5Tnj3OUErVGLUqTJ4jMW0rsiAJc2PxBWf19ZVDGeaneft6_hvn_J6uSwnK8Kd912ME_c7M7oyV-WVB4CQ1vUzuz31dsmaETXqzzS3OFr1rgmGo6LUXEr-DNwfYivDitEuE-MJWkMxGPDB5g4_xNGyU8u_OHXdlNz3hlvOdtMFKE0t0aYuEviDIjsseHRmmEydsecnhMf70rqgw',
    imageAlt: 'Misty winding road through emerald Sri Lankan hill country tea plantations',
    imagePosition: 'object-center',
  },
  {
    id: 'beach',
    kicker: 'Indian Ocean Coastline',
    title: 'Tropical Beach Holiday',
    description:
      'Unwind along the palm-fringed bays of Mirissa, Bentota, and Galle with whale watching and oceanfront relaxation.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBYbHg7iV6iMb2CAucUVEKMWehK1xd8wkqOaykvjVxH8P6jmQ2V5Ulyl7ZT-Sly3I6PwtaVieFY9zww_2pWruYaKlS9KlX0mvemqHj8ejjjxO_CcPu4PEhPJRgJn7PLDjyJ_6WDzNV5VBkR3KV5IfAubI1lS4zsxH5Q1Ln5hMo7ujuNInG6-17ZXQs2u6SFvJJOtBawxyWbFWyBc81ZooZgjUDdh-z2B3L2s4-9EihU-DexzXbdyoy-0YI',
    imageAlt: 'Traditional Sri Lankan stilt fishermen at sunset along the southern coast',
    imagePosition: 'object-center',
  },
  {
    id: 'family',
    kicker: 'All-Ages Comfort',
    title: 'Family Sri Lanka Tour',
    description:
      'Spacious family transportation, gentle travel pacing, elephant encounters, scenic train journeys, and safe beaches.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC0M-OhO5wqYeom_JW37uEZ9Ml-c_SjJoDpBEWcMM64nXXbSWTmN70o9ngF5tFJStBtDEKShRWjY--W8lgKfjBm7N8W6S4TYQtkaHfF6317Xro2E5feQ1q_LPttT6cj9MbWVLNCwhJDgGOc2nyqN1dUa2TPFAMEQOZIeC7jUo5KIS9uqz57u3wYY_b5FbthpMQTgMHWg0sIC9agqqzG7fMDP3L6lIkzGqG141ZkCw0CmfhcOQ',
    imageAlt: 'Family Sri Lanka Tour scenic train crossing Nine Arch Bridge',
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    description:
      '5th-century sky palace atop a dramatic granite monolith surrounded by ancient water gardens.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCfX1UgYCMq57QDWT-y_c7EX6CIOpHj_FG-EHsJ32f_rXTBvsBcfhlwOoWmt-3H-uYW3NG8MkguZa1sxOAf9C5Q7ZDmmUzpfYcMnPhfV_icmpKD_1TbLeohmc9UReyQjRiwdOqZlsl8c0465pp5KyduOMvrDoeRPqODZuWrs96iZ9AKDstaV4TY6TUjOEEWXTcysKfMq2BdEtLmxgwsDzZMtGO1CT4h_3FEJ5YxnvDI69LBnge0Kg',
    imageAlt: 'Sigiriya Lion Rock Fortress at sunrise',
  },
  {
    id: 'ella',
    name: 'Ella',
    description:
      "Relaxed mountain village famed for Nine Arch Bridge, Little Adam's Peak, and sweeping valley views.",
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrC6k_bF8es-8__G84lIm75ZsJXKFVejHqd1ZaJ_k_NwgFadhOXycpJgZ4G4Uelx9z5ayH_OM7xn9BAdEFHYznl1tQua3AQs-YOYkI_Qxoz9JaPF6c9lcL0YBXdJCPCg66qy6j_sUinF4QLaLZyQrEt3PveZZys5xc-EzMIIoaEPpYBVqFTgT2CEqaaJTHlkZUFRjmsfoypQgQuLmL7I4bVOwFnpD4tbSX-oL9Bv8kUYIsQ5',
    imageAlt: 'Ella mountain gap and lush green valleys',
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    description:
      'Sri Lanka\'s "Little England" with emerald Ceylon tea estates, cool mountain air, and colonial charm.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrABASX9gCQgF0uP2vtm9CphN8dbwWcIz7gpw9eeVBWMueiRC_GJ6asAEWEgwJ2osS2fzCHZIuA1VcizWoYFPcquL7B1Hia3cdcVqno-iSLIkskxWH4Xj4Z2_Mkp9uD7tcdyFi8Dmuc07fb-PpLZHRCrRzo7ePJstWENuULvS3V17jjTpVDdA2HJoGHULeuJE2z1tkQgVu-_XFO3uFOxb1SjT_XLxEf--OXsqvvruZRp-pe60PvtxJUoAtkE',
    imageAlt: 'Nuwara Eliya colonial tea estate and emerald hills',
  },
  {
    id: 'kandy',
    name: 'Kandy',
    description:
      'Cultural capital nestled around a serene lake, home to the revered Temple of the Sacred Tooth Relic.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDnBIzSlWWxWz_OU-YApj3sB8hAlA4w1XYaQgFwRrPYjVR_PWKNyGOA2x3SA7tA0hZrFPi9LWjdhx6sOcVctdYuzze4d9TqJKOGpAedath40v9Jhp_0ixnvIldyVMvXEm9yqJ6UCTD5tCBtSZkXyW4o7Jcm4R5Y4C5EE0gQhFXI7BZCu4Kj6EKA9OIL2JXPQTAOi8lE4DHAracDZUkkaUgLYg0WlsFFO-6MnmK4lbgkndL0UA',
    imageAlt: 'Kandy Lake and Temple of the Sacred Tooth Relic',
  },
  {
    id: 'galle',
    name: 'Galle',
    description:
      'UNESCO-listed 17th-century Dutch Fort with cobblestone lanes, boutique cafes, and oceanfront ramparts.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCUWWm29UP7knxuWquedlAuhS5_Nbz0o9hNI0oYvjwZxaeQxTkPy-6WQcydEBwe7sWV4KUPUeMyP3pezQUmqlUXeBe1qehz5tLb-s6Quzp7KLZ1mKW8WL81wfjmKSPnQIVxPkz8sOwlJjnOX1e4GIuDSugPBGpvGRGFUYLJDlH2uDRDKGms3iMjv5AADPCX1Z3OIhTIk8jiwzDEQ13l_1rwu0z5s_j_rF_u46StYSiVqPNQAg',
    imageAlt: 'Galle Dutch Fort lighthouse and coastal ramparts',
  },
  {
    id: 'yala',
    name: 'Yala National Park',
    description:
      'Premier wildlife sanctuary renowned for the highest leopard density in the world and roaming elephants.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAq0gN5v_yiEccXv039lh273HyT0Wt-TMp8kFBkpU3B7RYaWV8YgnLuEeaI4omzbxpjwJvVrY5StH6rPmKzU9_5IdgEsMr7603K23rWTUU-gIfI2RSrv84ICaKlrdD8zc2TmdJZOApE3MDnIj6_Rmin8lzohinEKlbcJgISmDxE-XSVREvv1vzkM8mkU_HRhFJ2ayxYH534IE8D4P6yvBvaHXiufa1-9krdO48M2jZ5zgND',
    imageAlt: 'Sri Lankan leopard on a rock in Yala National Park',
  },
  {
    id: 'mirissa',
    name: 'Mirissa',
    description:
      'Golden crescent bay famous for blue whale watching excursions, Coconut Tree Hill, and golden sunsets.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDKn7_9ONTfZ__DJVOmKjEM23MztKZl-AXV7ThlJlPLONRA_1_gwTCUDbbrlZ-TMxVk58-YPLGS5ezOw6w2uXKBxazstzw8biHh-DZVucW5Lg8EVpi5gYmsZYB2C888AnGWnTb8iHPxp2qsQG1jWOPoEJzLku-SoN3CApbnO0ckCTYM1fD8r869yIKVcZ0Uzzb8jiUn4SspMBYiBQOhml0imDZMQXcO60L-1sqg6tdcm33KNUM',
    imageAlt: 'Coconut Tree Hill in Mirissa overlooking the Indian Ocean',
  },
  {
    id: 'dambulla',
    name: 'Dambulla',
    description:
      'Sacred cave temple complex housing over 150 serene Buddha statues and centuries-old frescoes.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAFeQEeolit6ueVxLi6_n34NRb9eEK4cNlwj8WwpCEDwFrLh0q435Fcw7KtNiurqSwz4AETsL1ID1Zpv9j0vfj7MbrVlaaqZm60O3rdQxj96UPSWiLUaQFq6XuJ8telc8uaa5OrLgl073XBDTnx4oenT84Qus7Slkq0cVmF2sf2sbYJeMu7dFpiO2j2zfKEBW_1gRxM7btPaNNErq46C1_5JukoCHbo1uGSifMO_MhQ2jkv5GDO-g',
    imageAlt: 'Dambulla Royal Cave Temple golden Buddha statues',
  },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'large-suv',
    value: 'Large SUV',
    kicker: 'Vehicle 01 • Executive Comfort',
    title: 'Large SUV With Driver',
    ctaLabel: 'Book Large SUV',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAqIT2pmBzPKpg1_jVc6EHTeVvEoJUuAIb15ubXSVGKMmnX3zz5TbV_XMouKZCYBNGdPc867vSkITUvVW0b8oWJ71CafPs4njjDgEnxP5Ulyt4fBr1KJ9avUECaqcJwwooCZOsKiD4QXVYNd7NSmxes_xcQaax14JIwTk_AKwwoc3z_dBtn70i_uPo0nTc9IQBGFrut-712UiJHN3G6jNK7JdzsFxQuqYn_p54qI1ybE9UTCDSIXjgn',
    imageAlt: 'Ebony Black Kia Sorento Large SUV with private driver in Sri Lanka',
    features: [
      'Spacious and comfortable interior',
      'Air-conditioned vehicle',
      'Comfortable seating',
      'Ideal for families and private groups',
      'Suitable for long-distance journeys',
      'Private airport transfers',
      'Professional driver service',
    ],
  },
  {
    id: 'kdh-van',
    value: 'KDH Van',
    kicker: 'Vehicle 02 • Group Luxury',
    title: 'KDH Van With Driver',
    ctaLabel: 'Book KDH Van',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCSFmH-s_r_bY2ojiLwPcD8HbVoSiu7CBgPrPRwonFHFHFhxeWj9Dx-T8Yz0dTSu8jgLJBVZy_tcpp14Tvwu-ITDT_wDIuxWt2BulqM7X657fusAinn_QEEbh-Fx-pUxoSpmzIYw8wnIX-GdCuoAy1aTR4xJDGTpVlkOpAg4guvHpt0v6j8oZRaLYuUDuYY9D1Q7CGr-CKhDzQWuk-2Rx81SYP6yBP87yFL724aT_e3dkX4sBhd-JGylBc',
    imageAlt: 'Black Toyota KDH luxury passenger van with private driver in Sri Lanka',
    features: [
      'Spacious passenger seating',
      'Air-conditioned vehicle',
      'Plenty of luggage space',
      'Ideal for families and larger groups',
      'Comfortable long-distance travel',
      'Airport pickup and drop-off',
      'Professional driver service',
    ],
  },
  {
    id: 'toyota-prius',
    value: 'Toyota Prius',
    kicker: 'Vehicle 03 • Couple & Solo Touring',
    title: 'Toyota Prius With Driver',
    ctaLabel: 'Book Toyota Prius',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBdonZlfndONmIUUslhWI4LVTJwLNeOqNjME-UaCb6wQnldQZ3R_Q9PNZ1GvUi3Cp23lOBY4rnBWxSvADcbwOLBZGQpDnX7oHE_RudEGQ0EARAeswmxHd4iliCH1VahI58apKYEBWi7M6ywctBUTa_EWuoqgls7slGqAXsZTXOXG5A6RfbmxGJ13LzkSniWLUDr2N16EV0uku566d-YecWrGRT90kU6Ej9swvn7AXnPNZzqC805o-pAfYMEzhU',
    imageAlt: 'Modern silver Toyota Prius hybrid sedan with private driver in Sri Lanka',
    features: [
      'Modern and comfortable sedan',
      'Air-conditioned vehicle',
      'Comfortable passenger seating',
      'Ideal for couples and small groups',
      'Fuel-efficient transportation',
      'Airport transfers and sightseeing',
      'Professional driver service',
    ],
  },
];

export const WHY_US_ITEMS = [
  {
    icon: 'tune',
    title: 'Personalized Travel Experiences',
    description:
      'Every itinerary is shaped around your pace, hotel preferences, and must-see sights.',
  },
  {
    icon: 'airport_shuttle',
    title: 'Comfortable Private Vehicles',
    description:
      'Well-maintained, air-conditioned SUVs, KDH vans, and sedans exclusively for your party.',
  },
  {
    icon: 'handshake',
    title: 'Friendly Local Service',
    description:
      'Courteous, English-speaking Sri Lankan chauffeurs who share authentic local insights.',
  },
  {
    icon: 'alt_route',
    title: 'Flexible Itineraries',
    description:
      'Pause for a roadside king coconut, a viewpoint photo, or a spontaneous detour anytime.',
  },
  {
    icon: 'photo_camera',
    title: 'Beautiful Destinations',
    description:
      "Curated routes connecting Sri Lanka's cultural wonders, misty hills, wildlife, and beaches.",
  },
  {
    icon: 'support_agent',
    title: 'Reliable Customer Support',
    description:
      'Direct WhatsApp assistance before and throughout your stay in Sri Lanka.',
  },
];

export const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'travel-gallery', label: 'Our Travel Gallery' },
  { id: 'beaches', label: 'Beaches' },
  { id: 'wildlife', label: 'Wildlife & Elephants' },
  { id: 'mountains', label: 'Mountains & Tea' },
  { id: 'waterfalls', label: 'Waterfalls' },
  { id: 'culture', label: 'Cultural' },
  { id: 'roads', label: 'Scenic Roads' },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'beaches',
    caption: 'Sri Lankan Beaches • Mirissa',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDKn7_9ONTfZ__DJVOmKjEM23MztKZl-AXV7ThlJlPLONRA_1_gwTCUDbbrlZ-TMxVk58-YPLGS5ezOw6w2uXKBxazstzw8biHh-DZVucW5Lg8EVpi5gYmsZYB2C888AnGWnTb8iHPxp2qsQG1jWOPoEJzLku-SoN3CApbnO0ckCTYM1fD8r869yIKVcZ0Uzzb8jiUn4SspMBYiBQOhml0imDZMQXcO60L-1sqg6tdcm33KNUM',
    imageAlt: 'Sri Lankan beaches in Mirissa',
  },
  {
    id: 'gal-2',
    category: 'wildlife',
    caption: 'Wildlife & Elephants • Yala',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDoeBG9COh9weX8bpEgqtFxd1RXXBy9s_w7vgmy2ZOy26mQufP_Jxv90rH3koeTiI1ntgTHysO2BO0FswLMt5EtHuIc-7k3mDdDxvVWxaYvmFm0kqAaZYT94xC2heMdpURw2AT8rS1JG40GMOgnYWzEN216miKFWfvwwaisISpCDcmwI3rqKGljCzZgDiQJFFZLkDxqJNuxr58NZOvebmWiASNsDizNES--AM18LVBuCBmclwJLAH86_w',
    imageAlt: 'Sri Lankan leopard resting on a mossy tree branch in Yala National Park',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-3',
    category: 'mountains',
    caption: 'Mountains & Tea Plantations',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDVl76-4V2uFtWpmCESD-N7boJ85hgB49Y_iY7pmcOZmFct7_O2JZdu2hH82bn8f7v7NqZeYvrpzBR9PexVrvZFuXNIbQXP75cfr97xt-i0k1JmZzO0YZEhKMJ_6sG34PsSrXidoNZ-Fg5umQ0vqAFdPP3CbUbQ4EOJ73nh2IWA_pZ43lGzr1Mli22ssaCTJR0KvQ8CgviVWd5wM4WWmnxc9dEHCQ7INntg88mhhW5bicZj6bIJukTE-Qg',
    imageAlt: 'Mountains and tea plantations in Sri Lanka',
  },
  {
    id: 'gal-4',
    category: 'waterfalls',
    caption: 'Beautiful Waterfalls',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCsGcnu6CWZpMHqG4rgMztVmmoXRFHxCVcFwfR7VKJ6qWSSkmc98O9_QucTr3F-XfovcGMb83nj8D-PR3Ol5GkU4AFai_8iDsRlDxPhepjBl5_ZcaJM2HtE8cXStVSL610cJEz_RLm8FWYlRZAU_waRl06zhSM1ywiZbZQ1389rc7yKWqeu56KIjZbHiNrqWAD7lI2aE2bixcorapFsM7egam_lzOZh5sA739UPjWFCbcEqnSvNaHvacM0',
    imageAlt: 'Beautiful Sri Lankan waterfall cascading into a forest pool',
    imagePosition: 'object-top',
  },
  {
    id: 'gal-5',
    category: 'culture',
    caption: 'Cultural Attractions • Sigiriya',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCfX1UgYCMq57QDWT-y_c7EX6CIOpHj_FG-EHsJ32f_rXTBvsBcfhlwOoWmt-3H-uYW3NG8MkguZa1sxOAf9C5Q7ZDmmUzpfYcMnPhfV_icmpKD_1TbLeohmc9UReyQjRiwdOqZlsl8c0465pp5KyduOMvrDoeRPqODZuWrs96iZ9AKDstaV4TY6TUjOEEWXTcysKfMq2BdEtLmxgwsDzZMtGO1CT4h_3FEJ5YxnvDI69LBnge0Kg',
    imageAlt: 'Sigiriya cultural attraction',
  },
  {
    id: 'gal-6',
    category: 'roads',
    caption: 'Scenic Roads • Hill Country',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDeZaixSOUD1hQsTRSITkPi1P0yU6B8CGpK6q8o2b0s007ZVuN5nBAjPThaKPCU3KyoRxDnzk0h3PR83VLnkwv1A2b7a8jZl1W9uKdA4lPT5j7jxqL-nGq_xZW0cJZXGX6GJezXKxgHKb2xyusIltTgp8NVm1gjzWgUCmWrASCHSpExY8TywCOYZHTC2OPAgrzehq6vTRNwCgfVXEfzuvym6UWmEx6aE5vsipR3Mb2l-379dYXhtVWgicUd3w',
    imageAlt: 'Scenic mountain road in Sri Lanka',
  },
  {
    id: 'gal-7',
    category: 'mountains',
    caption: 'Sri Lankan Landscapes • Ella',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD-vXJkf1x0tVt3JkqcEVs2xhLy4LylW3-P1bKadlsI1hft_bKoO-AqUaxyy43rXsPlXrVMgh6NtwkOfTqjZiCb2GIKlNJ05P1eauHonfFINzM4eHcrfSwq6ti50L1UshmhTmyj_zSzHoUNUeKpxZWWrilTXUvfS9H6xVRF37PUTht7pxNJCBawedova3xQmHJ2uTFOzDpgPUDh8rjzK2tCdZ_UL_PWOfmT0bRfgwW3QDTiGLv3keYsrEw',
    imageAlt: 'Iconic blue train crossing Nine Arch Bridge surrounded by tea plantations in Ella, Sri Lanka',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-8',
    category: 'beaches',
    caption: 'Coastal Heritage • Galle Fort',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCUWWm29UP7knxuWquedlAuhS5_Nbz0o9hNI0oYvjwZxaeQxTkPy-6WQcydEBwe7sWV4KUPUeMyP3pezQUmqlUXeBe1qehz5tLb-s6Quzp7KLZ1mKW8WL81wfjmKSPnQIVxPkz8sOwlJjnOX1e4GIuDSugPBGpvGRGFUYLJDlH2uDRDKGms3iMjv5AADPCX1Z3OIhTIk8jiwzDEQ13l_1rwu0z5s_j_rF_u46StYSiVqPNQAg',
    imageAlt: 'Historic Galle coastline',
  },
  {
    id: 'gal-9',
    category: 'travel-gallery',
    caption: 'Our Travel Gallery • Local Dining',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDW25ZWOlVCF7fkNZmoDV-xs8zXsEfQ0bJljxMdniU1VSvZ8clgT-K5sdrY8dcj1gKTiVCK55xeOS0vDASeSteO2yYHAnhAlRMwboxTGDd2JKbM2tbqxEAiVdv8VOij61G9djSvdl52JNHThAhzjZ6G0N1eTgqqAzbH_fuMFIHWnqWfNc8XQOQCDZa6YeCdZztYWOwt3d_8Q_I25kN0V6KqMP-FXvpnzYsLuJJAz83QqArdvH2k_9SSiK4',
    imageAlt: 'Everwill Tour guests enjoying Sri Lankan cuisine and king coconuts',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-10',
    category: 'travel-gallery',
    caption: 'Our Travel Gallery • Airport Welcome',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCcVTeEWi03ROGp2tB7F5NuSUFVKfmMf_w8hnqvsTZWfLV99ejcD2J4FGsZYAYC66ZITmN-ENkXEDWQurdA2I2XZx2jOGqiISBx-A-JFAOCs9F7C5iQYbrIa_yiiOYa0AQlsiK-8U-hAc2S6Tm03T7MAa91Es-j-f_XQt-2RRTEuO6NyjVK0EnPnax74BoITZxdU0Gll3qBWhXpQxqAB3K8C24ibyrOQWRR6dndmBOWdXC1uMY2xjTuED8',
    imageAlt: 'Everwill Tour chauffeur welcoming international guests at the airport',
    imagePosition: 'object-top',
  },
  {
    id: 'gal-11',
    category: 'travel-gallery',
    caption: 'Our Travel Gallery • Cultural Show',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBxv1nDszZoV5DKZmZYDDV4hOABfFUlJfMv2LqyRRIwJm4tIY9CgbkOES6K9lceTy5hqiKaOYoLZ9KFJOF71nTTGOKDBEhYLjmDRSkKW4N9Tegu5ptcUwpv_nCQADWC7RsF-4DPgq3RCVUiVS-3BY12AhLq4WKQDpiuDJI_aM8kIbPYqg9vEZ3Xt2x7UugobsLc_vWCGB2Voy4Zm6UCwfSIehSz1uXh8AbqHOid3ayetQty2I0IiQS8_T0',
    imageAlt: 'Guests experiencing a traditional Sri Lankan fire torch cultural performance',
    imagePosition: 'object-top',
  },
  {
    id: 'gal-12',
    category: 'travel-gallery',
    caption: 'Our Travel Gallery • Sigiriya',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCy3oagzxmqqFEbgQrdqR8JuBZYuMfEqJkP2UWcwVSjkpw51VJQB4ihHg4w2kRppjtPgMx1_Ttgj2dPQHAGcaCDD1hSAVcsJEvzSbHkIoSQ6jh24A_2cF4aUqhpvcgL2jk9Y8dtcJLBmeL2o6IgIi6aqgozaUrijOZgiiTL7SAu8aPtF8BJdYfO198wfni4TjHJmuzRIFkrHnE6J5eedDFYyM9SCqOXWgKfM1k3hZW1bftMi2-1uQ2FAwo',
    imageAlt: 'Everwill Tour guide and guests beside the lake with Sigiriya Lion Rock behind',
    imagePosition: 'object-top',
  },
  {
    id: 'gal-13',
    category: 'travel-gallery',
    caption: 'Our Travel Gallery • Elephant Encounter',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBu3t-ATuUv_Dz8xRimg0ogbBJdNt_QKX0s4MXW3qnc757VegbnK5LEKndkyZC_KQ8Et_tHbnaCqzPavP9Go8X7GUzrUa6Zn-c6rbYn93JD-yLXXjQFHJXqeUC6XmpzaMK4RhaDAiWws2u_arFOBgfFQstQ3KRxN3C8obADWz_eBoMuOozPuFrOQeFL14LOBQNNvU5L5fVI0eg94iZajBNthS2jB3vmVNlcLvIcLF2KHmMIX5gA8PWcbK8',
    imageAlt: 'Family guests meeting a Sri Lankan elephant up close',
    imagePosition: 'object-top',
  },
  {
    id: 'gal-14',
    category: 'travel-gallery',
    caption: 'Our Travel Gallery • Guest Arrival',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD_UbPN7xMkQe5z2oE20jFcpgocIhccbSKCs0CxpURxunqw7TqGVbwdAPR0oE0eZkmqdsRNnplmI_-CJD1W5YiF3d1CWZ6_8Cmax2GZRM_l3Nc4Qf2gAQ08fTnAw9blp4x7sCoZrhVcsQtIqwhJrq7COPn59jk-Wln_45UpXAzGUSqjQ-74ggQHdZ4-cZYpfXaktXCrDPSRuNUycoY-l6Cot1k9PkDSOE79GEEab26qLPu4Y_suE0HpDyM',
    imageAlt: 'Everwill Tour chauffeur greeting smiling travelers at arrival',
    imagePosition: 'object-top',
  },
  {
    id: 'gal-15',
    category: 'travel-gallery',
    caption: 'Our Travel Gallery • Family Safari',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBC2rt8w122LBI1sbnZvLImdeTXaaFE9mG_F_tOgBUAvG9oP6G0ltUAgt6D-_JteXV8GEidrXLNoPO9w4HrzXKY7YNRFS7asjtY3kl8vk4_S0XHkxqx3Jg6i_F-jXPTQY-X8VtRy-BtGMrVJ-bglaRuH9yFXHh0JNGrRKPk4IAFEMn5WSUF4POUZgFDKscLNXmNdDfqjpQCxJZxk_er6slq7GYAYjeEXteZ6p_LbHqZsH_eBXRA4oU5Qj4',
    imageAlt: 'Young traveler feeding a gentle Sri Lankan elephant',
    imagePosition: 'object-center',
  },
  {
    id: 'gal-16',
    category: 'travel-gallery',
    caption: 'Our Travel Gallery • Ella Nine Arch',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCNZ2oJeCfmQLVLSP_TfosQIR17uUe57HAciW8inMx_D2v6LB4DFpOENKktE28Uxbmdi_7uF9Chslzp1KlBydJU2iakYlKCGhSZSXhbkHgKo__cKE11t3G1oWpcX_pODyz4WQzNNdGqafpTk3KSbYpcbCsnLy98nauav1Nf6GfCZgt80FHrsNwNnSKxDfvPDSsbrXT8GYN538p9oSinnAH3qeSvKFYAUNDZh87whYBUxih8ejMMrZ_KZw',
    imageAlt: 'Couple visiting Nine Arch Bridge in Ella with Everwill Tour',
    imagePosition: 'object-top',
  },
  {
    id: 'gal-17',
    category: 'travel-gallery',
    caption: 'Our Travel Gallery • Mirissa Coast',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBqrPMC9LKzIj-ck3NUhf_1x9OhRrovRN0cX3vXZnpHZONBEMB-zS76b4YRVdRAzmbBAsz7sexJXJKP2w78ZVdATK2xBwOpFeLH838wBUUXUMI5sJlNwcjFsUiR3DmtzxW4z-oQ_jw10v88VzS36Z8B-WW_rNMi1klZvQdUKokXhwINq9i2EL3Cvxn07vxuZk0zV65tM0MMDCNw7z8Im_SqSuwao8kvGRzCTZXUxtC67tk6lXIvH-fkogI',
    imageAlt: 'Couple at Coconut Tree Hill overlooking the ocean in Mirissa',
    imagePosition: 'object-top',
  },
];

export const INITIAL_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    name: 'James & Emma',
    country: 'United Kingdom',
    tour: 'Honeymoon Tour',
    rating: 5,
    text: 'Our 10-day private tour in the Large SUV was effortless from Colombo airport to Galle. Our driver was punctual, warm, and knew every scenic stop.',
    verified: true,
  },
  {
    id: 'rev-2',
    name: 'The Patel Family',
    country: 'Australia',
    tour: 'Family Sri Lanka Tour',
    rating: 5,
    text: 'Travelling as a family of six in the KDH Van gave us plenty of room for luggage and comfort through the hill country to Ella and Yala.',
    verified: true,
  },
  {
    id: 'rev-3',
    name: 'Lukas & Hannah',
    country: 'Germany',
    tour: 'Cultural & Beach',
    rating: 5,
    text: 'The Toyota Prius was spotless and ideal for the two of us. Everwill Tour customized our itinerary around Sigiriya, Kandy, and Mirissa seamlessly.',
    verified: true,
  },
];

export const REVIEW_TOUR_OPTIONS = [
  'Honeymoon in Paradise',
  'Cultural Heritage Tour',
  'Wildlife & Safari Adventure',
  'Hill Country Escape',
  'Tropical Beach Holiday',
  'Family Sri Lanka Tour',
  'Private Chauffeur Service',
];
