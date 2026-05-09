import { supabase } from './supabase'

export async function submitRSVP(formData) {
  // Find the couple's row
  const { data: couple, error } = await supabase
    .from('bandhan_couples')
    .select('id, app_data')
    .ilike('dulha_name', 'sanskaar')
    .maybeSingle()

  if (error || !couple) throw new Error('Couple not found')

  const guests = couple.app_data?.guests || []

  // Add the new guest (or update if same phone)
  const existing = guests.findIndex(g => g.phone === formData.phone)
  const guest = {
    id: existing >= 0 ? guests[existing].id : crypto.randomUUID(),
    name: formData.name,
    phone: formData.phone,
    side: formData.side,
    events: formData.events,
    count: formData.count,
    dietary: formData.dietary,
    message: formData.message,
    rsvp: 'confirmed',
    rsvpSource: 'website',
    rsvpAt: new Date().toISOString(),
  }

  if (existing >= 0) guests[existing] = guest
  else guests.push(guest)

  const updatedAppData = { ...(couple.app_data || {}), guests }

  const { error: updateError } = await supabase
    .from('bandhan_couples')
    .update({ app_data: updatedAppData })
    .eq('id', couple.id)

  if (updateError) throw updateError
  return guest
}
