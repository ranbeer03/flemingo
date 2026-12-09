// All site copy and facts live here. Source: flemingo-intl.com crawl, 2026-12-07.
// Anything not confirmed by Flemingo is listed in CONTENT-TO-CONFIRM.md.

export const site = {
  name: 'Flemingo International',
  short: 'Flemingo',
  strap: 'The Duty Free People',
  url: 'https://www.flemingo-intl.com',
  founded: 1997,
  // Forms post here once Flemingo supplies an inbox and a Web3Forms key. Empty = preview mode.
  forms: { endpoint: '', accessKey: '', inbox: '' },
  preorder: [
    { label: 'Go Duty Free (India)', href: 'https://godutyfree.in/' },
    { label: 'Flemingo Duty Free pre-order', href: 'http://flemingodutyfree.com/' },
  ],
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/Flemingo-International-984505715013182' },
    { label: 'X (Twitter)', href: 'https://twitter.com/FlemingoIndia' },
    { label: 'Instagram', href: 'https://www.instagram.com/flemingodutyfreeindia/' },
  ],
};

export const offices = [
  {
    id: 'dubai', role: 'Head office', city: 'Dubai', country: 'United Arab Emirates', code: 'DXB',
    lines: ['PO Box 61239', 'Jebel Ali Free Zone', 'Dubai, UAE'],
    phone: ['+971 4 880 9930', '+971 4 887 1132'], fax: '+971 4 880 9440',
  },
  {
    id: 'sri-lanka', role: 'Regional head office', city: 'Seeduwa', country: 'Sri Lanka', code: 'CMB',
    lines: ['TZ Tower, No 881', 'Negombo Road, Liyanage Mulla', 'Seeduwa, Sri Lanka'],
    phone: ['+94 11 469 6969'], fax: '+94 11 469 6930',
  },
  {
    id: 'india', role: 'India office', city: 'Navi Mumbai', country: 'India', code: 'BOM',
    lines: ['D-72, TTC Industrial Area, MIDC', 'Turbhe, Navi Mumbai 400 705', 'India'],
    phone: ['+91 22 6626 9999'], fax: '+91 22 2767 2718',
  },
];

export const nav = [
  {
    label: 'Company', href: '/the-company/overview',
    items: [
      { label: 'Overview', href: '/the-company/overview', note: 'Who we are, since 1997' },
      { label: 'Mission & values', href: '/the-company/vision-values', note: 'Passion, People, Agility, Trust, Integrity' },
      { label: 'Milestones', href: '/the-company/milestones', note: 'From Nairobi to the world' },
      { label: 'Expertise', href: '/the-company/expertise', note: 'How we plan a store' },
      { label: 'Board of directors', href: '/the-company/board-of-directors', note: 'Leadership' },
      { label: 'Our investors', href: '/the-company/our-partners', note: 'Samena, Cartesian, Samara and more' },
      { label: 'CSR', href: '/the-company/csr', note: 'The Flemingo Foundation' },
    ],
  },
  {
    label: 'Business', href: '/our-business',
    items: [
      { label: 'Formats', href: '/our-business', note: 'Every crossing we serve' },
      { label: 'Our stores', href: '/our-business/our-stores', note: 'Duty free, diplomatic, duty paid, boutique, F&B' },
      { label: 'Cruise lines & ships', href: '/our-business/cruise-ships', note: '13 cruise lines' },
      { label: 'Our presence', href: '/our-presence', note: 'Where we operate' },
    ],
  },
  {
    label: 'Shop & travel', href: '/product-service/our-brands',
    items: [
      { label: 'Our brands', href: '/product-service/our-brands', note: 'From Aberfeldy to Zenith' },
      { label: 'Know your allowance', href: '/product-service/know-your-allowance', note: 'Customs allowances by country' },
      { label: 'Pre-order', href: '/product-service/pre-order', note: 'Reserve and collect' },
      { label: 'Feedback', href: '/product-service/feedback', note: 'Tell us about your visit' },
    ],
  },
  {
    label: 'People', href: '/people/working-at-flemingo',
    items: [
      { label: 'Working at Flemingo', href: '/people/working-at-flemingo', note: 'Training and growth' },
      { label: 'Our culture', href: '/people/our-culture', note: 'People first' },
      { label: 'Career verticals', href: '/people/career-choices-verticals', note: 'Twenty paths' },
      { label: 'Career opportunities', href: '/people/career-opportunities', note: 'Open roles' },
    ],
  },
  {
    label: 'Media', href: '/media/news-events',
    items: [
      { label: 'News & events', href: '/media/news-events', note: 'From our stores' },
      { label: 'Press', href: '/media/press', note: 'Flemingo in the trade press' },
      { label: 'Gallery', href: '/media/gallery', note: 'Stores, promotions, events' },
    ],
  },
];

