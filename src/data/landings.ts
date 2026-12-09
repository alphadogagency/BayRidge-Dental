// Google Ads landing pages. Copy comes from Jordan's build specs (email, November 23, 2026).
// Rules from the specs: calls only, no prices, no "free", no numeric rating, reviews word for word.
// Items the specs mark CONFIRM use the safe fallback wording until Dr. Carangelo confirms them.

export const call = { display: '(585) 347-4884', href: 'tel:+15853474884', label: 'Call BayRidge Dental at (585) 347-4884' };
export const address = '1991 Empire Boulevard, Webster, NY 14580';
// CONFIRM: hours as shown on the current website. Kept in one place.
export const hours = 'Monday–Thursday 8:30 am–5:00 pm; Friday by appointment';
export const mapEmbed = 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d11634.880313632702!2d-77.50196!3d43.194384!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x6819843024633e8e!2sBayRidge%20Dental!5e0!3m2!1sen!2sus!4v1638108843421!5m2!1sen!2sus';

export const communities = ['Webster', 'Penfield', 'Panorama', 'Fairport', 'Ontario', 'Walworth', 'Irondequoit', 'Rochester (Browncroft)', 'Brighton', 'Pittsford', 'East Rochester', 'Macedon', 'Williamson', 'Marion'];
export const areaServed = ['14580', '14526', '14625', '14450', '14519', '14568', '14617', '14610', '14618', '14534', '14502', '14622', '14445', '14589', '14505'];

// Real 5-star Google reviews supplied by the client. Word for word.
export const landingReviews = {
  cindy: { name: 'Cindy P.', title: 'Root Canal And Crown Done In One Visit', text: 'After seeing several dentists for a cracked tooth and feeling overwhelmed with different opinions and long waiting times, I finally went to Dr. Joel Carangelo at BayRidge Dental and I\'m so glad I did.' },
  susan: { name: 'Susan', text: 'Friendly staff. Clean, welcoming atmosphere. Dr. Carangelo is extremely thorough and professional.' },
  joseph: { name: 'Joseph P.', text: 'First dental visit in many years. The staff was kind and helped educate me on topics I was unfamiliar with. I look forward to seeing them again at my next visit.' },
  ryan: { name: 'Ryan S.', text: 'This was my first time visiting BayRidge and it was a wonderful experience! They got me in the same day I requested a "New Patient" cleaning and they were extremely thorough and educational. The hygienist and Dr. were so nice and welcoming. I\'d definitely recommend if you\'re looking for a new dentist!' },
  gary: { name: 'Gary G.', text: 'Great place. Highly recommend!!!' },
  terry: { name: 'Terry S.', text: 'This is the optimum dental organization you can go to!' },
} as const;
type ReviewKey = keyof typeof landingReviews;

export interface Img { src: string; alt: string; width: number; height: number; }
export interface Cta { label: string; where: string; note?: string; }
export type Block =
  | { type: 'cards'; h2: string; intro?: string; cards: [string, string][]; image?: Img; cta?: Cta; tone?: 'stone' }
  | { type: 'text'; h2: string; paras: string[]; subs?: [string, string][]; callout?: string; quote?: [string, string]; note?: string; image?: Img; cta?: Cta; tone?: 'stone' }
  | { type: 'table'; h2: string; intro?: string; caption?: string; head: string[]; rows: string[][]; after?: string; cta?: Cta; tone?: 'stone' }
  | { type: 'steps'; h2: string; steps: [string, string][]; image?: Img; cta?: Cta }
  | { type: 'list'; h2: string; items: string[]; note: string; cta?: Cta }
  | { type: 'doctor'; h2: string; text: string }
  | { type: 'reviews'; order: ReviewKey[]; cta: Cta }
  | { type: 'why'; h2: string; tiles: [string, string][]; cta: Cta }
  | { type: 'area'; h2: string; text: string; cta: Cta }
  | { type: 'faq'; h2: string; items: [string, string][] };

