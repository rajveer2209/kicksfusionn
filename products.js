/* ==============================================
   KICKSFUSION â€” Shared Product Data
   ============================================== */

const ALL_SIZES = ["UK 6","UK 7","UK 8","UK 9","UK 10","UK 11","UK 12"];

const PRODUCTS = {
  sports: {
    title: "SPORTS",
    banner: "sports_thumb.jpg",
    items: [
      { 
        id: 116, 
        name: "ADIDAS YEEZY BOOST 350 CARBON BELUGA", 
        brand: "Adidas", 
        price: "₹3,000", 
        oldPrice: "₹5,000", 
        image: "yeezy_beluga_1.jpg", 
        images: ["yeezy_beluga_1.jpg", "yeezy_beluga_2.jpg", "yeezy_beluga_3.jpg", "yeezy_beluga_4.jpg"], 

        material: "Multi-toned Carbon & Steeple Grey Primeknit textile upper, speckled rope laces, Solar Red side stripe, semi-translucent dark ribbed TPU midsole cage, full-length adidas BOOST foam cushioning, high-traction rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The adidas Yeezy Boost 350 V2 'Carbon Beluga' reimagines the iconic 2016 Beluga colorway with a darker, moodier palette. Crafted with a breathable, sock-like Primeknit upper woven in contrasting Steeple Grey and deep carbon zebra-style patterns, it is anchored by a bold Solar Red lateral stripe stamped with signature 'SPLY-350' branding. Speckled rope laces and a seamless heel construction keep the silhouette sleek, while a dark semi-translucent ribbed TPU midsole houses full-length adidas BOOST cushioning for responsive energy return and all-day comfort." 
      },
      { 
        id: 119, 
        name: "AIR JORDAN 4 BROWN", 
        brand: "Jordan", 
        price: "₹3,200", 
        oldPrice: "₹4,500", 
        image: "aj4_brown_1.jpg", 
        images: ["aj4_brown_1.jpg", "aj4_brown_2.jpg", "aj4_brown_3.jpg", "aj4_brown_4.jpg", "aj4_brown_5.jpg"], 

        material: "Buttery Violet Ore brown nubuck leather upper, matching grid mesh netting, structural TPU wings, quilted satin collar & tongue lining, metallic A Ma ManiÃ©re collar pin, Muslin cream midsole with visible Nike Air heel unit, Burgundy Crush herringbone rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The A Ma ManiÃ©re x Air Jordan 4 Retro SP 'Violet Ore' brings luxury storytelling and elevated craftsmanship to Tinker Hatfield's iconic silhouette. Dressed in a rich monochromatic Violet Ore brown-taupe nubuck upper with tonal grid netting and support wings, the shoe stands out with a metallic A Ma ManiÃ©re collar pin and black molded NIKE AIR heel tabs. Inside, plush quilted satin lining and co-branded insoles deliver a refined feel, while mismatched tongue patches, an aged Muslin midsole with visible Nike Air cushioning, and a deep Burgundy Crush rubber outsole complete this sought-after collaboration." 
      },
      { 
        id: 120, 
        name: "AIR JORDAN 4 YELLOW", 
        brand: "Jordan", 
        price: "₹3,200", 
        oldPrice: "₹4,500", 
        image: "aj4_yellow_1.jpg", 
        images: ["aj4_yellow_1.jpg", "aj4_yellow_2.jpg"], 

        material: "Vibrant Tour Yellow full-grain nubuck leather upper, black grid mesh netting windows, Dark Blue Grey molded TPU support wings, glossy black lace waffle eyelets, white polyurethane midsole with visible Nike Air heel unit, Dark Blue Grey & white herringbone rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Air Jordan 4 Retro 'Lightning' delivers one of Jordan Brand's loudest and most sought-after colorways, originally inspired by Michael Jordan's motorsports racing team. Crafted with a rich Tour Yellow nubuck upper contrasted by crisp black grid netting, Dark Blue Grey structural TPU wings, and black molded lace eyelets, this iconic silhouette pops from every angle. A woven Jumpman Flight tongue patch and Jumpman heel branding anchor the retro aesthetic, while a clean white midsole with visible Nike Air heel cushioning sits atop a durable herringbone rubber outsole with a Tour Yellow Jumpman underfoot." 
      },
      { 
        id: 126, 
        name: "ADIDAS YEEZY BOOST 350 MIX COLOURED", 
        brand: "Adidas", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "adidas_yeezy_mix_coloured_01.jpeg", 
        images: ["adidas_yeezy_mix_coloured_01.jpeg", "adidas_yeezy_mix_coloured_02.jpeg", "adidas_yeezy_mix_coloured_03.jpeg"], 
        material: "Multicolored Primeknit textile upper, black side stripe, matching lace system, translucent ribbed TPU cage, full-length adidas BOOST midsole, durable rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The adidas Yeezy Boost 350 V2 'Yecheil' combines a multicolored Primeknit upper with vivid red, green, yellow, and black woven accents. A tonal black side stripe and matching laces keep the knit pattern in focus, while the sock-like construction provides a flexible, snug fit. The translucent ribbed TPU cage wraps the full-length adidas BOOST midsole for responsive cushioning, and the durable rubber outsole delivers reliable traction." 
      },
      { 
        id: 127, 
        name: "ADIDAS YEEZY BOOST 350 REFLECTIVE", 
        brand: "Adidas", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "adidas_yeezy_reflective_01.jpeg", 
        images: ["adidas_yeezy_reflective_01.jpeg", "adidas_yeezy_reflective_02.jpeg", "adidas_yeezy_reflective_03.jpeg", "adidas_yeezy_reflective_04.jpeg", "adidas_yeezy_reflective_05.jpeg"], 
        material: "Black reflective Primeknit textile upper, black translucent side stripe, matching rope laces, ribbed TPU cage, full-length adidas BOOST midsole, durable rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The adidas Yeezy Boost 350 V2 'Black Reflective' combines the streamlined 350 silhouette with reflective yarn woven throughout the Primeknit upper. The black knit construction appears understated in normal light, but the reflective fibers illuminate when hit by flash or direct light. A translucent black side stripe, matching laces, and ribbed TPU cage keep the design monochromatic, while full-length adidas BOOST cushioning delivers soft, responsive comfort and the rubber outsole provides durable traction." 
      },
      { 
        id: 128, 
        name: "ADIDAS YEEZY BOOST 350 GREY", 
        brand: "Adidas", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "adidas_yeezy_grey_01.jpeg", 
        images: ["adidas_yeezy_grey_01.jpeg", "adidas_yeezy_grey_02.jpeg", "adidas_yeezy_grey_03.jpeg", "adidas_yeezy_grey_04.jpeg"], 
        material: "Grey Primeknit textile upper, translucent side stripe, matching rope laces, ribbed TPU cage, full-length adidas BOOST midsole, durable rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The adidas Yeezy Boost 350 V2 'Tail Light' brings a muted grey Primeknit upper together with a bold red-orange translucent side stripe. The sock-like knit construction offers a flexible, snug fit, while the matching laces and ribbed TPU cage create a streamlined silhouette. Full-length adidas BOOST cushioning provides soft, responsive comfort, and the durable rubber outsole adds reliable traction for everyday wear." 
      },
      { 
        id: 129, 
        name: "ADIDAS YEEZY BOOST 350 BLACK", 
        brand: "Adidas", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "adidas_yeezy_black_01.jpeg", 
        images: ["adidas_yeezy_black_01.jpeg", "adidas_yeezy_black_02.jpeg", "adidas_yeezy_black_03.jpeg", "adidas_yeezy_black_04.jpeg"], 
        material: "Black Primeknit textile upper, translucent black side stripe, matching rope laces, ribbed TPU cage, full-length adidas BOOST midsole, durable rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The adidas Yeezy Boost 350 V2 'Cinder' presents an all-black Primeknit upper with subtle tonal texture and a translucent side stripe. Its sock-like construction delivers a flexible, close fit, while matching rope laces and the ribbed TPU cage create a clean, streamlined profile. Full-length adidas BOOST cushioning gives responsive energy return and soft comfort, supported by a durable rubber outsole for everyday traction." 
      },
      { 
        id: 130, 
        name: "ADIDAS YEEZY BOOST 350 BRED", 
        brand: "Adidas", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "adidas_yeezy_bred_01.webp", 
        images: ["adidas_yeezy_bred_01.webp", "adidas_yeezy_bred_02.webp", "adidas_yeezy_bred_03.webp"], 
        material: "Black and red Primeknit textile upper, black translucent side stripe, matching rope laces, ribbed TPU cage, full-length adidas BOOST midsole, durable rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The adidas Yeezy Boost 350 V2 'Bred' pairs a black Primeknit upper with bold red accents and a translucent black side stripe. The sock-like knit construction creates a flexible, snug fit, while matching rope laces and the ribbed TPU cage keep the silhouette streamlined. Full-length adidas BOOST cushioning provides soft, responsive comfort, and the durable rubber outsole delivers reliable traction for everyday wear." 
      },
      { 
        id: 131, 
        name: "ADIDAS YEEZY BOOST 350 WHITE", 
        brand: "Adidas", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "adidas_yeezy_white_01.webp", 
        images: ["adidas_yeezy_white_01.webp", "adidas_yeezy_white_02.webp", "adidas_yeezy_white_03.webp", "adidas_yeezy_white_04.webp", "adidas_yeezy_white_05.webp"], 
        material: "Bone-white Primeknit textile upper, translucent side stripe, matching rope laces, ribbed TPU cage, full-length adidas BOOST midsole, durable rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The adidas Yeezy Boost 350 V2 'Bone' features a monochromatic bone-white Primeknit upper with subtle tonal texture and a translucent side stripe. Its flexible sock-like construction creates a close, comfortable fit, while matching rope laces and the ribbed TPU cage keep the silhouette clean and streamlined. Full-length adidas BOOST cushioning delivers soft, responsive comfort, and the durable rubber outsole provides reliable everyday traction." 
      },
      {
        id: 138,
        name: "AIR JORDAN 4 BLUE",
        brand: "Jordan",
        price: "₹3,000",
        oldPrice: "₹5,500",
        image: "air_jordan_4_blue_01.jpg",
        images: ["air_jordan_4_blue_01.jpg", "air_jordan_4_blue_02.jpg", "air_jordan_4_blue_03.jpg"],
        material: "Genuine plush University Blue suede upper with active nap, speckled Tech Grey cement-print TPU wing eyelets and heel tab, translucent quarter-panel mesh netting, woven Team Jordan tongue jock tag, PU foam midsole with visible Air-Sole heel unit, and herringbone rubber outsole",
        sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"],
        description: "The Air Jordan 4 Retro 'University Blue' wraps the classic Tinker Hatfield silhouette in genuine plush University Blue suede, accented by speckled Tech Grey wing eyelets, heel tab, and midsole details alongside visible Air-Sole heel cushioning."
      },
    ]
  },
  lows: {
    title: "LOWS",
    banner: "af1_1.jpg",
    items: [
      { 
        id: 101, 
        name: "NIKE SB DUNK Low Travis Scott", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "nike_sb_1.jpg", 
        images: ["nike_sb_1.jpg", "nike_sb_2.jpg", "nike_sb_4.jpg", "nike_sb_3.jpg", "nike_sb_5.jpg"], 

        material: "Suede base, bandana print canvas overlays, rope laces, Nike SB cushioning", 
        sizes: ALL_SIZES, 
        description: "The Travis Scott x Nike SB Dunk Low features a unique, eclectic design with wear-away bandana print overlays and tartan plaid panels. This collaboration represents Travis Scott's first official skate shoe with Nike SB, blending rugged textures with the iconic SB silhouette. Premium materials like nubuck and thick rope laces complete this limited-edition masterpiece." 
      },
      { 
        id: 102, 
        name: "Nike Dunk Low SB TRD QS Black Pigeon", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹4,500", 
        image: "pigeon_4.jpg", 
        images: ["pigeon_4.jpg", "pigeon_2.jpg", "pigeon_1.jpg", "pigeon_3.jpg"], 

        material: "Black nubuck and Stetson waterproof leather, Pigeon embroidery on lateral heel, Sienna orange accents", 
        sizes: ALL_SIZES, 
        description: "A landmark collaboration between Nike SB and Jeff Staple, the 'Black Pigeon' features a primarily black upper with the signature Pigeon embroidery on the lateral heel. Constructed from premium nubuck and waterproof leather, it pays homage to the legendary 2005 release that defined sneaker culture." 
      },
      { 
        id: 104, 
        name: "Nike Air Force 1 Low White", 
        brand: "Nike", 
        price: "₹2,500", 
        oldPrice: "₹5,000", 
        image: "af1_1.jpg", 
        images: ["af1_1.jpg", "af1_2.jpg", "af1_3.jpg", "af1_4.jpg", "af1_5.jpg"], 
        badge: "exclusive", 
        material: "Full-grain leather upper, Nike Air cushioning, pivoting rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The radiant, classic, and clean Nike Air Force 1 Low White is a timeless icon. Featuring a full-grain leather upper, perforated toe box for breathability, and the legendary Nike Air unit in the heel for all-day comfort. Itâ€™s the ultimate staple for any wardrobe, offering a crisp, premium look that effortlessly complements any style." 
      },
      { 
        id: 105, 
        name: "Nike SB Dunk Low Supreme Rammellzee", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹4,000", 
        image: "rammellzee_1.jpg", 
        images: ["rammellzee_1.jpg", "rammellzee_2.jpg", "rammellzee_3.jpg", "rammellzee_4.jpg"], 

        material: "Black suede mudguard and toe cap, graffiti-print canvas overlays, padded black nylon collar, gum rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike SB Dunk Low x Supreme x Rammellzee is a bold three-way collaboration paying tribute to the legendary New York graffiti artist Rammellzee. The upper features a striking collage-print canvas with vibrant, abstract artwork layered over a black suede base. Gold-tone lace dubrae and a classic gum rubber outsole complete this collectible silhouette, blending street art heritage with skate culture." 
      },
      { 
        id: 106, 
        name: "Nike SB Dunk Low Futura Laboratories Bleached Aqua", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,000", 
        image: "futura_1.jpg", 
        images: ["futura_1.jpg", "futura_2.jpg", "futura_3.jpg", "futura_4.jpg"], 

        material: "Canvas upper with abstract Futura print, woven nylon toe box and tongue, suede accents, mesh lining, Nike Zoom Air heel cushioning, translucent aqua rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike SB Dunk Low x Futura Laboratories 'Bleached Aqua' is a vibrant collaboration with legendary graffiti artist Futura. Dressed in a Bleached Aqua, Geode Teal, and White colorway, the upper features Futura's signature abstract brushstroke artwork on printed canvas overlays, paired with woven nylon on the toe box and tongue for breathability. Suede accents add premium texture, while the padded SB collar provides comfort. Dual FL and Nike SB branding adorns the tongue, with Futura's iconic signature on the insole and a reflective 3M heel panel. Built on a white midsole with contrast teal stitching and a translucent aqua rubber outsole, it comes with unique two-tone aqua laces and an extra set of violet oval laces." 
      },
      { 
        id: 107, 
        name: "Nike Dunk Low SB Why So Sad? x The Predatory Bird", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "whysosad_1.jpg", 
        images: ["whysosad_1.jpg", "whysosad_2.jpg", "whysosad_3.jpg", "whysosad_4.jpg", "whysosad_5.jpg"], 

        material: "Light blue leather base, navy suede overlays, wear-away Coastal Blue to Speed Yellow Swoosh, red suede heel tabs, Nike Zoom Air heel unit, translucent icy rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike SB Dunk Low 'Why So Sad?' is a meaningful collaboration with Scottish pro skateboarder John Rattray, designed to promote mental health awareness and suicide prevention. The upper features a light blue leather base paired with rich navy suede overlays, creating a striking two-tone blue colorway. Its standout feature is the wear-away Swoosh that transitions from Coastal Blue to Speed Yellow as it breaks in, symbolizing the journey through emotional struggles to brighter days. The 'Predatory Bird' mascot is embroidered on the lateral heel, while the red suede heel tabs sport a yellow question mark. A Nike Zoom Air heel unit provides impact protection, and the translucent icy rubber outsole completes this purpose-driven silhouette." 
      },
      { 
        id: 108, 
        name: "Nike Dunk Low What The Duck Home University of Oregon PE", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹6,000", 
        image: "wtduck_1.jpg", 
        images: ["wtduck_1.jpg", "wtduck_2.jpg", "wtduck_3.jpg", "wtduck_4.jpg", "wtduck_5.jpg"], 
        badge: "exclusive", 
        material: "Premium nubuck, leather and suede overlays, patent leather Swoosh, 3M reflective panels, elephant print heel tabs, metallic accents, microfiber lining, rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike Dunk Low 'What The Duck' Home is an ultra-exclusive Player Exclusive from the University of Oregon's Ducks of a Feather (DOAF) program. Celebrating 25 years of iconic Oregon Ducks football uniforms, this patchwork masterpiece blends elements from over eleven distinct uniform designs into one bold silhouette. The upper features a wild collage of premium nubuck, leather, suede, and patent leather in Black, Vivid Pink, Volt, and Apple Green. 3M reflective panels sit behind perforated toe sections, while metallic glossy Swooshes replicate the look of football helmets. DOAF branding appears on the heel tab and tongue, with an elephant print accent on the rear. Limited to approximately 5,000 pairs, this collector's grail represents the pinnacle of Oregon Ducks sneaker culture." 
      },
      { 
        id: 110, 
        name: "NIKE TRAVIS SCOTT BLACK", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,500", 
        image: "travis_blk_1.jpg", 
        images: ["travis_blk_1.jpg", "travis_blk_2.jpg", "travis_blk_3.jpg", "travis_blk_4.jpg"], 

        material: "Black nubuck and suede upper, contrast white stitching, reversed oversized Swoosh, encapsulated Air-sole cushioning, solid black rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Travis Scott x Air Jordan 1 Low OG SP 'Black Phantom' is a stealthy, monochromatic masterpiece that marks a departure from Travis Scott's typical earth-tone palette. Constructed from premium black nubuck and suede, the upper is outlined with crisp white contrast stitching that highlights every panel. The signature reversed oversized Swoosh sits on the lateral side, while the heel tabs feature mismatched embroidery â€” the Air Jordan Wings logo on the right and a custom bee motif inspired by Travis Scott's daughter Stormi on the left. 'Cactus Jack' and 'NIKE AIR' branding adorn the tongue, with co-branded insoles completing the package. Encapsulated Air-sole cushioning delivers comfort, and the solid black rubber outsole provides durable traction. Comes with three sets of laces â€” black, red, and two-toned white and black." 
      },
      { 
        id: 114, 
        name: "NIKE TRAVIS SCOTT REVERSE MOCHA", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,000", 
        image: "travis_revmocha_low_1.jpg", 
        images: ["travis_revmocha_low_1.jpg", "travis_revmocha_low_2.jpg", "travis_revmocha_low_3.jpg", "travis_revmocha_low_4.jpg", "travis_revmocha_low_5.jpg"], 

        material: "Ridgerock brown nubuck and suede base, Sail white tumbled leather overlays, oversized reversed cream leather Swoosh, encapsulated Nike Air heel cushioning, vintage Sail midsole, solid mocha brown rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Travis Scott x Air Jordan 1 Low OG SP 'Reverse Mocha' flips the iconic 2019 Mocha color blocking into one of the most sought-after low-top collaborations in sneaker culture. Crafted with a rich Ridgerock brown nubuck and suede base paired with crisp white tumbled leather overlays, it delivers a refined neutral palette accented by University Red details. Signature Cactus Jack touches include the oversized reversed cream Swoosh on the lateral side, red Cactus Jack branding along the medial quarter panel, and mismatched red embroidery on the heels featuring the Cactus Jack smiley face on the left and the classic Air Jordan Wings logo on the right. Finished with an aged Sail midsole, encapsulated Nike Air cushioning, and a durable mocha brown rubber outsole." 
      },
      { 
        id: 115, 
        name: "NIKE TRAVIS SCOTT FRAGMENT", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,000", 
        image: "travis_frag_low_1.jpg", 
        images: ["travis_frag_low_1.jpg", "travis_frag_low_2.jpg", "travis_frag_low_3.jpg", "travis_frag_low_4.jpg", "travis_frag_low_5.jpg"], 
        badge: "exclusive", 
        material: "Premium white tumbled leather base, smooth black forefoot leather overlays, Military Blue leather heel cup and collar lining, Sail tumbled leather oversized reverse Swoosh, vintage Sail midsole with tooling code, Military Blue rubber outsole, encapsulated Nike Air cushioning", 
        sizes: ALL_SIZES, 
        description: "The Travis Scott x Fragment Design x Air Jordan 1 Low OG SP unites Jordan Brand, Travis Scott's Cactus Jack, and Hiroshi Fujiwara's Fragment Design on an iconic low-top silhouette. Styled in classic Black Toe-inspired color blocking, the sneaker pairs a crisp white tumbled leather base with black forefoot overlays and striking Military Blue accents across the heel, collar lining, and rubber outsole. Signature details include the oversized Sail leather reverse Swoosh on the lateral side, a standard black Swoosh on the medial side, and printed midsole tooling code. The rear heels showcase vertical Cactus Jack stitching and a debossed smiley face on the left shoe alongside the Air Jordan Wings logo and Fragment's double lightning bolt motif on the right." 
      },
      { 
        id: 117, 
        name: "NIKE SB DUNK", 
        brand: "Nike", 
        price: "₹2,800", 
        oldPrice: "₹4,500", 
        image: "sb_orange_lobster_1.jpg", 
        images: ["sb_orange_lobster_1.jpg", "sb_orange_lobster_2.jpg", "sb_orange_lobster_3.jpg", "sb_orange_lobster_4.jpg", "sb_orange_lobster_5.jpg"], 

        material: "Soft Orange Frost nubuck base, speckled Electro Orange suede overlays, white-piped leather Swoosh, puffy white mesh SB tongue, orange-and-white checkered bib-inspired collar lining, Nike Zoom Air heel cushioning, black cupsole midsole, orange rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Concepts x Nike SB Dunk Low 'Orange Lobster' continues the iconic crustacean-inspired collaboration series between Boston sneaker boutique Concepts and Nike SB. Crafted with a buttery Orange Frost nubuck upper and speckled Electro Orange overlays mimicking the texture of a real lobster shell, it features a white-outlined tonal Swoosh, puffy white mesh SB tongue, and crisp white laces. Inside, the signature orange-and-white gingham picnic-bib lining nods to classic New England seafood shanties. Finished with embroidered white NIKE heel branding, responsive Nike Zoom Air heel cushioning, a contrasting black midsole, and a vibrant orange rubber outsole." 
      },
      { 
        id: 118, 
        name: "NIKE AMBUSH BLACK", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹4,500", 
        image: "ambush_blk_1.jpg", 
        images: ["ambush_blk_1.jpg", "ambush_blk_2.jpg", "ambush_blk_3.jpg", "ambush_blk_4.jpg", "ambush_blk_5.jpg"], 
        badge: "exclusive", 
        material: "Premium black tumbled full-grain leather upper, elongated Phantom rubberized tailpipe Swoosh, custom 3D metallic AF-1 lace dubrae, molded AMBUSH TPU heel stabilizer, encapsulated Nike Air cushioning, all-black pivoting rubber cupsole outsole", 
        sizes: ALL_SIZES, 
        description: "The AMBUSH x Nike Air Force 1 Low 'Black' brings Yoon Ahn's Tokyo motorcycle-inspired streetwear aesthetic to the timeless Air Force 1 silhouette. Crafted from supple black full-grain tumbled leather with padded collars for comfort, it stands out with an oversized Phantom off-white rubberized Swoosh extending past the heel like a bike tailpipe. Signature collaborative touches include sculpted 3D 'AF-1' metallic lace dubraes, dual AMBUSH and Nike tongue tags, co-branded AIR insoles, and a bold wraparound TPU heel counter with embossed AMBUSH lettering sitting atop an all-black Air-cushioned rubber cupsole." 
      },
      { 
        id: 119, 
        name: "AIR JORDAN 4 BROWN", 
        brand: "Jordan", 
        price: "₹3,200", 
        oldPrice: "₹4,500", 
        image: "aj4_brown_1.jpg", 
        images: ["aj4_brown_1.jpg", "aj4_brown_2.jpg", "aj4_brown_3.jpg", "aj4_brown_4.jpg", "aj4_brown_5.jpg"], 

        material: "Buttery Violet Ore brown nubuck leather upper, matching grid mesh netting, structural TPU wings, quilted satin collar & tongue lining, metallic A Ma ManiÃ©re collar pin, Muslin cream midsole with visible Nike Air heel unit, Burgundy Crush herringbone rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The A Ma ManiÃ©re x Air Jordan 4 Retro SP 'Violet Ore' brings luxury storytelling and elevated craftsmanship to Tinker Hatfield's iconic silhouette. Dressed in a rich monochromatic Violet Ore brown-taupe nubuck upper with tonal grid netting and support wings, the shoe stands out with a metallic A Ma ManiÃ©re collar pin and black molded NIKE AIR heel tabs. Inside, plush quilted satin lining and co-branded insoles deliver a refined feel, while mismatched tongue patches, an aged Muslin midsole with visible Nike Air cushioning, and a deep Burgundy Crush rubber outsole complete this sought-after collaboration." 
      },
      { 
        id: 120, 
        name: "AIR JORDAN 4 YELLOW", 
        brand: "Jordan", 
        price: "₹3,200", 
        oldPrice: "₹4,500", 
        image: "aj4_yellow_1.jpg", 
        images: ["aj4_yellow_1.jpg", "aj4_yellow_2.jpg"], 

        material: "Vibrant Tour Yellow full-grain nubuck leather upper, black grid mesh netting windows, Dark Blue Grey molded TPU support wings, glossy black lace waffle eyelets, white polyurethane midsole with visible Nike Air heel unit, Dark Blue Grey & white herringbone rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Air Jordan 4 Retro 'Lightning' delivers one of Jordan Brand's loudest and most sought-after colorways, originally inspired by Michael Jordan's motorsports racing team. Crafted with a rich Tour Yellow nubuck upper contrasted by crisp black grid netting, Dark Blue Grey structural TPU wings, and black molded lace eyelets, this iconic silhouette pops from every angle. A woven Jumpman Flight tongue patch and Jumpman heel branding anchor the retro aesthetic, while a clean white midsole with visible Nike Air heel cushioning sits atop a durable herringbone rubber outsole with a Tour Yellow Jumpman underfoot." 
      },
      { 
        id: 121, 
        name: "NIKE SUPREME BLACK", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,000", 
        image: "supreme_af1_blk_1.jpg", 
        images: ["supreme_af1_blk_1.jpg", "supreme_af1_blk_2.jpg", "supreme_af1_blk_3.jpg", "supreme_af1_blk_4.jpg"], 
        badge: "exclusive", 
        material: "Smooth triple-black full-grain leather upper, perforated toe box, embossed Supreme red Box Logo on lateral heel, custom black laces with white Supreme branding, metallic AF-1 lace dubrae, encapsulated Nike Air cushioning, all-black pivoting rubber cupsole outsole", 
        sizes: ALL_SIZES, 
        description: "The Supreme x Nike Air Force 1 Low 'Black' pairs the iconic streetwear staple with timeless monochrome craftsmanship. Built from smooth triple-black full-grain leather with tonal stitching, a matching black Swoosh, and breathable toe-box perforations, the sneaker lets Supreme's signature touches take center stage. Highlighted by the unmistakable red Supreme Box Logo stamped on the lateral heel, custom black-and-white Supreme logo laces, metallic lace dubrae, and co-branded insoles, it rests on a solid black rubber cupsole with encapsulated Nike Air cushioning for classic all-day comfort." 
      },
      { 
        id: 122, 
        name: "NIKE SB DUNK", 
        brand: "Nike", 
        price: "₹3,000", 
        oldPrice: "₹5,000", 
        image: "dunk_nba_chi_1.jpg", 
        images: ["dunk_nba_chi_1.jpg", "dunk_nba_chi_2.jpg", "dunk_nba_chi_3.jpg"], 

        material: "Smooth Sail leather base, tumbled Chile Red leather mudguard & eyestay overlays, smooth black leather Swoosh & heel overlays, diamond-etched metallic lace dubrae, woven NBA 75th Anniversary tongue label, lightweight white foam midsole, solid Chile Red rubber traction outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike Dunk Low EMB 'NBA 75th Anniversary â€” Chicago' celebrates the league's Diamond Anniversary with classic Chicago Bulls-inspired color blocking. Featuring a smooth Sail leather base accented by tumbled Chile Red forefoot overlays and crisp black leather Swooshes and heel panels, this special edition stands out with a custom NBA 75th Anniversary woven tongue tag and diamond-etched metallic lace dubraes. Finished with red embroidered NIKE heel branding, a breathable mesh lining, a clean white foam midsole, and a durable Chile Red rubber outsole." 
      },
      { 
        id: 123, 
        name: "NIKE SB DUNK", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹5,500", 
        image: "nike_sb_dunk_01.webp", 
        images: ["nike_sb_dunk_01.webp", "nike_sb_dunk_02.webp", "nike_sb_dunk_03.webp", "nike_sb_dunk_04.webp", "nike_sb_dunk_05.webp", "nike_sb_dunk_06.webp", "nike_sb_dunk_07.webp", "nike_sb_dunk_08.webp", "nike_sb_dunk_09.webp", "nike_sb_dunk_10.webp", "nike_sb_dunk_11.webp", "nike_sb_dunk_12.webp"], 
        badge: "exclusive", 
        material: "Premium leather and suede upper, padded mesh tongue, reinforced stitching, perforated toe box, Nike Zoom Air heel cushioning, durable rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike SB Dunk Low is a skateboarding-focused version of the classic Dunk Low, built for durability, comfort, and reliable board feel. It features a reinforced leather-and-suede upper, padded tongue and collar, a breathable perforated toe box, and a grippy rubber outsole. Nike Zoom Air cushioning in the heel provides responsive impact protection, while the cupsole construction delivers stable support for everyday wear and skate sessions." 
      },
      { 
        id: 124, 
        name: "NIKE DUNK SB TIGHTBOOTH", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹5,500", 
        image: "nike_dunk_sb_tightbooth_01.jpeg", 
        images: ["nike_dunk_sb_tightbooth_01.jpeg", "nike_dunk_sb_tightbooth_02.jpeg", "nike_dunk_sb_tightbooth_03.jpeg", "nike_dunk_sb_tightbooth_04.jpeg", "nike_dunk_sb_tightbooth_05.jpeg", "nike_dunk_sb_tightbooth_06.jpeg", "nike_dunk_sb_tightbooth_07.jpeg", "nike_dunk_sb_tightbooth_08.jpeg", "nike_dunk_sb_tightbooth_09.jpeg"], 
        badge: "exclusive", 
        material: "Premium white leather base, black leather overlays, textured mesh tongue, padded collar, perforated toe box, Zoom Air heel cushioning, durable rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike SB Dunk Low x Tightbooth brings Japanese skate brand Tightbooth's monochrome street style to the iconic Dunk silhouette. A crisp white leather base is contrasted by black leather overlays and a matching black Swoosh, while the padded mesh tongue carries signature Tightbooth branding. Orange accents appear on the heel label and sockliner, with embroidered Nike SB details completing the skate-focused look. Built with a perforated toe box, reinforced construction, Zoom Air cushioning in the heel, and a grippy rubber outsole for impact protection and board feel." 
      },
      { 
        id: 125, 
        name: "NIKE DUNK GREATFUL GREEN", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹5,500", 
        image: "nike_dunk_grateful_green_01.webp", 
        images: ["nike_dunk_grateful_green_01.webp", "nike_dunk_grateful_green_02.webp"], 
        material: "Premium suede and furry textured textile upper, smooth leather Swoosh overlays, mesh lining and padded collar, perforated toe box, cushioned foam midsole, durable rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Nike Dunk Low SB 'Grateful Dead' in the green colorway channels the iconic band's psychedelic artwork with a vivid green fuzzy textile upper and contrasting blue Swoosh. Layered suede and textile panels create a textured, patchwork look, while a perforated toe box keeps the shoe breathable. The padded collar and tongue provide comfort for everyday wear, and the classic cupsole setup delivers durable rubber traction with cushioned support." 
      },
      {
        id: 135,
        name: "NIKE AIRFORCE X TIFFANY",
        brand: "Nike",
        price: "₹3,000",
        oldPrice: "₹5,000",
        image: "nike_airforce_x_tiffany_01.jpg",
        images: ["nike_airforce_x_tiffany_01.jpg", "nike_airforce_x_tiffany_02.jpg", "nike_airforce_x_tiffany_03.jpg", "nike_airforce_x_tiffany_04.jpg", "nike_airforce_x_tiffany_05.jpg"],
        badge: "exclusive",
        material: "Premium black suede and smooth leather upper, Tiffany Blue leather Swoosh, perforated toe box, padded collar and tongue, co-branded silver-tone lace tag, encapsulated Nike Air cushioning, durable rubber outsole",
        sizes: ALL_SIZES,
        description: "The Tiffany & Co. x Nike Air Force 1 Low 1837 brings luxury jewellery styling to the iconic Air Force 1 silhouette. A rich black suede upper is accented by a vivid Tiffany Blue leather Swoosh, while co-branded details and the signature silver-tone 1837 lace tag give the pair its distinctive collaborative identity. The low-cut padded collar and perforated toe box keep the classic Air Force 1 profile comfortable and breathable, with encapsulated Nike Air cushioning and a durable rubber outsole supporting everyday wear."
      },
      {
        id: 137,
        name: "ADIDAS YEEZY SLIDES",
        brand: "Adidas",
        price: "₹1,500",
        oldPrice: "₹3,000",
        image: "yeezy_slide_01.jpg",
        images: [
          "yeezy_slide_01.jpg",
          "yeezy_slide_02.jpg",
          "yeezy_slide_03.jpg",
          "yeezy_slide_04.jpg",
          "yeezy_slide_05.jpg",
          "yeezy_slide_06.jpg"
        ],
        badge: "sale",
        material: "One-piece injected EVA foam construction (no stitching or glue), soft contoured footbed for immediate step-in comfort, ultra-lightweight waterproof closed-cell build, and strategic sawtooth grooved outsole for traction and shock absorption" ,
        sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"],
        description: "The Adidas Yeezy Slide in 'Bone' delivers minimalist comfort with a seamless one-piece injected EVA foam build. Designed with an ergonomic contoured footbed and a rugged sawtooth outsole for lightweight cushioning, durability, and everyday grip."
      },
      {
        id: 140,
        name: "NIKE AIRFORCE 1 FULL BLACK",
        brand: "Nike",
        price: "₹2,500",
        oldPrice: "₹5,500",
        image: "nike_airforce_1_full_black_01.jpg",
        images: [
          "nike_airforce_1_full_black_01.jpg",
          "nike_airforce_1_full_black_02.jpg",
          "nike_airforce_1_full_black_03.jpg"
        ],
        badge: "sale",
        material: "Smooth corrected-grain black leather upper with durably stitched overlays, perforated toe box, breathable nylon mesh tongue, metallic black AF-1 '82 lace dubrae, encapsulated full-length Nike Air-Sole cushioning, and non-marking rubber cupsole with pivot circles",
        sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"],
        description: "The Nike Air Force 1 '07 Triple Black delivers an all-black heritage hoops silhouette built with durable stitched leather overlays, classic perforated toe box, encapsulated Nike Air cushioning, and a rugged rubber cupsole."
      },
    ]
  },
  highs: {
    title: "HIGHS",
    banner: "highs_thumb.jpg",
    items: [
      { 
        id: 103, 
        name: "CONVERSE CHUCK 70 LTD ADDITION", 
        brand: "Converse", 
        price: "₹2,800", 
        oldPrice: "₹5,000", 
        image: "converse_ltd_1.jpg", 
        images: ["converse_ltd_1.jpg", "converse_ltd_2.jpg", "converse_ltd_3.jpg", "converse_ltd_4.jpg", "converse_ltd_5.jpg"], 
        badge: "exclusive", 
        material: "Premium heavy-grade wave canvas upper, gradient blue tones, OrthoLite cushioning for comfort, heritage license plate", 
        sizes: ALL_SIZES, 
        description: "This limited edition Converse Chuck 70 elevates the iconic silhouette with premium materials and unique detailing. Featuring a multi-toned wave canvas upper in gradient blue hues, it maintains the classic Chuck 70 DNA with upgraded hardware and specialized styling for a high-fashion look." 
      },
      { 
        id: 109, 
        name: "CONVERSE CHUCK 70 GRAPHIC", 
        brand: "Converse", 
        price: "₹3,500", 
        oldPrice: "₹5,500", 
        image: "converse_gfx_1.jpg", 
        images: ["converse_gfx_1.jpg", "converse_gfx_2.jpg", "converse_gfx_3.jpg", "converse_gfx_4.jpg"], 
        badge: "exclusive", 
        material: "100% printed canvas upper, signature rubber toe cap, vulcanized rubber outsole with diamond-pattern tread, OrthoLite cushioned insole, metal eyelets, cotton laces", 
        sizes: ALL_SIZES, 
        description: "The Converse Chuck 70 Graphic takes the timeless high-top silhouette and transforms it into a wearable work of art. Featuring an eye-catching, bold monster graphic print that wraps around the entire canvas upper, each shoe displays a different angle of the character â€” fierce glowing eyes on the lateral side and a wide-open roaring mouth on the medial. The classic All Star ankle patch is cleverly integrated into the artwork. Built on the premium Chuck 70 platform with OrthoLite cushioning for all-day comfort, a sturdy rubber toe cap for protection, and the iconic diamond-tread vulcanized outsole for reliable grip. This statement sneaker perfectly blends Converse heritage with street-art inspired creativity." 
      },
      { 
        id: 111, 
        name: "NIKE TRAVIS SCOTT FRAGMENT HIGH", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹5,500", 
        image: "travis_frag_high_1.jpg", 
        images: ["travis_frag_high_1.jpg", "travis_frag_high_2.jpg", "travis_frag_high_3.jpg", "travis_frag_high_4.jpg"], 

        material: "Premium tumbled leather upper, double-layer collar with hidden stash pocket, vintage Sail midsole, rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Travis Scott x Fragment x Air Jordan 1 High OG SP is a legendary three-way collaboration that brings together Jordan Brand, Travis Scott, and Hiroshi Fujiwara's Fragment Design. The upper features premium tumbled leather in a clean white base, accented with bold 'Military Blue' on the heel and collar, and black overlays at the toe. The standout feature is Travis Scott's signature oversized reversed Swoosh on the lateral side. Co-branded details abound, with the Cactus Jack face logo and Fragment's lightning bolt motif debossed on the heels. Built on a vintage-style 'Sail' midsole with a blue rubber outsole, this high-top grail also features a hidden stash pocket in the collar. Includes multiple laces for styling." 
      },
      { 
        id: 112, 
        name: "NIKE TRAVIS SCOTT REVERSE MOCHA HIGH", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹6,000", 
        image: "travis_revmocha_high_1.jpg", 
        images: ["travis_revmocha_high_1.jpg", "travis_revmocha_high_2.jpg", "travis_revmocha_high_3.jpg", "travis_revmocha_high_4.jpg"], 

        material: "White tumbled leather base, premium mocha brown suede overlays, oversized reversed black Swoosh, vintage Sail midsole, brown rubber outsole", 
        sizes: ALL_SIZES, 
        description: "The Travis Scott x Air Jordan 1 High 'Reverse Mocha' reimagines one of the most iconic collaborations in sneaker history by inverting the beloved 2019 colorway. This highly anticipated high-top silhouette features a crisp white tumbled leather base contrasted beautifully with premium, velvety mocha brown suede overlays on the toe box, heel, and ankle panels. Travis Scott's signature oversized, backwards black Swoosh commands attention on the lateral side. 'Cactus Jack' branding adorns the tongue tag and heel, accented with subtle red stitching. Set atop an aged, vintage-style Sail midsole and a matching brown rubber outsole, this unreleased grail delivers a perfect blend of streetwear hype and premium craftsmanship." 
      },
      { 
        id: 113, 
        name: "NIKE TRAVIS SCOTT X JUMPMAN", 
        brand: "Nike", 
        price: "₹3,500", 
        oldPrice: "₹5,500", 
        image: "travis_jumpman_5.jpg", 
        images: ["travis_jumpman_5.jpg", "travis_jumpman_1.jpg", "travis_jumpman_2.jpg", "travis_jumpman_3.jpg", "travis_jumpman_4.jpg"], 

        material: "Dark Mocha canvas base, premium Sail tumbled leather overlays, adjustable forefoot hook-and-loop leather strap, oversized reversed cream Swoosh, white foam midsole, wrap-around gum rubber outsole with 'JACK' tread", 
        sizes: ALL_SIZES, 
        description: "The Travis Scott x Jordan Jumpman Jack TR 'Sail' marks Travis Scott's first official standalone signature sneaker with Jordan Brand. Blending classic cross-trainer aesthetics with contemporary streetwear styling, the upper combines a durable Dark Mocha canvas base with crisp off-white Sail tumbled leather overlays and an adjustable midfoot lockdown strap featuring embossed TS branding. Signature details include the oversized reversed cream Swoosh on the lateral side, a vibrant University Red Jumpman embroidered on the tongue, and Cactus Jack's iconic smiley-face logo stitched onto the heels. Built on a supportive white foam midsole with a rugged gum rubber outsole that wraps up the sidewalls and showcases bold 'JACK' lettering underfoot." 
      },
      { 
        id: 132, 
        name: "CONVERSE CHUCK 70", 
        brand: "Converse", 
        price: "₹2,800",
        oldPrice: "₹5,500",
        image: "converse_chuck_70_01.jpg", 
        images: ["converse_chuck_70_01.jpg", "converse_chuck_70_02.jpg", "converse_chuck_70_03.jpg", "converse_chuck_70_04.jpg", "converse_chuck_70_05.jpg", "converse_chuck_70_06.jpg"], 
        badge: "exclusive", 
        material: "Black premium canvas upper, cream cotton laces, reinforced rubber toe cap, cushioned insole, vulcanized rubber outsole with diamond-pattern tread", 
        sizes: ALL_SIZES, 
        description: "The Converse Chuck 70 updates the classic Chuck Taylor All Star with premium canvas, vintage-inspired detailing, and upgraded everyday comfort. This black high-top version features reinforced stitching, an iconic ankle patch, cream cotton laces, and a sturdy rubber toe cap. A cushioned footbed and the heritage vulcanized rubber outsole provide supportive comfort and dependable grip, while the off-white midsole and raised sidewall details give the silhouette its signature retro finish." 
      },
      { 
        id: 133, 
        name: "CONVERSE CHUCK TAYLOR WHITE", 
        brand: "Converse", 
        price: "₹1,500",
        oldPrice: "₹3,000",
        image: "converse_chuck_taylor_white_01.jpg", 
        images: ["converse_chuck_taylor_white_01.jpg", "converse_chuck_taylor_white_02.jpg", "converse_chuck_taylor_white_03.jpg", "converse_chuck_taylor_white_04.jpg", "converse_chuck_taylor_white_05.jpg"], 
        material: "White canvas upper, white cotton laces, rubber toe cap, cushioned insole, vulcanized rubber outsole with diamond-pattern tread", 
        sizes: ALL_SIZES, 
        description: "The Converse Chuck Taylor All Star White is a timeless high-top sneaker built around the iconic lace-up silhouette. Its crisp canvas upper, white cotton laces, and classic ankle patch create a clean everyday look, while the reinforced rubber toe cap and vulcanized rubber outsole deliver durable protection and dependable grip. A cushioned footbed adds everyday comfort, and the heritage sidewall details preserve the unmistakable Converse design." 
      },
      {
        id: 134,
        name: "CONVERSE CHUCK TAYLOR BLACK",
        brand: "Converse",
        price: "₹1,500",
        oldPrice: "₹3,000",
        image: "converse_chuck_taylor_black_01.jpg",
        images: ["converse_chuck_taylor_black_01.jpg", "converse_chuck_taylor_black_02.jpg", "converse_chuck_taylor_black_03.jpg", "converse_chuck_taylor_black_04.jpg", "converse_chuck_taylor_black_05.jpg", "converse_chuck_taylor_black_06.jpg"],
        material: "Black canvas upper, black cotton laces, reinforced rubber toe cap, cushioned insole, vulcanized rubber outsole with diamond-pattern tread",
        sizes: ALL_SIZES,
        description: "The Converse Chuck Taylor All Star Black is an iconic high-top sneaker with a timeless lace-up design. The durable black canvas upper is paired with classic black laces and the signature ankle patch, while the reinforced rubber toe cap protects the front of the shoe. A cushioned footbed adds everyday comfort, and the vulcanized rubber outsole with diamond-pattern tread delivers dependable grip. Heritage sidewall details and the classic silhouette make this versatile black pair easy to style with any outfit."
      },
      {
        id: 136,
        name: "AIR JORDAN 1 HIGH SPIDER-VERSE",
        brand: "Jordan",
        price: "₹3,000",
        oldPrice: "₹5,500",
        image: "air_jordan_1_high_spider_verse_01.jpg",
        images: ["air_jordan_1_high_spider_verse_01.jpg", "air_jordan_1_high_spider_verse_02.jpg", "air_jordan_1_high_spider_verse_03.jpg", "air_jordan_1_high_spider_verse_04.jpg", "air_jordan_1_high_spider_verse_05.jpg"],
        badge: "exclusive",
        material: "Premium leather and synthetic upper, textured red and black overlays, breathable textile mesh tongue, padded collar and sockliner, Nike Air cushioning, durable rubber outsole",
        sizes: ALL_SIZES,
        description: "The Air Jordan 1 Retro High OG 'Spider-Verse'—also known as the 'Next Chapter'—draws inspiration from Miles Morales and the animated Spider-Man universe. The high-top silhouette combines a white leather base with bold University Red overlays, black accents, and graphic Spider-Man-inspired details on the collar and heel. A breathable mesh tongue, padded collar, and classic Wings logo preserve the iconic Air Jordan 1 design, while the cushioned midsole and durable rubber outsole provide everyday comfort and traction."
      },
      {
        id: 138,
        name: "AIR JORDAN 4 BLUE",
        brand: "Jordan",
        price: "₹3,000",
        oldPrice: "₹5,500",
        image: "air_jordan_4_blue_01.jpg",
        images: ["air_jordan_4_blue_01.jpg", "air_jordan_4_blue_02.jpg", "air_jordan_4_blue_03.jpg"],
        material: "Genuine plush University Blue suede upper with active nap, speckled Tech Grey cement-print TPU wing eyelets and heel tab, translucent quarter-panel mesh netting, woven Team Jordan tongue jock tag, PU foam midsole with visible Air-Sole heel unit, and herringbone rubber outsole",
        sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"],
        description: "The Air Jordan 4 Retro 'University Blue' wraps the classic Tinker Hatfield silhouette in genuine plush University Blue suede, accented by speckled Tech Grey wing eyelets, heel tab, and midsole details alongside visible Air-Sole heel cushioning."
      },
      {
        id: 139,
        name: "AIR JORDAN 1 HIGH CUSTOM",
        brand: "Jordan",
        price: "₹3,200",
        oldPrice: "₹5,500",
        image: "air_jordan_1_high_custom_01.jpg",
        images: ["air_jordan_1_high_custom_01.jpg", "air_jordan_1_high_custom_02.jpg"],
        material: "Smooth white and black leather underlays with tumbled black leather Swoosh, bespoke dyed Aurora Green & blue tie-dye leather overlays, nylon tongue with Nike Air tag, encapsulated Air-Sole heel cushioning, and durable black rubber outsole",
        sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"],
        description: "The Air Jordan 1 High Custom features a distinctive tie-dye leather treatment across the overlays paired with crisp white mid-panels, a black leather toe box, classic Wings collar branding, and encapsulated Nike Air cushioning."
      },
    ]
  },
  sale: {
    title: "SALE",
    banner: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1400&q=80",
    items: []
  }
};

