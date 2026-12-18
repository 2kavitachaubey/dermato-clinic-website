const services = [
  {
    id: "hair-loss",
    title: "Hair Restoration",
    image: "/images/services/hair-loss.jpg",
    category: "Medical",
    shortDesc: "Slow hair loss and encourage fuller, healthier regrowth.",
    description:
      "Hair thinning has many causes, from genetics and stress to hormones and diet. We start by finding the reason behind your hair loss, then combine medical treatment, scalp therapies and regular reviews to protect the hair you have and help new growth come through.",
    benefits: [
      "Scalp and hair assessment to find the cause",
      "Treatment plans for men and women",
      "Non-surgical options such as PRP therapy",
      "Progress photos at every review",
    ],
    duration: "45 min per session",
    recovery: "No downtime",
    faqs: [
      {
        id: "hair-results",
        question: "When will I see results?",
        answer:
          "Most people notice less shedding within 6–8 weeks and visible regrowth after 3–4 months of consistent treatment.",
      },
      {
        id: "hair-permanent",
        question: "Are the results permanent?",
        answer:
          "Hair loss is often ongoing, so most plans include occasional maintenance sessions to keep your results.",
      },
    ],
  },
  {
    id: "scar-reduction",
    title: "Scar Reduction",
    image: "/images/services/scar-reduction.jpg",
    category: "Medical",
    shortDesc: "Soften acne, surgical and injury scars for smoother skin.",
    description:
      "Scars from acne, surgery or injury can change how skin looks and feels. We use a mix of treatments such as microneedling, lasers and peels, chosen for your scar type and skin tone, to smooth texture and make scars far less noticeable.",
    benefits: [
      "Treatment matched to your scar type",
      "Safe options for all skin tones",
      "Improves texture and evens colour",
      "Gradual, natural-looking results",
    ],
    duration: "30–60 min per session",
    recovery: "1–3 days of mild redness",
    faqs: [
      {
        id: "scar-sessions",
        question: "How many sessions will I need?",
        answer:
          "Most scars improve over 3–6 sessions spaced about four weeks apart. We'll give you an estimate at your consultation.",
      },
      {
        id: "scar-old",
        question: "Can old scars be treated?",
        answer:
          "Yes. Older scars can still improve a lot, although they may need a few more sessions than newer ones.",
      },
    ],
  },
  {
    id: "pigmentation-care",
    title: "Pigmentation Care",
    image: "/images/services/pigmentation-care.jpg",
    category: "Medical",
    shortDesc: "Fade dark spots, melasma and uneven skin tone.",
    description:
      "Sun spots, melasma and marks left after acne can make skin tone look patchy. We find what is driving the pigment, then fade it with targeted creams, peels and laser treatment, alongside a simple routine to stop it coming back.",
    benefits: [
      "Diagnosis of the type of pigmentation",
      "Combined in-clinic and at-home care",
      "Gentle options for sensitive skin",
      "Prevention advice to keep results",
    ],
    duration: "30–45 min per session",
    recovery: "Little to no downtime",
    faqs: [
      {
        id: "pigment-return",
        question: "Will the pigmentation come back?",
        answer:
          "It can return with sun exposure or hormone changes, so daily sunscreen and a maintenance routine are an important part of the plan.",
      },
      {
        id: "pigment-skin",
        question: "Is it safe for darker skin?",
        answer:
          "Yes. We choose treatments and settings that are safe for your skin tone to avoid making pigmentation worse.",
      },
    ],
  },
  {
    id: "aging-solutions",
    title: "Aging Solutions",
    image: "/images/services/aging-solutions.jpg",
    category: "Cosmetic",
    shortDesc: "Smooth fine lines and restore firmness and glow.",
    description:
      "As skin ages it loses collagen, firmness and brightness. Our anti-ageing plans combine treatments that boost collagen, smooth fine lines and improve tone, so your skin looks refreshed and healthy, never overdone.",
    benefits: [
      "Personalised plan for your skin's needs",
      "Collagen-boosting treatments",
      "Natural, subtle-looking results",
      "Skincare advice to support results",
    ],
    duration: "45–60 min per session",
    recovery: "0–2 days",
    faqs: [
      {
        id: "aging-age",
        question: "What age should I start?",
        answer:
          "There's no right age. Many people start preventive care in their late 20s or 30s, but treatments help at any age.",
      },
      {
        id: "aging-natural",
        question: "Will I still look like myself?",
        answer:
          "Yes. Our aim is a fresher, healthier version of you, not a different face.",
      },
    ],
  },
  {
    id: "skin-rejuvenation",
    title: "Skin Rejuvenation",
    image: "/images/services/skin-rejuvenation.jpg",
    category: "Cosmetic",
    shortDesc: "Revive dull, tired skin for a fresh, even glow.",
    description:
      "Stress, pollution and time can leave skin dull and uneven. Rejuvenation treatments such as hydrafacials, microneedling and light therapy clear away buildup, boost hydration and bring back a healthy glow.",
    benefits: [
      "Brighter, more even complexion",
      "Deep cleansing and hydration",
      "Smoother texture and smaller-looking pores",
      "Suitable before events or as regular care",
    ],
    duration: "45 min",
    recovery: "No downtime",
    faqs: [
      {
        id: "rejuv-often",
        question: "How often should I have a session?",
        answer:
          "Once a month works well for most people. We'll suggest a schedule that suits your skin and goals.",
      },
      {
        id: "rejuv-makeup",
        question: "Can I wear makeup afterwards?",
        answer:
          "We recommend waiting until the next day so your skin can absorb the treatment fully.",
      },
    ],
  },
  {
    id: "botox-fillers",
    title: "Botox & Fillers",
    image: "/images/services/botox-fillers.jpg",
    category: "Cosmetic",
    shortDesc: "Relax lines and restore volume with a light touch.",
    description:
      "Anti-wrinkle injections soften expression lines, while dermal fillers restore lost volume to areas like cheeks and lips. Every treatment is done by a doctor, with a careful plan that keeps your results balanced and natural.",
    benefits: [
      "Performed by experienced doctors",
      "Quick treatment, often under 30 minutes",
      "Subtle, natural-looking results",
      "Follow-up review included",
    ],
    duration: "20–30 min",
    recovery: "Minimal; mild swelling for 1–2 days",
    faqs: [
      {
        id: "botox-last",
        question: "How long do results last?",
        answer:
          "Anti-wrinkle injections usually last 3–4 months. Fillers last 6–18 months depending on the area and product.",
      },
      {
        id: "botox-pain",
        question: "Does it hurt?",
        answer:
          "Most people feel only a small pinch. We use numbing cream and fine needles to keep you comfortable.",
      },
    ],
  },
  {
    id: "laser-treatments",
    title: "Laser Treatments",
    image: "/images/services/laser-treatments.jpg",
    category: "Cosmetic",
    shortDesc: "Precise laser care for hair, spots, veins and texture.",
    description:
      "Medical lasers can target unwanted hair, pigmentation, redness and rough texture with great precision. We choose the right laser and settings for your skin type and concern, so treatment is both effective and safe.",
    benefits: [
      "Treats many concerns with one technology",
      "Settings matched to your skin type",
      "Precise, with little effect on nearby skin",
      "Long-lasting results",
    ],
    duration: "15–60 min, depending on the area",
    recovery: "Mild redness for a few hours to 2 days",
    faqs: [
      {
        id: "laser-safe",
        question: "Is laser treatment safe?",
        answer:
          "Yes, when it is done by trained professionals with the right settings. We always start with a skin assessment and, if needed, a patch test.",
      },
      {
        id: "laser-sun",
        question: "Can I go in the sun afterwards?",
        answer:
          "Avoid strong sun for a couple of weeks and use SPF 50 daily to protect your skin while it heals.",
      },
    ],
  },
  {
    id: "chemical-peels",
    title: "Chemical Peels",
    image: "/images/services/chemical-peels.jpg",
    category: "Cosmetic",
    shortDesc: "Renew the skin's surface for clearer, brighter skin.",
    description:
      "A chemical peel gently removes the top layer of dead skin to reveal fresher skin underneath. Peels can help with dullness, acne, mild scarring and uneven tone, and we choose the strength to suit your skin.",
    benefits: [
      "Brighter, smoother skin",
      "Helps with acne and mild scarring",
      "Strength chosen for your skin",
      "Quick in-clinic treatment",
    ],
    duration: "30 min",
    recovery: "2–5 days of light peeling",
    faqs: [
      {
        id: "peel-feel",
        question: "What does a peel feel like?",
        answer:
          "Most people feel a warm tingling for a few minutes. Light peeling usually starts a couple of days later.",
      },
      {
        id: "peel-routine",
        question: "Do I need to change my skincare routine?",
        answer:
          "Yes, for a short time. We'll give you a simple aftercare routine with gentle products and daily sunscreen.",
      },
    ],
  },
  {
    id: "acne-treatment",
    title: "Acne Treatment",
    image: "/images/services/acne-treatment.jpg",
    category: "Medical",
    shortDesc: "Clear breakouts and prevent new ones with a tailored plan.",
    description:
      "Acne is a medical skin condition, not a hygiene problem. We look at your skin type, triggers and history, then build a plan that can include prescription treatment, in-clinic procedures and a simple routine to clear breakouts and reduce marks.",
    benefits: [
      "Treatment for teens and adults",
      "Prescription and in-clinic options",
      "Reduces marks and prevents scarring",
      "Regular follow-ups to adjust the plan",
    ],
    duration: "30 min consultation",
    recovery: "No downtime",
    faqs: [
      {
        id: "acne-time",
        question: "How long until my skin clears?",
        answer:
          "Most people see real improvement within 6–12 weeks. Sticking with the plan makes the biggest difference.",
      },
      {
        id: "acne-adult",
        question: "I'm an adult. Can I still get acne?",
        answer:
          "Yes, adult acne is very common, often linked to hormones or stress, and it responds well to the right treatment.",
      },
    ],
  },
  {
    id: "eczema-care",
    title: "Eczema Care",
    image: "/images/services/eczema-care.jpg",
    category: "Medical",
    shortDesc: "Calm itchy, dry and inflamed skin and keep flare-ups away.",
    description:
      "Eczema makes skin dry, itchy and easily irritated, and flare-ups can disturb sleep and daily life. We identify your triggers, calm active patches and give you a simple routine and treatment plan to keep your skin barrier strong between flares.",
    benefits: [
      "Trigger and allergy review",
      "Fast relief for active flare-ups",
      "Barrier-repair skincare routine",
      "Care plans for children and adults",
    ],
    duration: "30 min consultation",
    recovery: "No downtime",
    faqs: [
      {
        id: "eczema-cure",
        question: "Can eczema be cured?",
        answer:
          "There's no permanent cure, but with the right plan most people have far fewer and milder flare-ups.",
      },
      {
        id: "eczema-kids",
        question: "Do you treat children?",
        answer:
          "Yes. Eczema is very common in children, and we tailor treatment and products to young, sensitive skin.",
      },
    ],
  },
  {
    id: "psoriasis-treatment",
    title: "Psoriasis Treatment",
    image: "/images/services/psoriasis-treatment.jpg",
    category: "Medical",
    shortDesc: "Reduce scaly patches and redness with long-term control.",
    description:
      "Psoriasis causes thick, scaly patches that can appear anywhere on the body. We assess how much skin is affected and how it impacts your life, then combine creams, light therapy or tablets to clear patches and keep them under control.",
    benefits: [
      "Full-body skin assessment",
      "Topical, light and oral treatment options",
      "Scalp and nail psoriasis care",
      "Long-term follow-up plan",
    ],
    duration: "40 min consultation",
    recovery: "No downtime",
    faqs: [
      {
        id: "psoriasis-contagious",
        question: "Is psoriasis contagious?",
        answer:
          "No. Psoriasis is an immune condition and cannot be passed to other people.",
      },
      {
        id: "psoriasis-time",
        question: "How quickly will patches improve?",
        answer:
          "Many people see clear improvement in 4–8 weeks, depending on the treatment and how widespread it is.",
      },
    ],
  },
  {
    id: "rosacea-care",
    title: "Rosacea Care",
    image: "/images/services/rosacea-care.jpg",
    category: "Medical",
    shortDesc: "Ease facial redness, flushing and bumps for calmer skin.",
    description:
      "Rosacea causes redness, flushing and small bumps on the cheeks, nose and forehead. We help you spot your triggers and use prescription care and gentle laser treatment to reduce redness and visible blood vessels.",
    benefits: [
      "Trigger diary and lifestyle advice",
      "Prescription creams and tablets",
      "Laser for visible blood vessels",
      "Gentle routine for sensitive skin",
    ],
    duration: "30 min consultation",
    recovery: "Mild redness for a day after laser",
    faqs: [
      {
        id: "rosacea-triggers",
        question: "What triggers rosacea?",
        answer:
          "Common triggers include sun, heat, spicy food, alcohol and stress. They differ for everyone, so we track yours.",
      },
      {
        id: "rosacea-acne",
        question: "Is rosacea the same as acne?",
        answer:
          "No. They can look similar, but they have different causes and need different treatment.",
      },
    ],
  },
  {
    id: "mole-removal",
    title: "Mole Removal",
    image: "/images/services/mole-removal.jpg",
    category: "Medical",
    shortDesc: "Safe removal of unwanted moles with minimal marking.",
    description:
      "Whether a mole bothers you cosmetically or needs checking, we examine it first and then remove it with a method chosen to leave the smallest possible mark. Any mole that looks unusual is sent for testing.",
    benefits: [
      "Dermoscopy check before removal",
      "Minimal-scar techniques",
      "Lab testing when needed",
      "Quick procedure under local anaesthetic",
    ],
    duration: "20–30 min",
    recovery: "5–7 days to heal",
    faqs: [
      {
        id: "mole-scar",
        question: "Will it leave a scar?",
        answer:
          "Most removals leave a small, faint mark that fades over a few months.",
      },
      {
        id: "mole-check",
        question: "How do I know if a mole is worrying?",
        answer:
          "Watch for changes in size, shape or colour, or bleeding. If you notice any, book a check soon.",
      },
    ],
  },
  {
    id: "wart-removal",
    title: "Wart Removal",
    image: "/images/services/wart-removal.jpg",
    category: "Medical",
    shortDesc: "Clear stubborn warts quickly and stop them spreading.",
    description:
      "Warts are caused by a common virus and can be stubborn to treat at home. We use freezing, gentle burning or prescription treatment to remove them, and give advice to stop them coming back or spreading.",
    benefits: [
      "Cryotherapy and electrocautery",
      "Treatment for hands, feet and face",
      "Advice to prevent spreading",
      "Quick in-clinic sessions",
    ],
    duration: "15 min per session",
    recovery: "1–2 weeks to heal",
    faqs: [
      {
        id: "wart-sessions",
        question: "How many sessions will I need?",
        answer:
          "Small warts may go in one session; larger or older ones often need 2–4 sessions a few weeks apart.",
      },
      {
        id: "wart-return",
        question: "Can warts come back?",
        answer:
          "Sometimes, as the virus can stay in the skin. Early treatment of any new ones keeps them under control.",
      },
    ],
  },
  {
    id: "nail-care",
    title: "Nail Care",
    image: "/images/services/nail-care.jpg",
    category: "Medical",
    shortDesc: "Treat fungal infections and brittle, damaged nails.",
    description:
      "Discoloured, thick or brittle nails are often caused by fungal infection or an underlying skin condition. We find the cause and treat it with medication and nail care advice so healthy nail can grow back.",
    benefits: [
      "Nail sample testing",
      "Treatment for fungal infections",
      "Care for psoriasis-related nail changes",
      "Prevention tips for healthy nails",
    ],
    duration: "30 min consultation",
    recovery: "No downtime",
    faqs: [
      {
        id: "nail-time",
        question: "How long does treatment take?",
        answer:
          "Nails grow slowly, so a clear nail usually takes 6 months for fingers and up to a year for toes.",
      },
      {
        id: "nail-polish",
        question: "Can I wear nail polish during treatment?",
        answer:
          "It's best to avoid it, so the treatment can reach the nail and we can track progress.",
      },
    ],
  },
  {
    id: "microneedling",
    title: "Microneedling",
    image: "/images/services/microneedling.jpg",
    category: "Cosmetic",
    shortDesc: "Boost collagen to smooth texture, pores and fine lines.",
    description:
      "Microneedling makes tiny, controlled channels in the skin that trigger your natural healing and collagen production. Over a course of sessions, skin becomes smoother and firmer, with smaller-looking pores and softer marks.",
    benefits: [
      "Improves texture and large pores",
      "Softens acne marks and fine lines",
      "Can be combined with PRP",
      "Suitable for most skin tones",
    ],
    duration: "60 min per session",
    recovery: "1–2 days of redness",
    faqs: [
      {
        id: "micro-hurt",
        question: "Does microneedling hurt?",
        answer:
          "We apply numbing cream first, so most people feel only light pressure or a mild scratching feeling.",
      },
      {
        id: "micro-sessions",
        question: "How many sessions do I need?",
        answer:
          "Most people need 3–6 sessions, about four weeks apart, for the best results.",
      },
    ],
  },
  {
    id: "hydrafacial",
    title: "HydraFacial",
    image: "/images/services/hydrafacial.jpg",
    category: "Cosmetic",
    shortDesc: "Deep cleanse, exfoliate and hydrate in a single session.",
    description:
      "This facial cleanses, gently exfoliates, clears out pores and floods the skin with hydrating serums, all in one relaxing session. It suits almost every skin type and leaves skin glowing straight away.",
    benefits: [
      "Instant glow with no downtime",
      "Clears blackheads and congestion",
      "Deep hydration for dull skin",
      "Great before events",
    ],
    duration: "45 min",
    recovery: "No downtime",
    faqs: [
      {
        id: "hydra-often",
        question: "How often should I have one?",
        answer:
          "Once a month keeps skin clear and hydrated, but even a single session gives a visible boost.",
      },
      {
        id: "hydra-sensitive",
        question: "Is it okay for sensitive skin?",
        answer:
          "Yes. It's gentle, and we adjust the serums and suction for sensitive skin.",
      },
    ],
  },
  {
    id: "laser-hair-removal",
    title: "Laser Hair Removal",
    image: "/images/services/laser-hair-removal.jpg",
    category: "Cosmetic",
    shortDesc: "Long-lasting smooth skin without shaving or waxing.",
    description:
      "Laser light targets the hair root to slow and stop regrowth. Over a course of sessions, hair becomes finer and sparser, leaving smooth skin and fewer ingrown hairs.",
    benefits: [
      "Face and body areas",
      "Fewer ingrown hairs and bumps",
      "Settings for all skin tones",
      "Long-lasting results",
    ],
    duration: "15–60 min depending on area",
    recovery: "No downtime",
    faqs: [
      {
        id: "lhr-sessions",
        question: "How many sessions will I need?",
        answer:
          "Usually 6–8 sessions, 4–6 weeks apart, because hair grows in cycles.",
      },
      {
        id: "lhr-permanent",
        question: "Is it permanent?",
        answer:
          "Most people get a large, long-lasting reduction, with an occasional top-up session.",
      },
    ],
  },
  {
    id: "under-eye-care",
    title: "Under-Eye Care",
    image: "/images/services/under-eye-care.jpg",
    category: "Cosmetic",
    shortDesc: "Brighten dark circles and soften hollows and puffiness.",
    description:
      "Dark circles, hollows and puffiness can make you look tired even when you're not. We find out what's causing yours and use peels, lasers or gentle fillers to brighten and smooth the under-eye area.",
    benefits: [
      "Treatment for dark circles",
      "Fillers for hollow under-eyes",
      "Gentle peels and lasers",
      "Natural, rested look",
    ],
    duration: "30–45 min",
    recovery: "Mild swelling for 1–2 days",
    faqs: [
      {
        id: "eye-cause",
        question: "What causes dark circles?",
        answer:
          "Genetics, thin skin, pigmentation, lack of sleep and volume loss can all play a part.",
      },
      {
        id: "eye-last",
        question: "How long do results last?",
        answer:
          "Filler results last around 9–12 months; pigment treatments last longer with good sun protection.",
      },
    ],
  },
  {
    id: "skin-tightening",
    title: "Skin Tightening",
    image: "/images/services/skin-tightening.jpg",
    category: "Cosmetic",
    shortDesc: "Firm loose skin on the face, neck and jawline.",
    description:
      "As we age, skin loses collagen and starts to sag. Non-surgical tightening uses radiofrequency or ultrasound energy to heat deeper layers, prompting new collagen for firmer, more lifted skin over time.",
    benefits: [
      "No surgery or needles",
      "Lifts the jawline and neck",
      "Results build over 3 months",
      "Safe for most skin types",
    ],
    duration: "60 min",
    recovery: "No downtime",
    faqs: [
      {
        id: "tight-results",
        question: "When will I see results?",
        answer:
          "Some firming shows straight away, with the full effect building over about 3 months.",
      },
      {
        id: "tight-feel",
        question: "What does it feel like?",
        answer:
          "Most people feel a warm, deep heat. It's usually comfortable, and we adjust the settings as we go.",
      },
    ],
  },
];

export default services;
