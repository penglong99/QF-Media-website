/**
 * Single source of truth for contact details shown on the Contact page and footer.
 * Update values here and every page stays in sync.
 */
export const contactInfo = {
  address: 'Phnom Penh, Cambodia',
  email: 'huymouyheng@234.com',
  phoneDisplay: '088 374 9999',
  phoneHref: 'tel:+855883749999',
  hours: 'Mon – Sun, 8:00 AM – 8:00 PM',
  /** Same hours in 24h Phnom Penh time, every day; drives the "Open now" label. Keep in sync with `hours`. */
  openHour: 8,
  closeHour: 20,
  mapUrl: 'https://maps.app.goo.gl/FbmdwEBBLyk5GwD27',
  /** [latitude, longitude] of the QF Media pin on the Contact page map. */
  coordinates: [11.6350449, 104.9204662] as [number, number],
};
