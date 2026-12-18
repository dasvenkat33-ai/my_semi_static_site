-- Initial Seed Data Extracted & Verified from Retaj International Group Company Profile
INSERT OR REPLACE INTO site_settings (key, value) VALUES
  ('company_name', 'Retaj International Group'),
  ('legal_entity', 'Retaj International LLC'),
  ('tagline', 'Diverse Today. Stronger Tomorrow.'),
  ('address', 'Salam Building, Union Metro Station Entrance 2, Opposite Al Ghurair Shopping Mall, Deira, Dubai, UAE'),
  ('offices', '["Dubai, UAE", "Doha, Qatar", "Kerala, India"]'),
  ('phones', '["+971 55 146 8334", "+971 54 151 8444"]'),
  ('email', 'md@retajtrading.com'),
  ('website', 'retajtrading.com'),
  ('show_banking_public', 'false'),
  ('banking_details', '{"account_name":"Retaj International","bank":"Mashreq","account_number":"019102372474","iban":"AE410330000019102372474"}'),
  ('currency_enabled', 'true'),
  ('base_currency', 'AED'),
  ('active_currencies', '["AED","USD","QAR","INR","EUR","GBP"]'),
  ('fx_cache_hours', '6');

INSERT OR REPLACE INTO pages (id, slug, title, meta_description, nav_label, nav_order, show_in_nav, status) VALUES
  (1, 'home', 'Retaj International Group | Construction, Trading, Food & Global Services', 'Two decades of diversified excellence across the Middle East and India.', 'Home', 1, 1, 'published'),
  (2, 'about', 'About & Leadership | Retaj International Group', 'Visionary leadership by Mr. Muhammed Siddiq and strategic joint ventures.', 'About & Leadership', 2, 1, 'published'),
  (3, 'divisions', 'Business Divisions | Retaj International Group', 'Construction, Property Development, Trading, Dee Dheses Foods, PERMACOOL, Medical Education, and HR.', 'Divisions', 3, 1, 'published'),
  (4, 'contact', 'Contact Us | Retaj International Group', 'Reach our teams in Dubai, Doha, and Kerala.', 'Contact', 4, 1, 'published');

INSERT OR REPLACE INTO page_sections (id, page_id, section_type, title, sort_order, is_visible, content_json) VALUES
  (1, 1, 'hero', 'Main Hero', 1, 1, '{"eyebrow":"TWO DECADES OF EXCELLENCE","headline":"Diverse Today. Stronger Tomorrow.","subheadline":"Building lasting value across Construction, Property Development, Global Trading, Consumer Foods, Education, and HR across the Middle East and India.","primary_cta":{"label":"Explore Divisions","url":"/divisions.html"},"secondary_cta":{"label":"Partner With Us","url":"/contact.html"}}'),
  (2, 1, 'stats', 'Key Highlights', 2, 1, '{"items":[{"value":"20+ Years","label":"Industry Experience"},{"value":"3 Countries","label":"UAE, Qatar & India Presence"},{"value":"6 Verticals","label":"Diversified Business Portfolio"},{"value":"JV Synergy","label":"Strategic Partnership with Fortune Groups"}]}'),
  (3, 1, 'cards', 'Core Business Portfolio', 3, 1, '{"subtitle":"OUR PORTFOLIO","heading":"Integrated Sectors Driving Regional Growth","cards":[{"title":"Construction & Property Development","desc":"Retaj Qatar Trading Company W.L., Retaj Qatar International Builders & Developers, and Retaj Qatar Real Estate."},{"title":"Trading & Contracting","desc":"Bin Alyan Trading Estate and Babylon Trading & Contracting Company delivering reliable regional supply and contracting."},{"title":"Food & Consumer Goods","desc":"Dee Dheses Foods Co. (rice, spices, masalas, pickles, dry fruits), Munnas Foods Restaurant, and Amari Kattar Hair Oil."},{"title":"Innovative Construction Solutions","desc":"Sole marketer of PERMACOOL solar re-radiating compound for cooler, energy-efficient structures."},{"title":"Medical Education Admissions","desc":"End-to-end admissions guidance for leading medical universities across Russia, Armenia, Azerbaijan, and Belarus."},{"title":"Human Resources & Recruitment","desc":"Retaj Fresh HR Consultancy connecting skilled talent with high-growth organizations."}]}'),
  (4, 2, 'split', 'Leadership With Purpose', 1, 1, '{"eyebrow":"VISIONARY LEADERSHIP","heading":"Guided by Mr. Muhammed Siddiq","body":"Under the leadership of Group Head Mr. Muhammed Siddiq—Chairman and Patron of the World Malayalee Organization—Retaj International Group unites commercial excellence with community patronage across Doha, Dubai, and Kerala.","bullets":["Social entrepreneurship balancing enterprise with community upliftment","Corporate offices in Dubai & Doha with regional branches in Kerala","Customer-centric service standards across every group company"]}'),
  (5, 2, 'split', 'Strategic Joint Venture', 2, 1, '{"eyebrow":"THE POWER OF SYNERGY","heading":"Retaj International Group × Fortune Groups","body":"Our strategic joint venture combines Retaj International Group''s expertise in construction, marketing, contracting, and real estate with Fortune Groups'' strength in government contracting and large-scale infrastructure development.","bullets":["Expanded capabilities in infrastructure & government projects","Cross-border trade and real estate execution","Sustainable long-term value for regional communities"]}'),
  (6, 3, 'cards', 'Group Companies & Verticals', 1, 1, '{"subtitle":"DIVISIONS & BRANDS","heading":"Specialized Companies Under One Group","cards":[{"title":"Retaj Fresh & Dee Dheses Foods Co.","desc":"Premium rice, aromatic spice and masala powders, pickles, breakfast items, dry fruits, and catering/restaurants across Dubai, Abu Dhabi, Sharjah, and Ajman."},{"title":"PERMACOOL Solar Compound","desc":"Sole marketer of PERMACOOL solar re-radiating coating engineered to reduce heat absorption in modern construction."},{"title":"Medical Education Admissions","desc":"Consultation, university shortlisting, application filing, interview prep, and arrival support for MBBS/medical programmes in Russia, Armenia, Azerbaijan, and Belarus."},{"title":"Retaj Fresh HR Consultancy","desc":"Candidate screening, workforce consulting, and end-to-end recruitment solutions tailored to employer needs."}]}'),
  (7, 4, 'contact', 'Corporate Headquarters & Offices', 1, 1, '{"heading":"Let''s Work Together","subheadline":"Reach our teams in the UAE, Qatar, and India for partnerships, trade enquiries, and business introductions.","address":"Salam Building, Union Metro Station Entrance 2, Opposite Al Ghurair Shopping Mall, Deira, Dubai, UAE","phones":["+971 55 146 8334","+971 54 151 8444"],"email":"md@retajtrading.com","offices":["Dubai, UAE","Doha, Qatar","Kerala, India"]}');

INSERT OR REPLACE INTO currency_rates (base_currency, target_currency, rate, fetched_at) VALUES
  ('AED', 'AED', 1.0000, '2026-12-11T19:00:00Z'),
  ('AED', 'USD', 0.2723, '2026-12-11T19:00:00Z'),
  ('AED', 'QAR', 0.9912, '2026-12-11T19:00:00Z'),
  ('AED', 'INR', 22.9500, '2026-12-11T19:00:00Z'),
  ('AED', 'EUR', 0.2510, '2026-12-11T19:00:00Z'),
  ('AED', 'GBP', 0.2145, '2026-12-11T19:00:00Z');
