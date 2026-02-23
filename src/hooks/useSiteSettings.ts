import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Database } from '../lib/database.types'

export type SiteSettingsRow = Database['public']['Tables']['site_settings']['Row']

const FALLBACK: Partial<SiteSettingsRow> = {
  id: 'singleton',
  church_name: 'Spirit Covenant International Ministries',
  hero_title: 'Spirit Covenant International Ministries',
  hero_subtitle: 'A place of worship, word, and power.',
  email: 'spiritcovenantim@gmail.com',
  contact_call: '078 662 5178',
  contact_whatsapp: '068 133 9153',
  facebook_url: 'https://www.facebook.com/share/1FYb2LNWnM/?mibextid=wwXIfr',
  tiktok_url: 'https://www.tiktok.com/@spirit.covenant.i?_r=1&_t=ZS-9438Bt5XQpg',
  youtube_channel_url: 'https://youtube.com/@spirit_covenant',
  location_url: '',
  giving_bank_name: 'Coming soon',
  giving_account_number: '',
  giving_account_name: '',
  giving_branch_code: '',
  giving_instructions: 'Coming soon (PayFast, EFT, PayPal, Yoco).',
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettingsRow | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', 'singleton')
        .maybeSingle()

      if (cancelled) return

      if (error || !data) {
        setSettings({
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          ...FALLBACK,
        } as SiteSettingsRow)
      } else {
        setSettings({
          ...FALLBACK,
          ...data,
        } as SiteSettingsRow)
      }
      setLoading(false)
    }

    load()

    const channel = supabase
      .channel('site_settings_live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'site_settings' },
        () => load()
      )
      .subscribe()

    return () => {
      cancelled = true
      supabase.removeChannel(channel)
    }
  }, [])

  return { settings, loading }
}