// Load custom products added via Admin Dashboard (localStorage)
(function loadCustomProducts() {
  try {
    const custom = JSON.parse(localStorage.getItem("kf_custom_products") || "[]");
    if (!Array.isArray(custom)) return;
    for (const p of custom) {
      const cats = Array.isArray(p.categories) && p.categories.length ? p.categories : ["lows"];
      for (const catKey of cats) {
        if (PRODUCTS[catKey] && !PRODUCTS[catKey].items.some(item => item.id === p.id)) {
          PRODUCTS[catKey].items.push(p);
        }
      }
    }
  } catch (e) {}
})();

// Sale — include every product priced below ₹3,000 or tagged as sale.
(function populateSale() {
  const seen = new Set(PRODUCTS.sale.items.map(p => p.id));
  for (const [key, cat] of Object.entries(PRODUCTS)) {
    if (key === "sale") continue;
    for (const p of cat.items) {
      const price = parseInt(String(p.price || "0").replace(/[^\d]/g, ""), 10);
      if ((price < 3000 || p.badge === "sale") && !seen.has(p.id)) {
        if (!p.badge) p.badge = "sale";
        seen.add(p.id);
        PRODUCTS.sale.items.push(p);
      }
    }
  }
})();

// Helper: find product by ID
function findProductById(id) {
  const numId = parseInt(id);
  for (const cat of Object.values(PRODUCTS)) {
    const found = cat.items.find(p => p.id === numId);
    if (found) return found;
  }
  return null;
}

