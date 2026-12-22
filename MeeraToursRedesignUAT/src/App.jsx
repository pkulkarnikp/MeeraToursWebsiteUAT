
import { useState } from "react";
import { BUSINESS_INFO } from "./businessConfig.js";

const WHATSAPP_NUMBER = BUSINESS_INFO.whatsappNumber;
const phoneDisplay = BUSINESS_INFO.phoneDisplay;
const GOOGLE_REVIEW_URL = "https://g.page/r/CV5_YKFe2v-JEBE/review";
const ERTIGA_IMAGE = "/Ertiga-20261221.jpg";

const fleet = [
  { name: "Swift Dzire", capacity: "4 + 1 passengers", type: "Sedan", note: "AC / Non-AC options" },
  { name: "Toyota Etios", capacity: "4 + 1 passengers", type: "Sedan", note: "AC / Non-AC options" },
  { name: "Suzuki Ertiga", capacity: "6 + 1 passengers", type: "MUV", note: "AC / Non-AC options", featured: true },
  { name: "Toyota Innova", capacity: "6 + 1 / 7 + 1 passengers", type: "MUV", note: "AC / Non-AC options" },
  { name: "Kia Carens", capacity: "6 + 1 / 7 + 1 passengers", type: "MUV", note: "AC / Non-AC options" },
  { name: "Toyota Innova Crysta", capacity: "6 + 1 passengers", type: "Premium MUV", note: "AC / Non-AC options" },
  { name: "Mini Bus", capacity: "27 / 32 / 50 seats", type: "Group travel", note: "Availability on enquiry" },
  { name: "Tempo Traveller", capacity: "13 / 17 seats", type: "Group travel", note: "AC / Non-AC options" }
];

const packages = [
  { title: "Pune to Shirdi & Trimbakeshwar", area: "Pilgrimage", desc: "Plan a multi-stop darshan trip from Pune with pickup and drop preferences." },
  { title: "Pune to Shirdi", area: "Pilgrimage", desc: "One-way, return and day-trip cab enquiries for Shirdi." },
  { title: "Pune to Bhimashankar", area: "Pilgrimage", desc: "A convenient road trip to Bhimashankar for individuals and families." },
  { title: "Pune to Ashtavinayak Darshan", area: "Pilgrimage", desc: "Enquire about multi-day Ashtavinayak temple circuit travel." },
  { title: "Pune to Nashik & Trimbakeshwar", area: "Pilgrimage", desc: "Outstation cab enquiries for Nashik and nearby temple destinations." },
  { title: "Pune to Lonavala", area: "Hill stations", desc: "Short leisure trips, family outings and weekend travel." },
  { title: "Pune to Lavasa", area: "Leisure", desc: "Plan a day trip or a longer visit to Lavasa." },
  { title: "Pune to Panchgani & Mahabaleshwar", area: "Hill stations", desc: "Scenic hill-station travel for families and groups." },
  { title: "Pune to Matheran", area: "Hill stations", desc: "Outstation travel to Matheran with a pickup plan that suits you." },
  { title: "Pune to Mumbai", area: "Intercity", desc: "One-way and return travel between Pune and Mumbai." },
  { title: "Mumbai to Shirdi", area: "Pilgrimage", desc: "Enquire about Mumbai-side pickup for Shirdi trips." },
  { title: "Mumbai to Nashik", area: "Intercity", desc: "Outstation cab enquiries from Mumbai to Nashik." },
  { title: "Konkan & Coastal Maharashtra", area: "Leisure", desc: "Ask us about trips to Alibaug, Murud, Dapoli, Ratnagiri, Ganpatipule and Tarkarli." },
  { title: "Goa & Long-distance Trips", area: "Outstation", desc: "Share your dates, pickup city and group size for a custom quote." }
];

const services = [
