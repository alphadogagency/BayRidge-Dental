// Town pages and their matching answer pages (Kyle, December 9, 2026: "Start with those town pages and
// make backend/hidden AI landings to match them"). Towns: Penfield, Fairport, Ontario, Walworth, Irondequoit.
//
// Practice facts come from the current BayRidge site (bayridgedentalcare.com). Nothing here is new about
// the practice. Town details are geography only: where the town sits, the road in, and an approximate
// driving distance to 1991 Empire Boulevard (road distance looked up December 9, 2026, rounded).
// ZIP codes are from Jordan's service-area list (email, November 23, 2026).
// Titles, descriptions and copy need a human read before launch.
import type { Block } from './services';

export interface Town {
  key: string;
  name: string;
  slug: string;        // town page: /dentist-<town>-ny/
  answersSlug: string; // hidden answer page: /answers/dentist-<town>-ny/
  zips: string[];
  from: string;        // the point the distance is measured from
  miles: string;
  directions: string;
  lead: string;
  description: string;
  where: string;       // one sentence: where the town is in relation to the office
  route: string;       // one sentence: the road in
  blocks: Block[];
  closing: { title: string; text: string };
}

const office = 'BayRidge+Dental,+1991+Empire+Blvd,+Webster,+NY+14580';
const dir = (origin: string) => `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${office}`;

// Shared pieces, word for word from the current site where they state practice facts.
const careList: Block = ['ul', [
  '<a href="/dental-cleanings/">Dental cleanings, checkups and exams</a>',
  '<a href="/cosmetic-dentistry/">Cosmetic dentistry</a>, including teeth whitening, porcelain veneers and bonding',
  '<a href="/suresmile-clear-aligners/">SureSmile® clear aligners</a>',
  '<a href="/dental-implants/">Dental implants</a>',
  '<a href="/restorative-dentistry/">Restorative dentistry</a>, including fillings, same-day crowns, bridges, dentures and root canals',
  '<a href="/emergency-dental-care/">Emergency dental care</a>',
]];
const emergency = 'We guarantee same-day emergency appointments during regular hours of operation when Dr. Carangelo is in the office. Walk-ins are welcome.';
const savings = 'The <a href="/bayridge-dental-savings-plan/">BayRidge Dental Savings Plan</a> includes two teeth cleanings, two dental exams, and two fluoride treatments per year (for patients up to age 18). The savings plan is not dental insurance.';
const firstVisit = 'New patients are welcome. You can find <a href="/forms/">patient forms and payment options</a> before you arrive, or <a href="/request-appointment/">request an appointment</a> online.';
const doctor = 'For over 20 years, Dr. Carangelo has been providing general dentistry services to his patients in a caring, conscientious manner. He is Board Certified in General Dentistry and has earned a Fellowship in the Academy of General Dentistry. <a href="/about/">Read more about Dr. Carangelo</a>.';

