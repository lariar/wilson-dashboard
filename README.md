# Wilson M&A Intelligence Dashboard (POC)

A two-level dashboard that embeds Wilson Advisors' CxO judgment into a repeatable scoring system for M&A target surveillance and assessment.

## Features Implemented

### ✅ Core Features
- **Level 1 Dashboard**: Target Priority List with sorting, filtering, and selection
- **Level 2 Report**: Detailed target assessment with attribute breakdown
- **Scoring Framework**: Configurable Wilson Innovation (WI) Target Score calculation
- **CxO Adjustment**: Percentage adjustments with required comments for large changes
- **Audit Trail**: Change tracking for all modifications
- **Mock Data**: Sample targets with complete assessment data

### ✅ Technical Implementation
- Next.js 15 with TypeScript
- Tailwind CSS for styling matching the original design
- Lucide React icons
- Configuration-driven scoring with YAML
- Responsive design for multiple screen sizes

### 🔄 In Progress / Planned
- Add Target flow with CSV upload
- Export functionality (CSV/PDF)
- API endpoints for data management
- Basic authentication and role-based access
- Real database integration (currently using mock data)

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**: Navigate to [http://localhost:3000](http://localhost:3000)

## Architecture

### Data Model
- **Target**: Core entity with scoring inputs and calculated WI Target Score
- **Assessment**: Detailed attribute scores and commentary
- **ChangeLog**: Audit trail for all modifications
- **SourceLink**: Evidence and data source tracking

### Scoring Algorithm
The WI Target Score is calculated as:
```
Base Composite = 0.40*Commercial + 0.35*Operational + 0.25*Financial
WI Target Score = (Base/5)*100 * F_speed * F_conf * F_value * F_win * F_adj
```

Where modifiers are:
- Speed Factor: 0.8 + 0.4*(speed_to_value/5)
- Confidence Factor: 0.9 + 0.2*(confidence_level/5)
- Value Factor: 0.9 + 0.2*(value_envisioned/5)
- Win Factor: probability_to_win/100
- CxO Adjustment Factor: 1 + cxo_adjustment_pct/100

### Configuration
Scoring weights and parameters are defined in `config/scoring.yaml` and can be modified without code changes.

## Project Structure

```
wilson-dashboard/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main application component
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── Level1Dashboard.tsx # Target priority list
│   └── Level2Report.tsx   # Target assessment report
├── lib/                   # Utilities and business logic
│   ├── scoring.ts         # Scoring engine
│   └── mockData.ts        # Sample data for POC
├── types/                 # TypeScript type definitions
│   └── index.ts           # All type definitions
└── config/                # Configuration files
    └── scoring.yaml       # Scoring weights and parameters
```

## User Roles

- **Client Sponsor**: Reviews Level 1, drills into Level 2, exports data
- **CxO Assessor**: Applies adjustments and provides commentary
- **Analyst**: Updates attribute scores and manages data
- **Admin**: Manages configuration and system settings

## Demo Flow

1. **Level 1 Dashboard**: View target list sorted by WI Target Score
2. **Filters**: Apply sector, stage, region, or score filters
3. **Target Selection**: Click any target to drill into Level 2 report
4. **Level 2 Report**: Review detailed attributes and commentary
5. **CxO Adjustment**: Apply percentage adjustments with justification
6. **Audit Trail**: Review change history and data sources

## Build & Deploy

```bash
# Build for production
npm run build

# Run production build
npm start

# Type checking
npm run lint
```

## Next Steps

The POC demonstrates the core workflow and UI patterns. Next development phases would include:
1. Database integration (PostgreSQL recommended)
2. API development for data management
3. Authentication and authorization
4. Real data ingestion pipelines
5. Advanced export capabilities
6. Multi-tenant deployment
