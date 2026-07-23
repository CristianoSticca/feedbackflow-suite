DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS sent_records CASCADE;
DROP TABLE IF EXISTS analyses CASCADE;

CREATE TABLE analyses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id text NOT NULL,
  raw_input text NOT NULL,
  rewritten_text text NOT NULL,
  sbi_situation text NOT NULL,
  sbi_behavior text NOT NULL,
  sbi_impact text NOT NULL,
  sentiment text NOT NULL CHECK (sentiment IN ('positivo','neutro','negativo')),
  risk_level text NOT NULL CHECK (risk_level IN ('basso','medio','alto')),
  suggestions text NOT NULL,
  versions jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE sent_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id text NOT NULL,
  recipient_name text NOT NULL,
  recipient_email text NOT NULL,
  version_type text NOT NULL,
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_user_id text,
  sent_record_id uuid REFERENCES sent_records(id) ON DELETE CASCADE,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE sent_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow all analyses" ON analyses FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow all sent_records" ON sent_records FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow all notifications" ON notifications FOR ALL USING (true) WITH CHECK (true);
