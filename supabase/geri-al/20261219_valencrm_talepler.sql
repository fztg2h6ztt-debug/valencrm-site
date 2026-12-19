-- GERİ ALMA: ValenCRM site talepleri (2026-12-19)
-- 1) Supabase > Edge Functions > valencrm-talep > Delete (veya: npx supabase functions delete valencrm-talep)
-- 2) Aşağıdaki SQL'i SQL Editor'da çalıştırın. Emlak CRM tablolarına dokunmaz; yalnızca valencrm şemasını kaldırır.
--    DİKKAT: kayıtlı tüm talepler silinir. Gerekirse önce dışa aktarın: select * from valencrm.talepler;
drop schema if exists valencrm cascade;
