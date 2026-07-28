# Gator

Gator is a multi-user CLI application written in TypeScript that aggregates RSS feeds and stores posts in a PostgreSQL database.

## Requirements

Before running the project, make sure you have:

- Node.js (v18+ recommended)
- npm
- PostgreSQL
- A PostgreSQL database (e.g. `gator`)

## Setting up PostgreSQL

Before connecting the application to PostgreSQL, you need to install PostgreSQL and create a database.

### 1. Install PostgreSQL

On Ubuntu:

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
```

Check that PostgreSQL was installed:

```bash
psql --version
```

### 2. Create a Database

Open the PostgreSQL CLI:

```bash
sudo -u postgres psql
```

Create a database:

```sql
CREATE DATABASE gator;
```

Set a password for the postgres user:

```sql
ALTER USER postgres PASSWORD 'postgres';
```

## Complete Setup

### Installation

Clone the repository and install the dependencies:

```bash
npm install
```

Generate and apply the database migrations:

```bash
npm run generate
npm run migrate
```

### Configuration

Create a configuration file in your home directory:

```
~/.gatorconfig.json
```

Example:

```json
{
  "db_url": "postgres://postgres:password@localhost:5432/dbName?sslmode=disable"
}
```

## Running the CLI

Run commands with:

```bash
npm run start <command> [arguments]
```

## Commands

### Register a user

Create a new user:

```bash
npm run start register <username>
```

Example:

```bash
npm run start register shams
```

---

### Login

Set the current user:

```bash
npm run start login <username>
```

Example:

```bash
npm run start login shams
```

---

### Add a feed

Add and follow an RSS feed:

```bash
npm run start addfeed <feed_name> <feed_url>
```

Example:

```bash
npm run start addfeed "Hacker News" https://hnrss.org/newest
```

---

### List feeds

Display all available feeds:

```bash
npm run start feeds
```

---

### Follow a feed

Follow an existing feed:

```bash
npm run start follow <feed_url>
```

---

### List followed feeds

Show feeds followed by the current user:

```bash
npm run start following
```

---

### Aggregate feeds

Fetch posts from RSS feeds continuously:

```bash
npm run start agg <time_between_requests>
```

Example:

```bash
npm run start agg 1m
```

Supported duration formats:

- `10ms`
- `5s`
- `1m`
- `1h`

The aggregator will continuously fetch feeds and store new posts.

---

### Browse posts

Display recent posts:

```bash
npm run start browse
```

## Stopping the Aggregator

When running:

```bash
npm run start agg 1m
```

Stop the process safely with: `Ctrl + C`
