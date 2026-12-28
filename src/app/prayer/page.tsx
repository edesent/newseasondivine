import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { org } from "@/lib/site";
export const metadata: Metadata = {title:"21 Days of Prayer & Consecration", description:"January 1–21, 2027 · nightly midnight prayer, daily scriptures and prayer points.", alternates:{canonical:"/prayer"}};
const weeks = [
  [
    "Consecration, Cleansing & Spiritual Renewal",
    [
      [
        "Total Surrender",
        "Romans 12:1–2",
        "Surrender your plans and invite God to transform your mind."
      ],
      [
        "Faith, Family & Purpose",
        "Joshua 24:15",
        "Pray that your household will serve the Lord."
      ],
      [
        "Repentance & Cleansing",
        "Psalm 51:10–12",
        "Ask God for a clean heart and renewed spirit."
      ],
      [
        "Renewing the Mind",
        "Philippians 4:8",
        "Focus your thoughts on what is true and honorable."
      ],
      [
        "Forgiveness",
        "Ephesians 4:31–32",
        "Release bitterness and pursue reconciliation."
      ],
      [
        "Spiritual Strength",
        "Isaiah 40:29–31",
        "Ask God for renewed strength to persevere."
      ],
      [
        "Intimacy with God",
        "James 4:8",
        "Draw near to God in worship and prayer."
      ]
    ]
  ],
  [
    "Healing, Deliverance & Restoration",
    [
      [
        "Healing & Restoration",
        "Jeremiah 30:17",
        "Pray for healing and restoration."
      ],
      [
        "Marriage & Family Unity",
        "Ecclesiastes 4:9–12",
        "Ask God to strengthen relationships and unity."
      ],
      [
        "Breaking Strongholds",
        "2 Corinthians 10:4–5",
        "Pray for freedom from destructive patterns."
      ],
      [
        "Children & Next Generation",
        "Isaiah 54:13",
        "Pray for children, youth and future Kingdom leaders."
      ],
      [
        "Financial Stewardship",
        "Deuteronomy 8:18",
        "Ask for wisdom, provision and faithful stewardship."
      ],
      [
        "Divine Protection",
        "Psalm 91",
        "Pray for protection and peace."
      ],
      [
        "Restoration of Hope",
        "Joel 2:25–26",
        "Ask God to renew hope and restore what has been lost."
      ]
    ]
  ],
  [
    "Divine Alignment, Elevation & Kingdom Advancement",
    [
      [
        "Divine Direction",
        "Proverbs 3:5–6",
        "Seek God’s wisdom and direction for 2027."
      ],
      [
        "Kingdom Purpose",
        "Ephesians 2:10",
        "Pray for clarity in your God-given assignment."
      ],
      [
        "Vision & Clarity",
        "Habakkuk 2:2–3",
        "Ask for a clear vision and patience with God’s timing."
      ],
      [
        "Marketplace Ministry",
        "Colossians 3:23–24",
        "Pray to serve God faithfully through your work."
      ],
      [
        "Divine Opportunities",
        "Revelation 3:8",
        "Pray for opportunities to serve and advance the Kingdom."
      ],
      [
        "Boldness & Empowerment",
        "Acts 1:8",
        "Ask the Holy Spirit for courage to witness."
      ],
      [
        "Thanksgiving & Expectation",
        "Ephesians 3:20–21",
        "Give thanks and trust God for the year ahead."
      ]
    ]
  ]
];
export default function PrayerPage() {
return <>
<section className="bg-[#142045] text-ivory py-20 md:py-28">
<div className="wrap max-w-5xl"><p className="eyebrow text-gold-hi">January 1–21, 2027 · SOAR 2027</p><h1 className="display mt-4 text-[clamp(2.5rem,6vw,5rem)]">21 Days of Prayer, Fasting &amp; Consecration</h1><p className="mt-6 text-xl text-gold-hi">Consecrated for Kingdom Purpose · Faith, Family, Focus &amp; Fulfillment</p><p className="mt-5 text-lg">Join Senior Pastor Dr. Heldin C. Gordon and Apostle Dr. Sctonda Kelly Gordon live on Facebook every night at 12:00 AM (midnight Eastern) for prayer.</p><div className="flex flex-wrap gap-3 mt-8"><a href={org.facebookSctonda} target="_blank" rel="noopener noreferrer" className="btn btn-gold">Join on Facebook</a><a href="#calendar" className="btn btn-ghost">Daily prayer calendar</a></div><blockquote className="verse mt-9 text-2xl">“Therefore also now, saith the LORD, turn ye even to me with all your heart, and with fasting, and with weeping, and with mourning.”</blockquote><p className="mt-3 text-gold-hi">Joel 2:12 (KJV)</p></div></section>
<section className="bg-ivory py-12"><div className="wrap max-w-4xl"><Image src="/events/prayer-consecration-2027.webp" alt="Official 21 Days of Prayer, Fasting and Consecration calendar, January 1–21, 2027" width={1247} height={1261} sizes="(min-width: 1024px) 720px, 100vw" className="mx-auto block w-full h-auto rounded-xl" /><p className="text-center mt-4 font-semibold"><a href="/events/prayer-consecration-2027.webp" target="_blank" rel="noopener noreferrer" className="text-crimson hover:underline">View full-size prayer flyer</a></p></div></section><section id="calendar" className="bg-paper py-16 md:py-24 scroll-mt-24"><div className="wrap"><h2 className="display text-3xl md:text-4xl">Daily scriptures &amp; prayer points</h2><div className="mt-8 grid gap-5 lg:grid-cols-3">{weeks.map(([title,days],w)=><article key={w} className="rounded-2xl border border-gold/50 bg-white overflow-hidden"><header className="bg-[#282353] text-white p-6"><p className="eyebrow text-gold-hi">Week {w+1} · Jan {w*7+1}–{w*7+7}</p><h3 className="display text-xl mt-3">{title as string}</h3></header><ol className="divide-y divide-ink/10">{(days as string[][]).map(([topic,scripture,point],i)=><li key={i} className="p-5"><p className="eyebrow text-[#23376d]">January {w*7+i+1}</p><h4 className="font-bold text-lg mt-1">{topic}</h4><p className="text-sm font-semibold text-[#715414]">{scripture}</p><p className="mt-2 text-ink/80">{point}</p></li>)}</ol></article>)}</div><div className="mt-10 rounded-2xl bg-ivory p-6 md:p-8"><h3 className="display text-2xl">A time for spiritual renewal</h3><p className="mt-3">Set aside daily time for scripture, journaling, prayer and worship. Consider setting aside distractions, gossip and negative media. Choose a safe form of personal consecration appropriate for your health; food restriction is not required to participate.</p><Link href="/contact" className="btn btn-crimson mt-5">Send a prayer request</Link></div></div></section></>;
}
