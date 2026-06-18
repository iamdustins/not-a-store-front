import React from 'react';
import { Product, JournalArticle } from './types';

/**
 * SPREADSHEET MANAGEMENT GUIDE (Lemon's Terms):
 * 1. Maintain a Google Sheet with these columns:
 *    ID | Name | Tagline | Price | Category | ImageURL | Description | LongDescription | Features | PaymentLink | ReviewURL
 * 2. When you want to update the site, copy your rows.
 * 3. Use a "CSV to JSON" converter online.
 * 4. Paste the resulting code into the PRODUCTS array below.
 */

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Monstera Deliciosa (Large)',
    tagline: 'The classic giant.',
    description: 'Vibrant, variegated tropical foliage that seems from another world.',
    longDescription: 'Our Monstera plants are grown for vitality. Known as the Swiss Cheese plant, these specimens feature deep fenestrations and sturdy stems. We ensure every leaf is pristine before shipping from our San Antonio nursery.',
    price: 85,
    category: 'Plants',
    imageUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=1000',
    features: ['Rare Fenestration', '5-Gallon Pot', 'Pest Free Guaranteed'],
    paymentLink: 'https://square.link/u/example', 
    externalReviewUrl: 'https://www.etsy.com/shop/TheMagicWalnut/reviews' 
  },
  {
    id: 'p2',
    name: 'PELET Substrate Mix',
    tagline: 'Better Than Pon.',
    description: 'High-quality semi-hydro and sub-irrigation substrate for aroids.',
    longDescription: 'Our PELET sub-irrigation substrate surpasses standard inorganic potting mixes. Meticulously hand-sifted, featuring European Zeolite, Hawaiian Cinder, Pumice, and Natural Clay. Ideal for Monstera, Philodendron, and various Aroids.',
    price: 32,
    category: 'Substrates',
    imageUrl: 'https://images.unsplash.com/photo-1598911543663-37d77962eb11?auto=format&fit=crop&q=80&w=1000',
    features: ['High Absorbency', 'Ion-Exchange Minerals', 'Hand Sifted'],
    paymentLink: 'https://paypal.me/example/32', 
    externalReviewUrl: 'https://www.etsy.com/shop/TheMagicWalnut/reviews'
  },
  {
    id: 'p3',
    name: 'Variegated Philodendron',
    tagline: 'A rare sanctuary piece.',
    description: 'Stunning white and cream variegation on heart-shaped leaves.',
    longDescription: 'A true collector’s item. We specialize in rare species for enthusiasts looking to expand their collections. These plants are acclimatized to indoor environments and shipped with extreme care.',
    price: 145,
    category: 'Plants',
    imageUrl: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&q=80&w=1000',
    features: ['Rare Variegation', 'Expertly Rooted', 'Limited Stock'],
    paymentLink: 'https://square.link/u/example',
    externalReviewUrl: 'https://www.etsy.com/shop/TheMagicWalnut/reviews'
  },
  {
    id: 'p4',
    name: 'Quirky Caudex (Large)',
    tagline: 'Spiny and unique.',
    description: 'A structural masterpiece for the modern indoor gardener.',
    longDescription: 'From spiny, quirky caudex and rare succulents to vibrantly variegated tropicals, we love dope ass plants. This specimen requires minimal watering but offers maximum visual impact.',
    price: 65,
    category: 'Plants',
    imageUrl: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e59?auto=format&fit=crop&q=80&w=1000',
    features: ['Drought Tolerant', 'Slow Growing', 'Sculptural Form'],
    paymentLink: 'https://square.link/u/example',
    externalReviewUrl: 'https://www.etsy.com/shop/TheMagicWalnut/reviews'
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
    {
        id: 1,
        title: "Why PELET Beats Pon",
        date: "May 5, 2025",
        excerpt: "The science of mineral-based substrates and why your roots are seeking more.",
        image: "https://images.unsplash.com/photo-1416870262648-255fbd25b176?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#A8A29E]" },
                "At The Magic Walnut, we don't settle for 'standard.' Our PELET substrate is a meticulously hand-sifted mix of European Zeolite, Hawaiian Cinder, and Pumice."
            ),
            React.createElement("p", { className: "mb-8 text-[#A8A29E]" },
                "Natural clay in our mix absorbs exactly the right amount of moisture to keep roots seeking without extracting too much from the root system itself."
            ),
            React.createElement("blockquote", { className: "border-l-4 border-[#FF5722] pl-6 italic text-xl text-[#F5F2EB] my-10 font-serif" },
                "\"Whatever it is, we just made it BETTER.\""
            )
        )
    },
    {
        id: 2,
        title: "The One-Man Show",
        date: "April 20, 2025",
        excerpt: "Meet Dustin: Piano teacher, father of three, and the guy behind the robot.",
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#A8A29E]" },
                "I handle everything from growing and shipping to reading your reviews and social media. 20+ years ago in Northern California, I discovered the magic."
            ),
            React.createElement("p", { className: "mb-6 text-[#A8A29E]" },
                "Now in San Antonio, I'm building a place for regular people to find rare and unique plants. It's not just selling plants—it's an experience."
            )
        )
    }
];

export const BRAND_NAME = 'The Magic Walnut';
export const PRIMARY_COLOR = 'zinc-900'; 
export const ACCENT_COLOR = 'orange-600';