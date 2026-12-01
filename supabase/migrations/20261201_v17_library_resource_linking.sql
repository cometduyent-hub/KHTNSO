-- KHTN SỐ V17: đảm bảo các cột liên kết học liệu đã có trên dự án hiện hữu.
-- Migration bổ sung, idempotent; không xóa/đổi tên bảng, dữ liệu, bucket hay policy.
begin;

alter table public.resources
  add column if not exists subject_code text,
  add column if not exists book_code text,
  add column if not exists media_kind text;

alter table public.curriculum
  add column if not exists subject_code text not null default 'KHTN',
  add column if not exists book_code text;

create index if not exists idx_resources_lesson_status_v17
  on public.resources(lesson_id, status);

create index if not exists idx_curriculum_subject_grade_book_v17
  on public.curriculum(subject_code, grade, book_code, sort_order);

notify pgrst, 'reload schema';
commit;
