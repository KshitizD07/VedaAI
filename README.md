# VedaAI Assessment Creator

VedaAI Assessment Creator is a full-stack platform that empowers educators to generate high-quality question papers using advanced LLM pipelines.

## 🎯 Overview

VedaAI allows teachers to fill out assignment specifications, optionally upload context files (PDF/text), and generate structured, validated question papers with real-time progress tracking.

### Key Features

- **Smart Validation**: Real-time validation for assignment parameters.
- **Structured Generation**: Sophisticated prompts with JSON schema enforcement.
- **Context Integration**: Inject custom study material into the generation pipeline.
- **Real-Time Updates**: Live status tracking via WebSockets.
- **Professional PDF Export**: Server-side generation with standardized formatting.
- **Reliable Queuing**: Job orchestration using Redis.

## 🏗️ Architecture

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, TypeScript, Tailwind CSS 4 |
| **Backend** | Node.js, Express, tRPC |
| **Database** | MySQL (Drizzle ORM) |
| **Queue** | BullMQ + Redis |
| **Real-Time** | Socket.io |

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- pnpm 10+
- MySQL 8+
- Redis 6+

### Installation

```bash
# Clone repository
git clone <repo-url>
cd vedaai

# Install dependencies
pnpm install

# Setup environment variables
# Copy .env.example to .env and fill in your keys
```

### Environment Variables

```env
DATABASE_URL=mysql://user:password@localhost:3306/vedaai
REDIS_URL=redis://localhost:6379
OPENAI_API_KEY=your_key_here
```

   - Due date
   - Question types (MCQ, Short Answer, Essay, etc.)
   - Total questions and marks
   - Optional: Upload context file (PDF/text)
   - Optional: Additional instructions for the AI
3. Click **Generate Question Paper**
4. Watch real-time progress on the detail page
5. Download PDF or regenerate questions

### Regenerating Questions

- Click **Regenerate Questions** on the assignment detail page
- Uses exact same parameters as original generation
- No need to re-enter form data

### Dashboard Analytics

- **Total Assignments**: Count of all created assignments
- **Status Distribution**: Pie chart of pending/processing/complete
- **Difficulty Distribution**: Questions by difficulty level
- **Recent Assignments**: List with quick access to details

## 🔧 Development

### Project Structure

```
vedaai-assessment-creator/
├── client/                          # Frontend (React)
│   ├── src/
│   │   ├── pages/                   # Page components
│   │   │   ├── Dashboard.tsx        # Main dashboard
│   │   │   ├── CreateAssignment.tsx # Form page
│   │   │   └── AssignmentDetail.tsx # Results page
│   │   ├── components/
│   │   │   ├── BlueprintLayout.tsx  # Design system
│   │   │   └── ui/                  # shadcn/ui components
│   │   ├── store/
│   │   │   └── assignmentStore.ts   # Zustand store
│   │   └── lib/
│   │       └── trpc.ts              # tRPC client
│   └── index.html
├── server/                          # Backend (Node.js)
│   ├── routers.ts                   # tRPC procedures
│   ├── db.ts                        # Database queries
│   ├── llm-prompt.ts                # LLM prompt engineering
│   ├── pdf-generator.ts             # PDF generation
│   ├── file-extractor.ts            # File processing
│   ├── workers/
│   │   └── question-generator.worker.ts  # BullMQ worker
│   └── _core/                       # Framework code
├── drizzle/                         # Database schema
│   ├── schema.ts                    # Table definitions
│   └── migrations/                  # SQL migrations
├── shared/                          # Shared types
│   └── types.ts                     # TypeScript interfaces
├── ARCHITECTURE.md                  # Detailed architecture
└── README.md                        # This file
```

### Adding Features

1. **Database Changes**:
   ```bash
   # Edit drizzle/schema.ts
   pnpm drizzle-kit generate
   # Review generated SQL, then apply via webdev_execute_sql
   ```

2. **Backend Logic**:
   - Add query helpers in `server/db.ts`
   - Add procedures in `server/routers.ts`
   - Write tests in `server/*.test.ts`

3. **Frontend Components**:
   - Create page in `client/src/pages/`
   - Add route in `client/src/App.tsx`
   - Use tRPC hooks for data fetching

### Testing

```bash
# Run unit tests
pnpm test

# Run specific test
pnpm test server/llm-prompt.test.ts

# Watch mode
pnpm test --watch
```

### Building

```bash
# Development
pnpm dev

# Production build
pnpm build

# Production start
pnpm start
```

## 🎨 Design System

### Blueprint Aesthetic

The UI follows a **mathematical blueprint** theme with:

- **Grid Background**: Subtle 40px grid pattern
- **Geometric Accents**: Pastel cyan and soft pink wireframe shapes
- **Typography**: Bold sans-serif headlines + monospaced technical labels
- **Colors**: Black text on white, with cyan/pink accents
- **Components**: Corner brackets, section dividers, difficulty badges

