import reopening from "@/assets/news-reopening.png.asset.json";
import lilyYip from "@/assets/news-lily-yip.jpg.asset.json";
import summerHours from "@/assets/news-summer-hours.jpg.asset.json";
import adrianCrisan from "@/assets/news-adrian-crisan.jpg.asset.json";
import april from "@/assets/news-april.jpg.asset.json";
import fitOpen from "@/assets/news-fit-open.jpg.asset.json";
import fitWinners from "@/assets/news-fit-winners.png.asset.json";

export type NewsBlock = string | readonly string[];

export type NewsPost = {
  id: string;
  title: string;
  date: string;
  images: readonly { src: string; alt: string }[];
  blocks: readonly NewsBlock[];
  links: readonly { label: string; href: string }[];
};

const uploads = "https://lyttc.wordpress.com/wp-content/uploads";
const bookingUrl = "https://square.site/book/690K51MQ35363/lily-yip-table-tennis-center-dunellen-nj";

export const newsPosts: readonly NewsPost[] = [
  {
    id: "reopening-june-2020",
    title: "LYTTC Re-Opening 15th June: New Policies and COVID Safety Guidelines",
    date: "June 12, 2020",
    images: [{ src: reopening.url, alt: "LYTTC re-opening announcement" }],
    blocks: [
      "The Lily Yip Table Tennis Center team are happy to announce in accordance with the lifting of the Stay at Home order, and notification by the Dunellen town Mayor, that the club will officially re-open on Monday 15th June.",
      "As part of our re-opening we have a very important set of COVID Safety Guidelines, which we recommend you all take the time to read. We ask that all those present in our facilities abide by these new guidelines, for everyone’s benefit.",
      "We are also adopting a new table reservation system, as we have only 50% of the tables up in the interim and individual courts. All those wishing to use tables will need to use the registration system in order to book tables.",
      "We look forward to seeing you all back here and will be making our best efforts to keep the environment as clean and safe as possible, so that we may all enjoy the sport we love and maintain good health!",
      "Warmest Regards, The LYTTC Team",
    ],
    links: [
      { label: "Basic health & safety guidelines (PDF)", href: `${uploads}/2020/06/basic-health-safety-covid-19.pdf` },
      { label: "New policies for re-opening (PDF)", href: `${uploads}/2020/06/new-policies_june-15-re-opening.pdf` },
      { label: "Book a table now", href: bookingUrl },
    ],
  },
  {
    id: "lily-yip-usatt-board",
    title: "Lily Yip Running for USATT Board",
    date: "February 4, 2019",
    images: [{ src: lilyYip.url, alt: "Lily Yip" }],
    blocks: [
      "LYTTC Head Coach Lily Yip will run for the At-Large position on the USA Table Tennis Board of Directors next month.",
      "Her campaign focuses on key areas of improvement which she sees are necessary for the future success of the sport of table tennis in the United States.",
      "We wish Lily the very best of luck!",
    ],
    links: [
      {
        label: "Lily Yip campaign statement for USATT Board of Directors (PDF)",
        href: `${uploads}/2019/02/lyip-campaign-statement.pdf`,
      },
    ],
  },
  {
    id: "summer-hours-2018",
    title: "LYTTC Summer Hours",
    date: "July 17, 2018",
    images: [{ src: summerHours.url, alt: "Player at Lily Yip Table Tennis Center" }],
    blocks: [
      "Please see the following ‘Open Play’ hours for Lily Yip Table Tennis Center for the Summer Period:",
      [
        "Monday – Thursday: 12:00pm – 2:00pm & 5:00pm – 10:00pm",
        "Friday: 12:00pm – 2:00pm & 5:00pm – 8:00pm, plus 8:00pm to 12:00am for Friday Night League players only",
        "Saturday – Sunday: 9:30am – 5:00pm",
      ],
    ],
    links: [],
  },
  {
    id: "july-4th-hours-2018",
    title: "July 4th Week Holiday Hours",
    date: "July 1, 2018",
    images: [],
    blocks: [
      "Here are our special opening hours for the week of July 4th:",
      [
        "Saturday 6/30: 9:30am – 6:00pm",
        "Sunday 7/1: 9:30am – 5:00pm",
        "Monday 7/2: 5:00pm – 10:00pm",
        "Tuesday 7/3: 5:00pm – 10:00pm",
        "Wednesday 7/4: CLOSED",
        "Thursday 7/5: 5:00pm – 10:00pm",
        "Friday 7/6: 5:00pm – 12:00am (Friday League still on!)",
        "Saturday 7/7: 9:30am – 6:00pm",
        "Sunday 7/8: 9:30am – 5:00pm",
      ],
    ],
    links: [],
  },
  {
    id: "hopes-tour-qualifier-2018",
    title: "Success for LYTTC Players at first 2018 USA Hopes Tour Regional Qualifier",
    date: "March 5, 2018",
    images: [],
    blocks: [
      "Congratulations to Ainish Dassarma and Annie Shangguan for winning the first 2018 USA Hopes Tour Regional Qualification Tournament at LYTTC!",
      "Boys Singles:",
      ["1. Ainish Dassarma", "2. Charlie Wang", "3/4. Connor Lee + Daruis Fahimi"],
      "Girls Singles:",
      ["1. Annie Shangguan", "2. Ivy Liu", "3/4. Marjolaine Encabo + Faith Hu"],
    ],
    links: [],
  },
  {
    id: "adrian-crisan-visit",
    title: "5-Time Olympian Adrian Crisan Visits LYTTC",
    date: "June 28, 2017",
    images: [{ src: adrianCrisan.url, alt: "Adrian Crisan at LYTTC" }],
    blocks: [
      "LYTTC would like to extend its sincerest thanks to Adrian Crisan and his wife Diana for joining us as guests at our training center in New Jersey. Adrian participated in the High Performance Training Squad on the 24th and practiced with a large group of our youngest talents.",
      "Adrian also joined us to celebrate the hard work of Ray Huang, Jayden Zhou and Stephen Chu in their efforts to raise money for US Para Table Tennis players at our recent tournament. Malboro Deputy Mayor Terry Lau was present to award these students with special certificates.",
      "Adrian has a great number of titles to his name, spanning an incredible table tennis career which includes 5 appearances at the Olympic Games, reaching the quarterfinals in London 2012. He is a ten time Romanian National Champion and won many World Tour and European Championship medals, being ranked as high as 10th in the World in January of 2006.",
    ],
    links: [],
  },
  {
    id: "northeast-june-open-2017",
    title: "LYTTC Northeast June Open Final",
    date: "June 19, 2017",
    images: [],
    blocks: [
      "2017 June Northeast Open Results",
      "Open Singles",
      [
        "1st – Junhan Wu (8,-8,4,-6,9)",
        "2nd – Kaden Xu",
        "3rd/4th – Kazeem Makanjuola defeated Li Jian in Quarterfinals (-8, 9, 9, -6, -6)",
        "Adar Alguetti defeated Pan Deng in Quarterfinals (8, -13, 11, -8, 11)",
      ],
      "Age U-18",
      ["1st and 2nd – Adar and Gal Alguetti", "3rd/4th – Stephen Chu and Alan Chen"],
      "U-2350",
      ["1st – Matthew Lu", "2nd – Greg Bartz", "3rd/4th – Klaus Wood and Jayden Zhou"],
      "U-2100",
      ["1st – Katie Chen", "2nd – Leslie Liu", "3rd/4th – Amir Khan and Jason Li"],
      "U-1850",
      ["1st – Amir Khan", "2nd – Mark Berg", "3rd/4th – Kodi Vondereau and Jason Li"],
      "U-1600",
      ["1st – Connie Kang", "2nd – Ivy Liu", "3rd/4th – Michael Jiang and Chiupong Huang"],
      "U-800",
      ["1st – Kevin Tan", "2nd – Jason Chan", "3rd/4th – Justin Chan and Soham Gupta"],
      "Age U-12",
      ["1st – Mainak Nistala", "2nd – Jason Li"],
    ],
    links: [
      {
        label: "Read the article on USA Table Tennis",
        href: "http://www.teamusa.org/USA-Table-Tennis/Features/2017/June/19/Big-Guns-Showdown-at-LYTTC-June-Open",
      },
    ],
  },
  {
    id: "north-american-hopes-finals-2017",
    title: "2017 ITTF North American Hopes Finals",
    date: "June 19, 2017",
    images: [],
    blocks: [["Boys Singles Final – Jayden Zhou (LYTTC) Gold", "Girls Singles Final – Faith Hu (LYTTC) Silver"]],
    links: [
      {
        label: "Full USA Table Tennis article",
        href: "http://www.teamusa.org/USA-Table-Tennis/Features/2017/April/30/Qualifiers-Emerge-at-2017-ITTF-North-American-Hopes-Trial",
      },
    ],
  },
  {
    id: "coming-up-april-2017",
    title: "What’s Coming Up in April?",
    date: "March 30, 2017",
    images: [{ src: april.url, alt: "LYTTC April 2017 update" }],
    blocks: [
      "LYTTC April Open: Due to a low number of entries, largely due to Spring Break and NCTTA College Nationals we have been forced to cancel the April 8-9 Open.",
      "LYTTC Spring Break Camp: We will host a Spring Break Camp from April 10 – April 14. We hope you will join us for a fun and intense training experience for players of all ages and levels.",
      "The North American Hopes Trial: On April 29-30 the Lily Yip Table Tennis Center are proud to be hosting the ITTF North American Hopes Trial event. This will be a clash of 30 of the countries youngest talents aged 11 and 12. Through the five 2017 USATT Regional Hopes Camp and Trial events across the country, 15 boys and 15 girls have earned the right to battle for the top North American Continental Spot. LYTTC have 5 players who performed exceptionally to represent us on home ground. Jayden Zhou and Faith Hu took the top spots at the Maryland Regional Trial, while Ivy Liu, Jason Li and Annie Shangguan were able to qualify from the New Jersey Regional Trial.",
      "Stephen Hu and Marjolaine Encabo also performed very well to place 4th at the New Jersey Regional Trial, just missing out on the top 3 qualification spots.",
      "Young Officials Seminar: April 23rd will mark a special collaboration between LYTTC and USA Table Tennis in an effort to educate Youth Players to become qualified table tennis officials and well versed in the rules of the sport. The seminar will be headed by 2016 Rio Olympic Deputy Referee Roman Tinzsin. A great service for the sport and also a good opportunity to add something to your child’s school resume for the future. Let’s help our youth build more useful skills. 24 places available only!",
      "We hope you will join us in support of our tournament and be sure to come and check out all the action at the 2017 North American Hopes Continental Qualification Tournament!",
    ],
    links: [
      {
        label: "USATT Young Officials Seminar information",
        href: "http://www.teamusa.org/USA-Table-Tennis/Features/2017/March/07/USATT-Young-Officials-Seminar",
      },
    ],
  },
  {
    id: "fit-tournament-2017",
    title: "LYTTC Proves Perfect Home Venue for FIT Tournament Relocation",
    date: "March 16, 2017",
    images: [
      { src: fitOpen.url, alt: "Sharon Alguetti at the FIT Open" },
      { src: fitWinners.url, alt: "FIT Open winners" },
    ],
    blocks: [
      "The relocated ‘FIT’ Open took place at the Lily Yip Table Tennis Center on 11-12 March and, alongside a fantastic tournament, hosted the tournament of the Chinese University Alumni Alliance. With a packed out club as players came from as far as Miami, Minnesota, New York and Conneticut as well as the team tournament players, it was set to be a superb event. LYTTC would like to graciously thank everyone for supporting our event after the difficulties and short notice of a venue change, especially those who came from out of state.",
      "One of the big triumphs of the day was the victory of Sharon Alguetti in the Men’s Singles Event as he upset top seed Kaden Xu. Sharon looked strong as he came into the finals match but the pressure really set in as he led 2-1 with a 10-6 margin. A quick timeout call from Xu reversed proceedings and saw the match go to a fifth set. The momentum shift was short lived however, with Sharon Alguetti firing up and overcoming his minor setback and powering through to the finish to take the title.",
      "There were some exceptional matches and also some double crown winners. New York’s Sho Miyazaki was the winner of the Under 2000 event and the College Open, while 10 year old Ivy Liu played outstandingly to take out both the under 1350 and under 1550 events.",
      "Other notable performances were Jayden Zhou’s victory in the under 2250 and finalist appearance in the 2500, coming off the back of his win at the 2017 USATT Maryland Regional Hopes Trial last weekend.",
      "The Chinese University Alumni Alliance Team Event saw Tong Fei Ming’s Beijing University team win in the finals over Sun Yat-Sen School of Medical Sciences.",
      "A big thank you to everyone for supporting the tournament despite the difficult last minute changes, to the out of state players for travelling to join us and to the team or organizers, particularly tournament director Judy Hugh!",
    ],
    links: [],
  },
];
