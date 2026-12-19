/* ============================================================
   THE ONLY FILE YOU NEED TO CHANGE

   - Change only the words between the "quote marks".
   - Keep the quote marks and the commas.
   - Don't want something? Leave it empty, like this: ""
   - Photos: put them in the "photos" folder, then type
     the photo's full name here, like "salon.jpg".
   ============================================================ */

var SHOP = {

  // ---------- THE SALON ----------
  name:      "Transformations",
  tagline:   "Your friendly local hair salon in Newtownards.",
  colour:    "#5b2a4e",        // main colour. Others to try: "#1f5c57" teal, "#8c2f4b" rose, "#2f2f35" charcoal
  heroPhoto: "hero.svg",       // big photo at the top (a wide photo works best)

  // ---------- CONTACT ----------
  // WhatsApp needs the country code and no 0 after it.
  // UK: 07700 123456 becomes "44 7700 123456"
  // Leave it empty to show "Call" buttons instead.
  whatsapp:        "",
  whatsappMessage: "Hello, I'd like to book an appointment.",
  phone:     "028 9181 4777",
  email:     "",
  address:   "20 South Street, Newtownards",
  facebook:  "",               // full link, like "https://www.facebook.com/yourshop"
  instagram: "",

  // ---------- SERVICES AND PRICES ----------
  // THESE PRICES ARE MADE UP. Change them before the site goes live.
  // To add one, copy a whole { ... }, block and paste it below.
  galleryTitle: "Services and prices",
  items: [
    {
      name:  "Cut and blow dry",
      text:  "A wash, a cut to suit you and a smooth finish.",
      price: "From £30",
      photo: "cut.svg"
    },
    {
      name:  "Colour",
      text:  "Full head or root touch-up. Ask us about a patch test first.",
      price: "From £45",
      photo: "colour.svg"
    },
    {
      name:  "Wash and blow dry",
      text:  "Freshen up for the weekend or a night out.",
      price: "From £20",
      photo: "blowdry.svg"
    },
    {
      name:  "Occasion hair",
      text:  "Up-styles and curls for weddings, formals and parties.",
      price: "From £35",
      photo: "occasion.svg"
    },
    {
      name:  "Gents' cut",
      text:  "Clipper or scissor cuts, tidied up neatly.",
      price: "From £14",
      photo: "gents.svg"
    },
    {
      name:  "Children's cut",
      text:  "Patient, gentle cuts for under 12s.",
      price: "From £12",
      photo: "kids.svg"
    },
  ],

  // ---------- ABOUT ----------
  aboutTitle: "About us",
  about: "Transformations is a friendly local hair salon on South Street. Whether you're after a quick tidy up or a whole new look, we'll listen to what you want and help you leave feeling great. New faces are always welcome.",

  // ---------- OPENING HOURS ----------
  hoursTitle: "Opening hours",
  hours: [
    ["Monday to Sunday", "Hours to be confirmed"],
  ],

};
