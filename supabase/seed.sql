-- Canonical Seed Data for IEEE Information Theory Society — SRM IST Student Branch Chapter
-- Derived strictly from verified content on https://ieeesrm.netlify.app/

insert into public.site_settings (
  id, chapter_name, chapter_subtitle, institution_name, department_name,
  school_name, ieee_section, theme_motto, hero_headline, hero_lead,
  contact_email, contact_address, office_location,
  linkedin_url, instagram_url, ieee_madras_url, srm_url, gallery_placeholder_note
) values (
  'default',
  'IEEE Information Theory Society',
  'SRM Institute of Science and Technology • Student Branch Chapter',
  'SRM Institute of Science and Technology',
  'Department of Computing Technologies (CTECH)',
  'School of Computing',
  'IEEE Madras Section',
  'WELCOMING NEW IDEAS AND NEW IDEOLOGIES!',
  'IEEE Information Theory Society',
  'Where rigorous mathematical foundations meet real-world software simulations in communications, data security, and artificial intelligence.',
  'ieee.its.srm@gmail.com',
  'Department of Computing Technologies (CTECH), School of Computing, Kattankulathur, Chengalpattu, Tamil Nadu - 603203',
  'Department of Computing Technologies, Tech Park, SRM IST',
  'https://www.linkedin.com/company/ieee-srmist/',
  'https://www.instagram.com/ieeeitsocsrm/',
  'https://www.ieeemadras.org/',
  'https://www.srmist.edu.in/',
  'Official photographs of domain heads, ceremonies, and event proceedings will be published here following the inaugural ceremony.'
) on conflict (id) do nothing;

insert into public.chapters (slug, name, parent_section, department, school, description, published)
values (
  'ieee-its-srmist',
  'IEEE Information Theory Society — SRM IST Student Branch Chapter',
  'IEEE Madras Section',
  'Department of Computing Technologies (CTECH)',
  'School of Computing',
  'A student-led academic society exploring information theory, signal processing, data compression, cryptography, and computing technologies.',
  true
) on conflict (slug) do nothing;

insert into public.events (
  slug, title, subtitle, description, category, starts_at, ends_at, venue,
  chief_guest, chief_guest_title, theme, department, poster_url, dignitaries,
  capacity, registration_open, published, archived
) values (
  'inaugural-ceremony-2026',
  'Inaugural Ceremony',
  'Official Launch of IEEE Information Theory Society Student Chapter',
  'The official inaugural ceremony of the IEEE Information Theory Society Student Chapter at SRM Institute of Science and Technology. Featuring esteemed university dignitaries, faculty leaders, and keynote address by the Chief Guest from IEEE Madras Section.',
  'ceremony',
  '2026-10-28T04:30:00Z',
  '2026-10-28T07:30:00Z',
  'Tech Park 1 — Ramanujan Hall',
  'Dr. T. Sree Sharmila (IEEE)',
  'Executive Committee Member, IEEE Madras Section',
  'WELCOMING NEW IDEAS AND NEW IDEOLOGIES!',
  'Dept. of Computing Technologies, SRM IST',
  '/assets/inaugural-poster.png',
  '[
    {"roleLabel":"Dean","name":"Dr. Leenus Jesu Martin M","designation":"Dean, Faculty of Engineering & Technology"},
    {"roleLabel":"Chairperson","name":"Dr. Revathi Venkataraman","designation":"Professor & Chairperson"},
    {"roleLabel":"Associate Chairperson","name":"Dr. Pushpalatha M","designation":"Professor & Associate Chairperson"},
    {"roleLabel":"Head of Department","name":"Dr. Niranjana G","designation":"Professor & Head"}
  ]'::jsonb,
  250,
  false,
  true,
  false
) on conflict (slug) do nothing;

insert into public.recruitment_campaigns (
  title, cycle_label, description, domains, is_open, published
) values (
  'Student Chapter Domain & Research Interest Intake',
  '2026–2027 Chapter Cohort',
  'Express interest in joining the IEEE Information Theory Society Student Branch Chapter across our technical, academic research, creative, outreach, and operations domains.',
  array[
    'Technical',
    'Academic & Learning',
    'Sponsorship & Marketing',
    'Event Management',
    'Social Media',
    'Creatives',
    'Entrepreneurship',
    'Outreach',
    'Finance'
  ],
  true,
  true
);

insert into public.activities (pillar_number, domain_tag, title, track_label, summary, bullets, display_order, published) values
('01', 'Research', 'Research Paper Mentorship', 'Student Track', 'Structured faculty-guided research formulation and technical authoring pathways under CTECH professors.', array['Topic formulation with CTECH professors', 'LaTeX manuscript drafting & review', 'Submissions to IEEE student symposiums'], 1, true),
('02', 'Academics', 'Peer Reading Circles', 'Student Track', 'Collaborative deep dives into foundational mathematical theorems and modern machine learning bounds.', array['Bi-weekly landmark paper breakdowns', 'Mathematical proof walkthroughs', 'Entropy & ML loss convergence debates'], 2, true),
('03', 'Network', 'IEEE Madras Section Network', 'Student Track', 'Direct institutional connectivity with the wider IEEE Madras Section research and academic ecosystem.', array['Direct access to state-wide conferences', 'Distinguished guest lectures', 'Inter-collegiate technical symposia'], 3, true),
('04', 'Engineering', 'Algorithmic Code Sprints', 'Student Track', 'Translating Claude Shannon''s theorems into reproducible software simulations and open repositories.', array['Polar and LDPC code simulations', 'Data compression in Python & C++', 'Shared student GitHub repositories'], 4, true);

