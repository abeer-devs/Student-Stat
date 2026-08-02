# Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Copy `.env.local.example` to `.env.local` and fill:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. In the SQL editor, run `supabase/migrations/20260802100000_core_game_state.sql`.
4. Auth settings (local demos): **Authentication → Providers → Email → Confirm email = Off**.
5. Restart `npm run dev`.

## Parent link

After creating a parent and student account, insert:

```sql
insert into public.parent_links (parent_id, student_id)
values ('PARENT_UUID', 'STUDENT_UUID');
```

## Notes

- Signup metadata `role` + `display_name` drive the `handle_new_user` trigger.
- Students get seeded XP, streak, mission steps (2/3), and two starter badges.
- Teacher class pages still use illustrative roster data (D035).
