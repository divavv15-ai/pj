/* START: page data for the full ProJenius public route set. */
const expandedPages = {
  about: {
    eyebrow:'ABOUT PROJENIUS',title:'Building technology',highlight:'that moves things forward.',
    lead:'We build practical products and software, support innovation, and help people learn by doing.',
    heroMark:'P',
    image:'WhoWeAre_1-IOJVProz.webp',alt:'ProJenius team and learners at an innovation event',
    intro:'ProJenius grew from an engineering idea into a product development and learning team based in Madurai.',
    sections:[{title:'Our journey',steps:['2023 — G-Nut innovation begins as an engineering project.','2024 — Product development and refinement turn early ideas into more complete prototypes.','Today — ProJenius works across software, hardware, IoT, product development, and practical learning.']},{title:'Leadership team',items:[['Founder and CEO','Leading ProJenius product development, innovation, and the company journey.','LeadershipTeam_1-C9rh0B0G.webp'],['Co-Founder and CTO','Overseeing technology and product development, guiding teams to build practical solutions.','LeadershipTeam_2-B5sPU3y6.webp'],['Innovation and mentorship','Supporting student startups with planning, product thinking, and sustainable growth.','LeadershipTeam_3-BwNwdw_p.webp']]},{title:'What we work across',items:[['Engineering','Hardware, embedded systems, IoT, and product development.'],['Software','Web, mobile, business software, and AI solutions.'],['Learning','Courses, internships, mentorship, and workshops.']]}],
    magazinePages:['OurMagazine_1-DuoXswfY.webp','OurMagazine_2-BrFCNO1X.webp','OurMagazine_3-C9b2l75i.webp','OurMagazine_4-8mHwx16E.webp','OurMagazine_5-DaBBCaHw.webp','OurMagazine_6-CfyzMboJ.webp','OurMagazine_7-c2m-y3ar.webp','OurMagazine_8-BZSNn3Da.webp','OurMagazine_9-_F_UXBAZ.webp','OurMagazine_10-CzawhpB_.webp','OurMagazine_11-_F6WNAKv.webp','OurMagazine_12-CB3Dst6H.webp','OurMagazine_13-DF1Ucans.webp','OurMagazine_14-rVdLY3Jw.webp','OurMagazine_15-BQl7K0rL.webp','OurMagazine_16-RCgzKmvt.webp','OurMagazine_17-BJtCamxL.webp','OurMagazine_18-ycI12uwY.webp','OurMagazine_19-B4LHVdUu.webp','OurMagazine_20-Br5scI8o.webp','OurMagazine_21-Da1eEGSP.webp','OurMagazine_22-Dpi7Rykr.webp','OurMagazine_23-8c4EVrNF.webp','OurMagazine_24-DJpxm7xV.webp','OurMagazine_25-DpVzFClO.webp'],
    faq:[['Where is ProJenius based?','ProJenius Innovation Technology is based in Madurai, Tamil Nadu.'],['What does the team work on?','Product development, software, hardware, IoT, embedded systems, and technology learning.']]
  },
  solutions: {
    eyebrow:'SERVICES',title:'Technology solutions for',highlight:'what’s next.',
    lead:'From MVP development and IoT products to custom software and practical learning, turn an idea into working technology.',
    image:'HomeHero_5-BpXJkoba.webp',alt:'ProJenius team reviewing a practical technology project',
    intro:'Explore the service paths that bring product engineering, software, hardware, and learning together.',
    sections:[{title:'Software and engineering',items:[['Software Development','Websites, mobile apps, business software, and AI.','HomeHero_3-DlzngEHb.webp'],['Hardware and Embedded Systems','Firmware, electronics, sensors, and connected devices.','Projects_5-DftakknT.webp'],['PCB Design and Fabrication','Schematics, board layout, fabrication coordination, and testing.','OurWorkAndEngineering_1-BiTNuIcm.webp'],['Rapid Prototyping','Product design, 3D parts, electronics, and working builds.','Products_2-DzTAoYQx.webp']]},{title:'Learning and innovation',items:[['Courses','Practical technology courses and project learning.','OurTrainingProgram_1-DOYUE3xt.webp'],['Internships','Guided learning through live projects and mentorship.','OurTrainingProgram_5-Df9avgCW.webp'],['Workshops','Hands-on sessions planned for your institution.','WorkshopGallery_1-r_CrMjXF.webp'],['Startup and Innovation','Product development support from an idea to a prototype.','WhoWeAre_1-IOJVProz.webp']]}],
    faq:[['Not sure which service fits?','Describe the problem or idea and the team can recommend a useful first step.']]
  },  development: {
    eyebrow: 'SOFTWARE DEVELOPMENT', title: 'Software that works for', highlight: 'real people.',
    lead: 'Websites, mobile applications, business software, and AI tools shaped around your goals, users, and existing systems.',
    image: 'HomeHero_3-DlzngEHb.webp', alt: 'ProJenius team reviewing a technology project',
    intro: 'We start with the business problem and the people who will use the solution. Then we design, build, test, and improve software that can grow with your work.',
    sections: [
      {title:'What we build',items:[['Websites and portals','Responsive business websites, dashboards, customer portals, and internal tools.'],['Mobile applications','Android and cross-platform apps with clear user journeys and practical integrations.'],['Custom software','Workflow, inventory, reporting, and operations software that fits your process.'],['AI and automation','Useful automation and AI features connected to real business tasks.']]},
      {title:'A clear path from idea to launch',steps:['Understand the goal, users, and constraints.','Map the experience and agree on a workable scope.','Build in reviewable stages and test on real devices.','Launch, measure, and support the next improvements.']}
    ], faq:[['Can you work from an early idea?','Yes. We can help clarify requirements and shape a first version before development starts.'],['Can you connect software to hardware or IoT?','Yes. Software, embedded systems, and connected devices can be planned as one product.']]
  },
  hardware: {
    eyebrow:'HARDWARE & EMBEDDED SYSTEMS',title:'Devices that connect',highlight:'to the real world.',
    lead:'Embedded firmware, sensors, electronics, connectivity, and device software designed to work together.',
    image:'Projects_5-DftakknT.webp',alt:'ProJenius connected sensor and embedded systems prototype',
    intro:'From a first circuit to a connected prototype, we bring electronics and software together around the job the device needs to do.',
    sections:[{title:'What we engineer',items:[['Embedded firmware','Microcontroller firmware, device logic, communications, and control.'],['IoT devices','Connected sensors and devices that collect, send, and act on useful data.'],['Electronics integration','Sensors, displays, drivers, power, and communication modules assembled into a working system.'],['Testing and refinement','Bench testing and iteration to improve reliability and usability.']]},{title:'Our engineering flow',steps:['Define what the device must sense, control, or communicate.','Select components and design the system architecture.','Build firmware and integrate electronics.','Test the prototype and refine the design.']}],faq:[['Can you work with an existing prototype?','Yes. We can review an existing build, troubleshoot it, and plan improvements.']]
  },
  pcb: {
    eyebrow:'PCB DESIGN & FABRICATION',title:'From circuit idea to',highlight:'board that works.',
    lead:'Schematics, component selection, PCB layout, fabrication coordination, assembly, and testing for product development.',
    image:'OurWorkAndEngineering_1-BiTNuIcm.webp',alt:'ProJenius circuit board and product engineering work',
    intro:'A PCB is designed around the full product: its components, enclosure, power, signals, and the way it will be assembled and tested.',
    sections:[{title:'PCB services',items:[['Circuit schematics','Translate requirements into clear, reviewable circuit diagrams.'],['Component selection','Choose components based on availability, electrical needs, and intended use.'],['Board layout','Plan routing, footprints, connectors, and board shape for the product.'],['Prototype and test','Prepare boards for fabrication and help validate the first build.']]},{title:'What we need to begin',steps:['Your project goal and a short description of the circuit.','Any preferred components, size limits, or enclosure details.','Power, input/output, communication, and quantity requirements.','Your timeline and what you need delivered.']}],faq:[['Can you help if I only have a rough circuit idea?','Yes. We can help shape the requirements before the layout begins.']]
  },
  prototype: {
    eyebrow:'RAPID PROTOTYPING',title:'Make the idea',highlight:'tangible.',
    lead:'3D design, enclosures, electronics, and functional prototypes that help you test an idea in the real world.',
    image:'Products_2-DzTAoYQx.webp',alt:'ProJenius IoT learning kit and product prototype components',
    intro:'A prototype makes it easier to see what works, find what needs to change, and move toward a product with confidence.',
    sections:[{title:'From concept to prototype',items:[['Product requirements','Clarify what the product should do and who will use it.'],['3D design','Shape parts, enclosures, and assemblies for fit and function.'],['Electronics and firmware','Bring sensors, boards, power, and embedded software together.'],['Build and validate','Assemble a working prototype and review it against the requirements.']]},{title:'Prototype process',steps:['Share the idea, sketches, or current build.','Agree on function, size, materials, and key constraints.','Develop the design and build the first version.','Test, learn, and plan the next iteration.']}],faq:[['Can you build a prototype from a sketch?','Yes. A sketch or problem statement is enough to begin a first discussion.']]
  },
  courses: {
    eyebrow:'COURSES · LEARNING & DEVELOPMENT',title:'Build skills through',highlight:'real-world programs.',
    lead:'Practical technology learning in software, AI, IoT, embedded systems, and product development.',
    heroMark:'✳',
    image:'OurTrainingProgram_1-DOYUE3xt.webp',alt:'ProJenius mentor teaching a hands-on technology class',
    intro:'Explore practical learning paths led by mentors. Course schedules and availability can change, so contact the team for the latest batch details.',
    courseCards:[['Software Development','Web development, programming foundations, and full-stack project work.','Software'],['AI and Machine Learning','Core concepts, tools, and guided practical projects.','AI'],['IoT and Embedded Systems','Sensors, microcontrollers, connectivity, and automation through building.','IoT'],['PCB and Product Development','Electronics, prototyping, and the path from idea to working product.','Product'],['Career Readiness','Project portfolios, interview preparation, and guided next steps.','Career']],
    faq:[['Are new courses announced on this page?','Yes. Contact the team if you want to hear about upcoming course schedules.'],['Can I ask for a course not listed here?','Yes. Share the topic and your current experience so the team can suggest a suitable path.']]
  },
  internship: {
    eyebrow:'INTERNSHIPS',title:'Build experience',highlight:'with live projects.',
    lead:'Guided internship programmes for students and freshers, with project work, mentor support, and online, offline, or hybrid options.',
    image:'OurTrainingProgram_5-Df9avgCW.webp',alt:'Students learning programming and working on practical projects',
    intro:'Internships are shaped around the learner’s current skills, goals, and programme availability. Ask the team about duration, eligibility, and upcoming openings.',
    sections:[{title:'What the programme can include',items:[['Guided project work','Learn by working through practical tasks and project milestones.'],['Mentor support','Get feedback and direction while you build.'],['Flexible format','Ask about online, offline, and hybrid options.'],['Career preparation','Develop project communication and a stronger portfolio.']]},{title:'Areas to explore',items:[['Full-stack development','Web applications and software projects.'],['AI and data','Applied AI/ML concepts and project workflows.'],['IoT and embedded systems','Electronics, firmware, and connected devices.'],['Product development','Design, prototyping, and testing.']]}],faq:[['Who can apply?','The programme is designed for students and freshers. Contact the team to confirm current eligibility.']]
  },
  workshop: {
    eyebrow:'WORKSHOPS',title:'Practical sessions for',highlight:'your students.',
    lead:'One-day workshops, hands-on bootcamps, department programmes, and institution or club workshops.',
    image:'WorkshopGallery_1-r_CrMjXF.webp',galleryTitle:'Workshop gallery',alt:'ProJenius delivering a hands-on campus workshop',
    intro:'Workshop topics and formats can be adapted to a group’s level, schedule, and learning goals.',
    sections:[{title:'Workshop formats',items:[['One-day workshop','An intensive practical learning experience focused on a specific topic.'],['Hands-on bootcamp','A multi-session experience combining learning and project building.'],['Department workshop','A programme aligned with a department and its students.'],['Institution or club workshop','A custom session planned around your group and schedule.']]},{title:'Workshop areas',items:[['IoT and connected products','Sensors, microcontrollers, and connected systems.'],['AI and software','Practical applications, tools, and guided activities.'],['Robotics and embedded systems','Electronics, control, and working prototypes.'],['Product development','Design thinking, prototyping, and testing.']]}],gallery:['WorkshopGallery_1-r_CrMjXF.webp','WorkshopGallery_2-BfFFleOQ.webp','WorkshopGallery_3-CdnNUmau.webp','WorkshopGallery_4-BRIo8laQ.webp','WorkshopGallery_5-BjROSFBp.webp','WorkshopGallery_6-Cv0BOtWU.webp'],faq:[['Can the workshop be customized?','Yes. Share the audience, duration, location, and topic so the team can plan a suitable format.']]
  },
  guidance: {
    eyebrow:'CAREER GUIDANCE',title:'A clearer next step for',highlight:'your tech career.',
    lead:'Get practical direction on your learning plan, projects, portfolio, and job-search preparation.',
    image:'CareerGuidanceHero_2-DpBeCNnF.webp',alt:'Learner preparing for a technology career with ProJenius guidance',
    intro:'A guidance session can help you understand where you are now, choose a realistic learning path, and identify the next actions to take.',
    sections:[{title:'What you can work through',items:[['Career direction','Explore roles and paths that fit your interests.'],['Skills roadmap','Choose what to learn next and in what order.'],['Project portfolio','Plan projects that show what you can do.'],['Interview preparation','Work on communication, technical practice, and readiness.']]},{title:'Before your session',steps:['Share your current education or experience.','Tell us the roles or areas you are considering.','Bring questions about skills, projects, or applications.','Leave with practical next steps.']}],faq:[['Is this only for experienced developers?','No. Students and early-career learners can ask about their next steps too.']]
  },
  startup: {
    eyebrow:'STARTUP & INNOVATION',title:'From an idea to a',highlight:'working product.',
    lead:'Product development support for early ideas, founders, and teams that need help turning a problem into a tested solution.',
    image:'WhoWeAre_1-IOJVProz.webp',alt:'ProJenius team supporting product innovation',
    intro:'Start with the problem and the people affected. ProJenius can help shape the idea, explore the product, and plan the technology needed to build it.',
    stageTabs:[['Your idea','Start with an early concept, a product idea, or a problem.'],['The problem','Understand who needs the solution and why.'],['Connections','Bring product, technology, and mentor support together.'],['Prototype','Build and test a practical first version.'],['Complete product','Refine the product toward real-world use.']],
    sections:[{title:'Support across the journey',items:[['Clarify the idea','Understand the problem, user, and intended outcome.'],['Explore feasibility','Review the technology, risks, and constraints.'],['Build a prototype','Develop electronics, software, and product form.'],['Prepare the next stage','Plan testing, refinement, and a route toward launch.']]},{title:'Product pathways',steps:['Problem and user discovery.','Product requirements and concept.','Prototype, PCB, software, and embedded development.','Testing, iteration, and launch planning.']}],faq:[['Do I need a complete business plan?','No. Bring the idea or problem you want to solve; the first conversation can help shape the next step.']]
  },
  products: {
    eyebrow:'PRODUCTS & INNOVATIONS',title:'Built by ProJenius,',highlight:'used in the real world.',
    lead:'Products and prototypes developed to solve practical problems across agriculture, learning, and connected technology.',
    image:'Products_1-BjnRCQbm.webp',alt:'Groundnut processing and grading machine developed with ProJenius',
    intro:'Each product begins with a real problem. Explore the product concepts, working prototypes, and engineering services behind them.',
    productCards:[['Groundnut Processing and Grading Machine','A product development project exploring shelling, separation, sorting, grading, and measurement.','Products_1-BjnRCQbm.webp'],['ProJenius IoT Learning Kit','Hands-on learning with sensors, microcontrollers, connectivity, and automation.','Products_2-DzTAoYQx.webp'],['Smart Baby Monitor','A connected product concept combining sensing and monitoring.','Products_3-CH1uf6nD.webp']],
    sections:[{title:'How we build a product',steps:['Understand the problem and intended user.','Design the product and its electronics.','Develop firmware, software, and connected features.','Build and test a working prototype.']}],faq:[['Can ProJenius help build a product from an idea?','Yes. The team can work across product planning, software, PCB, hardware, and prototyping.']]
  },
  news: {
    eyebrow:'NEWS & INSIGHTS',title:'Stories, updates, and',highlight:'what we are building.',
    lead:'Workshops, events, project updates, and practical insights from the ProJenius team.',
    image:'HighlightsAndUpdates_1-DSJHm7ni.webp',alt:'ProJenius at an innovation and technology event',
    intro:'Browse updates from our learning programmes, product development work, and community partnerships.',
    newsCards:[['IoT Fundamentals and Smart Product Development','Workshop','HighlightsAndUpdates_3-C7r3DjCe.webp'],['Startup and Venture Support','Innovation','HighlightsAndUpdates_4-a4LK-nPD.webp'],['Institutional Workshops','Learning','HighlightsAndUpdates_2-Cr_dSYWf.webp'],['CII Connect Madurai','Events','HighlightsAndUpdates_1-DSJHm7ni.webp']],
    faq:[['How can I share a story or partnership idea?','Use the contact page or message the team directly.']]
  },
  contact: {
    eyebrow:'CONTACT PROJENIUS',title:'Let us talk about',highlight:'your next step.',
    lead:'Tell us about a project, course, workshop, or idea. We will help you find the right person to speak with.',
    image:'HomeHero_5-BpXJkoba.webp',alt:'ProJenius team discussing a project with a learner',
    intro:'Use the form to prepare an email to your contact address, or call or WhatsApp directly.',
    form:true
  },
  apply: {
    eyebrow:'INCUBATE AT PROJENIUS',title:'Tell us about',highlight:'your idea.',
    lead:'Share the problem you want to solve and the product you hope to build. Start with what you know today.',
    image:'WhoWeAre_1-IOJVProz.webp',alt:'ProJenius innovation team discussing an idea',
    intro:'This enquiry form opens a prefilled email to your contact address for review and sending.',
    form:true
  },
  notFound: {eyebrow:'PAGE NOT FOUND',title:'That page is not',highlight:'here.',lead:'Use the navigation to find services, products, learning programmes, and recent updates.',sections:[{title:'Explore ProJenius',items:[['Services','Explore software, hardware, PCB, and prototyping.'],['Learning','Explore courses, internships, workshops, and career guidance.'],['Products and projects','See the products and practical engineering work.']]}]},  courseReceipt: {eyebrow:'COURSE ENROLMENT',title:'Course enquiry',highlight:'received locally.',lead:'This static recreation does not process course payments. Contact the team to confirm availability and payment details.',sections:[{title:'What happens next',steps:['The site can prepare an email with your course question.','The ProJenius team confirms the course, schedule, and current fees.','Payment instructions are shared directly by the team.']}],faq:[['Did this page take a payment?','No. This page does not connect to a payment processor or store payment details.']]},
  newsletter: {eyebrow:'NEWSLETTER',title:'News and updates from',highlight:'ProJenius.',lead:'Ask to receive updates about workshops, courses, products, and innovation projects.',intro:'Use the contact form to ask about upcoming ProJenius news and learning programmes.',form:true},
  newsletterConfirm: {eyebrow:'NEWSLETTER',title:'Your update request',highlight:'is ready.',lead:'This static page does not store subscriptions. Contact the team to ask to receive future updates.',form:true},
  newsletterUnsubscribe: {eyebrow:'NEWSLETTER',title:'Manage your',highlight:'email updates.',lead:'This static page does not manage mailing-list subscriptions. Contact the team directly if you want to change your email preferences.',form:true},  terms: {eyebrow:'LEGAL',title:'Terms and',highlight:'conditions.',lead:'Terms for using this website and contacting ProJenius.',sections:[{title:'Website information',paragraphs:['The information on this website is provided for general information about ProJenius services, learning programmes, and products. Details may change as programmes and projects develop.','Please contact the team to confirm current availability, pricing, timelines, eligibility, and scope before making a decision.']},{title:'Use of this website',paragraphs:['Use this website lawfully and do not attempt to disrupt its operation, access restricted systems, or misuse information submitted through its forms.','Project proposals, estimates, course enrolments, and other arrangements are subject to separate written confirmation and terms agreed with the team.']},{title:'Contact',paragraphs:['For questions about these terms, contact divavv15@gmail.com or call 7339600429.']} ]},
  privacy: {eyebrow:'LEGAL',title:'Privacy',highlight:'policy.',lead:'How information shared through this recreated website is handled.',sections:[{title:'Information you provide',paragraphs:['If you use an enquiry form, the details you enter are placed into a draft email on your device. The draft opens in Gmail and is sent only if you choose to press Send.','The static website itself does not store form submissions or operate a database.']},{title:'Links and third-party services',paragraphs:['Links to email, telephone, WhatsApp, maps, and social platforms open those services. Their privacy practices apply when you use them.']},{title:'Contact',paragraphs:['For privacy questions, contact divavv15@gmail.com.']} ]},
  cookies: {eyebrow:'LEGAL',title:'Cookie',highlight:'policy.',lead:'This static recreation does not set analytics or advertising cookies.',sections:[{title:'Local browser storage',paragraphs:['The pages may use standard browser features to run interactive controls. No tracking cookies are added by this site.']},{title:'Third-party links',paragraphs:['If you follow a link to Gmail, WhatsApp, or another external service, that provider may use cookies under its own policy.']} ]},
  courseTerms: {eyebrow:'LEARNING & DEVELOPMENT',title:'Course',highlight:'terms.',lead:'General information for learners exploring ProJenius course programmes.',sections:[{title:'Course details',paragraphs:['Course content, delivery format, schedule, eligibility, and fees may vary by programme and batch. Confirm the current details with the ProJenius team before enrolment.']},{title:'Participation',paragraphs:['Learners are expected to attend scheduled sessions, participate respectfully, and follow instructions for equipment, accounts, and project materials.']},{title:'Fees and changes',paragraphs:['Any payment, refund, batch transfer, or cancellation terms are provided with the specific course offer and should be confirmed before payment.']} ]}
};
/* END: page data for the full ProJenius public route set. */

