// Everything Maya may want to change lives in this file.
const SITE = {
  draft: false,       // true shows placeholders for missing photos and stories ("noindex" in each .html page still hides the site from Google)
  whatsapp: "254715241310",       // country code first, digits only, e.g. 2547XXXXXXXX
  phone: "+254 715 241 310",          // as it should be read, e.g. +254 7XX XXX XXX
  email: "",
  portrait: "",       // e.g. "photos/maya.jpg"
  video: "",          // e.g. "photos/tsavo.mp4"
  gallery: []         // e.g. { src: "photos/lion.jpg", alt: "Lioness near Aruba Dam" }
};

// image: picture on the card. Page banners are set in each .html page.
// price: leave "" to show "Ask Maya for a price".
const TRIPS = [
  { page: "trip-6-days", image: "photos/elephants-crossing-small.jpg", name: "6 day journey", title: "Six days across different camps",
    text: "The full circuit, from red elephants to the foot of Kilimanjaro, with Maya guiding throughout.", price: "",
    days: [
      ["Voi and Aruba Dam", "Meet Maya in Voi, then an afternoon drive in Tsavo East to the water at Aruba Dam."],
      ["Galana River", "A full day in Tsavo East: Lugard Falls, the river bank and Mudanda Rock in the late light."],
      ["Taita Hills", "A slower day in the wildlife sanctuary below the hills."],
      ["Mzima Springs", "Into Tsavo West for clear pools with hippos, then the black Shetani lava flow."],
      ["Chyulu Hills", "A morning walk on the green ridges, then on to Amboseli by late afternoon."],
      ["Amboseli", "An early drive while Kilimanjaro is most often clear, time with the elephants at the swamps, then your transfer onward."]] },
  { page: "trip-3-days", image: "photos/elephant-herd-small.jpg", name: "3 day safari", title: "Three days in Tsavo East and West",
    text: "Two days in Tsavo East and one in Tsavo West, so you see how different the two parks are.", price: "",
    days: [
      ["Voi and Aruba Dam", "Pick-up in Voi and a first afternoon drive in Tsavo East."],
      ["Galana River", "A full day in Tsavo East: Mudanda Rock, Lugard Falls and the river."],
      ["Mzima Springs", "Cross to Tsavo West for hippos and fish in clear spring water, then your drop-off."]] },
  { page: "trip-day-safari", image: "photos/lions-small.jpg", name: "Day safari", title: "One full day in Tsavo East",
    text: "A good fit if you’re staying in Voi or stopping between Nairobi and the coast.", price: "",
    days: [
      ["Early start", "Pick-up in Voi and into Tsavo East while the animals are active."],
      ["Midday", "A long lunch break in the shade during the hottest hours."],
      ["Late afternoon", "A last drive by the water before heading back."]] },
  { page: "sgr-transfers", image: "photos/sgr-small.jpg", name: "SGR transfers", title: "Picked up from the train",
    text: "Maya meets your train at Voi station and drives you to your lodge, camp or hotel, or straight out on safari.", price: "",
    days: [
      ["Send your train details", "Tell Maya your travel date, your train and how many of you are coming."],
      ["Meet at the station", "He waits for you at Voi station and helps with the bags."],
      ["Drive on", "Go to where you’re staying, or start your safari straight from the station. He can also take you back for your return train."]] },
  { page: "trip-transfers", image: "photos/maasai-mara-small.jpg", name: "Transfers", title: "Private transfers",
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
  ["Should we visit Tsavo East or Tsavo West?", "Tsavo East is open and close to Voi, so it suits a short visit and is known for its red elephants. Tsavo West has hills, springs and lava, and the bush is thicker. With three days or more you can see both."],
  ["Is the trip private?", "Yes. You share the vehicle only with the people you bring and Maya."],
  ["Can you change the route for us?", "Yes. The trips here are examples. Tell Maya what matters to you and the plan is built around it."],
  ["Are park fees and camps included?", "It depends on the trip and the camps you choose. Ask Maya to list park fees, camps, meals and transport in your quote so you can see what is covered."],
  ["What should I pack?", "Light clothes in dull colours, a warm layer for early mornings, a hat, sunscreen, and binoculars if you have them. Leave single-use plastics at home, since they are banned in Kenya’s parks."]
];

// Name, text, and where it belongs: "Tsavo East", "Tsavo West", "Taita Hills", "Chyulu Hills", "Amboseli" or "Maasai Mara"
const PLACES = [
  ["Aruba Dam", "A wide sheet of water on the plains east of Voi. In dry months, herds come here to drink through the day.", "Tsavo East"],
  ["Mudanda Rock", "A long ridge of rock with a natural pool below it. You look down on the animals that come for water.", "Tsavo East"],
  ["Lugard Falls", "The Galana River squeezes through smooth, carved rock. Crocodiles rest on the banks downstream.", "Tsavo East"],
  ["Mzima Springs", "Rain that fell on the Chyulu Hills comes up here as clear pools, home to hippos and fish.", "Tsavo West"],
  ["Shetani lava flow", "A field of black rock left by an eruption a few hundred years ago. Shetani means devil in Swahili.", "Tsavo West"],
  ["Ngulia", "Steep hills above a fenced sanctuary that protects black rhinos. They are shy, so seeing one takes luck and patience.", "Tsavo West"],
  ["Wildlife sanctuary", "Private land with elephants, buffalo and lions, small enough to know well in a day.", "Taita Hills"],
  ["Salt Lick", "A lodge raised on stilts beside a waterhole, where animals come to drink below the rooms.", "Taita Hills"],
  ["Wundanyi and the high hills", "A winding road up to cool air, terraced farms and forest birds found nowhere else.", "Taita Hills"],
  ["First World War sites", "British and German forces fought around here, and traces of their camps and forts remain.", "Taita Hills"],
  ["The green ridges", "Walk along the grassy hilltops, with Kilimanjaro in view when the sky is clear.", "Chyulu Hills"],
  ["Leviathan Cave", "One of the longest lava tubes in the world. Going inside needs a guide, a torch and good shoes.", "Chyulu Hills"],
  ["Cloud forest", "Mist keeps the trees on the higher slopes damp and full of birds.", "Chyulu Hills"],
  ["Observation Hill", "A short walk up for a wide view over the swamps and plains.", "Amboseli"],
  ["Enkongo Narok swamp", "Elephants wade in to feed, with hippos and water birds around them.", "Amboseli"],
  ["The dry lake bed", "Lake Amboseli is dust for most of the year. Heat haze can make it look like water.", "Amboseli"],
  ["Mara River", "Hippos and large crocodiles live here all year. In migration season, herds may cross, though nobody can promise the day.", "Maasai Mara"],
  ["The open plains", "Lions, cheetahs and hyenas hunt here, and the short grass helps you follow the action.", "Maasai Mara"],
  ["The Mara Triangle", "The western part of the reserve, between the river and the Oloololo escarpment.", "Maasai Mara"]
];

const PARKS = [
  { page: "tsavo-east", image: "photos/tsavo-east-small.jpg", name: "Tsavo East", text: "Open plains, wide skies and the red elephants Tsavo is known for." },
  { page: "tsavo-west", image: "art/tsavo-west.svg", name: "Tsavo West", text: "Hills, springs and black lava, with thicker bush to search." },
  { page: "taita-hills", image: "photos/taita-hills-small.jpg", name: "Taita Hills", text: "A small private sanctuary near Voi, with cool green hills above it." },
  { page: "chyulu-hills", image: "art/chyulu-hills.svg", name: "Chyulu Hills", text: "Soft green volcanic hills, made for walking and long views." },
  { page: "amboseli", image: "photos/amboseli-small.jpg", name: "Amboseli", text: "Large elephant herds, green swamps and Kilimanjaro on a clear morning." },
  { page: "maasai-mara", image: "photos/maasai-mara-small.jpg", name: "Maasai Mara", text: "Golden grass, big cats and, for part of the year, the great migration." }
];
