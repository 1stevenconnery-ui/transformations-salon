/* ============================================================
   THE ONLY FILE YOU NEED TO CHANGE

   - Change only the words between the "quote marks".
   - Keep the quote marks and the commas.
   - Don't want something? Leave it empty, like this: ""
   - Photos: put them in the "photos" folder, then type
     the photo's full name here, like "salon.jpg".
     Keep photos small (under 500 KB each) so phones load fast.
   ============================================================ */

var SHOP = {

  // ---------- THE SALON ----------
  name:      "Transformations",
  eyebrow:   "Hair salon · Newtownards",    // small line above the name
  tagline:   "Your friendly local hair salon. Come as you are, leave feeling brilliant.",
  colour:    "#43213c",        // main colour. Others to try: "#1f4a44" deep green, "#6e2540" berry, "#232327" charcoal
  heroPhoto: "hero.svg",       // big photo at the top (a tall photo works best)

  // ---------- CONTACT ----------
  // WhatsApp needs the country code and no 0 after it.
  // UK: 07700 123456 becomes "44 7700 123456"
  // Leave it empty to show "Call" buttons only.
  whatsapp:        "",
  whatsappMessage: "Hello, I'd like to book an appointment.",
  phone:     "028 9181 4777",
  email:     "",
  address:   "20 South Street, Newtownards",
  facebook:  "",               // full link, like "https://www.facebook.com/yourshop"
  instagram: "",

  // ---------- SERVICES AND PRICES ----------
  // THESE PRICES ARE MADE UP. Change them, then empty priceNote.
  // To add one, copy a { ... }, line and paste it below.
  servicesTitle: "Services",
  priceNote:     "Sample prices only. Please call to check.",
  services: [
    { name: "Cut and blow dry",  text: "A wash, a cut to suit you and a smooth finish.",     price: "From £30" },
    { name: "Colour",            text: "Full head or root touch-up. Ask about a patch test.", price: "From £45" },
    { name: "Wash and blow dry", text: "Freshen up for the weekend or a night out.",          price: "From £20" },
    { name: "Occasion hair",     text: "Up-styles and curls for weddings and formals.",       price: "From £35" },
    { name: "Gents' cut",        text: "Clipper or scissor cuts, tidied up neatly.",          price: "From £14" },
    { name: "Children's cut",    text: "Patient, gentle cuts for under 12s.",                 price: "From £12" },
  ],

  // ---------- GALLERY ----------
  // Put a photo's name between the quotes, like photo: "bob.jpg"
  // An empty one shows a "Photo coming soon" space.
  galleryTitle: "Our work",
  gallery: [
    { photo: "", caption: "Cuts" },
    { photo: "", caption: "Colour" },
    { photo: "", caption: "Blow dries" },
    { photo: "", caption: "Occasion hair" },
    { photo: "", caption: "Gents" },
    { photo: "", caption: "The salon" },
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