export interface Landing {
  slug: string;
  title: string;
  description: string;
  hero: { eyebrow: string; h1: string; lead: string; note: string; trust: string[]; image: Img };
  blocks: Block[];
  final: { h2: string; text: string; image?: string };
  footnotes?: string[];
}

const img = (file: string, alt: string, width: number, height: number): Img => ({ src: `/images/ppc/${file}.webp`, alt, width, height });
const patient = img('patient-in-chair', 'Patient with a toothache being seen by a dentist', 768, 576);
const womanChair = img('woman-in-dental-chair', 'Smiling patient in the dental chair with her dentist', 380, 253);
const womanSmiling = img('woman-smiling', 'Woman smiling', 500, 333);
const doctorText = 'Dr. Joel A. Carangelo, DDS, FAGD has provided general dentistry in Webster for more than 20 years. He\'s Board Certified in General Dentistry, a Fellow of the Academy of General Dentistry, a University at Buffalo graduate and residency trained. He lives in Webster with his family and has served the community since opening BayRidge Dental in 2011.';
const number = '(585) 347-4884';

export const landings: Record<string, Landing> = {
  emergency: {
    slug: 'ppc-emergency',
    title: 'Emergency Dentist in Webster, NY | Same-Day Care | BayRidge Dental',
    description: 'Need an emergency dentist in Webster, NY? Urgent dental care for toothaches, tooth infections, and broken, cracked or chipped teeth. Same-day crowns. Call (585) 347-4884.',
    hero: {
      eyebrow: 'Webster, NY Emergency Dental Care',
      h1: 'Emergency Dentist In Webster, NY',
      lead: 'Toothache, tooth infection, or a broken, cracked or chipped tooth? Call now. We offer same-day emergency appointments when Dr. Carangelo is in the office.',
      note: 'Tap to call our Webster office. Most insurance accepted.',
      trust: ['Same-Day Emergency Visits', 'Same-Day Crowns & Root Canals', 'Board-Certified, 20+ Years', 'Serving Webster Since 2011'],
      image: patient,
    },
    blocks: [
      { type: 'cards', h2: 'Dental Emergencies We Treat, Often The Same Day', tone: 'stone', cards: [
        ['Severe Toothache', 'Throbbing or sudden pain that won\'t let up.'],
        ['Tooth Infection Or Abscess', 'Swelling, a bad taste, or a pimple on the gum.'],
        ['Broken, Cracked Or Chipped Tooth', 'From biting down hard, a fall, or a sports injury.'],
        ['Lost Filling Or Crown', 'Exposed tooth that\'s sensitive or sharp.'],
        ['Tooth That Needs To Come Out', 'Emergency and same-day tooth extraction.'],
        ['Dental Trauma', 'Injuries to the teeth or mouth.'],
      ], cta: { label: `Call ${number}`, where: 'emergencies-grid', note: 'Not sure if it\'s an emergency? Call us and we\'ll tell you.' } },
      { type: 'text', h2: 'Urgent Dental Care In Webster, When You Need It', paras: ['Dental pain doesn\'t wait for a convenient time, and neither should you. BayRidge Dental guarantees same-day emergency appointments when Dr. Carangelo is in the office, so you can get out of pain today instead of waiting days for an opening. Pain that comes and goes or swollen gums can be signs of a bigger problem. The sooner we see you, the simpler the fix usually is.'], cta: { label: 'Call Now For Fast Relief', where: 'urgent-care' } },
      { type: 'text', h2: 'Tooth Infection? See A Dentist Today', paras: ['Swelling, throbbing pain, a bad taste or a fever can mean a tooth infection, and infections don\'t go away on their own. As your tooth infection dentist, Dr. Carangelo will find the source, relieve the pain and treat the infection, often with a root canal that saves the tooth.'], callout: 'If swelling is spreading to your eye or neck, or you have trouble breathing or swallowing, call 911 or go to the nearest emergency room right away.', cta: { label: 'Call Now To Be Seen Today', where: 'infection' } },
      { type: 'text', h2: 'Broken, Cracked & Chipped Tooth Repair', paras: [], image: img('baseball', 'Child playing baseball; sports injuries are a common cause of chipped teeth', 825, 215), subs: [
        ['Broken Tooth Repair', 'A badly broken tooth can often be restored with a same-day crown, so you leave with a finished tooth.'],
        ['Cracked Tooth Repair', 'Cracks can let bacteria in and get worse over time. We\'ll check how deep the crack goes and recommend bonding, a crown or a root canal.'],
        ['Chipped Tooth Repair', 'Small chips can often be fixed in one visit with tooth-colored bonding.'],
      ], cta: { label: `Call ${number}`, where: 'broken-tooth' } },
      // CONFIRM: "no temporary crown, no second appointment" for all cases. Softened wording used until confirmed.
      { type: 'text', h2: 'Same-Day Crowns With CEREC Technology', image: womanChair, paras: ['Need a crown? With CEREC, Dr. Carangelo designs and makes your crown right here in our Webster office, so you can get a permanent crown, usually in a single visit.'], quote: ['Root Canal and Crown Done in One Visit.', 'Cindy P., Google review'], cta: { label: 'Call To Ask About Same-Day Crowns', where: 'same-day-crown' } },
      { type: 'text', h2: 'Emergency & Same-Day Tooth Extraction', paras: ['When a tooth is too damaged or infected to save, a gentle extraction can stop the pain fast. We offer emergency and same-day tooth extraction for many cases. For complex cases, Dr. Carangelo works with a trusted team of local specialists and will coordinate your care.'], cta: { label: `Call ${number}`, where: 'extraction' } },
      { type: 'why', h2: 'Why Webster Calls BayRidge Dental', tiles: [
        ['Same-Day Emergency Visits', 'Guaranteed when Dr. Carangelo is in the office.'],
        ['Same-Day Crowns & Root Canals', 'Fix it in one visit whenever possible.'],
        ['Board-Certified, 20+ Years', 'Dr. Joel A. Carangelo, DDS, FAGD. Board Certified in General Dentistry, Fellow of the Academy of General Dentistry, University at Buffalo graduate, residency trained.'],
        ['Serving Webster Since 2011', 'A local, family practice that lives and works in Webster.'],
        ['Flexible Payment Options', 'Most insurance accepted, CareCredit and Cherry monthly payments, plus the BayRidge Dental Savings Plan for patients without insurance.'],
      ], cta: { label: `Call ${number}`, where: 'why-bayridge' } },
      { type: 'reviews', order: ['cindy', 'susan', 'joseph', 'ryan', 'gary', 'terry'], cta: { label: `Join Them: Call ${number}`, where: 'reviews' } },
      { type: 'list', h2: 'What To Do Right Now', items: ['Rinse gently with warm water.', 'Use a cold compress on your cheek for swelling.', 'Save any broken pieces of tooth and bring them with you.', 'If a filling or crown came out, keep it and bring it to your visit.', 'Avoid chewing on the painful side.'], note: 'This is general information, not a diagnosis. For severe swelling or trouble breathing, call 911.', cta: { label: `Then Call Us At ${number}`, where: 'what-to-do' } },
      { type: 'cards', h2: 'Emergency Care You Can Afford', tone: 'stone', cards: [
        ['Insurance', 'Most insurance plans accepted. Call and we\'ll check yours.'],
        ['No Insurance?', 'The BayRidge Dental Savings Plan covers cleanings, exams and X-rays each year and gives discounts on other treatment.'],
        ['Monthly Payments', 'Spread the cost with CareCredit or Cherry.'],
      ], cta: { label: 'Call To Check Your Coverage', where: 'payment' } },
      { type: 'area', h2: 'Emergency Dentist Serving Webster & Nearby', text: 'BayRidge Dental is at 1991 Empire Boulevard in Webster, NY 14580, an easy drive from Penfield, Fairport, Irondequoit, Brighton, Pittsford, Ontario, Walworth and surrounding communities.', cta: { label: `Call ${number}`, where: 'service-area' } },
      { type: 'faq', h2: 'Emergency Dentist FAQs', items: [
        ['Do You See Emergency Patients The Same Day?', 'Yes. We guarantee same-day emergency appointments when Dr. Carangelo is in the office. Call (585) 347-4884 and we\'ll get you in.'],
        ['Can You Fix A Broken Or Cracked Tooth In One Visit?', 'Often, yes. With CEREC same-day crowns and bonding, many broken, cracked and chipped teeth are repaired in a single visit.'],
        ['I Think I Have A Tooth Infection. What Should I Do?', 'Call us right away. Tooth infections need treatment and won\'t clear up on their own. If swelling affects your breathing or swallowing, go to the emergency room.'],
        ['Do You Do Emergency Tooth Extractions?', 'Yes. We offer emergency and same-day tooth extractions for many cases and coordinate with local specialists for complex ones.'],
        ['Do You Take My Insurance?', 'We accept most insurance plans. Call and we\'ll check your coverage.'],
        ['What If I Don\'t Have Dental Insurance?', 'Ask about the BayRidge Dental Savings Plan, or pay over time with CareCredit or Cherry.'],
        ['Where Are You Located?', '1991 Empire Boulevard, Webster, NY 14580.'],
        ['What Are Your Hours?', `${hours}.`],
      ] },
    ],
    final: { h2: 'In Pain? Don\'t Wait.', text: 'Call BayRidge Dental now. Same-day emergency visits when Dr. Carangelo is in the office.' },
  },

  aligners: {
    slug: 'ppc-aligners',
    title: 'Clear Aligners in Webster, NY | Invisible Braces | BayRidge Dental',
    description: 'Straighten your teeth without braces. SureSmile clear aligners, a practically invisible alternative to Invisalign, from your Webster, NY dentist. Payment plans available. Call (585) 347-4884.',
    hero: {
      eyebrow: 'SureSmile® Clear Aligners in Webster, NY',
      h1: 'Clear Aligners In Webster: Straighten Your Teeth Without Braces',
      lead: 'Practically invisible, removable clear aligners for adults and older teens. No brackets. No wires. Fitted and checked in person by Dr. Carangelo, your local dentist.',
      note: 'Call to book your consultation and see if you\'re a candidate.',
      trust: ['Practically Invisible', 'Fixes Gaps & Crowding', 'Your Dentist, Not A Mail Kit', 'Flexible Payment Options'],
      image: img('clear-aligner', 'Woman smiling outdoors', 500, 334),
    },
    blocks: [
      { type: 'cards', h2: 'Teeth Straightening Without Braces', image: womanSmiling, intro: 'Want a straighter smile but not a mouth full of metal? Clear aligners are thin, clear, custom-made trays that gradually move your teeth into place. They\'re practically invisible, so most people won\'t notice you\'re wearing them, and you take them out to eat, drink, brush and floss.', cards: [
        ['Practically Invisible', 'Clear trays, no brackets, no wires.'],
        ['Removable', 'Eat and drink what you like; brushing and flossing stay easy.'],
        ['Comfortable', 'Thin, smooth and custom-fit to your teeth.'],
        ['Fixes Common Problems', 'Gaps, crowding and slightly crooked teeth.'],
      ] },
      // CONFIRM: whether Dr. Carangelo is also a certified Invisalign provider. Page says SureSmile only.
      { type: 'table', h2: 'Looking For Invisalign? Meet SureSmile® Clear Aligners', tone: 'stone', intro: '"Invisalign" has become the word many people use for clear aligners. At BayRidge Dental, we offer SureSmile® clear aligners, made by Dentsply Sirona. They\'re a clear aligner alternative to Invisalign that straightens teeth the same basic way: a series of custom, removable, nearly invisible trays.', caption: 'Clear Aligners At Your Dentist Vs. Mail-Order Kits', head: ['', 'SureSmile® at BayRidge Dental', 'Mail-order aligner kits'], rows: [
        ['Exam by a dentist before treatment', '✔ Photos, X-rays and molds reviewed by Dr. Carangelo', '✖ Often none in person'],
        ['Custom-made for your teeth', '✔', 'Varies'],
        ['Fit checked in person', '✔ In our Webster office', '✖'],
        ['Treats gaps, crowding, crooked teeth', '✔ When you\'re a good candidate', 'Varies'],
        ['Retainers to keep results', '✔ Made by Dr. Carangelo at the end of treatment', 'Varies'],
        ['Local office to call with questions', '✔ (585) 347-4884', '✖'],
      ], cta: { label: 'Call To Ask About SureSmile', where: 'comparison' } },
      { type: 'text', h2: 'Why SureSmile Clear Aligners', paras: ['SureSmile clear aligners are made by Dentsply Sirona, one of the world\'s largest dental companies. Each set is custom-made from detailed records of your teeth, so your aligners fit precisely and move your teeth the way Dr. Carangelo plans. Because they\'re removable, you can eat and drink without restrictions, and keeping your teeth clean stays simple.'], note: 'SureSmile is a registered trademark of Dentsply Sirona.' },
      { type: 'text', h2: 'Braces For Adults, Without The Brackets', paras: ['It\'s never too late for a straighter smile. Many adults skip braces because they don\'t want metal brackets at work or in photos. Clear aligners give you adult braces results without the look of traditional braces.'], subs: [
        ['Fix A Gap In Your Teeth', 'Clear aligners can close spaces between teeth, and small gaps can sometimes be fixed with simple tooth-colored bonding. Dr. Carangelo will recommend the right option for you.'],
        ['Crowded Or Crooked Teeth', 'Aligners can straighten overlapping and slightly crooked teeth, which can also make them easier to keep clean.'],
      ], cta: { label: 'Call To See If You\'re A Candidate', where: 'adult-braces' } },
      // CONFIRM: free consultation. "Free" is left out everywhere until confirmed.
      { type: 'steps', h2: 'How Clear Aligner Treatment Works', image: womanChair, steps: [
        ['Call For Your Consultation', 'Talk with our Webster team and schedule a visit.'],
        ['Get Your Records', 'We take photos, X-rays and molds of your teeth, and Dr. Carangelo checks whether you\'re a good candidate for aligners.'],
        ['Wear Your Custom Aligners', 'Your aligners are made for your teeth, and we check the fit to make sure you get the best results.'],
        ['Keep Your New Smile', 'At the end of treatment, Dr. Carangelo makes removable retainers to help keep your teeth in place.'],
      ], cta: { label: 'Call To Book Your Consultation', where: 'how-it-works' } },
      { type: 'cards', h2: 'Clear Aligner Cost & Payment Plans', tone: 'stone', intro: 'Wondering what clear aligners cost? The price depends on how much your teeth need to move and how long treatment takes, so we give you a personal quote after your consultation. Clear aligners are more affordable than many people expect, and we make it easy to fit treatment into your budget.', cards: [
        ['Monthly Payments', 'Spread the cost with CareCredit or Cherry.'],
        ['BayRidge Dental Savings Plan', 'For patients without dental insurance. Includes discounts on orthodontic treatment.'],
        ['Insurance', 'Most insurance plans accepted. Some plans include orthodontic coverage. Call and we\'ll check yours.'],
      ], cta: { label: 'Call For Your Personal Quote', where: 'cost' } },
      { type: 'doctor', h2: 'Your Aligners, Guided By Your Dentist', text: doctorText },
      { type: 'reviews', order: ['susan', 'joseph', 'ryan', 'cindy', 'gary', 'terry'], cta: { label: `Call ${number}`, where: 'reviews' } },
      { type: 'why', h2: 'Why Webster Chooses BayRidge For Clear Aligners', tiles: [
        ['Practically Invisible Aligners', 'No brackets, no wires.'],
        ['Your Dentist, Not A Mail Kit', 'Fitted and checked in person.'],
        ['Retainers To Keep Results', 'Made by Dr. Carangelo at the end of treatment.'],
        ['Board-Certified, 20+ Years', 'Dr. Joel A. Carangelo, DDS, FAGD.'],
        ['Serving Webster Since 2011', 'A local family practice.'],
      ], cta: { label: `Call ${number}`, where: 'why-bayridge' } },
      { type: 'faq', h2: 'Clear Aligner FAQs', items: [
        ['Do You Offer Invisalign?', 'BayRidge Dental offers SureSmile® clear aligners, a clear aligner alternative to Invisalign. Like Invisalign, SureSmile uses custom, removable, nearly invisible trays to straighten teeth. Call (585) 347-4884 to find out if they\'re right for you.'],
        ['How Much Do Clear Aligners Cost?', 'It depends on your teeth and how long treatment takes. We\'ll give you a personal quote at your consultation, and you can spread the cost with CareCredit or Cherry.'],
        ['Do You Offer Payment Plans?', 'Yes. Monthly payment options are available through CareCredit and Cherry, and our BayRidge Dental Savings Plan includes orthodontic discounts for patients without insurance.'],
        ['Am I A Candidate For Clear Aligners?', 'Clear aligners work well for gaps, crowding and slightly crooked teeth. Dr. Carangelo will review your photos, X-rays and molds to see if aligners are right for you.'],
        ['Are Clear Aligners Only For Teens?', 'No. Clear aligners are a popular choice for adults and older teens who want straighter teeth without traditional braces.'],
        ['Can Clear Aligners Fix A Gap In My Teeth?', 'Often, yes. Aligners can close spaces between teeth. For small gaps, bonding may be another option.'],
        ['Will I Need A Retainer?', 'Yes. At the end of treatment, Dr. Carangelo makes removable retainers to help keep your teeth from shifting.'],
        ['Where Are You Located?', '1991 Empire Boulevard, Webster, NY 14580, a short drive from Penfield, Fairport, Irondequoit, Brighton, Pittsford, Ontario and Walworth.'],
      ] },
      { type: 'area', h2: 'Clear Aligners Near You In Webster & The Rochester Area', text: 'BayRidge Dental is at 1991 Empire Boulevard in Webster, NY 14580, convenient for patients across the east side of the Rochester area.', cta: { label: `Call Our Webster Office: ${number}`, where: 'service-area' } },
    ],
    final: { h2: 'Start Your Straighter Smile Today', text: 'Call BayRidge Dental to book your clear aligner consultation and get your personal quote.', image: '/images/ppc/family.webp' },
    footnotes: ['SureSmile® is a registered trademark of Dentsply Sirona. Invisalign® is a registered trademark of Align Technology, Inc. BayRidge Dental is not affiliated with Align Technology, Inc.'],
  },

  implants: {
    slug: 'ppc-implants',
    title: 'Dental Implants in Webster, NY | Implant Dentures | BayRidge Dental',
    description: 'Replace missing teeth with dental implants in Webster, NY. Single tooth implants and snap-in implant dentures. Ask about cost and monthly payment plans. Call (585) 347-4884.',
    hero: {
      eyebrow: 'Dental Implants in Webster, NY',
      h1: 'Dental Implants In Webster: Replace Missing Teeth For Good',
      lead: 'Missing a tooth, or tired of loose dentures? Dental implants look, feel and work like natural teeth, so you can smile, speak and eat the foods you love with confidence.',
      note: 'Call to book your dental implant consultation. Monthly payments available.',
      trust: ['Look & Feel Like Real Teeth', 'No More Denture Adhesive', 'Board-Certified, 20+ Years', 'Monthly Payments Available'],
      image: womanChair,
    },
    blocks: [
      { type: 'cards', h2: 'Why Dental Implants Are The Most Natural Way To Replace Teeth', image: womanSmiling, intro: 'A dental implant replaces the root of a missing tooth, giving you a strong, stable base for a natural-looking crown or a secure denture. It\'s the most natural and secure tooth replacement available.', cards: [
        ['Look And Feel Like Real Teeth', 'Natural-looking and comfortable.'],
        ['Eat The Foods You Love', 'Bite into an apple again.'],
        ['Help Protect Your Jawbone', 'Implants stimulate the bone and may help keep more bone density than dentures.'],
        ['No Slipping, No Adhesive', 'Implants don\'t shift and never need denture paste.'],
        ['Protect Your Other Teeth', 'Unlike some bridges, an implant doesn\'t require reshaping the teeth next to it.'],
        ['Easy To Care For', 'Brush and floss like natural teeth.'],
      ] },
      { type: 'text', h2: 'Replace A Missing Tooth With A Single Tooth Implant', paras: ['Lost a tooth to decay, injury or an old filling that failed? A single tooth implant topped with a custom crown fills the gap without touching the healthy teeth next to it. It\'s a tooth implant that looks, feels and works like the one you lost.'], subs: [['Missing Several Teeth?', 'Implants can also support a bridge or work with an existing partial denture to fill larger gaps.']], cta: { label: 'Call To See If Implants Are Right For You', where: 'single-tooth' } },
      // CONFIRM: fixed (non-removable) implant dentures. Fallback wording used for "Permanent Dentures".
      { type: 'text', h2: 'Implant Dentures: Tired Of Loose Dentures?', paras: ['If your dentures slip when you talk or eat, or you\'re tired of messy adhesives, implant-supported dentures may be the answer. A few implants anchor your denture securely, so it stays put and feels more like natural teeth.'], subs: [
        ['Snap-In Dentures (Snap-On Dentures)', 'Your denture clicks securely onto implants and can be removed for cleaning. No adhesive, no slipping.'],
        ['Implant-Supported Dentures', 'Implants hold your denture firmly in place and help preserve the jawbone, which a regular denture can\'t do.'],
        ['Permanent Dentures', 'Asking about permanent dentures? Implant-supported dentures are the most secure way to keep your dentures in place. Call and Dr. Carangelo will walk you through your options.'],
      ], cta: { label: 'Call To Ask About Implant Dentures', where: 'implant-dentures' } },
      { type: 'table', h2: 'Dentures Vs. Implants: Which Is Right For You?', tone: 'stone', intro: 'Both replace missing teeth. Here\'s how they compare.', head: ['', 'Traditional dentures', 'Dental implants & implant dentures'], rows: [
        ['Stability', 'Can slip or shift', 'Anchored securely; don\'t shift'],
        ['Adhesive', 'Often needed', 'Not needed'],
        ['Eating', 'Some foods are hard to chew', 'Eat the foods you love'],
        ['Jawbone', 'Doesn\'t stimulate the bone', 'Helps protect bone density'],
        ['Neighboring teeth', 'Not affected', 'Not affected (unlike a bridge)'],
        ['Daily care', 'Remove and soak', 'Brush and floss (snap-in dentures also come out for cleaning)'],
        ['Upfront cost', 'Usually lower', 'Usually higher; monthly payments available'],
      ], after: 'Not sure which is right for you? Dr. Carangelo will help you choose the best option for your smile and budget.', cta: { label: `Call ${number}`, where: 'comparison' } },
      { type: 'cards', h2: 'Dental Implant Cost & Payment Plans', intro: 'How much do dental implants cost? It depends on how many teeth you\'re replacing, which type of implant restoration is right for you, and whether you need any preparatory treatment. That\'s why we give you a personal quote after your consultation, with no surprises.', cards: [
        ['Monthly Payments', 'Spread the cost of your tooth implant with CareCredit or Cherry.'],
        ['BayRidge Dental Savings Plan', 'For patients without dental insurance, with discounts on specialist treatment.'],
        ['Insurance', 'Most insurance plans accepted. Call and we\'ll check what your plan covers.'],
      ], cta: { label: 'Call For Your Implant Quote', where: 'cost' } },
      // CONFIRM: who places the implants, and whether the consultation is free. Neither is claimed.
      { type: 'steps', h2: 'Your Dental Implant Consultation', image: patient, steps: [
        ['Call To Book', 'Talk with our Webster team and schedule your dental implant consultation.'],
        ['Get A Full Exam', 'Dr. Carangelo examines your mouth, reviews your health and talks through what you want.'],
        ['Choose Your Option', 'Single tooth implant, implant bridge or implant dentures. Dr. Carangelo helps you choose the best type of implant for you and gives you a personal quote.'],
        ['Get Your New Smile', 'We guide you through every step of treatment. Dr. Carangelo works with a trusted team of local specialists when needed and coordinates your care.'],
      ], cta: { label: 'Call To Book Your Implant Consultation', where: 'how-it-works' } },
      { type: 'doctor', h2: 'Implant Care Guided By A Board-Certified Dentist', text: doctorText },
      { type: 'reviews', order: ['cindy', 'susan', 'joseph', 'ryan', 'gary', 'terry'], cta: { label: `Call ${number}`, where: 'reviews' } },
      { type: 'why', h2: 'Why Webster Chooses BayRidge Dental For Implants', tiles: [
        ['Look And Feel Like Real Teeth', 'Natural-looking, secure tooth replacement.'],
        ['No More Denture Adhesive', 'Implant dentures that stay put.'],
        ['Board-Certified, 20+ Years', 'Dr. Joel A. Carangelo, DDS, FAGD.'],
        ['Monthly Payments Available', 'CareCredit, Cherry and the BayRidge Dental Savings Plan.'],
        ['Serving Webster Since 2011', 'A local family practice.'],
      ], cta: { label: `Call ${number}`, where: 'why-bayridge' } },
      { type: 'area', h2: 'Dental Implants Near You In Webster & The Rochester Area', text: 'BayRidge Dental is at 1991 Empire Boulevard in Webster, NY 14580, convenient for patients across the east side of the Rochester area.', cta: { label: `Call Our Webster Office: ${number}`, where: 'service-area' } },
      { type: 'faq', h2: 'Dental Implant FAQs', items: [
        ['How Much Do Dental Implants Cost?', 'It depends on how many teeth you\'re replacing and which option is right for you. We\'ll give you a personal quote at your consultation, and you can spread the cost with monthly payments through CareCredit or Cherry.'],
        ['Am I A Candidate For Dental Implants?', 'Many adults who are missing one or more teeth, or who wear dentures, are candidates. Dr. Carangelo will examine your mouth and health at your consultation to find the best option.'],
        ['What\'s The Difference Between Snap-In Dentures And Regular Dentures?', 'Snap-in dentures click onto implants, so they stay secure and don\'t need adhesive. Regular dentures rest on the gums and can slip.'],
        ['Are Implants Better Than Dentures?', 'Implants are more stable, help protect the jawbone and feel more like natural teeth. Dentures usually cost less upfront. Dr. Carangelo will help you weigh the options for your situation and budget.'],
        ['Do You Offer Permanent Dentures?', 'Call (585) 347-4884 and Dr. Carangelo will walk you through implant denture options, including the most secure choices for keeping your teeth in place.'],
        ['Do You Offer Payment Plans For Implants?', 'Yes. Monthly payments are available through CareCredit and Cherry, and our BayRidge Dental Savings Plan offers discounts for patients without insurance.'],
        ['Does Insurance Cover Dental Implants?', 'It depends on your plan. We accept most insurance plans and will check your coverage when you call.'],
        ['Where Are You Located?', '1991 Empire Boulevard, Webster, NY 14580, a short drive from Penfield, Fairport, Irondequoit, Brighton, Pittsford, Ontario and Walworth.'],
      ] },
    ],
    final: { h2: 'Get Back To Smiling, Speaking And Eating With Confidence', text: 'Call BayRidge Dental to book your dental implant consultation and get your personal quote.', image: '/images/ppc/family.webp' },
    footnotes: ['Individual results vary. Treatment options are determined after an exam with Dr. Carangelo.'],
  },
};