insert into public.projects (slug, title, domain, status, summary, technologies, lead_team, published) values
('polar-and-ldpc-channel-simulations', 'Polar & LDPC Code Simulations', 'Coding & Compression', 'planned', 'Algorithmic code sprint track implementing capacity-achieving polar codes and low-density parity-check decoders across noisy wireless channel models.', array['Python', 'C++', 'Channel Coding'], 'Technical & Academic Tracks', true),
('shannon-entropy-compression-lab', 'Data Compression in Python & C++', 'Foundations', 'planned', 'Theory-to-code lab translating Shannon''s source coding theorems into lossless entropy encoders and benchmarking practical compression ratios.', array['Python', 'C++', 'Entropy Limits'], 'Technical Track', true),
('information-bottleneck-ml-bounds', 'Information Theory in Machine Learning', 'AI & Learning', 'planned', 'Experimental studies applying mutual information and Shannon entropy to analyze representation efficiency and generalization loss bounds in neural networks.', array['Python', 'PyTorch', 'Info Bottleneck'], 'Academic & Learning Track', true)
on conflict (slug) do nothing;

insert into public.achievements (source_badge, survey_name, year, highlight_rank, highlight_label, category, breakdown, display_order, published) values
('Govt. of India', 'NIRF 2025 Rankings', '2025', '#11', 'University in India', 'institutional_ranking', '[{"category":"University Category","rank":"11th Rank"},{"category":"Engineering Category","rank":"14th Rank"},{"category":"Overall Category","rank":"22nd Rank"}]'::jsonb, 1, true),
('National Rank', 'NIRF 2025 Engineering', '2025', '#14', 'Engineering Category', 'institutional_ranking', '[{"category":"Ministry of Education NIRF Engineering","rank":"14th Rank"}]'::jsonb, 2, true),
('State Overall #1', 'IIRF India University Rankings 2026', '2026', '#1', 'Best in Tamil Nadu', 'institutional_ranking', '[{"category":"Engineering College & University Overall in Tamil Nadu","rank":"#1 Best"},{"category":"South India for Engineering Colleges","rank":"#1"},{"category":"India for Engineering Colleges","rank":"#2"}]'::jsonb, 3, true),
('All India Rank', 'Times All India Engineering Ranking Survey 2025', '2025', 'No. 1', 'Top 175 Institutes', 'institutional_ranking', '[{"category":"Among Top 175 Engineering Institutes","rank":"No. 1"},{"category":"Among Top 125 Private Engineering Institutes","rank":"No. 1"}]'::jsonb, 4, true),
('National Survey', 'The Week 2026 Rankings', '2026', '4th', 'Private Engineering Colleges', 'institutional_ranking', '[{"category":"Private Engineering Colleges","rank":"4th Rank"},{"category":"Overall Engineering","rank":"21st Rank"}]'::jsonb, 5, true),
('Institutional Accreditation', 'NAAC & UGC Recognition', '2025', 'A++', 'NAAC Accredited • UGC Category 1', 'accreditation', '[{"category":"NAAC Institutional Grade","rank":"A++ Accredited"},{"category":"UGC Graded Autonomy Status","rank":"Category 1 University"}]'::jsonb, 6, true);

