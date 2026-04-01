# Release Notes - Planning Poker v1.0.0

This is the first public release of the Planning Poker application.

## Features

### Core Functionality
- Create and join voting sessions with shareable links
- Real-time synchronization across participants
- Multiple voting scales:
  - Fibonacci (1, 2, 3, 5, 8, 13, 21)
  - T-shirt Sizes (XS, S, M, L, XL)
  - Custom scales (user-defined numeric ranges)

### Participant Management
- Observer mode - watch without influencing results
- 5-minute participant timeout to handle connection drops
- Ability to leave sessions voluntarily
- Real-time participant status tracking

### Voting Features
- Hidden votes until reveal
- Simultaneous reveal of all votes
- Average calculation for numeric scales
- Automatic suggestion of closest value
- Vote distribution visualization
- Reset for new voting rounds

### User Experience
- No registration required
- Simple name-based entry
- Beautiful gradient UI with animations
- Mobile-responsive design
- Copy link functionality for easy sharing

## Technical Stack

- Next.js 14 - React framework
- TypeScript - Type-safe code
- PostgreSQL - Database
- Prisma - ORM for database
- Tailwind CSS - Styling
- Framer Motion - Animations
- SWR - Real-time data fetching

## Security Features

- No sensitive data in code
- Environment variables for configuration
- Input validation
- Type-safe API routes
- Protected against exposure of credentials

## How to Use

1. Visit the application
2. Click "Create Room" and select voting scale
3. Share the link with your team
4. Enter your name and join
5. Vote on items
6. Reveal and see results

## Installation & Deployment

See README.md for installation instructions.

## Contributing

See CONTRIBUTING.md for guidelines on how to contribute.

## License

MIT License - See LICENSE file

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

Enjoy Planning Poker!