export const company = {
  overview: [
    'Flemingo International is a Dubai-based duty free and travel retail operator with a focus on emerging markets.',
    'Flemingo began in 1997, when it saw the potential in the trade routes between East Africa and the Middle East. It opened its first outlet in Africa and its distribution business in Dubai, then expanded further across Africa. In 2003 Flemingo entered Asia with its first outlet in India.',
    'In 2010 Flemingo acquired Baltona and entered Europe, followed by Iris Ekspres, the Turkey-based inflight duty free operator. In 2013 it acquired Chacalli-De Decker, a specialist in supplying duty and tax free goods to diplomats, UN organisations and military missions. In 2014 Harding Retail became part of the Flemingo group.',
    'Flemingo runs duty free shops at airports, on cruise ships, at land borders, downtown and in seaports; UN commissary shops and diplomatic duty free; inflight supply; and convenience stores, food and beverage and luxury retail at airports.',
  ],
  mission: [
    'To be the preferred travel retail and duty free operator for our customers, landlords and investors, and to develop the skills of our employees so that we provide a retail shopping experience of the highest standards.',
    'To keep building a service-oriented culture, driven by highly motivated, focused teams that specialise in separate departments.',
    'To keep developing the skills of our employees and to give them unending opportunities to learn and grow at Flemingo.',
  ],
  values: [
    { name: 'Passion', line: 'For the traveller, the store and the brands we carry.' },
    { name: 'People', line: 'Our teams are the driving force behind the business.' },
    { name: 'Agility', line: 'Built in emerging markets, where change is the constant.' },
    { name: 'Trust', line: 'With landlords, brand partners, investors and customers.' },
    { name: 'Integrity', line: 'International standards, consistently, in every market.' },
  ],
  expertise: [
    'We conceive and build our shops around the flow of traffic in each location and the ambience already there. We study the kinds of traveller passing through, so the products on display are the ones most useful to them. The approach is the same for duty free and duty paid stores worldwide.',
    'We support our partner brands closely, selling their products on our platform and taking them into new markets.',
    'Customers sit at the centre of every decision, which makes our service as much our product as the goods themselves. We survey customers regularly, and work closely with suppliers and strategically placed warehouses to understand the whole buyer and retailer relationship in our sector.',
    'As a global operator we also stay regional: local knowledge, culture and sensibilities are part of the core business plan, not an afterthought. We use current technology for customer engagement and for fast, efficient check-outs.',
    'Together these practices have made Flemingo a leading player in realising challenging international travel retail concepts, especially in emerging markets.',
  ],
  quote: 'The journey of a thousand miles begins with one step.',
  milestones: [
    { year: '1997 to 2002', items: ['Started operations in Africa', 'Distribution business in the Middle East', 'UN commissary shops in Nairobi'] },
    { year: '2003', items: ['Entry into the Indian duty free market'] },
    { year: '2003 to 2004', items: ['Seaport operations in India'] },
    { year: '2005 to 2006', items: ['Expansion into Africa', 'Airport and border shop operations in India'] },
    { year: '2007', items: ['Investment from Samara Capital'] },
    { year: '2008', items: ['DFS partnership for Mumbai airport'] },
    { year: '2010', items: ['Acquisitions in Poland, Romania and Cape Verde'] },
    { year: '2011', items: ['Acquisition in Turkey', 'Greenfield expansion into Sri Lanka'] },
    { year: '2013', items: ['Acquisition of Chacalli-De Decker, Belgium', 'Greenfield entry into Morocco'] },
    { year: '2014', items: ['Investment from Samena Capital and Cartesian', 'Acquisition of Harding Brothers'] },
    { year: '2016', items: ['Award of the Carnival US contract'] },
  ],
  board: [
    {
      name: 'Atul Ahuja', role: 'Chief Executive Officer',
      bio: 'Atul Ahuja partnered with Flemingo in 2003 and set up the Indian duty free business. A visionary and a true value-builder, he remains the driving force behind Flemingo’s growth, identifying the opportunities, especially inorganic ones, through which the company can grow.',
    },
  ],
  investors: [
    {
      name: 'Samena Capital', since: '2014',
      text: [
        'Samena Capital is a principal investment group focused on the Subcontinent, Asia, the Middle East and North Africa (the SAMENA region). It invests in stable, mature private and public companies across Asia and the Middle East.',
        'Samena invested in Flemingo in 2014 and provides strategic guidance on its growth, with access to its network of entrepreneurs, business families and policymakers.',
      ],
    },
    {
      name: 'Cartesian Capital Group', since: '2014',
      text: [
        'Cartesian Capital was founded in 2006 by Peter Yu and the senior management team of AIG Capital Partners. It is a global private equity firm with proven expertise in helping closely held companies expand internationally, with a long record of investing around the world, including in Flemingo in 2014.',
      ],
    },
    {
      name: 'Samara Capital', since: '2007',
      text: [
        'Samara Capital is an entrepreneurially run, India-focused private equity fund that works with entrepreneurs and management teams as co-owners of the business. It has a strong focus on consumer and retail.',
        'Samara supports Flemingo on business strategy, financial structuring and financing, the evaluation of growth through M&A, internal controls and corporate governance.',
      ],
    },
    {
      name: 'Albright Capital Management', since: null,
      text: [
        'Albright Capital Management is an independent investment adviser focused on special situations in global emerging and frontier markets. It is affiliated with former US Secretary of State Madeleine K. Albright and the Albright Stonebridge Group. Its approach is value-based, often contrarian, and run by an investment team with interdisciplinary skills across emerging markets.',
      ],
    },
    {
      name: 'CDIB Capital International', since: '2013',
      text: [
        'CDIB Capital International was established in 2006 as the private equity arm of China Development Financial, to deploy capital outside Taiwan and build a regional private equity business. It invests in growth companies capitalising on cross-market opportunities in Asia-Pacific.',
        'CDIB Capital invested in Flemingo Mezzanine Capital in 2013 and provides strategic guidance on Flemingo’s growth.',
      ],
    },
  ],
  csr: [
    {
      title: 'The Music Project for Children', place: 'Sri Lanka', years: 'April 2016 to March 2017',
      text: [
        'The Flemingo Foundation, Flemingo’s CSR arm, partnered with The Music Project to sponsor music education for the children of Lakdas De Mel College, Kurunegala: weekly classes, holiday and festival programmes, competitions and the biannual UNITE orchestra residential workshop, where children from all the project’s schools come together.',
        'Inspired by Venezuela’s El Sistema, The Music Project gives children whose lives may have been affected by poverty, war or abuse a therapeutic, holistic way to excel. It links children of the north and south through music, so that two orchestral communities perform and learn together.',
      ],
    },
    {
      title: 'Educate to Protect', place: 'Sri Lanka', years: 'Since September 2013',
      text: [
        'With local partner Inner Wheel District 322, an educational and humanitarian mission to raise awareness of silent child abuse among Sri Lankan schoolchildren, parents and educators, and to share the 1929 emergency number in coordination with the Child Protection Authority of Sri Lanka.',
        'The programme has reached more than 25,000 children and 5,800 adults. Between January and June 2015 alone, 15 sessions across Habarana, Tangalle, Pamunugama, Matale, Mulativu, Horowpathana, Tudella, Kurunegala, Uswetakeiyawa, Kandana and Piliyandala reached about 6,400 children and 1,857 adults.',
      ],
    },
    {
      title: 'Project Inspire', place: 'Chennai, India', years: null,
      text: [
        'With SOS Children’s Villages in Chennai, the Flemingo Foundation adopts exceptional underprivileged children academically and sponsors their education, with Flemingo as their backbone and a potential future employer.',
      ],
    },
    {
      title: 'Technology for child education', place: 'Mumbai, India', years: '2018',
      text: [
        'The Flemingo Foundation partnered with the Akanksha Foundation to bring technology into child education in Mumbai, setting up a school computer lab for children from low-income communities.',
      ],
    },
  ],
};

