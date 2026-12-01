# 🗳️ Hum Awaz - Voice of the People

**Pakistan's Premier Participatory Democracy Platform**

Hum Awaz (ہم آواز) empowers Pakistani citizens to actively participate in democratic processes through digital consultations, proposal submissions, and collaborative decision-making. Built for transparency, accessibility, and meaningful civic engagement.

---

## 🚀 Features

### 🏛️ **Democratic Processes**
- **Public Consultations**: Government-initiated processes on policy matters
- **Multi-Language Support**: Full English/Urdu bilingual interface with RTL support
- **Time-Based Progress**: Real-time progress tracking for active consultations
- **Category Organization**: Education, Healthcare, Infrastructure, Economy, Environment, Governance

### 📝 **Citizen Proposals**
- **Proposal Submission**: Citizens can submit detailed policy proposals
- **Collaborative Editing**: Multi-language proposal creation
- **Status Tracking**: Pending → Approved → Under Review → Implemented
- **Process Integration**: Proposals linked to relevant consultation processes

### 🗳️ **Interactive Voting System**
- **Three-Option Voting**: Support, Oppose, Neutral positions
- **Vote Changes Allowed**: Users can update votes until deadline
- **Real-Time Updates**: Instant vote count refresh
- **Visual Feedback**: Clear indication of user's current vote

### 💬 **Discussion Platform**
- **Process Discussions**: General conversation on consultation topics
- **Proposal Comments**: Threaded discussions on specific proposals
- **Multi-Language Content**: Comments in English and Urdu
- **Community Engagement**: Foster dialogue between citizens

### 📊 **Advanced Filtering & Search**
- **Smart Search**: Find processes/proposals by keywords
- **Category Filters**: Browse by policy area
- **Status Filtering**: Active, closed, pending processes
- **Sorting Options**: Recent, popular, most supported

### 🔐 **Security & Authentication**
- **Supabase Auth**: Secure user registration and login
- **Row Level Security**: Database-level access control
- **Profile Management**: User profiles with preferences
- **Participation Tracking**: Engagement analytics

---

## 🛠️ Tech Stack

### **Frontend**
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Modern utility-first styling
- **Shadcn/ui**: High-quality UI components
- **Lucide Icons**: Consistent iconography

### **Backend**
- **Supabase**: Backend-as-a-Service platform
- **PostgreSQL**: Robust relational database
- **Row Level Security**: Fine-grained access control
- **Real-time Subscriptions**: Live data updates

### **Infrastructure**
- **Vercel**: Deployment and hosting
- **Edge Functions**: Global performance optimization
- **CDN**: Fast content delivery worldwide

---

## 🏗️ Architecture

### **Database Schema**
```
profiles         → User profiles and preferences
processes        → Democratic consultation processes  
proposals        → Citizen-submitted proposals
discussions      → Comments and conversations
votes           → User votes on proposals
participations  → Engagement tracking
notifications   → User alerts and updates
```

### **Key Relationships**
- Processes have many Proposals
- Proposals have many Votes and Discussions
- Users can participate in multiple Processes
- Real-time vote counting with database triggers

---

## Getting Started (Local Supabase + Docker)

Run **Hum Awaz** locally with **Docker Desktop** and the **Supabase CLI** (hosted Supabase is optional). See [SETUP.md](./SETUP.md) for the quick reference.

### Prerequisites
- **Node.js 18+** and **pnpm** (npm install -g pnpm)
- **Docker Desktop** (Windows with WSL 2, macOS, or Docker Engine on Linux)
- **Supabase CLI** (npx supabase v3.4.0+ or global supabase CLI)

### Installation & Local Setup

1. **Clone and install dependencies:**
```powershell
git clone https://github.com/codeforpakistan/hum-awaz.git
cd hum-awaz
pnpm install
```

2. **Start local Supabase (PostgreSQL, Auth, PostgREST, Studio, Mailpit):**
```powershell
npx supabase start
npx supabase status
```

3. **Configure environment variables:**
- Windows PowerShell: Copy-Item .env.example .env.local
- macOS / Linux: cp .env.example .env.local

