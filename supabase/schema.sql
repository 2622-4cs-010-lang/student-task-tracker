-- Paste into Supabase: SQL Editor, then press Run (choose "Run and enable RLS").
-- TODO: rename the table and columns for YOUR topic. Keep the style.

-- Student Task Tracker Database

create table tasks (
  id bigint generated always as identity primary key,
  title text not null,
  description text not null,
  priority text not null
    check (priority in ('Low', 'Medium', 'High')),
  due_date date not null,
  status text not null default 'Pending'
    check (status in ('Pending', 'Done')),
  created_at timestamptz default now()
);

-- Sample tasks

insert into tasks (title, description, priority, due_date, status)
values
  ('Complete Assignment', 'Finish web technologies assignment', 'High', '2026-12-28', 'Pending'),
  ('Study React', 'Revise React components and hooks', 'Medium', '2026-12-26', 'Pending'),
  ('Submit Lab Work', 'Upload completed lab exercises', 'Low', '2026-12-24', 'Done');
