export type WindowContent = {
  companyName: string;
  tenure: string;
  description: string;
  skillset: Array<string>;
};

export const windowContentData = {
  amazon: {
    companyName: 'Amazon, Amazon Prime Video',
    tenure: 'June 2022 to April 2026 (3 years, 6 months)',
    description: `When I moved to Seattle for the first time, it was because of a job. A tale as old as time.
    
      After going through the technical interview ringer for a FAANG level company, I finally got the "golden ticket" during the tech boom of 2021-2022: here was, after 6 interviews, an offer to work for Amazon! Overall, I worked for Amazon from ages 24 to 28. What does a 24-year old feel like when they move to a new city for a new job? I’ve done it once before, when I worked in Japan. The first thing I noticed about Seattle was how empty it seemed compared to New York. And the west coast grunge. Plus the toe shoes people wore in public… Shudder...

      I was onboarded as a Front End Software Engineer, building platforms, websites and features for Amazon using React, TypeScript, Java and Kotlin. I learned a lot about AWS. I became a part of the Amazon Prime Video Livestream Events team, launching visuals that would reach millions of household users every week. I translated technical requirements into beautiful designs, and collaborated with all types of people technical and non-technical alike. 

      Some travel tips for Seattle to anyone reading my lovely working history blog: get the curry hombow from Meesum Bakery, get the chai latte from the Chai shop right upon entering the market on the right side if you're facing the Public Market sign, and say hello to my friend Zach at the historical Starbucks. Say Alexa sent you and if you take a selfie with him, tell him to send it to me with your secure payment QR code, and I'll Venmo you one dollar. Seriously. One time only! (Redeemed: Not yet!)
        `,
    skillset: [
      'TypeScript',
      'Java',
      'Kotlin',
      'JavaScript',
      'Figma',
      'Git',
      'AWS',
    ],
  },
  liferay: {
    companyName: 'Liferay Tokyo',
    tenure: 'December 2019 to August 2021',
    description: `I will never forget the time I spent in Tokyo. I liken Japan to my second home. Every time I land, I know exactly where to go, what to do, and how to live.

      At 22, I moved to Tokyo for work, as a Consultant for a company called Liferay. I made web based solutions with TypeScript and React, sharing outcomes with contracting companies in both Japanese and English. Navigating technical requirements in Japanese became a second nature, and I got used to functioning at a highly detailed capacity. 
      
      Oh, and did I forget to mention I did all of this during COVID-19? Picture this: A 22 year old gets her first full time job out of college after `,
    skillset: [
      'TypeScript',
      'Java',
      'Kotlin',
      'JavaScript',
      'Figma',
      'Git',
      'AWS',
    ],
  },
  marvel: {
    companyName: 'Disney, Marvel Entertainment',
    tenure: 'Winter 2019 Internship',
    description: `After submitting a blind application on the Disney website for their Front End Engineering internship at the Marvel office in 5th Avenue, NYC, I successfully received an offer for placement in their Winter 2019 after wowing them with my HTML knowledge and slight above average social skills, I believe. On a similar timeline, I had just a few days prior, received a similar internship offer from retail company, J. Crew. I felt on top of the world. Wanted. Elite. Lol.

      During my time at Disney, I worked in a team of 5, with four other engineers and a technical manager to work on feature development and website maintenance for the online look, feel and presence of Disney's marvel.com. I prototyped features and designs fit for a real superhero based out of an aging office in 5th Ave New York (the previous tenants I believe was a banking or financial institution). 
      
      I vividly remember the company warehouse and merchandising sales, where they would sell off Disney and Marvel memorabilia. I definitely remember the one time that they were selling a real Captain America shield. I was at the lunchroom before the store opened and saw it first, but the sale didn't start until 3 hours later. Obviously I forgot to get there quickly enough and immediately someone bought it... Talk about missed opportunity...
    `,
    skillset: ['Figma', 'JavaScript', 'React', 'Front End Web Development'],
  },
  ibm: {
    companyName: 'IBM',
    tenure: 'Summer 2018 Internship',
    description: `My second internship as an undergraduate was for IBM in Armonk, NY and Southbury, CT. It was the biggest company I had worked for so far, and the internship program to me was a luxurious experience: hosted hotel stays, free breakfasts, and a nice desk in a sunny office near restaurants and ice cream shops.

      I worked for the IBM CIO, creating solutions in Angular, JavaScript and TypeScript to track international tax applications and overseas purchase control. This was also during the blockchain craze, and while I did have moments where I peeked into what went into the blockchain, it was definitely still hard to understand the technology... and quite frankly the people who tried to explain how it worked to me, I feel, didn't quite understand how it worked either... 
    `,
    skillset: [''],
  },
} satisfies Record<string, WindowContent>;