Fill .env.local with the local URL and keys from npx supabase status (keep SUPABASE_SERVICE_ROLE_KEY server-side only):
```env
NEXT_PUBLIC_SUPABASE_URL="http://127.0.0.1:54321"
NEXT_PUBLIC_SUPABASE_ANON_KEY="<Publishable or anon key>"
SUPABASE_SERVICE_ROLE_KEY="<Secret or service_role key>"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="Hum Awaz"
```

4. **Database migrations & seed data:**
All 10 migrations in supabase/migrations/ and sample processes in supabase/seed.sql run automatically on start and reset:
```powershell
npx supabase db reset
```

5. **Run the development server:**
```powershell
pnpm dev
```
Open http://localhost:3000 to see the app and seeded consultation processes.

6. **Local signup, login & Admin role SQL:**
Email confirmation is disabled for local development in supabase/config.jsonc (enable_confirmations: false), so new users at /register sign in immediately. Production auth confirmation remains unchanged.

To assign the government_admin role to your local registered account, run in Supabase Studio (http://127.0.0.1:54323 -> SQL Editor):
```sql
INSERT INTO public.user_roles (user_id, role, scope, is_active)
SELECT id, 'government_admin', 'platform', true
FROM auth.users
WHERE email = 'your-registered-email@example.com'
ON CONFLICT DO NOTHING;
```

7. **Test Admin API & stop services:**
- Windows PowerShell: Invoke-RestMethod -Uri http://localhost:3000/api/admin/users -Headers @{ Authorization = "Bearer <ACCESS_TOKEN>" }
- macOS / Linux: curl -H "Authorization: Bearer <ACCESS_TOKEN>" http://localhost:3000/api/admin/users
- Stop local Supabase: npx supabase stop
- Troubleshooting: Ensure Docker Desktop is running before npx supabase start; if pnpm blocks sharp, set sharp: true in pnpm-workspace.yaml.
- Hosted Supabase (optional): Replace .env.local with your hosted Supabase credentials and apply supabase/migrations/.

---

## Project Structure

```
hum-awaz/
├── app/                    # Next.js App Router pages & API routes
│   ├── admin/              # Admin dashboard pages
│   ├── api/admin/users/    # Server-side Admin Users API
│   ├── dashboard/          # User dashboard
│   ├── processes/          # Democratic processes
│   ├── login/              # Login page
│   └── register/           # Registration page
├── components/             # Reusable UI components
├── lib/                    # Supabase client, auth context, admin hook
├── migrations/             # Original source SQL migration files
└── supabase/               # Local Supabase CLI config, migrations, and seed.sql
```

---

## 🌟 Key Features Deep Dive

### **Participatory Democracy**
Hum Awaz implements modern participatory democracy principles:
- **Deliberative Process**: Structured discussions before voting
- **Inclusive Participation**: Multi-language accessibility
- **Transparent Governance**: Open process and result tracking
- **Iterative Engagement**: Vote changes allowed during consultation period

### **Bilingual Excellence**
True Pakistani experience with:
- **Native Urdu Support**: RTL text rendering and Urdu typography
- **Cultural Context**: Pakistani government structure integration
- **Flexible Language Switching**: User preference persistence
- **Content Localization**: All interface elements translated

### **Real-Time Democracy**
Modern digital engagement through:
- **Live Vote Counts**: Instant result updates
- **Dynamic Progress Tracking**: Time-based consultation progress
- **Immediate Feedback**: Instant vote confirmation
- **Notification System**: Real-time updates on process changes

---

## 📊 Usage Analytics

Track democratic engagement through:
- **Participation Rates**: Users actively engaging in processes
- **Geographic Distribution**: Participation across Pakistan
- **Category Popularity**: Most discussed policy areas
- **Proposal Success**: Conversion from submission to implementation

---

## 🗺️ Roadmap

### **Phase 1: Foundation** ✅
- [x] Core democratic processes
- [x] Proposal submission system
- [x] Interactive voting
- [x] Discussion platform
- [x] Bilingual interface

### **Phase 2: Enhancement** (Next 3 months)
- [ ] Participatory budgeting module
- [ ] Advanced voting systems (ranked choice, quadratic)
- [ ] Geographic mapping integration
- [ ] Survey and questionnaire engine
- [ ] Mobile app development

### **Phase 3: Scale** (6-12 months)
- [ ] Multi-tenant government support
- [ ] API for third-party integrations
- [ ] Advanced analytics dashboard
- [ ] AI-powered proposal analysis
- [ ] Blockchain vote verification

### **Phase 4: Innovation** (12+ months)
- [ ] Citizen initiative system
- [ ] Assembly management tools
- [ ] Cross-border consultation capabilities
- [ ] Academic research integration

*See [ROADMAP.md](./ROADMAP.md) for detailed development plans*

---

## 🤝 Contributing

We welcome contributions from developers, designers, policy experts, and civic engagement specialists!

### **Development Workflow**
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### **Contribution Areas**
- **Frontend Development**: React/Next.js components
- **Backend Development**: Supabase functions and triggers
- **UI/UX Design**: User experience improvements
- **Translation**: Urdu and regional language support
- **Documentation**: API docs and user guides
- **Testing**: Automated testing and QA

### **Code Standards**
- TypeScript for type safety
- ESLint and Prettier for code formatting
- Conventional commits for clear history
- Component-based architecture
- Responsive design principles

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🏛️ Government Partnerships

Hum Awaz is designed for collaboration with:
- **Federal Government**: National policy consultations
- **Provincial Governments**: Regional governance initiatives  
- **Local Governments**: Community-level decision making
- **Civil Society**: NGO and advocacy group engagement
- **Academic Institutions**: Research and analysis partnerships

---

## 📞 Support

### **Community Support**
- **GitHub Issues**: Bug reports and feature requests
- **Discussions**: Community Q&A and ideas
- **Live Platform**: [humawaz.codeforpakistan.org](https://humawaz.codeforpakistan.org)
- **Documentation**: Comprehensive guides and tutorials

### **Professional Support**
For government organizations and large-scale deployments:
- **Implementation Consulting**: Custom deployment assistance
- **Training Programs**: User and administrator training
- **Technical Integration**: API and system integration support
- **Ongoing Maintenance**: Long-term support contracts

---

## 🌍 Vision

**Democratizing Democracy in Pakistan**

Hum Awaz envisions a Pakistan where every citizen has a meaningful voice in governance. Through accessible technology, transparent processes, and inclusive participation, we're building the digital infrastructure for 21st-century democracy.

Our platform bridges the gap between citizens and government, fostering:
- **Active Civic Engagement**: Beyond voting to continuous participation
- **Transparent Governance**: Open processes and accountable outcomes  
- **Inclusive Decision-Making**: Voices from all communities and backgrounds
- **Evidence-Based Policy**: Data-driven insights for better governance

---

## 🎯 Impact Goals

### **Participation Targets**
- **100K+ Registered Users** in first year
- **500+ Democratic Processes** hosted annually
- **10K+ Proposals** submitted by citizens
- **80%+ User Satisfaction** with platform experience

### **Governance Outcomes**
- **Increased Transparency**: Open government data and processes
- **Better Policy Decisions**: Evidence-based, citizen-informed policies
- **Stronger Democracy**: Higher civic engagement and trust
- **Digital Inclusion**: Bridging urban-rural participation gaps

---

## 🙏 Acknowledgments

Special thanks to:
- **Open Source Community**: Building on incredible open-source tools
- **Decidim Project**: Inspiration from leading participatory democracy platform
- **Pakistani Civil Society**: Advocacy for transparent governance
- **Beta Users**: Early feedback and platform testing
- **Contributors**: Developers, designers, and democracy advocates

---

*Built with ❤️ for the people of Pakistan*

**Hum Awaz - ہم آواز - Voice of the People**

---

### 🔗 Quick Links

| Resource | Link |
|----------|------|
| 🌐 **Live Platform** | [https://humawaz.codeforpakistan.org](https://humawaz.codeforpakistan.org) |
| 📚 **Documentation** | [/docs](./docs) |
| 🗺️ **Roadmap** | [ROADMAP.md](./ROADMAP.md) |
| 🐛 **Issues** | [GitHub Issues](https://github.com/codeforpakistan/hum-awaaz/issues) |
| 💬 **Discussions** | [GitHub Discussions](https://github.com/codeforpakistan/hum-awaaz/discussions) |
| 📧 **Contact** | support@humawaaz.pk |