/* START: shared shell renderer for added pages. */
function expandedEscape(value) {
  return String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
}
function expandedCard([title,text,image]) {
  const photo = image ? `<img src="assets/projenius/${image}" alt="${expandedEscape(title)}" loading="lazy">` : '';
  return `<article class="expanded-card">${photo}<div class="expanded-card__body"><h3>${expandedEscape(title)}</h3><p>${expandedEscape(text)}</p><a class="expanded-arrow" href="contact.html">Explore and ask <span aria-hidden="true">↗</span></a></div></article>`;
}
function renderExpandedPage(root) {
  const page = expandedPages[root.dataset.sitePage];
  if (!page) return;
  document.title = `${page.eyebrow}: ${page.title} ${page.highlight} | ProJenius`;
  const img = page.heroMark ? `<div class="expanded-hero__seal" aria-hidden="true"><div class="expanded-hero__seal-inner"><span>${expandedEscape(page.heroMark)}</span>${page.heroMark === 'P' ? '<i>✳</i>' : ''}</div></div>` : page.image ? `<figure class="expanded-hero__media"><img src="assets/projenius/${page.image}" alt="${expandedEscape(page.alt || page.title)}"><figcaption>ProJenius Innovation Technology</figcaption></figure>` : '';
  const hero = `<section class="expanded-hero${page.heroMark ? ' expanded-hero--seal' : ''}"><div class="expanded-hero__copy"><p class="eyebrow">${expandedEscape(page.eyebrow)}</p><h1>${expandedEscape(page.title)} <span data-reveal-line>${expandedEscape(page.highlight)}</span></h1><p class="expanded-hero__lead">${expandedEscape(page.lead)}</p><a class="button" href="${page.form?'#page-form':'contact/index.html'}">${page.form?'Start a conversation':'Talk to our team'} <span aria-hidden="true">↗</span></a></div>${img}</section>`;
  const intro = page.intro ? `<section class="expanded-intro"><p class="eyebrow">PROJENIUS</p><h2>${expandedEscape(page.intro)}</h2></section>` : '';
  const sections = (page.sections||[]).map(section=>`<section class="expanded-section"><div class="expanded-section__heading"><p class="eyebrow">${expandedEscape(page.eyebrow)}</p><h2>${expandedEscape(section.title)}</h2></div>${section.items?`<div class="expanded-grid">${section.items.map(item=>expandedCard(item)).join('')}</div>`:''}${section.steps?`<ol class="expanded-steps">${section.steps.map((step,index)=>`<li><span>0${index+1}</span><p>${expandedEscape(step)}</p></li>`).join('')}</ol>`:''}${section.paragraphs?`<div class="expanded-copy">${section.paragraphs.map(paragraph=>`<p>${expandedEscape(paragraph)}</p>`).join('')}</div>`:''}</section>`).join('');
  const products = page.productCards ? `<section class="expanded-section"><div class="expanded-section__heading"><p class="eyebrow">PRODUCTS</p><h2>Products on this page</h2></div><div class="expanded-grid">${page.productCards.map(([title,text,image])=>expandedCard([title,text,image])).join('')}</div></section>` : '';
  const courses = page.courseCards ? `<section class="expanded-section"><div class="expanded-section__heading"><p class="eyebrow">LEARN BY DOING</p><h2>Find a learning path</h2><label class="expanded-search"><span>Search courses</span><input type="search" placeholder="Search by course or skill" data-course-search></label><div class="expanded-filters"><button type="button" class="is-active" data-course-filter="all">All</button>${['Software','AI','IoT','Product','Career'].map(name=>`<button type="button" data-course-filter="${name}">${name}</button>`).join('')}</div></div><div class="expanded-grid">${page.courseCards.map(([title,text,category])=>`<article class="expanded-card" data-course-card data-category="${category.toLowerCase()}"><div class="expanded-card__body"><span class="expanded-kicker">${category}</span><h3>${title}</h3><p>${text}</p><a class="expanded-arrow" href="contact.html">Ask about this course ↗</a></div></article>`).join('')}</div></section>` : '';
  const news = page.newsCards ? `<section class="expanded-section"><div class="expanded-section__heading"><p class="eyebrow">UPDATES</p><h2>News and insights</h2><label class="expanded-search"><span>Search updates</span><input type="search" placeholder="Search by title or topic" data-news-search></label><div class="expanded-filters"><button type="button" class="is-active" data-news-filter="all">All updates</button>${[...new Set(page.newsCards.map(item=>item[1]))].map(name=>`<button type="button" data-news-filter="${name.toLowerCase()}">${name}</button>`).join('')}</div></div><div class="expanded-grid">${page.newsCards.map(([title,category,image])=>`<article class="expanded-card" data-news-card data-category="${category.toLowerCase()}"><img src="assets/projenius/${image}" alt="${expandedEscape(title)}" loading="lazy"><div class="expanded-card__body"><span class="expanded-kicker">${category}</span><h3>${title}</h3><a class="expanded-arrow" href="contact.html">Ask about this update ↗</a></div></article>`).join('')}</div></section>` : '';
  const stageTabs = page.stageTabs ? `<section class="expanded-section expanded-stage-section"><div class="expanded-section__heading"><p class="eyebrow">STARTUP PATHWAYS</p><h2>Support stages</h2></div><div class="expanded-stage-tabs" role="tablist" aria-label="Startup support stages">${page.stageTabs.map(([title],index)=>`<button type="button" class="expanded-stage-tab${index===0?' is-active':''}" id="expanded-stage-tab-${index}" role="tab" aria-selected="${index===0}" aria-controls="expanded-stage-panel" data-stage-index="${index}"><span>0${index+1}</span>${title}</button>`).join('')}</div><div class="expanded-stage-panel" id="expanded-stage-panel" role="tabpanel" aria-labelledby="expanded-stage-tab-0"><span class="expanded-kicker">STAGE 01</span><h3>${page.stageTabs[0][0]}</h3><p>${page.stageTabs[0][1]}</p></div></section>` : '';  const magazine = page.magazinePages ? `<section class="expanded-section"><div class="expanded-section__heading"><p class="eyebrow">PROJENIUS PUBLICATION</p><h2>ProJenius Magazine</h2><a class="expanded-arrow" href="assets/projenius/OurMagazine-B0bjbhqg.pdf" target="_blank" rel="noopener noreferrer">Open the 25-page magazine ↗</a></div><div class="expanded-magazine"><button type="button" data-magazine-step="-1" aria-label="Previous magazine page">←</button><figure><img data-magazine-viewer src="assets/projenius/${page.magazinePages[0]}" alt="ProJenius Magazine page 1"><figcaption data-magazine-count>Page 1 of ${page.magazinePages.length}</figcaption></figure><button type="button" data-magazine-step="1" aria-label="Next magazine page">→</button></div><input class="expanded-magazine__range" type="range" min="1" max="${page.magazinePages.length}" value="1" aria-label="Choose magazine page" data-magazine-range></section>` : '';  const gallery = page.gallery ? `<section class="expanded-section"><div class="expanded-section__heading"><p class="eyebrow">IN ACTION</p><h2>${expandedEscape(page.galleryTitle || "Photo gallery")}</h2></div><div class="expanded-gallery">${page.gallery.map((image,index)=>`<button type="button" class="expanded-gallery__item" data-gallery-image="assets/projenius/${image}" aria-label="View workshop photo ${index+1}"><img src="assets/projenius/${image}" alt="ProJenius workshop photo ${index+1}" loading="lazy"></button>`).join('')}</div></section>` : '';
  const form = page.form ? `<section class="expanded-section" id="page-form"><div class="expanded-section__heading"><p class="eyebrow">LET US KNOW</p><h2>Tell us what you need</h2><p class="expanded-hero__lead">Your message opens as a draft addressed to your email. Review it and press Send.</p></div><form class="inquiry-form" data-inquiry-form><div class="form-row"><label class="form-field"><span>Your name</span><input name="visitorName" autocomplete="name" required></label><label class="form-field"><span>Your email</span><input type="email" name="visitorEmail" autocomplete="email" required></label></div><label class="form-field"><span>What would you like to discuss?</span><select name="topic" required><option value="" disabled selected>Choose a topic</option><option>Software and product development</option><option>Hardware, IoT, or PCB</option><option>Courses and internships</option><option>Workshop or career guidance</option><option>Startup and incubation</option><option>Newsletter updates</option><option>Something else</option></select></label><label class="form-field"><span>Your message</span><textarea name="visitorMessage" rows="5" required></textarea></label><button class="button" type="submit">Continue to Gmail <span aria-hidden="true">↗</span></button></form></section>` : '';
  const faq = page.faq ? `<section class="expanded-section"><div class="expanded-section__heading"><p class="eyebrow">QUESTIONS</p><h2>Frequently asked questions</h2></div><div class="expanded-faq">${page.faq.map(([question,answer])=>`<details><summary>${expandedEscape(question)}</summary><p>${expandedEscape(answer)}</p></details>`).join('')}</div></section>` : '';
  const callout = page.form ? '' : `<section class="expanded-cta"><p class="eyebrow">LET US BUILD TOGETHER</p><h2>Have a question or an idea?</h2><p>Tell us what you are working on and we will help you choose a next step.</p><a class="button" href="contact.html">Contact ProJenius <span aria-hidden="true">↗</span></a></section>`;
  root.innerHTML = `<div class="announcement"><span class="pulse"></span> ProJenius Innovation Technology <span class="announce-sep">·</span> From idea to working product <a href="contact.html">Let us talk ↗</a></div><header class="site-header"><a href="index.html" class="brand" aria-label="ProJenius home"><img class="site-logo" src="logo.svg?v=20261224-brand" alt="ProJenius Innovation Technology"></a><button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button><nav class="navigation" aria-label="Main navigation"></nav><a class="button button-small" href="contact.html">Contact us <span aria-hidden="true">↗</span></a></header><main class="expanded-page">${hero}${intro}${courses}${products}${news}${stageTabs}${sections}${magazine}${gallery}${form}${faq}${callout}</main><footer class="expanded-footer"><div><a href="index.html" class="brand"><img class="site-logo" src="logo.svg?v=20261224-brand" alt="ProJenius Innovation Technology"></a><p>Technology, product development, and practical learning.</p></div><div><h2>Explore</h2><a href="about.html">About</a><a href="solutions.html">Services</a><a href="products/index.html">Products</a><a href="news-insights/index.html">News and insights</a></div><div><h2>Learning</h2><a href="services/courses/index.html">Courses</a><a href="services/internship/index.html">Internships</a><a href="workshop/index.html">Workshops</a><a href="services/career-guidance/index.html">Career guidance</a></div><div><h2>Contact</h2><a href="tel:+917339600429">7339600429</a><a href="mailto:divavv15@gmail.com">divavv15@gmail.com</a><a href="terms/index.html">Terms</a><a href="privacy-policy/index.html">Privacy</a><a href="cookie-policy/index.html">Cookies</a></div></footer><div class="expanded-lightbox" data-expanded-lightbox hidden><button type="button" aria-label="Close image">×</button><img alt=""></div>`;
  document.querySelectorAll('[data-course-filter]').forEach(button=>button.addEventListener('click',()=>filterExpandedCards('course',button.dataset.courseFilter,button)));
  document.querySelector('[data-course-search]')?.addEventListener('input',event=>filterExpandedCards('course',document.querySelector('[data-course-filter].is-active')?.dataset.courseFilter||'all',null,event.target.value));
  document.querySelectorAll('[data-news-filter]').forEach(button=>button.addEventListener('click',()=>filterExpandedCards('news',button.dataset.newsFilter,button)));
  document.querySelector('[data-news-search]')?.addEventListener('input',event=>filterExpandedCards('news',document.querySelector('[data-news-filter].is-active')?.dataset.newsFilter||'all',null,event.target.value));
  if (page.stageTabs) initializeStartupStageTabs(page.stageTabs);
  if (page.magazinePages) {
    let magazineIndex = 0;
    const magazineImage = document.querySelector('[data-magazine-viewer]');
    const magazineCount = document.querySelector('[data-magazine-count]');
    const magazineRange = document.querySelector('[data-magazine-range]');
    const showMagazinePage = (index, direction = 1) => {
      const nextIndex = (index + page.magazinePages.length) % page.magazinePages.length;
      if (nextIndex === magazineIndex) return;
      magazineImage.classList.remove('magazine-turn-next', 'magazine-turn-prev');
      if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        magazineImage.classList.add(direction < 0 ? 'magazine-turn-prev' : 'magazine-turn-next');
      }
      window.setTimeout(() => {
        magazineIndex = nextIndex;
        magazineImage.src = `assets/projenius/${page.magazinePages[magazineIndex]}`;
        magazineImage.alt = `ProJenius Magazine page ${magazineIndex + 1}`;
        magazineCount.textContent = `Page ${magazineIndex + 1} of ${page.magazinePages.length}`;
        magazineRange.value = String(magazineIndex + 1);
        magazineImage.classList.remove('magazine-turn-next', 'magazine-turn-prev');
      }, window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : 220);
    };
    document.querySelectorAll('[data-magazine-step]').forEach(button => button.addEventListener('click', () => {
      const direction = Number(button.dataset.magazineStep);
      showMagazinePage(magazineIndex + direction, direction);
    }));
    magazineRange.addEventListener('input', () => {
      const nextIndex = Number(magazineRange.value) - 1;
      showMagazinePage(nextIndex, nextIndex < magazineIndex ? -1 : 1);
    });
  }  document.querySelectorAll('[data-gallery-image]').forEach(button=>button.addEventListener('click',()=>{const lightbox=document.querySelector('[data-expanded-lightbox]');lightbox.querySelector('img').src=button.dataset.galleryImage;lightbox.hidden=false;}));
  const lightbox=document.querySelector('[data-expanded-lightbox]');lightbox?.querySelector('button')?.addEventListener('click',()=>lightbox.hidden=true);lightbox?.addEventListener('click',event=>{if(event.target===lightbox)lightbox.hidden=true;});
}
function initializeStartupStageTabs(stages) {
  const tabs = [...document.querySelectorAll('[data-stage-index]')];
  const panel = document.querySelector('.expanded-stage-panel');
  if (!tabs.length || !panel) return;
  let activeIndex = 0;
  let timer = null;
  const activate = index => {
    activeIndex = (index + stages.length) % stages.length;
    tabs.forEach((tab, tabIndex) => {
      const active = tabIndex === activeIndex;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.setAttribute('tabindex', active ? '0' : '-1');
    });
    panel.classList.add('is-transitioning');
    window.setTimeout(() => {
      panel.setAttribute('aria-labelledby', `expanded-stage-tab-${activeIndex}`);
      panel.innerHTML = `<span class="expanded-kicker">STAGE ${String(activeIndex + 1).padStart(2,'0')}</span><h3>${stages[activeIndex][0]}</h3><p>${stages[activeIndex][1]}</p>`;
      panel.classList.remove('is-transitioning');
    }, 180);
  };
  tabs.forEach((tab,index) => tab.addEventListener('click', () => activate(index)));
  const start = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || timer) return;
    timer = window.setInterval(() => activate(activeIndex + 1), 6500);
  };
  const stop = () => { window.clearInterval(timer); timer = null; };
  const section = panel.closest('.expanded-section');
  section.addEventListener('mouseenter', stop);
  section.addEventListener('mouseleave', start);
  section.addEventListener('focusin', stop);
  section.addEventListener('focusout', event => { if (!section.contains(event.relatedTarget)) start(); });
  start();
}
function filterExpandedCards(type,filter,button,query='') {
  if(button){const selector=type==='course'?'[data-course-filter]':'[data-news-filter]';document.querySelectorAll(selector).forEach(item=>item.classList.toggle('is-active',item===button));}
  const selector=type==='course'?'[data-course-card]':'[data-news-card]';
  const selectedFilter=String(filter).toLowerCase();
  document.querySelectorAll(selector).forEach(card=>{const matchesType=selectedFilter==='all'||card.dataset.category===selectedFilter;const matchesText=card.textContent.toLowerCase().includes(String(query).toLowerCase());card.hidden=!(matchesType&&matchesText);});
}
document.querySelectorAll('[data-site-page]').forEach(renderExpandedPage);
/* END: shared shell renderer for added pages. */