// The crossings: every format Flemingo runs, in the old site's own grouping.
export const crossings = [
  {
    id: 'airports', name: 'Airports, seaports and land borders', short: 'Air, sea, land',
    doc: 'Boarding pass', code: 'DEP',
    text: 'Duty free stores at airports, seaports and border crossings, planned around each location’s flow of travellers and stocked for the people who pass through.',
    lines: ['Departures and arrivals', 'Seaport terminals', 'Land border crossings'],
    photo: 'format-liquor-wall',
  },
  {
    id: 'cruise', name: 'Cruise retail', short: 'At sea',
    doc: 'Cabin card', code: 'SEA',
    text: 'Shops on board cruise ships through Harding Retail, a Flemingo company, serving thirteen cruise lines from Carnival to Viking.',
    lines: ['Onboard boutiques', '13 cruise lines', 'Carnival US contract, 2016'],
    photo: 'banner-cruise-ship', href: '/our-business/cruise-ships',
  },
  {
    id: 'inflight', name: 'Inflight retail', short: 'In the air',
    doc: 'Seat number', code: 'AIR',
    text: 'Duty free on board, from inflight supply to concessions with airlines, including Iris Ekspres in Turkey and a five-year Jet Airways concession on selected routes.',
    lines: ['Inflight supply', 'Airline concessions', 'Iris Ekspres, Turkey'],
    photo: 'inflight-jet-airways',
  },
  {
    id: 'diplomatic', name: 'Diplomatic and UN duty free', short: 'For missions',
    doc: 'Diplomatic ID', code: 'DIP',
    text: 'Downtown stores for diplomats, envoys, UN organisations and military missions, from percolators to fine spirits, with an online service that delivers to the door.',
    lines: ['Downtown diplomatic stores', 'UN commissary shops', 'Chacalli-De Decker, Belgium'],
    photo: 'format-diplomatic',
  },
  {
    id: 'speciality', name: 'Speciality and duty paid', short: 'Every traveller',
    doc: 'Any passenger', code: 'PAX',
    text: 'Fashion, luxury, electronics, books, supermarkets and convenience, including our duty paid brands Starter, Xpress and Xpress Book.',
    lines: ['Fashion and luxury boutiques', 'Electronics and books', 'Starter, Xpress, Xpress Book'],
    photo: 'format-convenience',
  },
  {
    id: 'fnb', name: 'Food and beverage', short: 'Before you fly',
    doc: 'Any passenger', code: 'F&B',
    text: 'Cafés and food and beverage outlets at airports, so the wait before a journey is part of it.',
    lines: ['Airport cafés', 'Lounges and bars', 'Grab and go'],
    photo: 'format-coffee-corner',
  },
];

