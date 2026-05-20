CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username        VARCHAR(50) UNIQUE NOT NULL,
    email           VARCHAR(255) UNIQUE NOT NULL,
    password_hash   TEXT NOT NULL,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE tasks (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title       VARCHAR(255) NOT NULL,
    description TEXT,
    city        VARCHAR(100),
    category    VARCHAR(50) DEFAULT 'general',
    status      VARCHAR(20) DEFAULT 'pending' CHECK (status IN('pending', 'checked')),
    created_at  TIMESTAMPTZ DEFAULT  NOW(),
    updated_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE weather_cache (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES users(id) ON DELETE SET NULL,
  city        VARCHAR(100) NOT NULL,
  temperature NUMERIC(5,2),
  humidity    INT,
  conditions  VARCHAR(100),
  fetched_at  TIMESTAMPTZ DEFAULT NOW()
);