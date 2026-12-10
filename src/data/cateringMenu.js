export const CATERING_CATEGORIES = [
  {
    id: 'welcome-drinks',
    label: 'Welcome Drinks',
    subtitle: 'Refreshing botanical elixirs & royal reception coolers',
    featuredImage:
      'https://images.unsplash.com/photo-1746785011420-504d56709419?auto=format&fit=crop&w=900&q=80',
    featuredAlt: 'Artisanal welcome drinks garnished with botanical herbs in crystal glassware',
    items: [
      {
        id: 'wd-1',
        name: 'Kesar Badam Thandai Elixir',
        description:
          'Slow-infused Kashmir saffron, blanched Mamra almonds, green cardamom, and rose petals served chilled in hand-hammered brass flutes.',
        isVeg: true,
        tag: 'Signature',
        image:
          'https://images.unsplash.com/photo-1746785011420-504d56709419?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'wd-2',
        name: 'Kokum & Gondhoraj Spritz',
        description:
          'Sun-dried Konkan kokum reduction balanced with fragrant Bengal lime zest, sparkling mineral water, and edible gold leaf.',
        isVeg: true,
        tag: 'Zero Proof',
        image:
          'https://images.unsplash.com/photo-1742974341582-3a83770ead5d?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'wd-3',
        name: 'Smoked Aam Panna Cooler',
        description:
          'Char-roasted raw green mango nectar with black salt, toasted cumin mist, and crushed garden mint leaves.',
        isVeg: true,
        tag: 'Seasonal',
      },
      {
        id: 'wd-4',
        name: 'Kashmiri Kahwa Champagne Coupe',
        description:
          'Delicate green tea and cinnamon infusion chilled over crushed ice with sparkling grape juice and slivered pistachios.',
        isVeg: true,
      },
    ],
  },
  {
    id: 'starters',
    label: 'Starters',
    subtitle: 'Hand-passed hors d’oeuvres & live sigri delicacies',
    featuredImage:
      'https://images.unsplash.com/photo-1773314863076-835e0bdbe3ea?auto=format&fit=crop&w=900&q=80',
    featuredAlt: 'Curated banquet appetizer spread arranged with fine-dining presentation',
    items: [
      {
        id: 'st-1',
        name: 'Truffle & Wild Mushroom Galouti',
        description:
          'Melt-in-mouth smoked porcini and lentil medallions served atop crisp saffron-infused ulte tawe ka paratha with mint emulsion.',
        isVeg: true,
        tag: 'Chef’s Choice',
        image:
          'https://images.unsplash.com/photo-1773314863076-835e0bdbe3ea?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'st-2',
        name: 'Charcoal-Grilled Malai Paneer Tikka',
        description:
          'Artisanal cottage cheese marinated in hung curd, white pepper, and mace, finished over glowing tamarind embers.',
        isVeg: true,
        image:
          'https://images.unsplash.com/photo-1605194000384-439c3ced8d15?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'st-3',
        name: 'Konkan Spiced Tiger Prawns',
        description:
          'Pan-seared jumbo prawns glazed with Tellicherry black pepper, roasted curry leaves, and cold-pressed coconut reduction.',
        isVeg: false,
        tag: 'Coastal Reserve',
      },
      {
        id: 'st-4',
        name: 'Awadhi Murgh Seekh Canapés',
        description:
          'Hand-minced chicken skewers infused with nutmeg, saffron, and charred shallots, paired with pomegranate raita foam.',
        isVeg: false,
      },
    ],
  },
  {
    id: 'main-course',
    label: 'Main Course',
    subtitle: 'Royal heritage curries, slow-cooked biryanis & heirloom breads',
    featuredImage:
      'https://images.unsplash.com/photo-1773419808002-bab9e1f840a0?auto=format&fit=crop&w=900&q=80',
    featuredAlt: 'Royal Indian main course spread featuring artisanal breads, aromatic rice, and slow-simmered curries',
    items: [
      {
        id: 'mc-1',
        name: '24-Hour Slow-Simmered Dal Kalinga',
        description:
          'Black urad lentils simmered overnight over charcoal embers with heirloom tomato puree, churned white butter, and kasuri methi.',
        isVeg: true,
        tag: 'House Heritage',
        image:
          'https://images.unsplash.com/photo-1773419808002-bab9e1f840a0?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'mc-2',
        name: 'Subz Zafrani Dum Biryani',
        description:
          'Aged Dehraduni basmati layered with heirloom vegetables, crispy birista, kewra water, and saffron threads sealed in earthen handis.',
        isVeg: true,
        image:
          'https://images.unsplash.com/photo-1789990653700-231660c2fb62?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'mc-3',
        name: 'Nalli Nihari & Truffle Sheermal',
        description:
          'Slow-braised lamb shanks in a velvety potli-spice jus, served alongside warm saffron-brushed flatbread.',
        isVeg: false,
        tag: 'Royal Feast',
      },
      {
        id: 'mc-4',
        name: 'Malabar Moilee & Artisanal Appam',
        description:
          'Delicate sea bass poached in ginger, curry leaf, and first-press coconut milk, accompanied by lacy fermented rice hoppers.',
        isVeg: false,
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    subtitle: 'Gold-leafed mithai ateliers & contemporary patisserie',
    featuredImage:
      'https://images.unsplash.com/photo-1577998474517-7eeeed4e448a?auto=format&fit=crop&w=900&q=80',
    featuredAlt: 'Decadent plated gourmet dessert crafted for luxury wedding banquets',
    items: [
      {
        id: 'ds-1',
        name: 'Saffron Chenna Poda Mille-Feuille',
        description:
          'An ode to Odisha’s iconic caramelized cottage-cheese confection, layered with pistachio praline and saffron rabri Chantilly.',
        isVeg: true,
        tag: 'Signature',
        image:
          'https://images.unsplash.com/photo-1577998474517-7eeeed4e448a?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'ds-2',
        name: 'Warm Rose & Cardamom Gulab Jamun Tart',
        description:
          'Khoya-stuffed rose dumplings resting in delicate almond sablé with 24-karat edible gold vark and Madagascar vanilla bean gelato.',
        isVeg: true,
        image:
          'https://images.unsplash.com/photo-1625649611137-df49dc542f6a?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'ds-3',
        name: 'Shahi Tukda Crème Brûlée',
        description:
          'Saffron-soaked brioche beneath a torched jaggery caramel crust, finished with candied figs and Iranian pistachios.',
        isVeg: true,
      },
      {
        id: 'ds-4',
        name: 'Single-Origin Dark Chocolate & Paan Entremet',
        description:
          '70% Idukki cacao mousse layered with roasted betel leaf ganache, fennel crumble, and silver leaf garnish.',
        isVeg: true,
        tag: 'Modern Classic',
      },
    ],
  },
  {
    id: 'beverages',
    label: 'Beverages',
    subtitle: 'Single-estate teas, specialty brews & bespoke cellar pairings',
    featuredImage:
      'https://images.unsplash.com/photo-1742974341582-3a83770ead5d?auto=format&fit=crop&w=900&q=80',
    featuredAlt: 'Bespoke handcrafted bar beverages prepared by master mixologists',
    items: [
      {
        id: 'bv-1',
        name: 'Darjeeling First Flush & Rosebud Service',
        description:
          'Hand-rolled Makaibari estate leaves brewed tableside in porcelain pots with sun-dried damask rosebuds.',
        isVeg: true,
        tag: 'Artisanal Tea',
        image:
          'https://images.unsplash.com/photo-1742974341582-3a83770ead5d?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'bv-2',
        name: 'Coorg Estate Chikmagalur Filter Kaapi',
        description:
          'Single-origin shade-grown Arabica decoction frothed with velvety A2 milk and served in traditional davara tumblers.',
        isVeg: true,
      },
      {
        id: 'bv-3',
        name: 'Smoked Cinnamon & Blood Orange Old Fashioned',
        description:
          'Bespoke zero-proof or aged spirit blend infused with Ceylon cinnamon smoke, burnt orange peel, and clove bitters.',
        isVeg: true,
        tag: 'Bar Curation',
        image:
          'https://images.unsplash.com/photo-1746785011420-504d56709419?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: 'bv-4',
        name: 'Cardamom & Saffron Masala Chai Atelier',
        description:
          'Assam CTC brewed slow with crushed green cardamom, fresh ginger root, and saffron strands in earthen kulhads.',
        isVeg: true,
      },
    ],
  },
]
