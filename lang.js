/* Brand Design Studio language toggle: English | Dutch on the same page.
   Dutch is a language choice, not a separate page. Choice is kept in
   localStorage and reflected as ?lang=nl so links can share it. */
(function () {
  var NL = {
    "bol.com listing image design that helps your product": "bol.com-listingafbeeldingen die uw product helpen",
    "sell": "verkopen",
    "Images not getting clicks?": "Krijgen uw afbeeldingen geen klikken?",
    "Shoppers not convinced?": "Zijn shoppers niet overtuigd?",
    "Main images, infographics and lifestyle images in one clean style, with Dutch text for bol.com shoppers.": "Hoofdafbeeldingen, infographics en sfeerbeelden in één strakke stijl, met Nederlandse tekst voor bol.com-shoppers.",
    "See packages": "Bekijk pakketten",
    "Listing image design portfolio": "Portfolio listingdesign",
    "12 sets from our portfolio. Open a set, then tap an image to enlarge.": "12 sets uit ons portfolio. Open een set en tik op een afbeelding om te vergroten.",
    "Headphones listing set, 8 images": "Listingset koptelefoon, 8 afbeeldingen",
    "Main Image": "Hoofdafbeelding",
    "Hero image · white background": "Hero-beeld · witte achtergrond",
    "Battery Life Infographic": "Infographic batterijduur",
    "Infographic · 100-hour playback": "Infographic · 100 uur afspelen",
    "ANC Infographic": "ANC-infographic",
    "Infographic · noise cancelling": "Infographic · ruisonderdrukking",
    "Sound Quality Infographic": "Infographic geluidskwaliteit",
    "Infographic · studio-grade sound": "Infographic · studiokwaliteit",
    "Lifestyle Image": "Sfeerbeeld",
    "Lifestyle · in use": "Lifestyle · in gebruik",
    "Immersion Lifestyle": "Meeslepend sfeerbeeld",
    "Lifestyle · 360° audio": "Lifestyle · 360°-geluid",
    "Use-Case Collage": "Collage gebruikssituaties",
    "Collage · everyday scenes": "Collage · dagelijkse momenten",
    "Comfort Lifestyle": "Comfort in beeld",
    "Lifestyle · comfort fit": "Lifestyle · comfortabele pasvorm",
    "Magnetic power bank listing set, 8 images": "Listingset magnetische powerbank, 8 afbeeldingen",
    "Feature Infographic": "Infographic kenmerken",
    "Infographic · wireless charging": "Infographic · draadloos laden",
    "Magnetic Snap": "Magnetische klik",
    "Demonstration · instant power": "Demonstratie · direct stroom",
    "Smart Core Infographic": "Infographic slimme kern",
    "Infographic · charging protection": "Infographic · laadbeveiliging",
    "Outdoor Lifestyle": "Buiten in gebruik",
    "Lifestyle · 10,000 mAh": "Lifestyle · 10.000 mAh",
    "Portable Design": "Draagbaar ontwerp",
    "Infographic · size & weight": "Infographic · formaat & gewicht",
    "Gaming Lifestyle": "Gamen onderweg",
    "Lifestyle · cable-free gaming": "Lifestyle · gamen zonder kabel",
    "Multi-Device Charging": "Meerdere apparaten laden",
    "Lifestyle · charge everyone": "Lifestyle · voor iedereen stroom",
    "Sunscreen face stick listing set, 8 images": "Listingset zonnebrandstick, 8 afbeeldingen",
    "Benefit Infographic": "Infographic voordelen",
    "Infographic · invisible protection": "Infographic · onzichtbare bescherming",
    "Lifestyle · beach ready": "Lifestyle · klaar voor het strand",
    "How to Use": "Gebruiksaanwijzing",
    "Steps · twist, glide, reapply": "Stappen · draaien, aanbrengen, herhalen",
    "Infographic · instant protection": "Infographic · directe bescherming",
    "Before & After": "Voor en na",
    "Comparison · visible transformation": "Vergelijking · zichtbaar verschil",
    "Everyday Carry": "Altijd bij de hand",
    "Lifestyle · in your handbag": "Lifestyle · in uw handtas",
    "Formula Infographic": "Infographic formule",
    "Infographic · clean & gentle": "Infographic · puur en mild",
    "Sunscreen cream listing set, 7 images": "Listingset zonnebrandcrème, 7 afbeeldingen",
    "Infographic · maximum protection": "Infographic · maximale bescherming",
    "Ingredient Infographic": "Infographic ingrediënten",
    "Infographic · maximum UV defense": "Infographic · maximale UV-bescherming",
    "No White Cast": "Geen witte waas",
    "Infographic · invisible on skin": "Infographic · onzichtbaar op de huid",
    "Comparison · daily sun defense": "Vergelijking · dagelijkse zonbescherming",
    "Lifestyle · flawless sun defense": "Lifestyle · zorgeloze zonbescherming",
    "Sun Barrier Lifestyle": "Zonneschild in beeld",
    "Lifestyle · protective barrier": "Lifestyle · beschermende laag",
    "Wireless earbuds listing set, 8 images": "Listingset draadloze oordopjes, 8 afbeeldingen",
    "Infographic · pure audio": "Infographic · puur geluid",
    "LED Display": "Led-display",
    "Infographic · digital power": "Infographic · digitale weergave",
    "Battery Life": "Batterijduur",
    "Infographic · 60-hour playtime": "Infographic · 60 uur speeltijd",
    "Instant Pairing": "Direct koppelen",
    "Demonstration · smartphone pairing": "Demonstratie · koppelen met smartphone",
    "Smart Touch": "Slimme aanraakbediening",
    "Lifestyle · fingertip control": "Lifestyle · bediening met een tik",
    "Lifestyle · immersive sound": "Lifestyle · meeslepend geluid",
    "Use Cases": "Gebruikssituaties",
    "Collage · indoor & outdoor": "Collage · binnen en buiten",
    "Magnetic phone case listing set, 8 images": "Listingset magnetisch telefoonhoesje, 8 afbeeldingen",
    "Drop Protection": "Valbescherming",
    "Infographic · anti-drop": "Infographic · schokbestendig",
    "Magnetic Charging": "Magnetisch laden",
    "Demonstration · snap and charge": "Demonstratie · klikken en laden",
    "Raised Edge Protection": "Bescherming door verhoogde rand",
    "Infographic · camera & screen": "Infographic · camera en scherm",
    "Layer Protection": "Gelaagde bescherming",
    "Infographic · 3-layer build": "Infographic · opbouw in 3 lagen",
    "Soft Touch Material": "Zacht aanvoelend materiaal",
    "In hand · premium soft feel": "In de hand · luxe, zacht gevoel",
    "Lifestyle · super grip": "Lifestyle · extra grip",
    "Compact Design": "Compact ontwerp",
    "Lifestyle · pocket friendly": "Lifestyle · past in uw broekzak",
    "Magnesium supplement listing set, 8 images": "Listingset magnesiumsupplement, 8 afbeeldingen",
    "Infographic · daily body support": "Infographic · dagelijkse ondersteuning",
    "Daily Dose": "Dagelijkse dosering",
    "Infographic · single pill": "Infographic · één tablet",
    "Vitamin D3 & K2": "Vitamine D3 & K2",
    "Infographic · split layout": "Infographic · gedeelde indeling",
    "Bone Support": "Ondersteuning van de botten",
    "Infographic · stronger bones": "Infographic · sterkere botten",
    "Muscle Relaxation": "Spierontspanning",
    "Lifestyle · active life": "Lifestyle · actief leven",
    "Sleep Support": "Ondersteuning bij slaap",
    "Lifestyle · sleep better": "Lifestyle · beter slapen",
    "Active Lifestyle": "Actieve leefstijl",
    "Lifestyle · yoga": "Lifestyle · yoga",
    "Iced coffee concentrate listing set, 8 images": "Listingset ijskoffieconcentraat, 8 afbeeldingen",
    "Infographic · crafted coffee": "Infographic · ambachtelijke koffie",
    "Product Benefits": "Productvoordelen",
    "Infographic · hot & cold": "Infographic · warm en koud",
    "Pour & Enjoy": "Schenken en genieten",
    "Lifestyle · luxury in every cup": "Lifestyle · luxe in elk kopje",
    "Coffee Origin": "Herkomst van de koffie",
    "Lifestyle · coffee farm": "Lifestyle · koffieplantage",
    "Energy Lifestyle": "Energie in beeld",
    "Lifestyle · performance": "Lifestyle · prestaties",
    "Workday Focus": "Focus op het werk",
    "Lifestyle · daily focus": "Lifestyle · dagelijkse focus",
    "Lifestyle · refresh your day": "Lifestyle · verfris uw dag",
    "Pet care spray listing set, 8 images": "Listingset verzorgingsspray voor huisdieren, 8 afbeeldingen",
    "Infographic · soothes itchy skin": "Infographic · verzacht jeukende huid",
    "Key Benefits": "Belangrijkste voordelen",
    "Infographic · fast, safe, pure": "Infographic · snel, veilig, puur",
    "Vet Approved Care": "Door dierenarts goedgekeurd",
    "Infographic · free-from care": "Infographic · vrij van schadelijke stoffen",
    "How To Apply": "Zo brengt u het aan",
    "Steps · spray and massage": "Stappen · sprayen en masseren",
    "Safe For All Pets": "Veilig voor alle huisdieren",
    "Lifestyle · vet trusted": "Lifestyle · vertrouwd door dierenartsen",
    "Plant-Based Protection": "Plantaardige bescherming",
    "Lifestyle · zero harsh chemicals": "Lifestyle · geen agressieve chemicaliën",
    "Lifestyle · happy best friend": "Lifestyle · blij maatje",
    "Instant coffee listing set, 8 images": "Listingset oploskoffie, 8 afbeeldingen",
    "Infographic · signature dark roast": "Infographic · kenmerkende dark roast",
    "Infographic · bold flavour in seconds": "Infographic · volle smaak in seconden",
    "Instant Preparation": "Direct klaar",
    "Infographic · energize, portable, versatile": "Infographic · energiek, draagbaar, veelzijdig",
    "Lifestyle · farm fresh beans": "Lifestyle · verse bonen van de plantage",
    "Lifestyle · morning run": "Lifestyle · ochtendloop",
    "Focus Lifestyle": "Focus in beeld",
    "Lifestyle · stay focused": "Lifestyle · geconcentreerd blijven",
    "Lifestyle · shared moments": "Lifestyle · gedeelde momenten",
    "Magnesium glycinate listing set, 8 images": "Listingset magnesiumglycinaat, 8 afbeeldingen",
    "Infographic · heart, brain & muscles": "Infographic · hart, hersenen en spieren",
    "Clean Formula": "Schone formule",
    "Infographic · zero artificial fillers": "Infographic · geen kunstmatige vulstoffen",
    "Mind & Body Support": "Voor lichaam en geest",
    "Infographic · calm, relaxed, better sleep": "Infographic · rust, ontspanning, betere slaap",
    "Lifestyle · natural sleep cycles": "Lifestyle · natuurlijk slaapritme",
    "Stress Relief": "Minder stress",
    "Lifestyle · mind & body calm": "Lifestyle · rust in lichaam en geest",
    "Lifestyle · coastal run": "Lifestyle · hardlopen langs de kust",
    "Workout Support": "Ondersteuning bij training",
    "Lifestyle · home workout": "Lifestyle · thuis trainen",
    "Whey protein listing set, 8 images": "Listingset whey-eiwit, 8 afbeeldingen",
    "Premium Whey Benefits": "Voordelen van premium whey",
    "Infographic · 24g protein, 1g sugar": "Infographic · 24 g eiwit, 1 g suiker",
    "Smart Choice Lifestyle": "Slimme keuze",
    "Lifestyle · everyday fitness": "Lifestyle · dagelijkse fitness",
    "Build Muscle Faster": "Sneller spieren opbouwen",
    "Infographic · recovery & digestion": "Infographic · herstel en vertering",
    "Fuel Your Workout": "Energie voor uw training",
    "Lifestyle · gym workout": "Lifestyle · training in de sportschool",
    "Better Protein Comparison": "Vergelijking van eiwitten",
    "Comparison · vs other brands": "Vergelijking · met andere merken",
    "Tired To Strong": "Van moe naar sterk",
    "Before & after · gym lifestyle": "Voor en na · sportschool",
    "Easy To Use": "Makkelijk in gebruik",
    "How to use · add, shake, drink": "Gebruik · scheppen, schudden, drinken",
    "bol.com image requirements": "Afbeeldingseisen van bol.com",
    "Check these before you upload. bol can change its rules, so see the": "Controleer dit voordat u uploadt. bol kan de regels wijzigen, dus bekijk de",
    "official image rules": "officiële afbeeldingsregels",
    "Size": "Afmetingen",
    "From 500×500 to 6000×6000 pixels, not counting white space. Zoom needs at least 1200×1200.": "Van 500×500 tot 6000×6000 pixels, witruimte niet meegerekend. Zoomen vereist minimaal 1200×1200.",
    "File": "Bestand",
    "Between 30 KB and 10 MB. Export in RGB, not CMYK.": "Tussen 30 KB en 10 MB. Exporteer in RGB, niet in CMYK.",
    "White, neutral background with no visible shadows. Don’t combine front, side and rear views in the first image.": "Witte, neutrale achtergrond zonder zichtbare schaduwen. Combineer op de eerste afbeelding geen voor-, zij- en achteraanzicht.",
    "What to show in a bol.com image gallery": "Wat u laat zien in een bol.com-galerij",
    "Our design advice, in addition to bol’s rules.": "Ons ontwerpadvies, als aanvulling op de regels van bol.",
    "Product first": "Eerst het product",
    "Keep the main image clear of added text so the product reads at thumbnail size.": "Houd de hoofdafbeelding vrij van toegevoegde tekst, zodat het product ook klein herkenbaar is.",
    "One point per infographic": "Eén punt per infographic",
    "Size, contents, material or use: answer one buyer question in each image.": "Formaat, inhoud, materiaal of gebruik: beantwoord per afbeelding één vraag van de koper.",
    "Natural Dutch": "Natuurlijk Nederlands",
    "Short Dutch phrases that stay readable on a phone.": "Korte Nederlandse zinnen die leesbaar blijven op een telefoon.",
    "Real use": "Echt gebruik",
    "Lifestyle images show scale and how the product fits daily life.": "Sfeerbeelden tonen de schaal en hoe het product in het dagelijks leven past.",
    "bol.com listing image packages tailored to": "Pakketten voor bol.com-listingafbeeldingen, afgestemd op",
    "bol.com listing image design FAQ": "Veelgestelde vragen over bol.com-listingdesign",
    "Which bol.com image design package should I choose?": "Welk bol.com-pakket moet ik kiezen?",
    "The 8-image Complete Set suits most listings. Send your link and we’ll recommend one.": "De Complete Set met 8 afbeeldingen past bij de meeste listings. Stuur uw link en wij adviseren er een.",
    "Is the text in Dutch?": "Is de tekst in het Nederlands?",
    "Yes, every package includes Dutch text.": "Ja, elk pakket is inclusief Nederlandse tekst.",
    "What do you need to start?": "Wat heeft u nodig om te beginnen?",
    "Do the prices cover one product?": "Gelden de prijzen voor één product?",
    "Yes. Prices are in USD per product: 50% to start, 50% on approval.": "Ja. Prijzen zijn in USD per product: 50% bij de start, 50% na goedkeuring.",
    "No honest designer can. Clear images make your product easier to understand and trust.": "Geen eerlijke ontwerper kan dat. Duidelijke beelden maken uw product makkelijker te begrijpen en te vertrouwen.",
    "What is the free listing review?": "Wat is de gratis listingreview?",
    "Send your link and we show what is unclear and what to improve first.": "Stuur uw link en wij laten zien wat onduidelijk is en wat u eerst kunt verbeteren.",
    "Email": "E-mail",
    "Services": "Diensten", "Process": "Werkwijze", "Home": "Home",
    "Listing Design": "Listingdesign",
    "Amazon & bol.com listing design": "Amazon- & bol.com-listingdesign",
    "Effective listing design that helps your product": "Effectief listingdesign dat uw product helpt",
    "sell more": "meer te verkopen", "on Amazon & bol.com": "op Amazon & bol.com",
    "Listing images not getting clicks?": "Krijgen uw productafbeeldingen geen klikken?",
    "We fix that.": "Wij lossen dat op.",
    "Design not converting shoppers?": "Zet uw design shoppers niet om in kopers?",
    "Let’s make it sell.": "Laten we het laten verkopen.",
    "Shoppers decide in seconds. Clean, minimalist listing images, infographics that earn the click and build trust.":
      "Shoppers beslissen in seconden. Schone, minimalistische productafbeeldingen en infographics die de klik verdienen en vertrouwen opbouwen.",
    "Request a free listing review": "Vraag een gratis listingreview aan",
    "View portfolio": "Bekijk portfolio",
    "Specialised in electronics & skincare": "Gespecialiseerd in elektronica & huidverzorging",
    "Simple, minimalist design in Adobe Photoshop": "Eenvoudig, minimalistisch design in Adobe Photoshop",
    "Marketplace-ready files for Amazon & bol.com": "Marketplace-klare bestanden voor Amazon & bol.com",
    "portfolio sets": "portfoliosets", "listing images": "productafbeeldingen",
    "Electronics & skincare": "Elektronica & huidverzorging",
    "Free listing review": "Gratis listingreview",
    "Main image": "Hoofdafbeelding", "Lifestyle image": "Lifestyle-afbeelding",
    "Skincare lifestyle": "Huidverzorging lifestyle", "Power bank": "Powerbank",
    "headphones": "koptelefoons", "and": "en", "sunscreen": "zonnebrand",
    "sets — see all 95 images below.": "sets — bekijk alle 95 afbeeldingen hieronder.",
    "Amazon & bol.com listing design services": "Amazon- & bol.com-listingdesign diensten",
    "Listing design for Amazon and bol.com sellers. Every image has one clear job.":
      "Listingdesign voor Amazon- en bol.com-verkopers. Elke afbeelding heeft één duidelijke taak.",
    "Ask about your product": "Vraag naar uw product",
    "Main image design": "Hoofdafbeelding design",
    "Clean, high-contrast hero image that stands out in search results.":
      "Schone hoofdafbeelding met hoog contrast die opvalt in de zoekresultaten.",
    "You get:": "U krijgt:",
    "a click-worthy hero image, sized for Amazon & bol.com": "een klikwaardige hoofdafbeelding, op maat voor Amazon & bol.com",
    "Hero shot": "Hoofdafbeelding", "Ask about this": "Vraag hiernaar",
    "E-commerce product infographics": "E-commerce productinfographics",
    "Benefits, size, materials and contents — in a layout scanned in seconds.":
      "Voordelen, maat, materialen en inhoud — in een layout die in seconden te scannen is.",
    "a set of clear, benefit-led infographics": "een set duidelijke infographics gericht op voordelen",
    "Benefits": "Voordelen", "Size & contents": "Maat & inhoud", "Easy to scan": "Makkelijk te scannen",
    "Lifestyle": "Lifestyle", "Lifestyle images": "Lifestyle-afbeeldingen",
    "Your product in real use, at real scale, in real life.":
      "Uw product in echt gebruik, op echte schaal, in het echte leven.",
    "in-context visuals that build trust": "beelden in context die vertrouwen opbouwen",
    "In real use": "In echt gebruik", "Real scale": "Echte schaal", "Builds trust": "Bouwt vertrouwen op",
    "Listing images": "Productafbeeldingen",
    "A complete listing image set — main image, infographics and lifestyle, in one clean brand style.":
      "Een complete set productafbeeldingen — hoofdafbeelding, infographics en lifestyle, in één schone merkstijl.",
    "a full set of listing images, ready to upload": "een volledige set productafbeeldingen, klaar om te uploaden",
    "Full image set": "Volledige beeldenset", "One brand style": "Eén merkstijl",
    "See all projects": "Bekijk alle projecten", "AI video": "AI-video",
    "AI product video": "AI-productvideo",
    "A short product video made from your seller photos, with clear captions and clean cuts.":
      "Een korte productvideo gemaakt van uw verkopersfoto's, met duidelijke ondertitels en schone cuts.",
    "a ready-to-upload video for Amazon & bol.com": "een uploadklare video voor Amazon & bol.com",
    "From photos": "Van foto's", "Captions": "Ondertitels",
    "Selected work · Portfolio": "Geselecteerd werk · Portfolio",
    "Real listing design, image by image": "Echt listingdesign, afbeelding voor afbeelding",
    "12 complete sets — electronics, skincare, supplements, coffee and pet care. Main image, infographics and lifestyle images. Tap to view larger.":
      "12 complete sets — elektronica, huidverzorging, supplementen, koffie en huisdierverzorging. Hoofdafbeelding, infographics en lifestyle-afbeeldingen. Tik om groter te bekijken.",
    "Want a set like this?": "Wilt u zo'n set?", "All": "Alles", "Electronics": "Elektronica",
    "Skincare & Medical": "Huidverzorging & medisch",
    "Featured · 8 images": "Uitgelicht · 8 afbeeldingen", "View set": "Bekijk set",
    "View larger": "Groter bekijken", "images": "afbeeldingen", "infographics": "infographics",
    "Selling electronics, skincare, supplements, food & drink or pet care on Amazon or bol.com?":
      "Verkoopt u elektronica, huidverzorging, supplementen, eten & drinken of huisdierverzorging op Amazon of bol.com?",
    "Email us your product link": "Mail ons uw productlink",
    "for a free listing review.": "voor een gratis listingreview.",
    "Every image has one clear job — get the click, answer the question, earn the trust.":
      "Elke afbeelding heeft één duidelijke taak — krijg de klik, beantwoord de vraag, verdien het vertrouwen.",
    "Proof in the work": "Bewijs in het werk",
    "listing images, designed one by one": "productafbeeldingen, één voor één ontworpen",
    "Main images, infographics and lifestyle visuals for electronics and skincare sellers on Amazon & bol.com.":
      "Hoofdafbeeldingen, infographics en lifestylebeelden voor elektronica- en huidverzorgingsverkopers op Amazon & bol.com.",
    "From the portfolio — tap the cards above to see each full set":
      "Uit het portfolio — tik op de kaarten hierboven om elke volledige set te zien",
    "Portfolio at a glance": "Portfolio in één oogopslag",
    "complete sets, ready to judge for yourself": "complete sets, klaar om zelf te beoordelen",
    "Portfolio built set by set": "Portfolio set voor set opgebouwd",
    "both marketplaces": "beide marketplaces", "Free": "Gratis",
    "listing review to start": "listingreview om te starten",
    "Amazon & bol.com listing designer — every set is designed personally, one by one, in a clean and simple style.":
      "Amazon- & bol.com-listingdesigner — elke set wordt persoonlijk ontworpen, één voor één, in een schone en eenvoudige stijl.",
    "Free listing review to start": "Gratis listingreview om te starten",
    "Simple from first email to final files": "Eenvoudig van eerste e-mail tot eindbestanden",
    "You share the product, we handle design — all over email.":
      "U deelt het product, wij verzorgen het design — alles per e-mail.",
    "Share your product": "Deel uw product",
    "Email your Amazon or bol.com link and photos.": "Mail uw Amazon- of bol.com-link en foto's.",
    "Review & concept": "Review & concept",
    "We review and agree style and selling points.": "Wij beoordelen en spreken stijl en verkoopargumenten af.",
    "Design": "Design",
    "Designed in Photoshop — clean and minimalist.": "Ontworpen in Photoshop — schoon en minimalistisch.",
    "Revisions": "Revisies",
    "You review, we refine until it feels right.": "U beoordeelt, wij verfijnen tot het goed voelt.",
    "Marketplace-ready files": "Marketplace-klare bestanden",
    "Final files, right sizes, ready to upload.": "Eindbestanden, juiste formaten, klaar om te uploaden.",
    "Questions sellers ask us": "Vragen die verkopers ons stellen",
    "What do you need from me to start?": "Wat heeft u van mij nodig om te starten?",
    "Your Amazon or bol.com link and best photos. Logo and brand colours help.":
      "Uw Amazon- of bol.com-link en beste foto's. Logo en merkkleuren helpen.",
    "Do you offer both Amazon listing design and bol.com listing design?":
      "Biedt u zowel Amazon- als bol.com-listingdesign aan?",
    "Yes — main images, infographics, lifestyle images and short product video.":
      "Ja — hoofdafbeeldingen, infographics en lifestyle-afbeeldingen.",
    "What does the free listing review include?": "Wat houdt de gratis listingreview in?",
    "Email your link. We'll show what's unclear and what to improve first.":
      "Mail uw link. Wij laten zien wat onduidelijk is en wat u eerst kunt verbeteren.",
    "Which products do you design listing images for?": "Voor welke producten ontwerpt u productafbeeldingen?",
    "Electronics and medical/skincare, especially bol.com and Amazon sellers.":
      "Elektronica en medische/huidverzorging, vooral bol.com- en Amazon-verkopers.",
    "Can you guarantee more sales or a higher ranking?": "Kunt u meer verkoop of een hogere ranking garanderen?",
    "No honest designer can. Strong design makes your product easier to notice and trust.":
      "Geen eerlijke designer kan dat. Sterk design maakt uw product makkelijker op te merken en te vertrouwen.",
    "How do we work together?": "Hoe werken we samen?",
    "Email your product and goals. We design, revise and deliver upload-ready files.":
      "Mail uw product en doelen. Wij ontwerpen, reviseren en leveren uploadklare bestanden.",
    "Conclusion": "Conclusie",
    "Ready to make your listing look as good as your product?":
      "Klaar om uw listing er net zo goed uit te laten zien als uw product?",
    "Send your Amazon or bol.com link for a free listing review. Honest first suggestions, no obligation.":
      "Stuur uw Amazon- of bol.com-link voor een gratis listingreview. Eerlijke eerste suggesties, vrijblijvend.",
    "Email for a free listing review": "Mail voor een gratis listingreview",
    "WhatsApp us": "WhatsApp ons", "Copy email address": "Kopieer e-mailadres",
    "Prefer to write directly?": "Liever direct schrijven?", "· or WhatsApp": "· of WhatsApp",
    "— minimalist listing design for Amazon and bol.com sellers.":
      "— minimalistisch listingdesign voor Amazon- en bol.com-verkopers.",
    "Amazon & bol.com design": "Amazon- & bol.com-design",
    "How would you like to send your product link?": "Hoe wilt u uw productlink sturen?",
    /* Packages pages (Amazon + bol.com) */
    "› Packages": "› Pakketten", "› bol.com listing images": "› bol.com-productafbeeldingen",
    "Packages tailored to": "Pakketten op maat voor", "your needs": "uw behoeften",
    "Whether you are just getting started on Amazon or ready to refresh your existing listing, we have a simple image set built just for you.":
      "Of u nu net begint op Amazon of uw bestaande listing wilt vernieuwen, wij hebben een eenvoudige beeldenset speciaal voor u.",
    "Whether you are just getting started on bol.com or ready to refresh your existing listing, we have a simple image set built just for you.":
      "Of u nu net begint op bol.com of uw bestaande listing wilt vernieuwen, wij hebben een eenvoudige beeldenset speciaal voor u.",
    "Starter Set": "Starterspakket",
    "A fast fix for one product or a weak image gallery.": "Een snelle oplossing voor één product of een zwakke beeldengalerij.",
    "5 images · $30 per image": "5 afbeeldingen · $30 per afbeelding",
    "What's included": "Wat is inbegrepen",
    "1 main image, 2 infographics, 1 lifestyle, 1 choice (e.g. size chart)":
      "1 hoofdafbeelding, 2 infographics, 1 lifestyle, 1 keuze (bijv. maattabel)",
    "English text": "Engelse tekst", "Dutch text": "Nederlandse tekst",
    "1 revision round": "1 revisieronde",
    "JPG/PNG, Amazon-ready sizes": "JPG/PNG, Amazon-klare formaten",
    "JPG/PNG, bol.com-ready sizes": "JPG/PNG, bol.com-klare formaten",
    "Start with Starter": "Start met Starter", "Best value": "Beste waarde",
    "Complete Set": "Compleet pakket",
    "Best for most sellers: a full listing gallery in one consistent style.":
      "Beste voor de meeste verkopers: een volledige listinggalerij in één consistente stijl.",
    "8 images · about $21 per image (29% less per image than Starter)":
      "8 afbeeldingen · ongeveer $21 per afbeelding (29% minder per afbeelding dan Starter)",
    "1 main image, 3 infographics, 4 lifestyle / use-case": "1 hoofdafbeelding, 3 infographics, 4 lifestyle / use-case",
    "2 revision rounds": "2 revisierondes",
    "Short shot-list plan before design": "Kort shotlist-plan vóór het design",
    "Get the Complete Set": "Kies het Complete pakket",
    "images + video": "afbeeldingen + video", "Launch Bundle": "Launch Bundle",
    "For new Amazon product launches and growing listings.": "Voor nieuwe Amazon-productlanceringen en groeiende listings.",
    "For new bol.com product launches and growing listings.": "Voor nieuwe bol.com-productlanceringen en groeiende listings.",
    "10 images + short product video · $25 per image, video included":
      "10 afbeeldingen + korte productvideo · $25 per afbeelding, video inbegrepen",
    "1 main image, 4 infographics, 5 lifestyle / use-case": "1 hoofdafbeelding, 4 infographics, 5 lifestyle / use-case",
    "1 short product video with captions": "1 korte productvideo met ondertitels",
    "English text on all images": "Engelse tekst op alle afbeeldingen",
    "Dutch text on all images": "Nederlandse tekst op alle afbeeldingen",
    "Editable PSD source files": "Bewerkbare PSD-bronbestanden",
    "3 revision rounds": "3 revisierondes", "Plan my launch": "Plan mijn lancering",
    "Need something extra?": "Iets extra's nodig?",
    "Extra images or rush delivery —": "Extra afbeeldingen of spoedlevering —",
    "request a quote": "vraag een offerte aan",
    "and we will price it before we start.": "en wij geven de prijs vóór we starten.",
    "Prices in USD, per product. 50% to start, 50% on approval. Free listing review first — no sales guarantees. Not sure which one? Send your link and we'll recommend a package.":
      "Prijzen in USD, per product. 50% om te starten, 50% bij goedkeuring. Eerst een gratis listingreview — geen verkoopgaranties. Weet u niet welke? Stuur uw link en wij raden een pakket aan.",
    "Included": "Inbegrepen", "What's included in every package": "Wat in elk pakket zit",
    "Images": "Afbeeldingen", "10 + short video": "10 + korte video",
    "Marketplace": "Marketplace", "Text language": "Teksttaal", "English": "English",
    "Revision rounds": "Revisierondes", "Files": "Bestanden",
    "JPG/PNG + editable PSD source files": "JPG/PNG + bewerkbare PSD-bronbestanden",
    "Turnaround": "Doorlooptijd",
    "Confirmed before we start, based on your product and photos — ask in your first email.":
      "Bevestigd vóór we starten, op basis van uw product en foto's — vraag het in uw eerste e-mail.",
    "You send": "U stuurt",
    "Your product link and best photos. Logo and brand colours help.":
      "Uw productlink en beste foto's. Logo en merkkleuren helpen.",
    "Good to know": "Goed om te weten", "What changes the price": "Wat de prijs verandert",
    "Extra images": "Extra afbeeldingen",
    "Need more than 10 images, or extra variations of one product? Ask for a quote before we start.":
      "Meer dan 10 afbeeldingen nodig, of extra variaties van één product? Vraag een offerte aan vóór we starten.",
    "More products": "Meer producten",
    "Need images for more than one product? Ask for a quote before we start.":
      "Afbeeldingen voor meer dan één product nodig? Vraag een offerte aan vóór we starten.",
    "Rush delivery": "Spoedlevering",
    "Working to a launch date? Tell us the date in your first email and we will confirm what is possible.":
      "Werkt u naar een lanceringsdatum? Vertel de datum in uw eerste e-mail en wij bevestigen wat mogelijk is.",
    "See the work first": "Bekijk eerst het werk",
    "Browse 12 portfolio sets (95 images) on the": "Bekijk 12 portfoliosets (95 afbeeldingen) op de",
    "homepage portfolio": "homepage portfolio",
    "How it works": "Hoe het werkt", "1. Free review": "1. Gratis review",
    "Email or WhatsApp your Amazon link. We show what is unclear and what to improve first.":
      "Mail of WhatsApp uw Amazon-link. Wij laten zien wat onduidelijk is en wat u eerst kunt verbeteren.",
    "2. Choose a package": "2. Kies een pakket",
    "Pick 5, 8 or 10 images. 50% to start, 50% on approval.":
      "Kies 5, 8 of 10 afbeeldingen. 50% om te starten, 50% bij goedkeuring.",
    "3. Design & revise": "3. Design & revisie",
    "Main image, infographics and lifestyle images in one style, with your revision rounds included.":
      "Hoofdafbeelding, infographics en lifestyle-afbeeldingen in één stijl, met uw revisierondes inbegrepen.",
    "4. Upload-ready files": "4. Uploadklare bestanden",
    "JPG/PNG in Amazon-ready sizes, following Amazon image rules.":
      "JPG/PNG in Amazon-klare formaten, volgens de Amazon-beeldregels.",
    "Package questions": "Pakketvragen",
    "How much does Amazon listing image design cost?": "Wat kost Amazon-listingdesign?",
    "Packages start at $150 for 5 images. The 8-image Complete Set is $170 (about $21 per image) and the 10-image Launch Bundle with a short product video is $250.":
      "Pakketten starten vanaf $150 voor 5 afbeeldingen. Het Complete pakket met 8 afbeeldingen is $170 (ongeveer $21 per afbeelding) en de Launch Bundle met 10 afbeeldingen en een korte productvideo is $250.",
    "Is the price per product?": "Is de prijs per product?",
    "Yes. Each package covers one product listing. Extra variations or extra images are quoted before we start.":
      "Ja. Elk pakket geldt voor één productlisting. Extra variaties of afbeeldingen worden vooraf geoffreerd.",
    "How long does a set take?": "Hoe lang duurt een set?",
    "Turnaround is confirmed before we start, based on your product and the photos you send. Tell us your launch date in your first email.":
      "De doorlooptijd wordt bevestigd vóór we starten, op basis van uw product en de foto's die u stuurt. Vertel uw lanceringsdatum in uw eerste e-mail.",
    "What do you need from me to start?": "Wat heeft u van mij nodig om te starten?",
    "Your Amazon link and your best product photos. Logo and brand colours help.":
      "Uw Amazon-link en uw beste productfoto's. Logo en merkkleuren helpen.",
    "How do I pay?": "Hoe betaal ik?",
    "50% to start and 50% on approval. Payment details are confirmed by email before work begins.":
      "50% om te starten en 50% bij goedkeuring. Betaalgegevens worden per e-mail bevestigd voordat het werk begint.",
    "No honest designer can. Strong, clear images make your product easier to notice and trust.":
      "Geen eerlijke designer kan dat. Sterke, duidelijke afbeeldingen maken uw product makkelijker op te merken en te vertrouwen.",
    "Not sure which package fits?": "Weet u niet welk pakket past?",
    "Send your product link by email or WhatsApp. We will review your current images free and recommend the smallest package that fixes them.":
      "Stuur uw productlink per e-mail of WhatsApp. Wij beoordelen uw huidige afbeeldingen gratis en raden het kleinste pakket aan dat ze oplost.",
    "Want a second pair of eyes on your bol.com images?": "Wilt u een tweede paar ogen op uw bol.com-afbeeldingen?",
    "Send your product link by email or WhatsApp and we will show what to improve first — free.":
      "Stuur uw productlink per e-mail of WhatsApp en wij laten zien wat u eerst kunt verbeteren — gratis.",
    "Email your link": "Mail uw link",
    "— Minimalist listing design for Amazon sellers.": "— Minimalistisch listingdesign voor Amazon-verkopers.",
    "— Minimalist listing design for bol.com sellers.": "— Minimalistisch listingdesign voor bol.com-verkopers.",
    "Choose your package": "Kies uw pakket"
  };

  var originals = new WeakMap();
  function nodes() {
    var out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  }
  function apply(lang) {
    document.documentElement.lang = lang === "nl" ? "nl" : "en";
    nodes().forEach(function (n) {
      if (!originals.has(n)) originals.set(n, n.nodeValue);
      var orig = originals.get(n), key = orig.trim().replace(/\s+/g, " ");
      if (lang === "nl" && NL[key]) {
        var lead = orig.match(/^\s*/)[0], tail = orig.match(/\s*$/)[0];
        n.nodeValue = lead + NL[key] + tail;
      } else {
        n.nodeValue = orig;
      }
    });
    document.querySelectorAll(".lang-toggle a").forEach(function (a) {
      var on = a.getAttribute("data-lang") === lang;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    try { localStorage.setItem("bds-lang", lang); } catch (e) {}
    var url = new URL(location.href);
    if (lang === "nl") url.searchParams.set("lang", "nl"); else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  }
  function init() {
    var q = new URLSearchParams(location.search).get("lang"), saved = null;
    try { saved = localStorage.getItem("bds-lang"); } catch (e) {}
    document.querySelectorAll(".lang-toggle a").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        apply(a.getAttribute("data-lang") === "nl" ? "nl" : "en");
      });
    });
    if (q === "nl" || (!q && saved === "nl")) apply("nl");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
