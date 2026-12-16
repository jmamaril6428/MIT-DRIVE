export const guide = {
  title: "Discover Pangasinan | Islands, Lighthouse & Hot Springs",
  introduction:
    "Explore the islands, coastal landmarks and mountain springs of Pangasinan, Philippines.",
  overview:
    "Pangasinan takes its name from asin, the word for salt. Along Lingayen Gulf, salt makers use sun and wind to turn seawater into crystals. The same coast connects the boat crews of Alaminos with the seafarers who once looked to Cape Bolinao for a guiding light. Inland, warm springs draw families to the foot of Mount Balungao.",
  heroAlt:
    "A small boat approaches a white beach between forested islands in Lingayen Gulf.",
};
interface Destination {
  town: string;
  name: string;
  image: string;
  alt: string;
  story: string;
  tip: string;
  source: string;
}
export const sites: Destination[] = [
  {
    town: "Alaminos City",
    name: "Hundred Islands",
    image: "island",
    alt: "Green limestone islands rising from turquoise water around a narrow sandbar.",
    story:
      "From Lucap Wharf, local crews steer outrigger boats through a maze of limestone islets. At low tide, pale strips of sand emerge between the trees and the gulf.",
    tip: "Ask at the wharf about sea conditions and open islands before boarding. Leave shells and coral where you find them.",
    source: "hundred-islands-national-park",
  },
  {
    town: "Bolinao",
    name: "Cape Bolinao Lighthouse",
    image: "cape",
    alt: "A path framed by trees leads to the white tower of Cape Bolinao Lighthouse.",
    story:
      "On Punta Piedra Point, a white tower marks the approach to the coast. Its light helped sailors steer clear of the rocky shallows below the headland.",
    tip: "Plan to see the tower from the grounds. Check local access notices and stay on marked paths.",
    source: "cape-bolinao-lighthouse",
  },
  {
    town: "Balungao",
    name: "Balungao Hot Spring",
    image: "spring",
    alt: "Blue outdoor pools and shaded shelters nestled among trees at Balungao.",
    story:
      "At the foot of Mount Balungao, warm water rises through the ground. The shaded pools of Hilltop Adventure bring generations of families together for a soak.",
    tip: "Bring a towel and drinking water. Check posted pool temperatures and follow staff guidance before entering.",
    source: "balungao-hot-and-cold-springs-and-hilltop-adventure",
  },
];
