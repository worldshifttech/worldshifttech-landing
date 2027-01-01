-- ============================================================
-- AI news (Session 94). NOT RUN YET. Waits on Drew's yes.
-- Two new tables in the site's existing Supabase project. Nothing that exists is changed.
-- Row level security is on with no policies, so only server code with the service key can read or write.
--
-- Later, for Drew's own articles built from several stories: a table of articles, and a small table that links
-- each article to the news_stories rows it draws on. Story ids never change, so nothing here has to move.
-- ============================================================

CREATE TABLE IF NOT EXISTS news_stories (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  url           text NOT NULL UNIQUE,                 -- cleaned address, so one article can't be added twice
  source_id     text NOT NULL,                        -- an id from lib/news/sources.ts
  headline      text NOT NULL,                        -- the outlet's own words
  author        text NOT NULL,
  published_on  date NOT NULL,
  tone          text NOT NULL CHECK (tone IN ('good', 'bad', 'both')),
  excerpt       text NOT NULL,                        -- word for word from the article
  note          text NOT NULL,                        -- one sentence of our own
  event         text NOT NULL,                        -- what happened, used to spot the same news twice
  topics        text[] NOT NULL DEFAULT '{}',
  ratings       jsonb NOT NULL,
  score         int NOT NULL CHECK (score BETWEEN 0 AND 100),
  status        text NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'live', 'duplicate', 'removed')),
  duplicate_of  uuid REFERENCES news_stories(id) ON DELETE SET NULL,
  correction    text,
  added_at      timestamptz NOT NULL DEFAULT now(),
  live_at       timestamptz,
  checked_at    timestamptz
);

CREATE INDEX IF NOT EXISTS news_stories_page ON news_stories (status, published_on DESC);
CREATE INDEX IF NOT EXISTS news_stories_duplicate_of ON news_stories (duplicate_of);

CREATE TABLE IF NOT EXISTS news_runs (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ran_at      timestamptz NOT NULL DEFAULT now(),
  found       int NOT NULL DEFAULT 0,
  read        int NOT NULL DEFAULT 0,
  added       text[] NOT NULL DEFAULT '{}',
  posted      text[] NOT NULL DEFAULT '{}',
  skipped     jsonb NOT NULL DEFAULT '[]',            -- what was left out, and why
  rechecked   jsonb NOT NULL DEFAULT '[]',
  cost_usd    numeric(8, 4) NOT NULL DEFAULT 0,
  error       text
);

ALTER TABLE news_stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_runs ENABLE ROW LEVEL SECURITY;
