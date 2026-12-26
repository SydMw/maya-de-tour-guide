// Everything Maya may want to change lives in this file.
const SITE = {
  draft: true,        // false hides every draft note (also remove "noindex" in each .html page)
  whatsapp: "254715241310",       // country code first, digits only, e.g. 2547XXXXXXXX
  phone: "+254 715 241 310",          // as it should be read, e.g. +254 7XX XXX XXX
  email: "",
  portrait: "",       // e.g. "photos/maya.jpg"
  video: "",          // e.g. "photos/tsavo.mp4"
  gallery: []         // e.g. { src: "photos/lion.jpg", alt: "Lioness near Aruba Dam" }
};

// price: leave "" to show "Ask Maya for a price".
const TRIPS = [
  { page: "trip-6-days", name: "6 day journey", title: "Six days across different camps",
    text: "The full circuit, from red elephants to the foot of Kilimanjaro, with Maya guiding throughout.", price: "",
    days: [
      ["Voi and Aruba Dam", "Meet Maya in Voi, then an afternoon drive to the water at Aruba Dam."],
      ["Galana River", "Lugard Falls, the river bank and Mudanda Rock in the late light."],
      ["Taita Hills", "A slower day in the wildlife sanctuary below the hills."],
      ["Mzima Springs", "Clear pools with hippos, then the black Shetani lava flow."],
      ["Amboseli", "Drive on to the swamps, where large elephant herds feed."],
      ["Kilimanjaro morning", "An early drive while the mountain is most often clear, then your transfer onward."]] },
  { page: "trip-3-days", name: "3 day safari", title: "Three days in Tsavo",
    text: "Enough time to settle in and see how much the land changes from one side to the other.", price: "",
    days: [
      ["Voi and Aruba Dam", "Pick-up in Voi and a first drive in the afternoon."],
      ["Galana River", "A full day out: Mudanda Rock, Lugard Falls and the river."],
      ["Mzima Springs", "Hippos and fish in clear spring water, then your drop-off."]] },
  { page: "trip-day-safari", name: "Day safari", title: "One full day in Tsavo",
    text: "A good fit if you’re staying in Voi or stopping between Nairobi and the coast.", price: "",
    days: [
      ["Early start", "Pick-up in Voi and into the park while the animals are active."],
      ["Midday", "A long lunch break in the shade during the hottest hours."],
      ["Late afternoon", "A last drive by the water before heading back."]] },
  { page: "sgr-transfers", name: "SGR transfers", title: "Picked up from the train",
    text: "Maya meets your train at Voi station and drives you to your lodge, camp or hotel, or straight out on safari.", price: "",
    days: [
      ["Send your train details", "Tell Maya your travel date, your train and how many of you are coming."],
      ["Meet at the station", "He waits for you at Voi station and helps with the bags."],
      ["Drive on", "Go to where you’re staying, or start your safari straight from the station. He can also take you back for your return train."]] },
  { page: "trip-transfers", name: "Transfers", title: "Private transfers",
    text: "Travel with someone who knows the road, and who can point out what you’re passing.", price: "",
    days: [
      ["Pick-up", "From your hotel, the airport or another town."],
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

const PLACES = [
  ["Aruba Dam", "A wide sheet of water on the plains east of Voi. In dry months, herds come here to drink through the day."],
  ["Mudanda Rock", "A long ridge of rock with a natural pool below it. You look down on the animals that come for water."],
  ["Lugard Falls", "The Galana River squeezes through smooth, carved rock. Crocodiles rest on the banks downstream."],
  ["Mzima Springs", "Rain that fell on the Chyulu Hills comes up here as clear pools, home to hippos and fish."],
  ["Shetani lava flow", "A field of black rock left by an eruption a few hundred years ago. Shetani means devil in Swahili."],
  ["Taita Hills", "A private wildlife sanctuary close to Voi, small enough to know well in a day."],
  ["Amboseli", "Swamps, open plains and large elephant herds, with Kilimanjaro behind them on a clear morning."]
];