export const towns: Town[] = [
  {
    key: 'penfield',
    name: 'Penfield',
    slug: 'dentist-penfield-ny',
    answersSlug: 'dentist-penfield-ny',
    zips: ['14526', '14625'],
    from: 'the Four Corners in Penfield',
    miles: 'about 6 miles',
    directions: dir('Penfield,+NY'),
    lead: 'BayRidge Dental is a general and family dental practice on Empire Boulevard in Webster, the next town north of Penfield.',
    description: 'Looking for a dentist near Penfield, NY? BayRidge Dental is on Empire Boulevard in Webster, about 6 miles from the Four Corners. New patients welcome. Call 585.347.4884.',
    where: 'Penfield borders Webster to the south.',
    route: 'Empire Boulevard (Route 404) runs from Penfield into Webster and passes our office at 1991 Empire Boulevard.',
    blocks: [
      ['h2', 'A Family Dentist Next Door To Penfield'],
      ['p', 'Penfield borders Webster to the south, so our office is close to home for many Penfield families. If you are looking for a general or cosmetic dentist in Webster, Penfield, Ontario, Macedon, or Irondequoit, look no further.'],
      ['p', 'Penfield is home for part of our team, too. Jenny, a member of <a href="/our-staff/">our dental team</a>, lives in Penfield with her family.'],
      ['h2', 'Getting Here From Penfield'],
      ['p', 'Empire Boulevard (Route 404) runs from Penfield into Webster and passes our office at 1991 Empire Boulevard. From the Four Corners in Penfield, the drive is about 6 miles.'],
      ['h2', 'Dental Care For Penfield Families'],
      ['p', 'Our services include dental cleanings and exams, teeth whitening, cosmetic dentistry, fillings, dental crowns and bridges, dentures, root canals, and much more.'],
      careList,
      ['h2', 'Same-Day Emergency Appointments'],
      ['p', `${emergency} Whether it’s a broken tooth, toothache, or missing crown, we are here to help get you relief as soon as possible.`],
      ['h2', 'Meet Dr. Carangelo'],
      ['p', doctor],
      ['h2', 'No Dental Insurance?'],
      ['p', savings],
      ['h2', 'Your First Visit'],
      ['p', firstVisit],
    ],
    closing: { title: 'A Short Drive From <em>Penfield.</em>', text: 'Call BayRidge Dental to schedule your visit. New patients are welcome.' },
  },
  {
    key: 'fairport',
    name: 'Fairport',
    slug: 'dentist-fairport-ny',
    answersSlug: 'dentist-fairport-ny',
    zips: ['14450'],
    from: 'the village of Fairport',
    miles: 'about 12 miles',
    directions: dir('Fairport,+NY'),
    lead: 'BayRidge Dental is a general and family dental practice in Webster that cares for patients from Fairport and the greater Rochester, New York area.',
    description: 'Looking for a dentist near Fairport, NY? BayRidge Dental in Webster offers family dentistry, same-day crowns and emergency appointments. New patients welcome. Call 585.347.4884.',
    where: 'Fairport is south of Webster, on the other side of Penfield.',
    route: 'Route 250 runs north from the village of Fairport through Penfield toward Webster.',
    blocks: [
      ['h2', 'A Family Dentist Worth The Drive From Fairport'],
      ['p', 'Fairport is south of Webster, on the other side of Penfield. Our office is not around the corner from the village, so here is what Fairport patients make the drive for.'],
      ['h3', 'Same-Day Crowns'],
      ['p', 'As part of our complete dental care services, BayRidge Dental offers same-day crowns and caps. We also provide same-day service for tooth fillings, root canals, partial and full dentures, and more. That can mean one trip to Webster where you might expect several. <a href="/restorative-dentistry/">Read about restorative dentistry</a>.'],
      ['h3', 'Same-Day Emergency Appointments'],
      ['p', emergency],
      ['h3', 'One Office For The Whole Family'],
      ['p', 'We make providing dental care for you and your family easy and hassle free. We’re flexible, and can make appointments that best suit your schedule.'],
      ['h2', 'Getting Here From Fairport'],
      ['p', 'Route 250 runs north from the village of Fairport through Penfield toward Webster. Our office is at 1991 Empire Boulevard, about 12 miles from the village.'],
      ['h2', 'Dental Services For Fairport Patients'],
      careList,
      ['h2', 'Meet Dr. Carangelo'],
      ['p', doctor],
      ['h2', 'No Dental Insurance?'],
      ['p', savings],
      ['h2', 'Your First Visit'],
      ['p', firstVisit],
    ],
    closing: { title: 'Plan Your Visit <em>From Fairport.</em>', text: 'Call BayRidge Dental to schedule your visit. New patients are welcome.' },
  },
  {
    key: 'ontario',
    name: 'Ontario',
    slug: 'dentist-ontario-ny',
    answersSlug: 'dentist-ontario-ny',
    zips: ['14519'],
    from: 'the hamlet of Ontario',
    miles: 'about 12 miles',
    directions: dir('Ontario,+NY+14519'),
    lead: 'BayRidge Dental is a general and family dental practice in Webster, the next town west of Ontario, New York.',
    description: 'Looking for a dentist near Ontario, NY? BayRidge Dental is in Webster, the next town west on Route 104. Family dentistry and same-day emergency care. Call 585.347.4884.',
    where: 'Ontario is the next town east of Webster, just over the Wayne County line.',
    route: 'Route 104 runs west from Ontario into Webster.',
    blocks: [
      ['h2', 'A Family Dentist One Town West Of Ontario'],
      ['p', 'Ontario is the next town east of Webster, just over the Wayne County line. If you are looking for a general or cosmetic dentist in Webster, Penfield, Ontario, Macedon, or Irondequoit, look no further.'],
      ['p', 'The goal of our practice is to ensure the health, longevity, and function of your natural teeth. We strive to understand our patients’ needs and desires, then customize a complete and comprehensive dental care plan that is unique to each individual.'],
      ['h2', 'Getting Here From Ontario'],
      ['p', 'Route 104 runs west from Ontario into Webster. Our office is at 1991 Empire Boulevard, on the west side of Webster, about 12 miles from the hamlet of Ontario.'],
      ['h2', 'Dental Care For Ontario Families'],
      careList,
      ['h2', 'When You Need To Be Seen Today'],
      ['p', `${emergency} Whether it is a broken tooth or filling, trauma, or infection, Dr. Carangelo and his team will get you comfortable in as little time as possible.`],
      ['p', 'Please call before you leave Ontario so we can tell you when Dr. Carangelo is in the office. <a href="/same-day-dentist/">Read about same-day dental appointments</a>.'],
      ['h2', 'Meet Dr. Carangelo'],
      ['p', doctor],
      ['h2', 'No Dental Insurance?'],
      ['p', savings],
      ['h2', 'Your First Visit'],
      ['p', firstVisit],
    ],
    closing: { title: 'One Town West <em>Of Ontario.</em>', text: 'Call BayRidge Dental to schedule your visit. New patients are welcome.' },
  },
  {
    key: 'walworth',
    name: 'Walworth',
    slug: 'dentist-walworth-ny',
    answersSlug: 'dentist-walworth-ny',
    zips: ['14568'],
    from: 'the hamlet of Walworth',
    miles: 'about 18 miles',
    directions: dir('Walworth,+NY+14568'),
    lead: 'BayRidge Dental is a general and family dental practice in Webster that cares for patients from Walworth and the greater Rochester, New York area.',
    description: 'Looking for a dentist near Walworth, NY? BayRidge Dental in Webster offers family dentistry, same-day crowns and emergency appointments. New patients welcome. Call 585.347.4884.',
    where: 'Walworth is in Wayne County, southeast of Webster and just south of Ontario.',
    route: 'Our office is on the west side of Webster at 1991 Empire Boulevard.',
    blocks: [
      ['h2', 'A Family Dentist For Walworth Patients'],
      ['p', 'Walworth is in Wayne County, southeast of Webster and just south of Ontario. It is the longest drive of the towns we list, about 18 miles from the hamlet of Walworth, so we want to make each trip count.'],
      ['h2', 'Fewer Trips For The Same Care'],
      ['p', 'As part of our complete dental care services, BayRidge Dental offers same-day crowns and caps. We also provide same-day service for tooth fillings, root canals, partial and full dentures, and more. <a href="/restorative-dentistry/">Read about restorative dentistry</a>.'],
      ['p', 'We’re flexible, and can make appointments that best suit your schedule. That goes for <a href="/dental-cleanings/">cleanings and checkups</a> for the whole family, too.'],
      ['h2', 'Getting Here From Walworth'],
      ['p', 'Our office is on the west side of Webster at 1991 Empire Boulevard. The link below opens driving directions from Walworth.'],
      ['h2', 'Dental Services For Walworth Patients'],
      careList,
      ['h2', 'Dental Emergencies'],
      ['p', `${emergency} Please call before you leave Walworth so we can tell you when Dr. Carangelo is in the office.`],
      ['h2', 'Meet Dr. Carangelo'],
      ['p', doctor],
      ['h2', 'No Dental Insurance?'],
      ['p', savings],
      ['h2', 'Your First Visit'],
      ['p', firstVisit],
    ],
    closing: { title: 'Plan Your Visit <em>From Walworth.</em>', text: 'Call BayRidge Dental to schedule your visit. New patients are welcome.' },
  },
  {
    key: 'irondequoit',
    name: 'Irondequoit',
    slug: 'dentist-irondequoit-ny',
    answersSlug: 'dentist-irondequoit-ny',
    zips: ['14617', '14622'],
    from: 'Irondequoit Town Hall',
    miles: 'about 7 miles',
    directions: dir('Irondequoit,+NY'),
    lead: 'BayRidge Dental is a general and family dental practice on Empire Boulevard in Webster, across Irondequoit Bay from Irondequoit.',
    description: 'Looking for a dentist near Irondequoit, NY? BayRidge Dental is across the bay on Empire Boulevard in Webster, about 7 miles away. New patients welcome. Call 585.347.4884.',
    where: 'Irondequoit is across Irondequoit Bay from Webster.',
    route: 'Take Empire Boulevard (Route 404) around the south end of the bay, or Route 104 over the Bay Bridge.',
    blocks: [
      ['h2', 'A Family Dentist Across The Bay From Irondequoit'],
      ['p', 'Irondequoit is across Irondequoit Bay from Webster, and our office is on the same Empire Boulevard that runs through Irondequoit. If you are looking for a general or cosmetic dentist in Webster, Penfield, Ontario, Macedon, or Irondequoit, look no further.'],
      ['h2', 'Getting Here From Irondequoit'],
      ['p', 'There are two ways across. Take Empire Boulevard (Route 404) around the south end of the bay, or Route 104 over the Bay Bridge. Our office is at 1991 Empire Boulevard, about 7 miles from Irondequoit Town Hall.'],
      ['h2', 'Dental Care For Irondequoit Families'],
      ['p', 'Our services include dental cleanings and exams, teeth whitening, cosmetic dentistry, fillings, dental crowns and bridges, dentures, root canals, and much more.'],
      careList,
      ['h2', 'A Second Dental Opinion'],
      ['p', 'With more than 20 years of experience, Dr. Carangelo and the professional staff at BayRidge Dental can provide a second opinion – and peace of mind – and help you make better informed decisions about <a href="/cosmetic-dentistry/">cosmetic dentistry</a>, <a href="/dental-implants/">implants</a>, or any other dental procedures.'],
      ['h2', 'Same-Day Emergency Appointments'],
      ['p', emergency],
      ['h2', 'Meet Dr. Carangelo'],
      ['p', doctor],
      ['h2', 'No Dental Insurance?'],
      ['p', savings],
      ['h2', 'Your First Visit'],
      ['p', firstVisit],
    ],
    closing: { title: 'Just Across The Bay <em>From Irondequoit.</em>', text: 'Call BayRidge Dental to schedule your visit. New patients are welcome.' },
  },
];