export const storeFormats = [
  {
    name: 'Duty free', photo: 'format-duty-free-bright',
    text: 'Duty free stores in airports and seaports of every size, each planned to give customers a world-class shopping experience on every visit. The range is chosen for the customers who pass through and for the trends of the place.',
  },
  {
    name: 'Diplomatic duty free', photo: 'format-diplomatic-2',
    text: 'Stores run specially for diplomats and envoys, carrying everything from percolators to branded spirits. An online diplomatic service brings a taste of home to their doorstep.',
  },
  {
    name: 'Duty paid', photo: 'format-convenience',
    text: 'Three duty paid brands, Starter, Xpress and Xpress Book, offering convenience and household products, including books: convenience, value and choice under one roof, with service that brings people back.',
  },
  {
    name: 'Boutique', photo: 'format-duty-free-floor',
    text: 'The one-stop shop for fashion: products and accessories for the discerning traveller, straight from the fashion capitals of Paris, London, Milan and New York.',
  },
  {
    name: 'Food and beverage', photo: 'format-coffee-corner',
    text: 'Cafés and food and beverage outlets serving travellers at the airport.',
  },
];

export const regions = [
  { name: 'Africa', note: 'Where Flemingo began in 1997: UN commissary shops in Nairobi, airport and border stores, and stores in Cape Verde since 2010.', places: ['Kenya', 'Cape Verde', 'Morocco', 'Rwanda', 'Zambia', 'Uganda', 'Burundi', 'Mozambique', 'South Africa', 'Ghana', 'Mauritius'] },
  { name: 'Middle East', note: 'Head office and distribution in the Jebel Ali Free Zone, Dubai.', places: ['United Arab Emirates', 'Lebanon'] },
  { name: 'Indian subcontinent', note: 'In India since 2003, with Go Duty Free stores at its airports and the regional head office in Sri Lanka.', places: ['India', 'Sri Lanka', 'Maldives', 'Nepal'] },
  { name: 'Europe', note: 'Through Baltona (Poland) since 2010, inflight in Turkey and diplomatic supply from Belgium.', places: ['Poland', 'Romania', 'Turkey', 'Belgium', 'Ukraine', 'United Kingdom', 'Netherlands', 'France', 'Germany', 'Italy', 'Cyprus'] },
  { name: 'Americas, Australia and at sea', note: 'Cruise retail through Harding Retail, from the Caribbean to Australia, and stores in Latin America.', places: ['USA', 'Brazil', 'St Maarten', 'Australia'] },
];

