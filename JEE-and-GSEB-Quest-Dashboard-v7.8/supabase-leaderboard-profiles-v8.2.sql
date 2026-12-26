-- Study Quest v8.2: optional trainer profiles for existing private groups.
-- Run once in the SAME Supabase project as the existing leaderboard.
-- Additive migration: no scores, rooms, member identities, or old RPCs are changed.
begin;
create table if not exists public.gseb_quest_profiles_v1 (
  room_code text not null,
  member_hash text not null,
  profile jsonb not null,
  primary key(room_code, member_hash),
  foreign key(room_code, member_hash)
    references public.gseb_quest_members_v1(room_code, member_hash) on delete cascade
);
alter table public.gseb_quest_profiles_v1 enable row level security;
revoke all on table public.gseb_quest_profiles_v1 from public, anon, authenticated;

create or replace function public.gseb_quest_list_profiles_v1(
  p_room text, p_token text, p_profile jsonb
)
returns table(
  nickname text, xp integer, max_xp integer, progress integer, pokemon integer,
  updated_at timestamptz, is_me boolean, trainer_profile jsonb
)
language plpgsql security definer set search_path = '' as $$
declare
  caller_id text;
  companion integer;
  companion_name text;
  safe_profile jsonb;
begin
  if p_room is null or p_room !~ '^[a-f0-9]{48}$'
      or p_token is null or p_token !~ '^[a-f0-9]{64}$' then
    raise exception 'Invalid player identity.';
  end if;
  caller_id := pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(p_token,'UTF8')),'hex');
  -- Lock only the caller's own existing membership, so a concurrent leave is safe.
  perform 1 from public.gseb_quest_members_v1 m
    where m.room_code=p_room and m.member_hash=caller_id for key share;
  if not found then
    raise exception 'Join the group before viewing rankings.';
  end if;

  if p_profile is null or p_profile = 'null'::jsonb then
    delete from public.gseb_quest_profiles_v1 p
      where p.room_code=p_room and p.member_hash=caller_id;
  else
    if pg_catalog.jsonb_typeof(p_profile) <> 'object'
        or pg_catalog.octet_length(p_profile::text)>2048 then
      raise exception 'Invalid trainer profile.';
    end if;
    if coalesce(p_profile->>'title','') not in ('default','seeker','scholar','champion','legend')
        or coalesce(p_profile->>'frame','') not in ('default','silver','jade','gold','astral')
        or coalesce(p_profile->>'accent','') not in ('default','amethyst','ocean','rose','sunrise')
        or coalesce(p_profile->>'habitat','') not in ('default','grove','cosmos')
        or coalesce(p_profile->>'orb_finish','') not in ('default','ivory','nocturne','aurora')
        or coalesce(p_profile->>'stage','') !~ '^[0-5]$'
        or coalesce(p_profile->>'orb_tier','') !~ '^[0-3]$'
        or coalesce(p_profile->>'companion_id','') !~ '^(0|[1-9][0-9]{0,2})$'
        or coalesce(p_profile->>'companion_shiny','') not in ('true','false')
        or coalesce(pg_catalog.jsonb_typeof(p_profile->'companion_nickname'),'') <> 'string' then
      raise exception 'Invalid trainer profile values.';
    end if;
    companion := (p_profile->>'companion_id')::integer;
    companion_name := pg_catalog.btrim(p_profile->>'companion_nickname');
    if companion > 151 or pg_catalog.char_length(companion_name)>24
        or companion_name ~ '[[:cntrl:]]' then
      raise exception 'Invalid companion.';
    end if;
    if companion>0 and not exists (
      select 1 from public.gseb_quest_members_v1 m
      where m.room_code=p_room and m.member_hash=caller_id and m.pokemon>0
    ) then
      raise exception 'Catch a companion before sharing it.';
    end if;
    -- Rebuild only the permitted public fields; never store arbitrary client data.
    safe_profile := pg_catalog.jsonb_build_object(
      'title',p_profile->>'title','frame',p_profile->>'frame',
      'accent',p_profile->>'accent','habitat',p_profile->>'habitat',
      'stage',(p_profile->>'stage')::integer,
      'orb_tier',(p_profile->>'orb_tier')::integer,'orb_finish',p_profile->>'orb_finish',
      'companion_id',companion,
      'companion_shiny',companion>0 and (p_profile->>'companion_shiny')::boolean,
      'companion_nickname',case when companion>0 then companion_name else '' end
    );
    insert into public.gseb_quest_profiles_v1(room_code,member_hash,profile)
      values(p_room,caller_id,safe_profile)
      on conflict(room_code,member_hash) do update set profile=excluded.profile
      where gseb_quest_profiles_v1.profile is distinct from excluded.profile;
  end if;

  return query
    select m.nickname,m.xp,m.max_xp,m.progress,m.pokemon,m.updated_at,
      m.member_hash=caller_id,p.profile
    from public.gseb_quest_members_v1 m
    left join public.gseb_quest_profiles_v1 p
      on p.room_code=m.room_code and p.member_hash=m.member_hash
    where m.room_code=p_room;
end $$;

revoke all on function public.gseb_quest_list_profiles_v1(text,text,jsonb) from public, anon, authenticated;
grant execute on function public.gseb_quest_list_profiles_v1(text,text,jsonb) to anon, authenticated;
commit;