// Helper: find category key for a product
function findCategoryForProduct(id) {
  for (const [key, cat] of Object.entries(PRODUCTS)) {
    if (key === "sale") continue;
    if (cat.items.some(p => p.id === id)) return key;
  }
  return null;
}

// Sample reviews data
const REVIEWS = [
  { name: "Rahul S.", rating: 5, text: "Superb quality! Can't tell the difference from originals. Fast delivery too.", date: "2 days ago" },
  { name: "Priya M.", rating: 5, text: "Amazing pair, exactly as shown. The packaging was also great ðŸ‘Œ", date: "5 days ago" },
  { name: "Arjun K.", rating: 4, text: "Really good quality for the price. Comfortable and looks premium.", date: "1 week ago" },
  { name: "Sneha R.", rating: 5, text: "This is my 3rd order from KicksFusion. Never disappointed! ðŸ”¥", date: "1 week ago" },
  { name: "Vikram P.", rating: 4, text: "Great build quality and the stitching is perfect. Worth every rupee.", date: "2 weeks ago" },
  { name: "Ananya D.", rating: 5, text: "My boyfriend loved the gift! He thought they were real ones ðŸ˜‚", date: "2 weeks ago" },
  { name: "Karan J.", rating: 5, text: "The cushioning is surprisingly good. Wore them all day and no pain. Must buy!", date: "3 days ago" },
  { name: "Meera K.", rating: 5, text: "Fastest delivery I've ever seen. The sneakers look even better in person.", date: "4 days ago" },
  { name: "Siddharth V.", rating: 4, text: "The details on the logo are perfect. Packaging was a bit crushed, but the shoes were safe.", date: "6 days ago" },
  { name: "Ishaan T.", rating: 5, text: "The Pigeon Dunk is insane! So glad I found this store. Highly recommended.", date: "1 week ago" },
  { name: "Riya G.", rating: 5, text: "Perfect fit! I was worried about the sizing but UK 8 fits perfectly. Quality is top-notch.", date: "2 weeks ago" },
  { name: "Aman B.", rating: 4, text: "Worth the price. You won't find this quality at such low prices elsewhere.", date: "3 weeks ago" },
];

// ==============================================
// GLOBAL WISHLIST LOGIC
// ==============================================
function getWishlist() {
  try { return JSON.parse(localStorage.getItem("kf_wishlist")) || []; }
  catch { return []; }
}

function saveWishlist(list) {
  localStorage.setItem("kf_wishlist", JSON.stringify(list));
  updateWishlistCount();
}

window.toggleLike = function(id, btn) {
  let list = getWishlist();
  if (list.includes(id)) {
    list = list.filter(i => i !== id);
    if(btn) btn.classList.remove("liked");
  } else {
    list.push(id);
    if(btn) btn.classList.add("liked");
  }
  saveWishlist(list);
  
  if (window.renderWishlist) {
    window.renderWishlist();
  }
};

function updateWishlistCount() {
  const el = document.getElementById("wishlist-count");
  if (el) el.textContent = getWishlist().length;
}

document.addEventListener("DOMContentLoaded", updateWishlistCount);
