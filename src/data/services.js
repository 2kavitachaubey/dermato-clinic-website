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
];

export default services;
