// The shop's phone number, email and address. Change them here to update the whole site.
export const phoneText = "+91 7439 700 174"
export const phoneHref = `tel:${phoneText.replace(/\s/g, "")}`
export const email = "knkdsyndicate@gmail.com"
export const address = "Kolkata, West Bengal 700015, India"
export const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
