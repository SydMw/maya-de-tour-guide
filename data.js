// Everything Maya may want to change lives in this file.
const SITE = {
  draft: true,        // false hides every draft note (also remove "noindex" in index.html)
  whatsapp: "254715241310",       // country code first, digits only, e.g. 2547XXXXXXXX
  phone: "+254 715 241 310",          // as it should be read, e.g. +254 7XX XXX XXX
  email: "",
  portrait: "",       // e.g. "photos/maya.jpg"
  video: "",          // e.g. "photos/tsavo.mp4"
  gallery: []         // e.g. { src: "photos/lion.jpg", alt: "Lioness near Aruba Dam" }
};

// price: leave "" to show "Ask Maya for a price".
const TRIPS = [
  { name: "6 day journey", title: "Six days across different camps",
    text: "The full circuit, from red elephants to the foot of Kilimanjaro, with Maya guiding throughout.", price: "",
    days: [
      ["Voi and Aruba Dam", "Meet Maya in Voi, then an afternoon drive to the water at Aruba Dam."],
      ["Galana River", "Lugard Falls, the river bank and Mudanda Rock in the late light."],
      ["Taita Hills", "A slower day in the wildlife sanctuary below the hills."],
      ["Mzima Springs", "Clear pools with hippos, then the black Shetani lava flow."],
      ["Amboseli", "Drive on to the swamps, where large elephant herds feed."],
      ["Kilimanjaro morning", "An early drive while the mountain is most often clear, then your transfer onward."]] },
  { name: "3 day safari", title: "Three days in Tsavo",
    text: "Enough time to settle in and see how much the land changes from one side to the other.", price: "",
    days: [
      ["Voi and Aruba Dam", "Pick-up in Voi and a first drive in the afternoon."],
      ["Galana River", "A full day out: Mudanda Rock, Lugard Falls and the river."],
      ["Mzima Springs", "Hippos and fish in clear spring water, then your drop-off."]] },
  { name: "Day safari", title: "One full day in Tsavo",
    text: "A good fit if you’re staying in Voi or stopping between Nairobi and the coast.", price: "",
    days: [
      ["Early start", "Pick-up in Voi and into the park while the animals are active."],
      ["Midday", "A long lunch break in the shade during the hottest hours."],
      ["Late afternoon", "A last drive by the water before heading back."]] },
  { name: "Transfers", title: "Private transfers",
    text: "Travel with someone who knows the road, and who can point out what you’re passing.", price: "",
    days: [
      ["Pick-up", "From Voi station, your hotel or the airport."],
      ["The road", "Your own vehicle, with stops when you want them."],
      ["Drop-off", "At your lodge, camp or next city."]] }
];

// Real guest words only, used with permission: { text: "", name: "", from: "" }
const STORIES = [];

const FAQ = [
  ["When is the best time to visit?", "The drier months, about June to October and January to February, make animals easier to find because they gather near water. The rains bring green land, many birds and fewer vehicles."],
  ["Is the trip private?", "Yes. You share the vehicle only with the people you bring and Maya."],
  ["Can you change the route for us?", "Yes. The trips here are examples. Tell Maya what matters to you and the plan is built around it."],
  ["Are park fees and camps included?", "It depends on the trip and the camps you choose. Ask Maya to list park fees, camps, meals and transport in your quote so you can see what is covered."],
  ["What should I pack?", "Light clothes in dull colours, a warm layer for early mornings, a hat, sunscreen, and binoculars if you have them. Leave single-use plastics at home, since they are banned in Kenya’s parks."]
];
