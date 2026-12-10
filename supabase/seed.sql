insert into public.profiles (full_name, headline, bio, location, email, linkedin_url)
values ('Saurabh K. Nikumbh','Consultant – Business Intelligence & Data Analytics','Data and Business Intelligence professional focused on analytics and decision support.','Pune, India','saurabh.nikumbh10@gmail.com','https://www.linkedin.com/in/saurabh-nikumbh-b04b9b20b/')
on conflict do nothing;

insert into public.projects (title,slug,summary,description,category,technologies,published) values
('Revenue Anomaly Monitoring','revenue-anomaly-monitoring','An analytics workflow to identify unusual revenue patterns and support investigation.','Replace this illustrative concept with your real implementation and verified outcomes.','Data Analytics',array['PostgreSQL','Python','FastAPI'],true),
('Executive KPI Cockpit','executive-kpi-cockpit','A management reporting experience for schedule, risk, financial and delivery KPIs.','Add sanitized screenshots and describe your actual contribution.','Business Intelligence',array['Power BI','Microsoft Fabric','SQL'],true),
('AI Scheduling Assistant','ai-scheduling-assistant','An AI-assisted concept for exploring project schedules and WBS structures.','Clearly label prototype work and add only capabilities you have built.','Generative AI',array['Python','LLMs','RAG'],true)
on conflict (slug) do nothing;

insert into public.experiences (role,company,period,description,sort_order) values
('Consultant – Business Intelligence & Data Analytics','EY','Sep 2026 – Present','Developing reporting and analytics solutions using SQL, Microsoft Fabric and Power BI.',1),
('Associate Consultant – Business Risk Consulting','EY','Aug 2025 – Sep 2026','Supported business risk, reporting, governance and analytics initiatives.',2),
('Senior Analyst','EY','Jul 2024 – Aug 2025','Contributed to consulting delivery, reporting and process improvement activities.',3);