export const people = {
  working: [
    'Our training and development programmes prepare every employee to international standards, so that we deliver excellent customer service at all times and in all places.',
    'Strong decentralised teams work alongside central teams for logistics, information services, finance and business development: a healthy balance of freedom and discipline that lifts the productivity of the whole workforce.',
    'Flemingo aims for excellent service at every touchpoint, so the skills it takes are taught to every employee from the start of their time with us.',
  ],
  training: [
    { name: 'Product and brand knowledge', text: 'Every team learns the products and the stories of the brands on the shelf.' },
    { name: 'Culturally specific selling', text: 'How to serve travellers from many cultures, the way each would want to be served.' },
    { name: 'Local language training', text: 'Speaking to customers in their own language, and much more.' },
  ],
  afterTraining: 'After training, the development process begins. It continues for as long as people are with us, and serves them well beyond.',
  better: 'We simply believe there is no end to getting better.',
  environment: 'The work environment is proactive, prudent and fun. Reward and recognition programmes and performance-based incentives motivate the teams further.',
  culture: [
    'People are the most important part of Flemingo.',
    'A strong focus on people helps the company grow and reach its objectives more easily and more surely than any other way. That is why we promote a culture that is people-centric rather than coldly work-centric.',
  ],
  beliefs: [
    'Work will follow as long as the employees are happy.',
    'A team will follow as long as the individuals are happy.',
    'That is the way Flemingo performs. That is how we succeed.',
  ],
  careerIntro: [
    'Flemingo offers multiple career paths that reflect the needs of our business and the aspirations and life stages of the people in it.',
    'Our people bring a wide range of skills and backgrounds, the ingredients of high performance. Choose the skills that interest you and see where they lead.',
  ],
  verticals: ['Procurement', 'Operations', 'Luxury', 'Admin', 'Business development', 'Customer service', 'Diplomatic', 'Projects', 'Sales', 'Liaison officer', 'Logistics', 'Purchasing', 'Marketing', 'Retail', 'Finance and accounts', 'Retail operations', 'Travel essentials', 'Supply chain', 'HR', 'Information systems'],
  qualities: [
    'A passion for luxury retail',
    'Results-oriented and able to manage ambiguity',
    'A high achiever with proven leadership skills',
    'Strong interpersonal skills, with sensitivity and savvy for a multicultural environment',
    'Works well in cross-functional teams',
    'Copes well with change',
    'An experienced problem solver who can handle several priorities',
    'Excellent communication skills',
  ],
  life: 'As one of the fastest growing travel retail and duty free operators, Flemingo offers excellent opportunities to people who are passionate and driven: an international work environment that is fast-paced, dynamic and encouraging, with focused training, reward and recognition, and plenty of time to recharge.',
  openings: [
    { code: 'FLIM2020', title: 'Import assistant', country: 'UAE', city: 'Dubai' },
    { code: 'FLCG2020', title: 'Category assistant', country: 'UAE', city: 'Dubai' },
    { code: 'FLSL2020', title: 'Sales coordinator', country: 'UAE', city: 'Dubai' },
    { code: 'FLCV2001', title: 'Sales executive, liquor', country: 'UAE', city: 'Dubai' },
  ],
};

export const feedbackLocations = ['Australia', 'Belgium', 'Brazil', 'Burundi', 'Cape Verde', 'Cyprus', 'France', 'Germany', 'Ghana', 'India', 'Italy', 'Kenya', 'Lebanon', 'Maldives', 'Morocco', 'Mozambique', 'Netherlands', 'Poland', 'Romania', 'Rwanda', 'South Africa', 'Sri Lanka', 'St Maarten', 'Turkey', 'UAE', 'Uganda', 'Ukraine', 'United Kingdom', 'USA', 'Zambia'];

export const recentPress = [
  { title: 'Flemingo Duty Free wins multi-airport duty free, speciality retail and F&B contract in Cape Verde', source: 'The Moodie Davitt Report', date: 'May 2025', place: 'Cape Verde', href: 'https://moodiedavittreport.com/flemingo-duty-free-wins-multi-airport-duty-free-specialist-retail-and-fb-contract-in-cape-verde/' },
  { title: 'Flemingo Duty Free opens its first store at Spain’s Tarragona cruise port', source: 'TRBusiness', date: 'July 2026', place: 'Tarragona', href: 'https://www.trbusiness.com/regional-news/europe/flemingo-duty-free-opens-first-retail-store-at-spains-tarragona-cruise-port/281907' },
];
