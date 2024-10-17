import process from 'node:process'

export const umamiConfig = {
  // We use an env variable for this site to avoid other users cloning our analytics ID
  umamiWebsiteId: process.env['NEXT_UMAMI_ID']
  // You may also need to overwrite the script if you're storing data in the US - ex:
  // src: 'https://us.umami.is/script.js'
  // Remember to add 'us.umami.is' in `next.config.js` as a permitted domain for the CSP
}