### Color Palette

| Element | Color | Usage |
|---------|-------|-------|
| Easy | `#10b981` (Emerald) | Easy difficulty badge |
| Moderate | `#f59e0b` (Amber) | Moderate difficulty badge |
| Hard | `#ef4444` (Red) | Hard difficulty badge |
| Primary | `#06b6d4` (Cyan) | Accents, borders, highlights |
| Secondary | `#ec4899` (Pink) | Geometric shapes, dividers |
| Background | `#ffffff` (White) | Main background |
| Text | `#000000` (Black) | Primary text |

## 🔐 Security

- **Authentication**: Manus OAuth integration
- **Authorization**: User ID verification on all queries
- **File Upload**: Type and size validation
- **LLM Injection**: Input sanitization before prompt injection
- **PDF Generation**: Server-side only (no client-side rendering)

## 📊 Performance

### Optimization Strategies

1. **Concurrent Processing**: 2 BullMQ workers for parallel job execution
2. **Caching**: SHA256-based input hashing for identical requests
3. **Database Indexing**: Optimized queries on userId, assignmentId, jobId
4. **Lazy Loading**: Skeleton loaders during processing
5. **Pagination**: Dashboard shows 10 recent assignments

### Benchmarks

| Operation | Time |
|-----------|------|
| Form Submission | <100ms |
| Job Enqueue | <50ms |
| LLM Generation | 10-30s |
| PDF Generation | 2-5s |
| Cache Hit | <100ms |

## 🐛 Troubleshooting

### Common Issues

**Q: "Database connection failed"**
- Ensure MySQL is running: `mysql -u root -p`
- Check DATABASE_URL in .env.local
- Verify credentials and database exists

**Q: "Redis connection refused"**
- Ensure Redis is running: `redis-server`
- Check REDIS_HOST and REDIS_PORT in .env.local

**Q: "LLM API key invalid"**
- Verify BUILT_IN_FORGE_API_KEY is set correctly
- Check API endpoint in BUILT_IN_FORGE_API_URL

**Q: "PDF download returns 404"**
- Ensure S3 storage is configured
- Check PDF URL in database: `SELECT pdfUrl FROM questionPapers LIMIT 1;`

## 📝 LLM Prompt Engineering

### System Prompt

The system prompt defines:
- Role: Expert educational assessment creator
- Output format: JSON only
- Constraints: Difficulty levels, question types, marks distribution
- Schema: Exact structure for sections and questions

### User Prompt

The user prompt includes:
- Assignment specifications
- Question count and marks distribution
- Additional instructions from teacher
- **Context injection**: Extracted content from uploaded files

### Response Validation

Three-layer validation ensures quality:
1. **Parsing**: Extract JSON from markdown or raw format
2. **Schema**: Validate structure against TypeScript types
3. **Type**: Ensure difficulty ∈ {Easy, Moderate, Hard}, marks > 0, etc.

## 🚀 Deployment

### Production Checklist

- [ ] Set all environment variables
- [ ] Run database migrations
- [ ] Configure S3 storage
- [ ] Set up Redis cluster (for high availability)
- [ ] Enable HTTPS
- [ ] Configure CORS
- [ ] Set up monitoring and logging
- [ ] Test file uploads and PDF generation
- [ ] Load test with concurrent jobs

### Scaling

- **Horizontal**: Add more BullMQ workers
- **Vertical**: Increase worker concurrency
- **Database**: Add read replicas for analytics
- **Storage**: S3 auto-scales

## 📚 API Reference

### tRPC Procedures

#### Assignments

```typescript
// Create assignment and enqueue generation
assignments.create({
  title: string
  dueDate: Date
  questionTypes: string[]
  totalQuestions: number
  totalMarks: number
  additionalInstructions?: string
})

// Get all user assignments
assignments.list()

// Get single assignment
assignments.getById({ id: string })

// Regenerate with same parameters
assignments.regenerate({ assignmentId: string })

// Upload context file
assignments.uploadFile({ assignmentId: string, file: File })
```

#### Question Papers

```typescript
// Get generated question paper
questionPapers.getByAssignmentId({ assignmentId: string })

// Get job status
questionPapers.getJobStatus({ jobId: string })
```

#### Analytics

```typescript
// Get dashboard statistics
analytics.getStats()

// Get difficulty distribution
analytics.getDifficultyDistribution({ assignmentId: string })
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/), [React](https://react.dev/), [Express](https://expressjs.com/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- State management with [Zustand](https://github.com/pmndrs/zustand)
- Job queue powered by [BullMQ](https://docs.bullmq.io/)
- Database ORM: [Drizzle](https://orm.drizzle.team/)

## 📞 Support

For issues, questions, or feature requests:
- Open an issue on GitHub
- Check existing documentation in ARCHITECTURE.md
- Review troubleshooting section above

---

**Made with ❤️ for educators and AI enthusiasts**