insert into public.team_members (full_name, role, domain, category, designation, department, quote, bio, image_url, display_order, published) values
('Dr. Balamurugan G', 'Faculty Advisor & Convenor', 'Faculty Mentor', 'faculty', 'Associate Professor', 'Department of Computing Technologies, SRM IST', 'Information theory forms the bedrock of digital communications, cybersecurity, and data science. Our mission with this IEEE chapter is to bridge theoretical rigor with hands-on experimentation, empowering students to contribute meaningfully to global technological frontiers.', 'Assisting students in formulating mathematical models, writing technical manuscripts, and participating in IEEE Madras Section colloquiums.', '/assets/team/balamurugan-g.png', 1, true),
('Dr. Arulalan V', 'Convenor', 'Faculty Mentor', 'faculty', 'Assistant Professor', 'Department of Computing Technologies, SRM IST', 'Fostering academic engagement, research initiatives, and IEEE student activities.', null, '/assets/team/arulalan-v.png', 2, true),
('Dr. Kishore Anthuvan Sahayaraj K', 'Co-Convenor', 'Faculty Mentor', 'faculty', 'Assistant Professor', 'Department of Computing Technologies, SRM IST', 'Coordinating inter-departmental technical tracks and student mentorship programs.', null, '/assets/team/kishore-anthuvan.png', 3, true),
('Dr. Muralidharan C', 'Co-Convenor', 'Faculty Mentor', 'faculty', 'Assistant Professor', 'Department of Computing Technologies, SRM IST', 'Supporting student project incubations, code sprints, and operational planning.', null, '/assets/team/muralidharan-c.png', 4, true),
('Shreyash Mishra', 'Chairman', 'Student Lead', 'student', 'Executive Board', 'IEEE Information Theory Society', null, null, '/assets/team/shreyash-mishra.jpg', 5, true),
('Abhimanyu Guleria', 'Vice Chairman', 'Student Lead', 'student', 'Executive Board', 'IEEE Information Theory Society', null, null, '/assets/team/abhimanyu-guleria.jpg', 6, true),
('Vaibhavi Sharma B', 'Secretary', 'Student Lead', 'student', 'Executive Board', 'IEEE Information Theory Society', null, null, '/assets/team/vaibhavi-sharma.jpg', 7, true),
('Dudi Venkata Sai Koushik', 'Technical Head', 'Technical', 'student', 'Domain Head', 'IEEE Information Theory Society', null, null, '/assets/team/dudi-venkata-sai-koushik.jpg', 8, true),
('Puneet Khandelwal', 'Technical Associate', 'Technical', 'student', 'Associate', 'IEEE Information Theory Society', null, null, '/assets/team/puneet-khandelwal.jpg', 9, true),
('Animesh Rai', 'Sponsorship & Marketing Head', 'Sponsorship & Marketing', 'student', 'Domain Head', 'IEEE Information Theory Society', null, null, '/assets/team/animesh-rai.jpg', 10, true),
('Rudraksh Pardhi', 'Sponsorship & Marketing Associate', 'Sponsorship & Marketing', 'student', 'Associate', 'IEEE Information Theory Society', null, null, '/assets/team/rudraksh-pardhi.jpg', 11, true),
('S Parvesh Reddy', 'Event Management Committee Head', 'Event Management', 'student', 'Domain Head', 'IEEE Information Theory Society', null, null, '/assets/team/s-parvesh-reddy.jpg', 12, true),
('Laksh H P', 'Event Management Associate', 'Event Management', 'student', 'Associate', 'IEEE Information Theory Society', null, null, '/assets/team/laksh-h-p.jpg', 13, true),
('Ekamjot Singh', 'Social Media Head', 'Social Media', 'student', 'Domain Head', 'IEEE Information Theory Society', null, null, '/assets/team/ekamjot-singh.jpg', 14, true),
('Ishitva Pahwa', 'Social Media Associate', 'Social Media', 'student', 'Associate', 'IEEE Information Theory Society', null, null, '/assets/team/ishitva-pahwa.jpg', 15, true),
('Gautham Krishna', 'Creative Head', 'Creatives', 'student', 'Domain Head', 'IEEE Information Theory Society', null, null, '/assets/team/gautham-krishna.jpg', 16, true),
('Virinchi Thota', 'Entrepreneurship Head', 'Entrepreneurship', 'student', 'Domain Head', 'IEEE Information Theory Society', null, null, '/assets/team/virinchi-thota.jpg', 17, true),
('Priyam Neema', 'Entrepreneurship Associate', 'Entrepreneurship', 'student', 'Associate', 'IEEE Information Theory Society', null, null, '/assets/team/priyam-neema.jpg', 18, true),
('Vijaya Aditiya', 'Academic & Learning Committee Head', 'Academic & Learning', 'student', 'Domain Head', 'IEEE Information Theory Society', null, null, '/assets/team/vijay-aditya.jpg', 19, true),
('Akshath Sankrit', 'Academic & Learning Associate', 'Academic & Learning', 'student', 'Associate', 'IEEE Information Theory Society', null, null, '/assets/team/akshath-sankrit.jpg', 20, true),
('AJ Parvathy', 'Treasurer', 'Finance', 'student', 'Executive Board', 'IEEE Information Theory Society', null, null, '/assets/team/aj-parvathy.jpg', 21, true),
('C Pushpak Nandan Reddy', 'Outreach Team Head', 'Outreach', 'student', 'Domain Head', 'IEEE Information Theory Society', null, null, '/assets/team/c-pushpak-nandan-reddy.jpg', 22, true),
('S. Veeraa Vikash', 'Facilitator', 'Facilitator', 'student', 'Chapter Facilitator', 'IEEE Information Theory Society', null, null, '/assets/team/s-veeraa-vikash.jpg', 23, true);

insert into public.gallery (title, caption, category, image_url, captured_on, published, display_order) values
('Official Inaugural Ceremony Poster', 'Inaugural Ceremony of IEEE Information Theory Society Student Branch Chapter — 28th October 2026 at Tech Park 1, Ramanujan Hall.', 'ceremony', '/assets/inaugural-poster.png', '2026-10-28', true, 1);

insert into public.announcements (title, message, badge, link_url, link_label, is_active, priority) values
('IEEE Information Theory Society — SRM IST Chapter', 'Chartered under School of Computing • Dept. of Computing Technologies (CTECH) • IEEE Madras Section', 'Chapter Identity', '/about', 'Explore Charter', true, 1);
