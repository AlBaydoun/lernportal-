/* ============ CLOUD CONFIG ============
   Fest in die Website eingebaut: JEDES Gerät (Handy, Computer, Tablet)
   synchronisiert damit automatisch, niemand muss etwas eintippen.

   provider 'supabase' (kostenlos, supabase.com):
     url  = Supabase Project URL  (https://xxxx.supabase.co)
     key  = Supabase "Publishable"-Key (darf öffentlich sein – NIEMALS den Secret-Key!)
     row  = Kennung eures Datensatzes
   pass   = Verschlüsselungspasswort: die Daten werden IM BROWSER verschlüsselt,
            der Server sieht nur unlesbare Zeichen
   secret = für die Admin-Passwort-Wiederherstellung (reset:…) und sync.php

   Solange url leer ist, speichert jedes Gerät nur für sich.
   Einrichtung der Tabelle: server/supabase-setup.sql
*/
const CLOUD_CONFIG = {
  provider: 'supabase',
  url:    'https://llkechuuqyclsizbhcqc.supabase.co',
  key:    'sb_publishable_Jl0IbI2d9COTQwDo_Wxv3g_LxAOaOFU',
  row:    'baydoun-lernportal-db6cc6fcf442',
  secret: 'Tm7-Lernportal-2026-K9p4Qx2vB8sL',
  pass:   'Timur-Lernportal-2026-7c41f9-Baydoun'
};
