






export const IMAGE_LOADING_STRATEGIES = {

  HERO_PRIMARY: "critical" as const,


  NAVBAR_LOGO: "important" as const,
  HERO_SECONDARY: "important" as const,


  FEATURE_IMAGES: "lazy" as const,
  PRICING_IMAGES: "lazy" as const,
  FOOTER_IMAGES: "lazy" as const,


  BACKGROUND_PATTERNS: "decorative" as const,
  DECORATIVE_ELEMENTS: "decorative" as const
} as const;

export const IMAGE_TYPES = {
  LOGO: "logo" as const,
  ICON: "icon" as const,
  PHOTO: "photo" as const,
  BACKGROUND: "background" as const
} as const;




export const COMPONENT_IMAGE_CONFIG = {
  HeroBanner: {
    primaryImage: {
      loadingStrategy: IMAGE_LOADING_STRATEGIES.HERO_PRIMARY,
      imageType: IMAGE_TYPES.PHOTO
    },
    backgroundElements: {
      loadingStrategy: IMAGE_LOADING_STRATEGIES.BACKGROUND_PATTERNS,
      imageType: IMAGE_TYPES.BACKGROUND
    }
  },

  Navbar: {
    logo: {
      loadingStrategy: IMAGE_LOADING_STRATEGIES.NAVBAR_LOGO,
      imageType: IMAGE_TYPES.LOGO
    }
  },

  SecondHeroBanner: {
    mainImage: {
      loadingStrategy: IMAGE_LOADING_STRATEGIES.HERO_SECONDARY,
      imageType: IMAGE_TYPES.PHOTO
    },
    backgroundElements: {
      loadingStrategy: IMAGE_LOADING_STRATEGIES.DECORATIVE_ELEMENTS,
      imageType: IMAGE_TYPES.BACKGROUND
    }
  },

  Pricing: {
    productImages: {
      loadingStrategy: IMAGE_LOADING_STRATEGIES.PRICING_IMAGES,
      imageType: IMAGE_TYPES.PHOTO
    },
    icons: {
      loadingStrategy: IMAGE_LOADING_STRATEGIES.PRICING_IMAGES,
      imageType: IMAGE_TYPES.ICON
    }
  },

  Alerts: {
    alertImages: {
      loadingStrategy: IMAGE_LOADING_STRATEGIES.FEATURE_IMAGES,
      imageType: IMAGE_TYPES.PHOTO
    },
    backgroundElements: {
      loadingStrategy: IMAGE_LOADING_STRATEGIES.DECORATIVE_ELEMENTS,
      imageType: IMAGE_TYPES.BACKGROUND
    }
  },


  StaticPages: {
    heroImage: {
      loadingStrategy: IMAGE_LOADING_STRATEGIES.HERO_PRIMARY,
      imageType: IMAGE_TYPES.PHOTO
    },
    backgroundElements: {
      loadingStrategy: IMAGE_LOADING_STRATEGIES.DECORATIVE_ELEMENTS,
      imageType: IMAGE_TYPES.BACKGROUND
    }
  }
} as const;