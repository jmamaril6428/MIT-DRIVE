import { Category } from '@/constants/theme';

export interface SiteContact {
  place?: string;
  phone?: string;
  website?: string;
  facebook?: string;
}

export interface Site {
  id: string;
  name: string;
  town: string;
  categories: Category[];
  description: string;
  image: number; // require() returns a number
  contact?: SiteContact;
}

export const SITES: Site[] = [
  {
    id: 'hundred-islands',
    name: 'Hundred Islands National Park',
    town: 'Alaminos City',
    categories: ['Natural'],
    description:
      'Hundred Islands National Park is a national park and a protected area comprising 124 islands and islets in Alaminos, Pangasinan. The park covers an area of 18.44 square kilometres in the Lingayen Gulf. Only three of the islands — Governor, Quezon, and Children\'s — are developed for tourism, with cottages, beaches, and picnic areas. Visitors can explore the islands by boat from Lucap Wharf and enjoy activities such as snorkeling, kayaking, island-hopping, and cliff jumping.',
    image: require('@/assets/images/sites/hundred_islands.jpg'),
    contact: {
      place: 'Hundred Islands Tourism Office, Lucap Wharf, Alaminos City',
      website: 'https://hundredislands.ph',
    },
  },
  {
    id: 'cape-bolinao-lighthouse',
    name: 'Cape Bolinao Lighthouse',
    town: 'Bolinao',
    categories: ['Historical'],
    description:
      'The Cape Bolinao Lighthouse, also known as the Punta Piedra Point Lighthouse, was built in 1905 during the American colonial period. Standing on a hill overlooking the South China Sea, the white tower guided ships navigating the treacherous rocky coast of western Pangasinan. The lighthouse offers a sweeping panoramic view of the coastline and surrounding islands, and remains an important navigation landmark to this day.',
    image: require('@/assets/images/sites/cape_bolinao_lighthouse.jpg'),
  },
  {
    id: 'balungao-hot-spring',
    name: 'Balungao Hot Spring',
    town: 'Balungao',
    categories: ['Natural'],
    description:
      'Nestled at the foot of Mount Balungao, the Balungao Hot Spring and Hilltop Adventure is a natural attraction featuring warm sulfuric pools surrounded by lush greenery. The pools range from lukewarm to hot, fed by natural geothermal springs. The site also offers a hilltop adventure with a view of the town and neighboring mountains. It is a popular weekend retreat for families and groups from across the province.',
    image: require('@/assets/images/sites/balungao_hot_spring.jpg'),
  },
  {
    id: 'manaoag-basilica',
    name: 'Minor Basilica of Our Lady of the Rosary of Manaoag',
    town: 'Manaoag',
    categories: ['Religious'],
    description:
      'The Minor Basilica of Our Lady of the Rosary of Manaoag is one of the most visited Marian pilgrimage churches in the Philippines. Originally built in the 17th century by Augustinian friars, the church houses a centuries-old ivory image of the Virgin Mary believed to be miraculous. Thousands of devotees visit annually, especially during the feast day in April. The church was elevated to the rank of minor basilica by Pope John Paul II in 2011.',
    image: require('@/assets/images/sites/manaoag_basilica.jpg'),
    contact: {
      place: 'Minor Basilica of Our Lady of the Rosary, Manaoag, Pangasinan',
      website: 'https://www.ourladyofmanaoag.com',
    },
  },
  {
    id: 'enchanted-cave',
    name: 'Enchanted Cave',
    town: 'Bolinao',
    categories: ['Natural'],
    description:
      'Enchanted Cave is a natural underground cave located in Barangay Tara, Bolinao. Inside the cave is a crystal-clear freshwater pool formed by an underground spring, with water so clear it appears luminescent blue-green. Visitors descend a concrete stairway into the cool cavern where they can swim in the refreshing pool. The cave formations and the interplay of light on the water surface create an otherworldly atmosphere.',
    image: require('@/assets/images/sites/enchanted_cave.jpg'),
  },
  {
    id: 'dagupan-city-museum',
    name: 'Dagupan City Museum',
    town: 'Dagupan City',
    categories: ['Cultural'],
    description:
      'The Dagupan City Museum, also known as the Museo de Dagupan, showcases the history, culture, and heritage of Dagupan City and the province of Pangasinan. The museum features exhibits on local traditions, the milkfish (bangus) industry that Dagupan is famous for, historical photographs, and artifacts from the pre-colonial and Spanish periods. It is housed in a heritage building and is managed by the city government.',
    image: require('@/assets/images/sites/dagupan_city_museum.jpg'),
    contact: {
      place: 'Dagupan City Museum, Dagupan City, Pangasinan',
    },
  },
  {
    id: 'st-james-bolinao',
    name: 'St. James the Great Parish Church',
    town: 'Bolinao',
    categories: ['Historical', 'Religious'],
    description:
      'The St. James the Great Parish Church in Bolinao is one of the oldest churches in Pangasinan, originally constructed by Augustinian missionaries in 1609. The massive stone church features thick coral-stone walls, a centuries-old bell tower, and a distinctive fortified design typical of early Spanish colonial churches in the Philippines. It was declared a National Cultural Treasure by the National Museum of the Philippines.',
    image: require('@/assets/images/sites/st_james_bolinao.jpg'),
  },
  {
    id: 'tondaligan-beach',
    name: 'Tondaligan Blue Beach',
    town: 'Dagupan City',
    categories: ['Natural'],
    description:
      'Tondaligan Blue Beach is a popular public beach located along the coast of the Lingayen Gulf in Dagupan City. Known for its grey sand and calm waters, the beach is a favorite spot for locals and visitors for swimming, picnics, and watching the sunset. The beachfront promenade was recently renovated, adding walkways, seating areas, and food stalls, making it a vibrant gathering place especially on weekends.',
    image: require('@/assets/images/sites/tondaligan_beach.jpg'),
  },
  {
    id: 'provincial-capitol',
    name: 'Pangasinan Provincial Capitol',
    town: 'Lingayen',
    categories: ['Historical', 'Cultural'],
    description:
      'The Pangasinan Provincial Capitol is a neoclassical government building located in the capital town of Lingayen, situated along the Lingayen Gulf. Originally constructed during the American colonial period, the capitol building features grand columns, manicured grounds, and a war memorial on its beach-front lawn. The surrounding area served as a landing site during the Allied liberation of Luzon in January 1945, and the WWII memorial honors the Filipino and American soldiers who fought there.',
    image: require('@/assets/images/sites/provincial_capitol.jpg'),
  },
  {
    id: 'patar-beach',
    name: 'Patar Beach',
    town: 'Bolinao',
    categories: ['Natural'],
    description:
      'Patar Beach is a pristine white sand beach located in Barangay Patar, Bolinao, near the Cape Bolinao Lighthouse. Its powdery white sand, clear turquoise waters, and rocky formations make it one of the most beautiful beaches in Pangasinan. The beach is relatively uncrowded compared to other Philippine beach destinations, offering a peaceful and secluded atmosphere. It is popular for swimming, sunbathing, and photographing the dramatic coastal rock formations.',
    image: require('@/assets/images/sites/patar_beach.jpg'),
  },
];
