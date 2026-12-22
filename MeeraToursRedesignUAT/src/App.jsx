
import { useEffect, useState } from "react";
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
  ["Local City Travel", "Point-to-point and hourly cab enquiries for travel within Pune and Mumbai."],
  ["Airport Transfers", "Pickup and drop enquiries for Pune Airport and Mumbai airports."],
  ["Outstation Travel", "One-way, return and multi-day journeys across Maharashtra and beyond."],
  ["Family & Group Trips", "Vehicle options for family outings, pilgrimage tours and group travel."],
  ["Corporate Travel", "Scheduled employee movement, guest transfers and business travel enquiries."],
  ["Custom Tour Planning", "Share your route and dates to enquire about a trip planned around your needs."]
];

const navItems = ["Home", "About", "Services", "Corporate", "Fleet", "Packages", "Stay & Rooms", "Reviews", "Enquiry", "Contact"];

function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function WhatsAppButton({
  children = "WhatsApp Enquiry",
  message = "Hello Meera Tours & Travels, I would like to enquire about cab services.",
  className = ""
}) {
  return (
    <a className={`btn btn-whatsapp ${className}`} href={waLink(message)} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function SectionHeading({ eyebrow, title, text, light = false }) {
  return (
    <div className={`section-heading ${light ? "light" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function EnquiryForm({ compact = false, initialService = "General cab enquiry" }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    pickup: "",
    destination: "",
    travelDate: "",
    returnDate: "",
    passengers: "1-4",
    vehicle: "",
    service: initialService,
    details: ""
  });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();

    const msg = `MEERA TOURS & TRAVELS - BOOKING ENQUIRY
Name: ${form.name}
Mobile: ${form.phone}
Email: ${form.email || "Not provided"}
Service: ${form.service}
Pickup city/location: ${form.pickup}
Destination: ${form.destination}
Travel date: ${form.travelDate || "Not specified"}
Return date: ${form.returnDate || "Not specified"}
Passengers: ${form.passengers}
Preferred vehicle: ${form.vehicle || "Any suitable vehicle"}
Additional details: ${form.details || "None"}`;

    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <form className={`enquiry-form ${compact ? "compact" : ""}`} onSubmit={submit}>
      <div className="form-intro">
        <span className="eyebrow">PLAN YOUR JOURNEY</span>
        <h3>Request a trip quotation</h3>
        <p>Share your travel details. Your enquiry will open in WhatsApp for sending to our team.</p>
      </div>

      <div className="form-grid">
        <label>Your name *<input required name="name" value={form.name} onChange={update} placeholder="Enter your name" /></label>
        <label>Mobile number *<input required name="phone" type="tel" value={form.phone} onChange={update} placeholder="Your contact number" /></label>
        <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="Optional" /></label>

        <label>Service type
          <select name="service" value={form.service} onChange={update}>
            {["General cab enquiry", "Local city travel", "Airport transfer", "Outstation trip", "Corporate travel", "Family / group tour", "Pilgrimage package"].map(x => <option key={x}>{x}</option>)}
          </select>
        </label>

        <label>Pickup city / location *<input required name="pickup" value={form.pickup} onChange={update} placeholder="Pune / Mumbai / location" /></label>
        <label>Destination *<input required name="destination" value={form.destination} onChange={update} placeholder="Where would you like to go?" /></label>
        <label>Travel date<input name="travelDate" type="date" value={form.travelDate} onChange={update} /></label>
        <label>Return date<input name="returnDate" type="date" value={form.returnDate} onChange={update} /></label>

        <label>Passengers
          <select name="passengers" value={form.passengers} onChange={update}>
            {["1-4", "5-7", "8-13", "14-17", "18-27", "28-50"].map(x => <option key={x}>{x}</option>)}
          </select>
        </label>

        <label>Preferred vehicle
          <select name="vehicle" value={form.vehicle} onChange={update}>
            <option value="">Any suitable vehicle</option>
            {fleet.map(v => <option key={v.name}>{v.name}</option>)}
          </select>
        </label>

        <label className="full">Additional details
          <textarea name="details" value={form.details} onChange={update} rows="3" placeholder="Pickup time, number of days, luggage or any special requirement" />
        </label>
      </div>

      <button className="btn btn-primary form-submit" type="submit">Send enquiry on WhatsApp <span>↗</span></button>
      <small className="form-note">No online payment is collected through this form. Final fare and availability are confirmed directly.</small>
    </form>
  );
}


function RoomBooking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "1-4",
    rooms: "1"
  });

  const update = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({
      ...current,
      [name]: value,
      ...(name === "rooms" && value === "1" && current.guests === "5-8" ? { guests: "1-4" } : {})
    }));
  };

  const submit = (e) => {
    e.preventDefault();

    const message = `MEERA TOURS & TRAVELS - ROOM BOOKING ENQUIRY
Property: Banashankari Yatri Niwas
Location: Akkalkot, Maharashtra
Room type: Non-AC Family Room
Number of rooms requested: ${form.rooms}
Guests: ${form.guests}
Check-in date: ${form.checkIn}
Check-out date: ${form.checkOut}
Customer name: ${form.name}
Mobile number: ${form.phone}

Please confirm room availability and share the details. I understand this is an enquiry and not a confirmed booking.`;

    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section className="stay-rooms section-pad" id="stay-rooms">
      <style>{`
        .stay-rooms { background: linear-gradient(180deg, #f5f8f6 0%, #eef4f0 100%); }
        .stay-rooms .section-heading { max-width: 850px; margin: 0 auto 42px; text-align: center; }
        .stay-rooms .section-heading .eyebrow { font-size: 14px; letter-spacing: 2.2px; font-weight: 800; }
        .stay-rooms .section-heading h2 { font-size: clamp(36px, 5vw, 54px); line-height: 1.12; margin: 14px 0; color: #18382b; }
        .stay-rooms .section-heading p { font-size: 18px; line-height: 1.75; max-width: 720px; margin: 0 auto; color: #5d6d63; }
        .stay-layout { display: grid; grid-template-columns: 1.05fr .95fr; gap: 30px; align-items: start; }
        .stay-property { background: #fff; border: 1px solid #dfe9e2; border-radius: 26px; overflow: hidden; box-shadow: 0 20px 55px rgba(24,56,43,.10); }
        .stay-placeholder { min-height: 270px; display: grid; place-items: center; background: radial-gradient(circle at 15% 15%, #f9e9c9, transparent 35%), linear-gradient(135deg, #dcebe1, #b9d2c2); color: #214b36; text-align: center; padding: 30px; }
        .stay-placeholder span { display: block; font-size: 62px; margin-bottom: 10px; }
        .stay-placeholder strong { font-size: 19px; letter-spacing: .3px; }
        .stay-property-content { padding: 32px; }
        .stay-property-content > .eyebrow { font-size: 13px; letter-spacing: 1.8px; font-weight: 800; color: #47745a; }
        .stay-property-content h3 { margin: 10px 0 8px; color: #18382b; font-size: clamp(27px, 3vw, 34px); line-height: 1.2; }
        .stay-location { color: #68796f; margin: 0 0 22px; font-size: 17px; }
        .stay-facts { display: grid; grid-template-columns: 1fr 1fr; gap: 13px; margin: 22px 0; }
        .stay-fact { background: #f2f7f3; border: 1px solid #e4eee6; border-radius: 15px; padding: 17px; }
        .stay-fact strong { display: block; color: #234a34; font-size: 17px; margin-bottom: 4px; }
        .stay-fact small { color: #718075; font-size: 13px; }
        .stay-property-content > strong { font-size: 17px; color: #253d30; }
        .stay-facilities { display: flex; flex-wrap: wrap; gap: 9px; padding: 0; margin: 13px 0 0; list-style: none; }
        .stay-facilities li { background: #e8f3eb; color: #28563b; border: 1px solid #d5e8da; border-radius: 30px; padding: 9px 14px; font-size: 14px; font-weight: 650; }
        .stay-form { background: #fff; border: 1px solid #dfe9e2; border-radius: 26px; padding: 32px; box-shadow: 0 20px 55px rgba(24,56,43,.10); }
        .stay-form h3 { margin: 0 0 10px; color: #18382b; font-size: 28px; }
        .stay-form > p { color: #68796f; line-height: 1.7; margin: 0 0 24px; font-size: 16px; }
        .stay-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 17px; }
        .stay-form label { display: flex; flex-direction: column; gap: 8px; color: #344b3c; font-size: 15px; font-weight: 700; }
        .stay-form input, .stay-form select { width: 100%; min-width: 0; border: 1px solid #d4dfd7; border-radius: 12px; padding: 14px; background: #fff; color: #243b2e; font: inherit; font-size: 15px; min-height: 50px; }
        .stay-form input:focus, .stay-form select:focus { outline: 2px solid #8db99a; border-color: #548263; }
        .stay-form .stay-full { grid-column: 1 / -1; }
        .stay-form .btn { width: 100%; margin-top: 22px; min-height: 54px; font-size: 16px; }
        .stay-note { display: block; margin-top: 14px; color: #78877d; font-size: 13px; line-height: 1.65; }
        .stay-coming { margin-top: 28px; padding: 25px; border: 1px solid #dce8df; border-radius: 22px; background: rgba(255,255,255,.72); }
        .stay-coming-heading { margin-bottom: 17px; }
        .stay-coming-heading span { display: block; color: #598068; font-size: 12px; letter-spacing: 1.8px; font-weight: 800; margin-bottom: 6px; }
        .stay-coming h3 { margin: 0; color: #1d3e2c; font-size: 23px; }
        .stay-coming-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        .stay-destination { position: relative; overflow: hidden; min-height: 132px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; padding: 17px; border-radius: 16px; background: linear-gradient(145deg, #eaf3ed, #dcebe1); border: 1px solid #d5e6da; }
        .stay-destination:nth-child(2) { background: linear-gradient(145deg, #f7efe0, #f0e3cb); border-color: #ebdfc9; }
        .stay-destination:nth-child(3) { background: linear-gradient(145deg, #e8eff6, #dce7f0); border-color: #d8e3ed; }
        .stay-destination strong { color: #244832; font-size: 18px; line-height: 1.2; }
        .stay-destination small { align-self: flex-start; background: rgba(255,255,255,.8); color: #5b6d61; border-radius: 30px; padding: 6px 10px; font-size: 11px; font-weight: 800; letter-spacing: .8px; text-transform: uppercase; }
        @media (max-width: 900px) { .stay-layout { grid-template-columns: 1fr; } }
        @media (max-width: 560px) {
          .stay-rooms .section-heading h2 { font-size: 35px; }
          .stay-rooms .section-heading p { font-size: 16px; }
          .stay-property-content, .stay-form { padding: 23px 19px; }
          .stay-form-grid, .stay-facts { grid-template-columns: 1fr; }
          .stay-coming { padding: 19px; }
          .stay-coming-list { grid-template-columns: 1fr; }
          .stay-destination { min-height: 94px; }
        }
      `}</style>

      <div className="container">
        <SectionHeading
          eyebrow="STAY WITH MEERA"
          title={<>Room stays for your<br /><em>next visit.</em></>}
          text="Enquire about accommodation at Akkalkot. Our team will confirm availability and share booking details directly."
        />

        <div className="stay-layout">
          <div>
            <article className="stay-property">
              <div className="stay-placeholder">
                <div><span aria-hidden="true">🏨</span><strong>Room photographs coming soon</strong></div>
              </div>
              <div className="stay-property-content">
                <span className="eyebrow">AKKALKOT, MAHARASHTRA</span>
                <h3>Banashankari Yatri Niwas</h3>
                <p className="stay-location">Family accommodation in Akkalkot</p>
                <div className="stay-facts">
                  <div className="stay-fact"><strong>2 Family Rooms</strong><small>Available to enquire</small></div>
                  <div className="stay-fact"><strong>Non-AC</strong><small>Room type</small></div>
                  <div className="stay-fact"><strong>Up to 4 guests</strong><small>Per room</small></div>
                  <div className="stay-fact"><strong>24-hour check-in</strong><small>Confirm timing when booking</small></div>
                </div>
                <strong>Facilities</strong>
                <ul className="stay-facilities">
                  <li>Attached bathroom</li>
                  <li>Hot water</li>
                  <li>Parking</li>
                </ul>
                <p className="stay-note">Room prices are not displayed on the website. Please enquire for rates and availability.</p>
              </div>
            </article>

            <div className="stay-coming">
              <div className="stay-coming-heading">
                <span>EXPANDING OUR STAY NETWORK</span>
                <h3>More beautiful stays coming soon</h3>
              </div>
              <div className="stay-coming-list">
                <div className="stay-destination"><strong>Ratnagiri</strong><small>Coming Soon</small></div>
                <div className="stay-destination"><strong>Guhagar</strong><small>Coming Soon</small></div>
                <div className="stay-destination"><strong>Konkan Coast</strong><small>Coming Soon</small></div>
              </div>
            </div>
          </div>

          <form className="stay-form" onSubmit={submit}>
            <h3>Enquire about a room</h3>
            <p>Share your stay details. Your enquiry will open in WhatsApp for you to send to our team.</p>
            <div className="stay-form-grid">
              <label className="stay-full">Your name *
                <input required name="name" value={form.name} onChange={update} placeholder="Enter your name" />
              </label>
              <label className="stay-full">Mobile number *
                <input required name="phone" type="tel" value={form.phone} onChange={update} placeholder="Your contact number" />
              </label>
              <label>Check-in date *
                <input required name="checkIn" type="date" min={today} value={form.checkIn} onChange={update} />
              </label>
              <label>Check-out date *
                <input required name="checkOut" type="date" min={form.checkIn || today} value={form.checkOut} onChange={update} />
              </label>
              <label>Number of rooms
                <select name="rooms" value={form.rooms} onChange={update}>
                  <option value="1">1 room</option>
                  <option value="2">2 rooms</option>
                </select>
              </label>
              <label>Number of guests
                <select name="guests" value={form.guests} onChange={update}>
                  <option value="1-4">1–4 guests</option>
                  {form.rooms === "2" && <option value="5-8">5–8 guests</option>}
                </select>
              </label>
            </div>
            <button className="btn btn-primary" type="submit">Enquire on WhatsApp <span>↗</span></button>
            <small className="stay-note">This is a booking enquiry, not an instant confirmation. Room availability and price will be confirmed by our team on WhatsApp.</small>
          </form>
        </div>
      </div>
    </section>
  );
}


const customerReviews = [
  {
    name: "Sankar Sripada",
    meta: "3 reviews · 5 photos · Edited 2 weeks ago",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocJtMmB0T04H1hT5a2DPUZVxJew7EVO-vT3ak5zqcPd_FFS1fg=w96-h96-p-rp-mo-br100",
    text: "Very helpful team. Clean and safe car. Very comfortable day trip to Bhimashankar Jyotirling and back from Pune. Mr Rajesh who guided us is a great gentleman. He explained everything well and directed us throughout the day. He is a very conscious and safe driver during rough-road driving en route. He made sure we had safe darshan without us being conned by any touts etc. Many thanks Mr Rajesh 🙏🏽🙏🏽🙏🏽"
  },
  {
    name: "Chetan Kulkarni",
    meta: "1 review · a month ago",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocL2EcE9myRpT6caVnzIuG7PVyzHmgLJFN18xi4ThXzVlhe9vw=w96-h96-p-rp-mo-br100",
    text: "Had a very good experience with Meera Tours & Travels during our 2-day Pune to Chhatrapati Sambhajinagar trip with my family. Special thanks to Mr. Pavan for his safe driving, polite behavior and caring attitude throughout the journey. He made our travel comfortable and stress-free. Highly recommended to anyone looking for safe, reliable and comfortable travel service. Thank you for the wonderful experience!"
  },
  {
    name: "Dipti Talwalkar",
    meta: "7 reviews · a month ago",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocImz_GkYoKjA_zaZ1gkA_Lgu4Po28DOo__UDV11EqFszgHjyvDK=w96-h96-p-rp-mo-br100",
    text: "Very nice and safe experience! I travelled alone in the midnight from Mumbai airport to Pune, and it was completely safe. Both my flights were delayed by 8 hours, and my cab was rescheduled accordingly. The driver was polite and drove safely to the destination. Pranav sir kept checking with me during the drive to make sure everything was going well. Highly recommended if you are travelling alone, with family or even at night."
  }
];

function GoogleReviews() {
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentReview((current) => (current + 1) % customerReviews.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const showReview = (index) => {
    setCurrentReview((index + customerReviews.length) % customerReviews.length);
  };
  const review = customerReviews[currentReview];

  return (
    <section className="google-reviews section-pad" id="reviews">
      <style>{`
        .google-reviews { background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%); }
        .google-reviews .section-heading { text-align: center; max-width: 760px; margin: 0 auto 34px; }
        .google-reviews .section-heading h2 { color: #182536; font-size: clamp(32px, 4vw, 46px); margin: 10px 0; }
        .google-reviews .section-heading p { color: #667085; font-size: 17px; line-height: 1.7; }
        .google-review-wrap { max-width: 900px; margin: 0 auto; }
        .google-review-card { position: relative; min-height: 330px; padding: 36px 42px; background: #fff; border: 1px solid #e4e9ef; border-radius: 25px; box-shadow: 0 18px 55px rgba(20,35,55,.09); display: flex; flex-direction: column; justify-content: space-between; }
        .google-review-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 24px; }
        .google-review-person { display: flex; align-items: center; gap: 14px; min-width: 0; }
        .google-review-avatar { width: 58px; height: 58px; border-radius: 50%; object-fit: cover; background: #edf1f5; border: 2px solid #eef2f6; }
        .google-review-person strong { display: block; color: #1d2939; font-size: 18px; line-height: 1.3; }
        .google-review-person small { display: block; color: #87909d; font-size: 13px; margin-top: 4px; }
        .google-review-google { flex: 0 0 auto; display: flex; align-items: center; gap: 8px; color: #475467; font-size: 13px; font-weight: 750; }
        .google-review-g { font-size: 27px; font-weight: 850; line-height: 1; background: conic-gradient(from -45deg, #4285f4 0 25%, #34a853 25% 50%, #fbbc05 50% 75%, #ea4335 75%); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .google-review-quote { color: #344054; font-size: clamp(16px, 1.8vw, 19px); line-height: 1.85; margin: 0 0 28px; }
        .google-review-controls { display: flex; align-items: center; justify-content: space-between; gap: 14px; }
        .google-review-arrows { display: flex; gap: 9px; }
        .google-review-arrows button { width: 42px; height: 42px; border: 1px solid #d8e0e8; border-radius: 50%; background: #fff; color: #263b50; font-size: 23px; cursor: pointer; transition: .2s ease; }
        .google-review-arrows button:hover { background: #18382b; border-color: #18382b; color: #fff; }
        .google-review-dots { display: flex; align-items: center; justify-content: center; gap: 8px; }
        .google-review-dots button { width: 9px; height: 9px; padding: 0; border: 0; border-radius: 20px; background: #cbd5df; cursor: pointer; transition: .2s ease; }
        .google-review-dots button.active { width: 26px; background: #2f7650; }
        .google-review-footer { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 15px; margin-top: 25px; }
        .google-review-footer p { margin: 0; color: #667085; font-size: 14px; }
        .google-review-footer .btn { text-decoration: none; }
        .google-review-disclaimer { display: block; text-align: center; color: #98a2b3; font-size: 11px; margin-top: 13px; }
        @media (max-width: 600px) {
          .google-review-card { padding: 25px 20px; min-height: 390px; }
          .google-review-top { align-items: flex-start; }
          .google-review-avatar { width: 48px; height: 48px; }
          .google-review-person strong { font-size: 16px; }
          .google-review-person small { font-size: 11px; }
          .google-review-google span:last-child { display: none; }
          .google-review-quote { font-size: 16px; line-height: 1.75; }
          .google-review-footer { flex-direction: column; text-align: center; }
        }
      `}</style>

      <div className="container">
        <SectionHeading
          eyebrow="REAL EXPERIENCES · GOOGLE REVIEWS"
          title={<>Journeys remembered.<br /><em>Experiences shared.</em></>}
          text="A few words from customers who have travelled with Meera Tours & Travels."
        />

        <div className="google-review-wrap" aria-live="polite">
          <article className="google-review-card">
            <div>
              <div className="google-review-top">
                <div className="google-review-person">
                  <img className="google-review-avatar" src={review.avatar} alt={`${review.name} profile`} />
                  <div><strong>{review.name}</strong><small>{review.meta}</small></div>
                </div>
                <div className="google-review-google"><span className="google-review-g" aria-hidden="true">G</span><span>Google review</span></div>
              </div>
              <p className="google-review-quote">“{review.text}”</p>
            </div>
            <div className="google-review-controls">
              <div className="google-review-arrows">
                <button type="button" onClick={() => showReview(currentReview - 1)} aria-label="Previous review">‹</button>
                <button type="button" onClick={() => showReview(currentReview + 1)} aria-label="Next review">›</button>
              </div>
              <div className="google-review-dots" aria-label="Choose a review">
                {customerReviews.map((item, index) => (
                  <button key={item.name} type="button" className={index === currentReview ? "active" : ""} onClick={() => showReview(index)} aria-label={`Show review ${index + 1}`} aria-current={index === currentReview ? "true" : undefined} />
                ))}
              </div>
              <span style={{ color: "#87909d", fontSize: 13 }}>{currentReview + 1} / {customerReviews.length}</span>
            </div>
          </article>
        </div>

        <div className="google-review-footer">
          <p>Travelled with us? We'd love to hear about your experience.</p>
          <a className="btn btn-primary" href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">Write a Google Review <span>↗</span></a>
        </div>
        <small className="google-review-disclaimer">Customer comments shared from Google reviews. Select “Read more” on Google for the original review details.</small>
      </div>
    </section>
  );
}

function App() {
  const [active, setActive] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [packageFilter, setPackageFilter] = useState("All");

  const go = (name) => {
    setActive(name);
    setMobileOpen(false);
    document.getElementById(name === "Stay & Rooms" ? "stay-rooms" : name.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Serving travel enquiries across <b>ALL INDIA</b></span>
          <div>
            <a href={`tel:+${BUSINESS_INFO.whatsappNumber}`}>Call {phoneDisplay}</a>
            <span className="top-separator">•</span>
            <a href={waLink("Hello Meera Tours & Travels. I have a travel enquiry.")} target="_blank" rel="noreferrer">WhatsApp us</a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container nav-wrap">
          <button className="brand" onClick={() => go("Home")} aria-label="Meera Tours home">
            <span className="brand-mark">M<span>✦</span></span>
            <span className="brand-copy"><strong>MEERA</strong><small>TOURS & TRAVELS</small></span>
          </button>

          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">
            {mobileOpen ? "✕" : "☰"}
          </button>

          <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
            {navItems.map(item => (
              <button key={item} className={active === item ? "active" : ""} onClick={() => go(item)}>{item}</button>
            ))}
            <button className="nav-cta" onClick={() => go("Enquiry")}>Book a Cab <span>↗</span></button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-shape shape-one"></div>
          <div className="hero-shape shape-two"></div>

          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="hero-kicker"><i></i> YOUR JOURNEY, OUR PRIORITY</span>
              <h1>Travel more.<br /><em>Worry less.</em></h1>
              <p className="hero-lead">Comfortable cab journeys for everyday travel, airport transfers, family tours and outstation trips across Pune and Mumbai.</p>

              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => go("Enquiry")}>Plan your trip <span>↗</span></button>
                <WhatsAppButton className="btn-outline" />
              </div>

              <div className="hero-trust">
                <span>✓ Local & outstation</span>
                <span>✓ Multiple vehicle options</span>
                <span>✓ Direct enquiry support</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-frame">
                <img
                  src={ERTIGA_IMAGE}
                  alt="Suzuki Ertiga cab - Meera Tours & Travels"
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
                <div className="image-fallback">
                  <div className="fallback-road"></div>
                  <div className="fallback-car">🚙</div>
                  <span>YOUR RIDE STARTS HERE</span>
                </div>
              </div>

              <div className="floating-card">
                <span className="floating-icon">↗</span>
                <div><b>Pune ↔ Mumbai</b><small>Intercity travel enquiries</small></div>
              </div>

              <div className="hero-stamp">MEERA<br /><b>TRAVELS</b><span>GO WITH COMFORT</span></div>
            </div>
          </div>

          <div className="hero-bottom">
            <div className="container hero-bottom-inner">
              <span>LOCAL RIDES</span><b>✦</b>
              <span>AIRPORT TRANSFERS</span><b>✦</b>
              <span>OUTSTATION TOURS</span><b>✦</b>
              <span>CORPORATE TRAVEL</span>
            </div>
          </div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="container intro-grid">
            <div className="intro-aside">
              <span className="eyebrow">ABOUT MEERA TOURS</span>
              <div className="big-number">01<span>/ ABOUT</span></div>
              <div className="aside-line"></div>
              <p>Thoughtful travel support from pickup to destination.</p>
            </div>

            <div className="intro-content">
              <SectionHeading
                eyebrow="WELCOME TO MEERA TOURS & TRAVELS"
                title={<>Every road leads to a<br /><em>better journey.</em></>}
                text="Meera Tours & Travels helps individuals, families and businesses plan convenient road journeys. Enquire for local travel, airport transfers, intercity rides and customised outstation trips from Pune and Mumbai."
              />

              <div className="promise-grid">
                <div><span>01</span><b>Comfort-focused</b><p>Choose a vehicle suited to your journey and group size.</p></div>
                <div><span>02</span><b>Flexible travel</b><p>Share one-way, return or multi-day trip requirements.</p></div>
                <div><span>03</span><b>Direct assistance</b><p>Discuss route, timing and fare directly with our team.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="container">
            <SectionHeading
              eyebrow="WHAT WE DO"
              title={<>Travel solutions for<br /><em>every kind of plan.</em></>}
              text="From a quick city ride to a multi-day road trip, send us your requirements and we'll help you enquire about a suitable cab."
            />

            <div className="service-grid">
              {services.map((s, i) => (
                <article className="service-card" key={s[0]}>
                  <div className="service-icon">{["⌖", "✈", "↗", "♧", "▦", "◇"][i]}</div>
                  <span className="service-no">0{i + 1}</span>
                  <h3>{s[0]}</h3>
                  <p>{s[1]}</p>
                  <button onClick={() => go("Enquiry")}>Enquire now <b>↗</b></button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="corporate section-pad" id="corporate">
          <div className="container corporate-grid">
            <div className="corporate-art">
              <div className="corporate-circle"></div>
              <div className="office-card">
                <span>MEERA</span><b>BUSINESS<br />TRAVEL</b><small>PUNE • MUMBAI</small>
              </div>
              <div className="route-line">● ─ ─ ─ ─ ─ ─ ●</div>
            </div>

            <div className="corporate-copy">
              <span className="eyebrow">FOR BUSINESS & ORGANISATIONS</span>
              <h2>Corporate travel,<br /><em>made simpler.</em></h2>
              <p>Enquire about organised cab requirements for employee commutes, office trips, airport pickups, guest transfers and outstation business travel across Pune and Mumbai.</p>
              <ul className="check-list">
                <li>Scheduled employee pickup and drop enquiries</li>
                <li>Airport and hotel transfers for guests and executives</li>
                <li>Local and outstation business journeys</li>
                <li>Vehicle options for individuals and groups</li>
              </ul>
              <button className="btn btn-primary" onClick={() => go("Enquiry")}>Request corporate enquiry <span>↗</span></button>
            </div>
          </div>
        </section>

        <section className="fleet section-pad" id="fleet">
          <div className="container">
            <div className="section-row">
              <SectionHeading
                eyebrow="CHOOSE YOUR RIDE"
                title={<>A fleet for every<br /><em>kind of journey.</em></>}
                text="Explore vehicle categories and enquire for availability and pricing."
              />
              <span className="fleet-count">08<br /><small>VEHICLE TYPES</small></span>
            </div>

            <div className="fleet-grid">
              {fleet.map((v, i) => (
                <article className={`fleet-card ${v.featured ? "featured" : ""}`} key={v.name}>
<div className="fleet-photo">
  <span className="vehicle-emoji">
    {["🚘", "🚗", "🚙", "🚐", "🚙", "🚐", "🚌", "🚐"][i]}
  </span>
  <span className="vehicle-type">{v.type}</span>
</div>

                  <div className="fleet-info">
                    <h3>{v.name}</h3>
                    <p>{v.capacity}</p>
                    <div className="fleet-meta">
                      <span>✓ {v.note}</span>
                      <span>✓ Contact for price</span>
                    </div>
                    <button onClick={() => go("Enquiry")}>Enquire about this vehicle <b>↗</b></button>
                  </div>
                </article>
              ))}
            </div>

            <p className="disclaimer">Vehicle availability, seating configuration and final quotation are subject to confirmation at the time of enquiry.</p>
          </div>
        </section>

        <section className="packages section-pad" id="packages">
          <div className="container">
            <SectionHeading
              eyebrow="DISCOVER MORE"
              title={<>Popular routes &<br /><em>tour ideas.</em></>}
              text="Use these destinations as a starting point. Tell us your pickup city, dates and group size for a customised quotation."
            />

            <div className="filter-row">
              {["All", "Pilgrimage", "Hill stations", "Leisure", "Intercity", "Outstation"].map(x => (
                <button key={x} className={packageFilter === x ? "selected" : ""} onClick={() => setPackageFilter(x)}>{x}</button>
              ))}
            </div>

            <div className="package-grid">
              {packages.filter(p => packageFilter === "All" || p.area === packageFilter).map((p, i) => (
                <article className="package-card" key={p.title}>
                  <div className="package-top"><span>{p.area}</span><b>{String(i + 1).padStart(2, "0")}</b></div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="package-bottom">
                    <strong>Contact for price</strong>
                    <button onClick={() => go("Enquiry")}>Plan this trip ↗</button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <RoomBooking />

        <GoogleReviews />

        <section className="why section-pad">
          <div className="container why-grid">
            <div>
              <span className="eyebrow">THE MEERA DIFFERENCE</span>
              <h2>Good journeys begin<br />with <em>good planning.</em></h2>
              <p>Tell us what matters for your trip. We'll help you discuss a suitable vehicle, route and travel schedule before confirming your booking.</p>
              <WhatsAppButton className="btn-light" />
            </div>

            <div className="why-points">
              <div><b>01</b><span><strong>Clear enquiries</strong><small>Share your trip details and preferred arrangements.</small></span></div>
              <div><b>02</b><span><strong>Vehicle choice</strong><small>Options ranging from sedans to group vehicles.</small></span></div>
              <div><b>03</b><span><strong>Flexible routes</strong><small>Local, airport, one-way, return and multi-day requests.</small></span></div>
              <div><b>04</b><span><strong>Direct coordination</strong><small>Confirm availability and fare with our team.</small></span></div>
            </div>
          </div>
        </section>

        <section className="enquiry section-pad" id="enquiry">
          <div className="container enquiry-layout">
            <div className="enquiry-copy">
              <span className="eyebrow">LET'S GET YOU MOVING</span>
              <h2>Where would you<br /><em>like to go?</em></h2>
              <p>Fill in your journey details and send them directly to Meera Tours & Travels on WhatsApp. We'll take it from there.</p>
              <div className="contact-mini">
                <span>CALL / WHATSAPP</span>
                <a href={`tel:+${BUSINESS_INFO.whatsappNumber}`}>{phoneDisplay}</a>
                <small>Enquiries for {BUSINESS_INFO.serviceAreas}</small>
              </div>
            </div>
            <EnquiryForm />
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="container contact-grid">
            <div>
              <span className="eyebrow">GET IN TOUCH</span>
              <h2>Let's plan your<br /><em>next journey.</em></h2>
              <p>For bookings, vehicle availability, corporate requirements or tour enquiries, contact Meera Tours & Travels.</p>
            </div>

            <div className="contact-details">
              <div><span>PHONE & WHATSAPP</span><a href={`tel:+${BUSINESS_INFO.whatsappNumber}`}>{phoneDisplay}</a></div>
              <div><span>SERVICE AREAS</span><b>Pune & Mumbai</b></div>
              <div><span>ENQUIRY HOURS</span><b>Please contact us for availability</b></div>
              <WhatsAppButton className="btn-primary" message="Hello Meera Tours & Travels, I would like to speak with you about a booking." />
              <div className="social-links">
                <a href={BUSINESS_INFO.instagramUrl} target="_blank" rel="noreferrer">Instagram ↗</a>
                <a href={BUSINESS_INFO.facebookUrl} target="_blank" rel="noreferrer">Facebook ↗</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <div className="brand brand-static">
              <span className="brand-mark">M<span>✦</span></span>
              <span className="brand-copy"><strong>MEERA</strong><small>TOURS & TRAVELS</small></span>
            </div>
            <p>Road travel enquiries for individuals, families and businesses across Pune and Mumbai.</p>
          </div>

          <div>
            <h4>EXPLORE</h4>
            {navItems.slice(0, 4).map(x => <button key={x} onClick={() => go(x)}>{x}</button>)}
          </div>

          <div>
            <h4>TRAVEL</h4>
            {navItems.slice(4).map(x => <button key={x} onClick={() => go(x)}>{x}</button>)}
          </div>

          <div>
            <h4>CONTACT</h4>
            <a href={`tel:+${BUSINESS_INFO.whatsappNumber}`}>{phoneDisplay}</a>
            <a href={waLink("Hello Meera Tours & Travels.")} target="_blank" rel="noreferrer">WhatsApp enquiry ↗</a>
            <a href={BUSINESS_INFO.instagramUrl} target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href={BUSINESS_INFO.facebookUrl} target="_blank" rel="noreferrer">Facebook ↗</a>
            <span>{BUSINESS_INFO.serviceAreas}</span>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Meera Tours & Travels. All rights reserved.</span>
          <span>Designed for comfortable journeys.</span>
        </div>
      </footer>

      <a className="floating-whatsapp" href={waLink("Hello Meera Tours & Travels, I have a booking enquiry.")} target="_blank" rel="noreferrer" aria-label="WhatsApp">◉</a>
    </div>
  );
}

export default App;