// Questions for the hidden answer pages. Each answer starts with the answer itself and reads on its own.
// Plain text only: the same text is used on the page and in the FAQ data for search and AI tools.
export function answers(town: Town): [string, string][] {
  const t = town.name;
  return [
    [`Is There A Dentist Near ${t}, NY Taking New Patients?`, `Yes. BayRidge Dental welcomes new patients from ${t}. It is a general and family dental practice at 1991 Empire Boulevard, Webster, NY 14580. Call 585.347.4884 to schedule.`],
    [`How Far Is BayRidge Dental From ${t}?`, `BayRidge Dental is ${town.miles} by road from ${town.from}. ${town.where} ${town.route}`],
    ['What Are BayRidge Dental’s Hours?', 'BayRidge Dental is open Monday through Thursday, 8:30 am to 5:00 pm, and Friday by appointment only.'],
    ['Who Is The Dentist At BayRidge Dental?', 'The dentist is Dr. Joel A. Carangelo, DDS, FAGD. He has provided general dentistry for over 20 years, is Board Certified in General Dentistry and has earned a Fellowship in the Academy of General Dentistry. He is a University at Buffalo graduate and residency trained. BayRidge Dental was founded in 2011.'],
    ['What Dental Services Does BayRidge Dental Offer?', 'BayRidge Dental offers dental cleanings and exams, teeth whitening, cosmetic dentistry, porcelain veneers, SureSmile clear aligners, dental implants, fillings, same-day crowns, bridges, dentures, root canals and emergency dental care.'],
    [`Can I Get A Same-Day Emergency Dental Appointment Near ${t}?`, `Yes, during regular hours when Dr. Carangelo is in the office. BayRidge Dental guarantees same-day emergency appointments during regular hours of operation when Dr. Carangelo is in the office, and walk-ins are welcome. From ${t}, call 585.347.4884 before you leave.`],
    ['Does BayRidge Dental Offer Same-Day Crowns?', 'Yes. BayRidge Dental offers same-day crowns and caps. The office also provides same-day service for tooth fillings, root canals, partial and full dentures, and more.'],
    ['What If I Do Not Have Dental Insurance?', 'BayRidge Dental has its own savings plan. The BayRidge Dental Savings Plan includes two teeth cleanings, two dental exams, and two fluoride treatments per year (for patients up to age 18). The savings plan is not dental insurance. Call the office for current membership details.'],
    [`How Do I Make An Appointment From ${t}?`, 'Call BayRidge Dental at 585.347.4884, or send a request through the appointment form on the website. The office will contact you to confirm a time.'],
  ];
}
