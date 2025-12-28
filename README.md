# Smart Reading List

A web application that learns user preferences from behavior and re-ranks articles accordingly using online learning.

## Quick Start

```bash
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3001

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                 │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐       │
│  │  Article List │  │ Article Detail│  │  Debug Panel  │       │
│  │  (ranked)     │  │ (time tracker)│  │  (scores)     │       │
│  └───────┬───────┘  └───────┬───────┘  └───────────────┘       │
│          │                  │                                    │
└──────────┼──────────────────┼────────────────────────────────────┘
           │ GET /articles    │ POST /event
           ▼                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                         BACKEND                                  │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐       │
│  │ Ranking       │  │ Learning      │  │ Stores        │       │
│  │ Service       │◄─┤ Service       │◄─┤ (in-memory)   │       │
│  │ (score+sort)  │  │ (rewards)     │  │               │       │
│  └───────────────┘  └───────────────┘  └───────────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

## Learning Loop

### 1. User Actions → Events

| Action | Event Type | Data Captured |
|--------|------------|---------------|
| Click article | `open_article` | articleId, timestamp |
| Close article | `close_article` | articleId, timeSpentMs, markedInteresting |

### 2. Events → Rewards

Behavior is converted to numeric rewards:

| Behavior | Condition | Reward |
|----------|-----------|--------|
| Read fully | timeSpent >= threshold | +2 |
| Quick close | timeSpent < threshold | -1 |
| Mark interesting | markedInteresting = true | +3 |

Read thresholds vary by article length:
- Short: 30 seconds
- Medium: 60 seconds
- Long: 120 seconds

### 3. Rewards → Preference Updates

Online learning update rule (no batch training):

```
score_new = score_old + learning_rate × reward
```

Each article has three features. When rewarded, all three feature scores update:
- `preferences.category[article.category]`
- `preferences.length[article.length]`
- `preferences.timeOfDay[currentBucket]`

Default learning rate: 0.1

### 4. Preferences → Ranking

Article score calculation:

```
article_score = category_score + length_score + time_of_day_score
```

Articles are sorted by score (descending).

### 5. Exploration vs Exploitation

Epsilon-greedy strategy (ε = 0.1):
- 90% of the time: show articles sorted by learned scores
- 10% of the time: shuffle randomly to explore new preferences

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/articles` | GET | Returns ranked articles with score breakdown |
| `/articles/config` | GET | Returns current learning config |
| `/event` | POST | Logs user action, triggers learning |
| `/events` | GET | Returns recent events (for debug) |
| `/preferences` | GET | Returns current preference scores |

## How Learning Improves Over Time

1. **Cold Start**: All scores are 0, articles show in default order
2. **First Interaction**: User reads a tech article fully (+2 reward)
   - `tech` category score increases
   - Articles with `tech` tag move up in ranking
3. **Continued Use**: User consistently marks health articles interesting
   - `health` score grows larger than others
   - Health articles dominate top positions
4. **Time Patterns**: User reads long articles at night
   - `night` + `long` scores increase together
   - Long articles rank higher during night hours
5. **Negative Signals**: User quickly closes finance articles
   - `finance` score becomes negative
   - Finance articles drop to bottom

## Example Session

```
Initial state:
  All scores = 0
  All articles at +0.00

User reads "Machine Learning" (tech, long) for 15s and marks interesting:
  Reward = -1 (quick close) + 3 (marked) = +2
  Updates: tech +0.2, long +0.2, night +0.2

New ranking:
  #1 Machine Learning (tech, long) = +0.60
  #2 React Hooks Deep Dive (tech, long) = +0.60
  #3 TypeScript Basics (tech, short) = +0.40
  ...
  #25 Understanding Inflation (finance, short) = +0.20
```

## Project Structure

```
demo/
├── package.json           # Workspace root
├── README.md
├── backend/
│   ├── package.json
│   └── src/
│       ├── index.js       # Fastify server
│       ├── config.js      # Learning parameters
│       ├── routes/        # API endpoints
│       ├── services/      # Ranking + Learning logic
│       ├── stores/        # In-memory data stores
│       └── data/
│           └── articles.json
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── api.js
        ├── components/
        └── hooks/
```

## Configuration

All learning parameters are in `backend/src/config.js`:

```javascript
{
  learningRate: 0.1,      // How fast preferences update
  epsilon: 0.1,           // Exploration probability
  readThresholds: {       // Seconds to count as "read fully"
    short: 30000,
    medium: 60000,
    long: 120000
  },
  rewards: {
    readFully: 2,
    quickClose: -1,
    markInteresting: 3
  }
}
```

## Key Design Decisions

1. **Online Learning**: No batch training. Every action immediately updates preferences.

2. **Additive Scoring**: Simple sum of feature scores. Easy to explain and debug.

3. **In-Memory Storage**: State resets on server restart. Keeps things simple.

4. **ε-Greedy Exploration**: Prevents the system from getting stuck in local optima.

5. **Transparent Debug Panel**: Shows exactly why articles rank where they do.

