import React, { useState, useEffect, useMemo, useRef } from 'react';

const TELEGRAM_SUPPORT_URL = 'https://t.me/Dannyboss89/?text=*i-want-job*♠️♠️';

const INDIA_LOCATIONS = [
  { state: 'Rajasthan', cities: ['Jaipur', 'Sapotra', 'Karauli', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner', 'Alwar', 'Sikar', 'Bharatpur', 'Bhilwara', 'Pali', 'Sri Ganganagar', 'Sawaimadhopur', 'Dausa', 'Tonk', 'Jhunjhunu', 'Churu', 'Barmer'] },
  { state: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Navi Mumbai', 'Aurangabad', 'Solapur', 'Kolhapur', 'Amravati', 'Sangli', 'Jalgaon', 'Akola', 'Latur', 'Ahmednagar', 'Satara'] },
  { state: 'Delhi', cities: ['New Delhi', 'South Delhi', 'North Delhi', 'West Delhi', 'East Delhi', 'Dwarka', 'Rohini', 'Saket', 'Connaught Place', 'Vasant Kunj', 'Karol Bagh', 'Pitampura', 'Janakpuri', 'Lajpat Nagar'] },
  { state: 'Uttar Pradesh', cities: ['Lucknow', 'Noida', 'Greater Noida', 'Ghaziabad', 'Kanpur', 'Varanasi', 'Agra', 'Prayagraj', 'Meerut', 'Bareilly', 'Aligarh', 'Moradabad', 'Gorakhpur', 'Saharanpur', 'Jhansi', 'Mathura', 'Ayodhya'] },
  { state: 'Karnataka', cities: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi', 'Dharwad', 'Belagavi', 'Kalaburagi', 'Davanagere', 'Ballari', 'Shivamogga', 'Udupi'] },
  { state: 'Gujarat', cities: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Junagadh', 'Gandhinagar', 'Anand', 'Navsari', 'Vapi', 'Mehsana'] },
  { state: 'Madhya Pradesh', cities: ['Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Dewas', 'Satna', 'Ratlam', 'Rewa', 'Singrauli', 'Chhindwara'] },
  { state: 'West Bengal', cities: ['Kolkata', 'Howrah', 'Siliguri', 'Durgapur', 'Asansol', 'Bardhaman', 'Malda', 'Kharagpur', 'Haldia', 'Darjeeling'] },
  { state: 'Tamil Nadu', cities: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Erode', 'Vellore', 'Thoothukudi', 'Thanjavur'] },
  { state: 'Telangana', cities: ['Hyderabad', 'Secunderabad', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Mahbubnagar'] },
  { state: 'Haryana', cities: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Yamunanagar', 'Rohtak', 'Hisar', 'Karnal', 'Sonipat', 'Panchkula', 'Rewari'] },
  { state: 'Punjab', cities: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali', 'Pathankot', 'Hoshiarpur', 'Moga'] },
  { state: 'Bihar', cities: ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Purnia', 'Darbhanga', 'Bihar Sharif', 'Arrah', 'Begusarai', 'Katihar'] },
  { state: 'Goa', cities: ['Panaji', 'Margao', 'Vasco da Gama', 'Mapusa', 'Calangute', 'Candolim', 'Baga', 'Anjuna'] },
  { state: 'Kerala', cities: ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur', 'Kollam', 'Kannur', 'Alappuzha', 'Kottayam'] },
  { state: 'Andhra Pradesh', cities: ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Rajahmundry', 'Tirupati', 'Kakinada'] },
  { state: 'Odisha', cities: ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur', 'Puri', 'Balasore'] },
  { state: 'Jharkhand', cities: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh'] },
  { state: 'Chhattisgarh', cities: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Durg', 'Rajnandgaon'] },
  { state: 'Uttarakhand', cities: ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Rudrapur', 'Rishikesh', 'Nainital'] },
  { state: 'Himachal Pradesh', cities: ['Shimla', 'Manali', 'Dharamshala', 'Solan', 'Mandi', 'Kullu', 'Kangra'] },
  { state: 'Assam', cities: ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Nagaon', 'Tinsukia', 'Tezpur'] },
  { state: 'Jammu and Kashmir', cities: ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Udhampur', 'Kathua'] },
  { state: 'Chandigarh', cities: ['Chandigarh'] },
  { state: 'Puducherry', cities: ['Puducherry', 'Karaikal'] },
  { state: 'Tripura', cities: ['Agartala'] },
  { state: 'Meghalaya', cities: ['Shillong'] },
  { state: 'Manipur', cities: ['Imphal'] },
  { state: 'Nagaland', cities: ['Kohima', 'Dimapur'] },
  { state: 'Arunachal Pradesh', cities: ['Itanagar'] },
  { state: 'Mizoram', cities: ['Aizawl'] },
  { state: 'Sikkim', cities: ['Gangtok'] },
  { state: 'Andaman and Nicobar Islands', cities: ['Port Blair'] },
  { state: 'Ladakh', cities: ['Leh', 'Kargil'] },
  { state: 'Dadra and Nagar Haveli and Daman and Diu', cities: ['Daman', 'Silvassa'] },
  { state: 'Lakshadweep', cities: ['Kavaratti'] }
];

const FIRST_NAMES_F = [
  'Aarohi', 'Ananya', 'Riya', 'Kavya', 'Neha', 'Priya', 'Meera', 'Simran', 'Tanya', 'Pooja',
  'Nandini', 'Sanya', 'Ishita', 'Shreya', 'Divya', 'Kriti', 'Mahi', 'Aanya', 'Zoya', 'Palak',
  'Khushi', 'Roshni', 'Sakshi', 'Muskan', 'Nisha', 'Komal', 'Swati', 'Nikita', 'Aditi', 'Trisha',
  'Vanshika', 'Ritika', 'Chhavi', 'Harshita', 'Jhanvi', 'Sonali', 'Manisha', 'Deepika', 'Kajal', 'Suhani'
];

const FIRST_NAMES_M = [
  'Aarav', 'Rohan', 'Vikram', 'Karan', 'Aditya', 'Siddharth', 'Rahul', 'Kabir', 'Arjun', 'Dev',
  'Manish', 'Nikhil', 'Yash', 'Varun', 'Harsh', 'Gaurav', 'Abhishek', 'Tushar', 'Pranav', 'Sagar'
];

const LAST_NAMES = [
  'Sharma', 'Verma', 'Rathore', 'Singhania', 'Kapoor', 'Malhotra', 'Mehta', 'Patel', 'Nair', 'Reddy',
  'Chauhan', 'Joshi', 'Agarwal', 'Bansal', 'Kulkarni', 'Deshmukh', 'Tiwari', 'Pandey', 'Gupta', 'Saxena',
  'Choudhary', 'Shekhawat', 'Rajput', 'Yadav', 'Goyal', 'Mittal', 'Soni', 'Thakur', 'Khanna', 'Bhatia'
];

const PROFESSIONS = [
  'Fashion Stylist', 'Luxury Brand Consultant', 'Event Curator', 'Cabin Crew Executive',
  'Interior Designer', 'Lifestyle Influencer', 'Hospitality Manager', 'Boutique Owner',
  'Makeup & Beauty Artist', 'Corporate PR Lead', 'Fitness & Wellness Coach', 'Media Coordinator'
];

const CLUB_TIERS = ['Royal Platinum', 'Executive Gold', 'Elite Lounge', 'VIP Signature'];
const VIBES = ['Dinner & Lounge', 'Private Meetup', 'Weekend Gala', 'Coffee & Drive', 'Executive Club'];
const LANGUAGES_POOL = ['Hindi, English', 'Hindi, English, Punjabi', 'Hindi, English, Marwari', 'English, Hindi, Marathi'];

const MALE_PAYOUT_POOL = [
  { name: 'Rahul Verma', city: 'Jaipur', state: 'Rajasthan' },
  { name: 'Aman Sharma', city: 'Mumbai', state: 'Maharashtra' },
  { name: 'Vikram Rathore', city: 'Sapotra', state: 'Rajasthan' },
  { name: 'Rohit Yadav', city: 'New Delhi', state: 'Delhi' },
  { name: 'Deepak Singh', city: 'Lucknow', state: 'Uttar Pradesh' },
  { name: 'Karan Malhotra', city: 'Bengaluru', state: 'Karnataka' },
  { name: 'Siddharth Joshi', city: 'Pune', state: 'Maharashtra' },
  { name: 'Abhishek Meena', city: 'Karauli', state: 'Rajasthan' },
  { name: 'Gaurav Bansal', city: 'Gurugram', state: 'Haryana' },
  { name: 'Nikhil Patel', city: 'Ahmedabad', state: 'Gujarat' },
  { name: 'Tushar Gupta', city: 'Indore', state: 'Madhya Pradesh' },
  { name: 'Manish Tiwari', city: 'Patna', state: 'Bihar' },
  { name: 'Harshvardhan Chauhan', city: 'Noida', state: 'Uttar Pradesh' },
  { name: 'Pranav Nair', city: 'Kochi', state: 'Kerala' },
  { name: 'Yashraj Shekhawat', city: 'Jodhpur', state: 'Rajasthan' },
  { name: 'Devansh Kapoor', city: 'Chandigarh', state: 'Chandigarh' }
];

function getRandomPayoutAmount() {
  const pool = [
    20000, 21500, 22000, 23500, 24000, 24999, 25000, 26500, 27000, 28500,
    29999, 30000, 31500, 31999, 32500, 32999, 34000, 34999, 35000, 36000,
    37500, 38999, 40000, 41500, 42999, 45000, 47500, 49999
  ];
  if (Math.random() < 0.65) {
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const base = 20000 + Math.floor(Math.random() * 30001);
  return Math.random() < 0.4 ? Math.floor(base / 1000) * 1000 + 999 : Math.floor(base / 500) * 500;
}

const BG_GRADIENTS = [
  'linear-gradient(135deg, #2b1d12 0%, #5c3a1e 45%, #18181f 100%)',
  'linear-gradient(135deg, #1b2432 0%, #3b2d4a 50%, #14141a 100%)',
  'linear-gradient(135deg, #2e1a24 0%, #52293a 48%, #15151c 100%)',
  'linear-gradient(135deg, #172a28 0%, #2d4c45 50%, #141419 100%)',
  'linear-gradient(135deg, #2a2114 0%, #4d3b1d 50%, #131318 100%)',
  'linear-gradient(135deg, #24192e 0%, #432c59 48%, #14141a 100%)'
];

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function generateRegionalProfiles(city, state, cycle = 0, count = 6) {
  const cleanCity = (city || 'Mumbai').trim();
  const cleanState = (state || 'Maharashtra').trim();
  const baseKey = `${cleanCity.toLowerCase()}|${cleanState.toLowerCase()}|${cycle}`;
  const baseSeed = hashSeed(baseKey);
  const usedNames = new Set();
  const list = [];

  for (let i = 0; i < count; i++) {
    const s = hashSeed(`${baseKey}|slot-${i}`);
    const isFemale = i % 5 !== 4;
    const firstPool = isFemale ? FIRST_NAMES_F : FIRST_NAMES_M;
    let fIdx = (s + i * 7) % firstPool.length;
    let lIdx = (Math.floor(s / 13) + i * 11) % LAST_NAMES.length;
    let fullName = `${firstPool[fIdx]} ${LAST_NAMES[lIdx]}`;
    let guard = 0;
    while (usedNames.has(fullName) && guard < 30) {
      fIdx = (fIdx + 3) % firstPool.length;
      lIdx = (lIdx + 5) % LAST_NAMES.length;
      fullName = `${firstPool[fIdx]} ${LAST_NAMES[lIdx]}`;
      guard++;
    }
    usedNames.add(fullName);

    const age = 21 + ((s + i * 3) % 9);
    const statuses = ['Available', 'Completed', 'Scheduled', 'Available', 'Pending', 'Completed'];
    const status = statuses[(s + i) % statuses.length];
    const hour = 6 + ((s + i) % 5);
    const minute = s % 2 === 0 ? '00' : '30';
    const tier = CLUB_TIERS[(s + i) % CLUB_TIERS.length];
    const vibe = VIBES[(s + i * 2) % VIBES.length];
    const codeNum = 100 + ((baseSeed + i * 73) % 899);

    list.push({
      id: `dbp-${baseSeed}-${i}`,
      memberCode: `DBP-${codeNum}`,
      name: fullName,
      gender: isFemale ? 'Female' : 'Male',
      age,
      city: cleanCity,
      state: cleanState,
      profession: PROFESSIONS[(s + i * 3) % PROFESSIONS.length],
      status,
      tier,
      vibe,
      languages: LANGUAGES_POOL[(s + i) % LANGUAGES_POOL.length],
      sessionWindow: `Today, 0${hour}:${minute} PM`,
      loungeZone: `${cleanCity} Central VIP Zone`,
      gradient: BG_GRADIENTS[(s + i) % BG_GRADIENTS.length],
      verified: true
    });
  }
  return list;
}

function generateAllIndiaLiveBatch(cycle = 0, count = 8) {
  const usedNames = new Set();
  const batch = [];
  const totalStates = INDIA_LOCATIONS.length;

  for (let i = 0; i < count; i++) {
    const stateIdx = (cycle * 5 + i * 3) % totalStates;
    const stateObj = INDIA_LOCATIONS[stateIdx];
    const cityIdx = (cycle * 2 + i) % stateObj.cities.length;
    const city = stateObj.cities[cityIdx];
    const state = stateObj.state;

    const s = hashSeed(`all-india|${state}|${city}|${cycle}|${i}`);
    const isFemale = i % 5 !== 4;
    const firstPool = isFemale ? FIRST_NAMES_F : FIRST_NAMES_M;
    let fIdx = (s + i * 7) % firstPool.length;
    let lIdx = (Math.floor(s / 13) + i * 11) % LAST_NAMES.length;
    let fullName = `${firstPool[fIdx]} ${LAST_NAMES[lIdx]}`;
    let guard = 0;
    while (usedNames.has(fullName) && guard < 35) {
      fIdx = (fIdx + 3) % firstPool.length;
      lIdx = (lIdx + 5) % LAST_NAMES.length;
      fullName = `${firstPool[fIdx]} ${LAST_NAMES[lIdx]}`;
      guard++;
    }
    usedNames.add(fullName);

    const age = 21 + ((s + i * 3) % 9);
    const statuses = ['Available', 'Completed', 'Scheduled', 'Available', 'Pending', 'Completed', 'Cancelled', 'Available'];
    const status = statuses[(s + i) % statuses.length];
    const hour = 6 + ((s + i) % 5);
    const minute = s % 2 === 0 ? '00' : '30';
    const tier = CLUB_TIERS[(s + i) % CLUB_TIERS.length];
    const vibe = VIBES[(s + i * 2) % VIBES.length];
    const codeNum = 100 + ((s + i * 73) % 899);

    batch.push({
      id: `dbp-india-${cycle}-${i}-${s}`,
      memberCode: `DBP-${codeNum}`,
      name: fullName,
      gender: isFemale ? 'Female' : 'Male',
      age,
      city,
      state,
      profession: PROFESSIONS[(s + i * 3) % PROFESSIONS.length],
      status,
      tier,
      vibe,
      languages: LANGUAGES_POOL[(s + i) % LANGUAGES_POOL.length],
      sessionWindow: `Today, 0${hour}:${minute} PM`,
      loungeZone: `${city} Central VIP Zone`,
      gradient: BG_GRADIENTS[(s + i) % BG_GRADIENTS.length],
      verified: true
    });
  }
  return batch;
}

function getStatusBadgeStyle(status) {
  if (status === 'Available') {
    return { bg: 'rgba(16, 185, 129, 0.92)', label: '● Available' };
  }
  if (status === 'Completed') {
    return { bg: 'rgba(139, 92, 246, 0.94)', label: '✓ Completed' };
  }
  if (status === 'Scheduled') {
    return { bg: 'rgba(59, 130, 246, 0.92)', label: '◷ Scheduled' };
  }
  if (status === 'Cancelled') {
    return { bg: 'rgba(239, 68, 68, 0.92)', label: '✕ Cancelled' };
  }
  return { bg: 'rgba(245, 158, 11, 0.92)', label: '⏳ Pending' };
}

function safeLoad(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function safeSave(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // ignore storage restrictions
  }
}

const DEFAULT_CONFIG = {
  brandName: 'Danny Boss Playway',
  tagline: 'Private Club & Executive Member Network',
  registrationFee: 1100,
  processingTitle: 'Your registration is processing',
  processingSubtitle: 'Complete your priority verification token to unlock direct coordinator access.',
  telegramUrl: TELEGRAM_SUPPORT_URL,
  telegramButtonText: 'Contact Telegram Support',
  showPaymentDetails: false,
  upiId: 'dannyboss@upi',
  upiName: 'Danny Boss Club Services',
  bankName: 'HDFC Bank',
  accountNumber: '50200089412710',
  ifscCode: 'HDFC0001245',
  paymentNote: 'Send screenshot on Telegram after completing ₹1,100 registration fee.',
  autoRotateSeconds: 22,
  adminEmail: 'admin@dannyboss.com',
  adminPass: 'admin123'
};

function PrivacyShieldPortrait({ profile, height = 195 }) {
  const badge = getStatusBadgeStyle(profile.status);
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: `${height}px`,
        borderRadius: '14px',
        overflow: 'hidden',
        border: '1.5px solid rgba(212, 175, 55, 0.55)',
        background: profile.gradient || BG_GRADIENTS[0],
        boxShadow: 'inset 0 0 36px rgba(0,0,0,0.85)'
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '-20px',
          filter: 'blur(22px)',
          opacity: 0.72,
          background:
            profile.gender === 'Male'
              ? 'radial-gradient(circle at 50% 34%, #60a5fa 0%, #1e293b 48%, #09090b 100%)'
              : 'radial-gradient(circle at 50% 34%, #f43f5e 0%, #fbbf24 38%, #18181b 92%)'
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '18%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '74px',
          height: '74px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.22)',
          filter: 'blur(16px)'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-12px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '150px',
          height: '95px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.18)',
          filter: 'blur(18px)'
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(6, 6, 10, 0.42)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '10px',
          userSelect: 'none'
        }}
      >
        <div
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: '#0A0A0D',
            border: '2.5px solid #FACC15',
            boxShadow: '0 0 18px rgba(250, 204, 21, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '8px'
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 10V7a5 5 0 0 1 10 0v3"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <rect x="5" y="10" width="14" height="11" rx="3" fill="#FFFFFF" />
            <circle cx="12" cy="14.5" r="1.4" fill="#0A0A0D" />
            <path d="M12 15.5V18" stroke="#0A0A0D" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>

        <div
          style={{
            background: '#09090B',
            border: '1.5px solid #FACC15',
            borderRadius: '999px',
            padding: '3px 16px',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: '13px',
            letterSpacing: '0.3px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.75)',
            marginBottom: '5px',
            lineHeight: 1.2
          }}
        >
          Privacy Purpose
        </div>

        <div
          style={{
            background: 'linear-gradient(180deg, #FDE047 0%, #EAB308 100%)',
            borderRadius: '999px',
            padding: '3px 16px',
            color: '#09090B',
            fontWeight: 900,
            fontSize: '13px',
            letterSpacing: '0.2px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.75)',
            marginBottom: '7px',
            lineHeight: 1.2
          }}
        >
          Pictures <span style={{ color: '#DC2626' }}>Not</span> Allowed
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            width: '72%',
            justifyContent: 'center'
          }}
        >
          <div style={{ flex: 1, height: '1.5px', background: 'rgba(255,255,255,0.85)' }} />
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: '#09090B',
              border: '1.5px solid #FACC15',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="#FACC15">
              <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
            </svg>
          </div>
          <div style={{ flex: 1, height: '1.5px', background: 'rgba(255,255,255,0.85)' }} />
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: '9px',
          left: '9px',
          background: 'rgba(9,9,11,0.82)',
          border: '1px solid rgba(212,175,55,0.45)',
          color: '#FDE047',
          fontSize: '10px',
          fontWeight: 700,
          padding: '2px 8px',
          borderRadius: '999px'
        }}
      >
        {profile.memberCode}
      </div>
      <div
        style={{
          position: 'absolute',
          top: '9px',
          right: '9px',
          background: badge.bg,
          color: '#FFFFFF',
          fontSize: '10px',
          fontWeight: 800,
          padding: '2px 8px',
          borderRadius: '999px'
        }}
      >
        {badge.label}
      </div>
    </div>
  );
}

export default function App() {
  const [config, setConfig] = useState(() => {
    const loaded = safeLoad('dbp_config_v6', DEFAULT_CONFIG);
    return { ...DEFAULT_CONFIG, ...loaded };
  });
  const [customProfiles, setCustomProfiles] = useState(() => safeLoad('dbp_custom_profiles_v6', []));

  const [isEntered, setIsEntered] = useState(() => safeLoad('dbp_member_entered_v6', false));
  const [loginInput, setLoginInput] = useState('');
  const [loginPassInput, setLoginPassInput] = useState('');
  const [memberIdentity, setMemberIdentity] = useState(() => safeLoad('dbp_member_id_v6', 'VIP Guest'));

  const [isAdminRoute, setIsAdminRoute] = useState(() => {
    if (typeof window === 'undefined') return false;
    const h = window.location.hash || '';
    const s = window.location.search || '';
    return h.includes('secret-admin-portal') || s.includes('panel=dbp-admin-vault');
  });
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [adminEmailField, setAdminEmailField] = useState('');
  const [adminPassField, setAdminPassField] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminTab, setAdminTab] = useState('profiles');

  const crownClicksRef = useRef({ count: 0, timer: null });

  const [searchQuery, setSearchQuery] = useState('');
  const [isFilteredLocation, setIsFilteredLocation] = useState(false);
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [tierFilter, setTierFilter] = useState('All');

  const [rotationCycle, setRotationCycle] = useState(0);

  const [activeProfile, setActiveProfile] = useState(null);
  const [tokenCode, setTokenCode] = useState('');

  const [showMeetingPopup, setShowMeetingPopup] = useState(false);

  const [payoutFeed, setPayoutFeed] = useState(() => [
    { id: 'pay-1', name: 'Rahul Verma', city: 'Jaipur', state: 'Rajasthan', amount: getRandomPayoutAmount(), timeLabel: 'Just now' },
    { id: 'pay-2', name: 'Aman Sharma', city: 'Mumbai', state: 'Maharashtra', amount: getRandomPayoutAmount(), timeLabel: '20s ago' },
    { id: 'pay-3', name: 'Vikram Rathore', city: 'Sapotra', state: 'Rajasthan', amount: getRandomPayoutAmount(), timeLabel: '40s ago' },
    { id: 'pay-4', name: 'Rohit Yadav', city: 'New Delhi', state: 'Delhi', amount: getRandomPayoutAmount(), timeLabel: '1m ago' },
    { id: 'pay-5', name: 'Deepak Singh', city: 'Lucknow', state: 'Uttar Pradesh', amount: getRandomPayoutAmount(), timeLabel: '1m ago' }
  ]);
  const payoutIndexRef = useRef(5);

  const [newProfName, setNewProfName] = useState('');
  const [newProfAge, setNewProfAge] = useState('24');
  const [newProfGender, setNewProfGender] = useState('Female');
  const [newProfCity, setNewProfCity] = useState('Mumbai');
  const [newProfState, setNewProfState] = useState('Maharashtra');
  const [newProfStatus, setNewProfStatus] = useState('Available');
  const [newProfTier, setNewProfTier] = useState('Royal Platinum');
  const [newProfProfession, setNewProfProfession] = useState('Fashion Stylist');
  const [adminToast, setAdminToast] = useState('');

  useEffect(() => {
    safeSave('dbp_config_v6', config);
  }, [config]);

  useEffect(() => {
    safeSave('dbp_custom_profiles_v6', customProfiles);
  }, [customProfiles]);

  useEffect(() => {
    const onHashOrPop = () => {
      const h = window.location.hash || '';
      const s = window.location.search || '';
      if (h.includes('secret-admin-portal') || s.includes('panel=dbp-admin-vault')) {
        setIsAdminRoute(true);
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  useEffect(() => {
    const intervalMs = Math.max(10, Number(config.autoRotateSeconds) || 22) * 1000;
    const timer = setInterval(() => {
      setRotationCycle((c) => c + 1);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [config.autoRotateSeconds]);

  useEffect(() => {
    const timer = setInterval(() => {
      const idx = payoutIndexRef.current % MALE_PAYOUT_POOL.length;
      const member = MALE_PAYOUT_POOL[idx];
      const amount = getRandomPayoutAmount();
      payoutIndexRef.current += 1;

      setPayoutFeed((prev) => {
        const aged = prev.slice(0, 4).map((item, i) => ({
          ...item,
          timeLabel: i === 0 ? '20s ago' : i === 1 ? '40s ago' : '1m ago'
        }));
        return [
          {
            id: `pay-${Date.now()}`,
            name: member.name,
            city: member.city,
            state: member.state,
            amount,
            timeLabel: 'Just now'
          },
          ...aged
        ];
      });
    }, 20000);
    return () => clearInterval(timer);
  }, []);

  const allLocationEntries = useMemo(() => {
    const entries = [];
    INDIA_LOCATIONS.forEach((item) => {
      entries.push({ type: 'state', city: item.cities[0], state: item.state, label: `${item.state} (All Cities)` });
      item.cities.forEach((c) => {
        entries.push({ type: 'city', city: c, state: item.state, label: `${c}, ${item.state}` });
      });
    });
    return entries;
  }, []);

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const matches = allLocationEntries.filter(
      (e) => e.city.toLowerCase().includes(q) || e.state.toLowerCase().includes(q)
    );
    return matches.slice(0, 12);
  }, [searchQuery, allLocationEntries]);

  const currentSpotlightLocation = useMemo(() => {
    const stateObj = INDIA_LOCATIONS[rotationCycle % INDIA_LOCATIONS.length];
    const city = stateObj.cities[rotationCycle % stateObj.cities.length];
    return { city, state: stateObj.state };
  }, [rotationCycle]);

  const displayedProfiles = useMemo(() => {
    let merged = [];
    if (!isFilteredLocation) {
      const indiaBatch = generateAllIndiaLiveBatch(rotationCycle, 8);
      merged = [...customProfiles, ...indiaBatch];
    } else {
      const generated = generateRegionalProfiles(selectedCity, selectedState, rotationCycle, 6);
      const matchingCustom = customProfiles.filter(
        (cp) =>
          cp.city.toLowerCase() === selectedCity.toLowerCase() ||
          cp.state.toLowerCase() === selectedState.toLowerCase()
      );
      merged = [...matchingCustom, ...generated];
    }

    if (tierFilter === 'All') return merged;
    return merged.filter((p) => p.tier === tierFilter);
  }, [isFilteredLocation, selectedCity, selectedState, rotationCycle, customProfiles, tierFilter]);

  const meetingStats = useMemo(() => {
    const scopeKey = isFilteredLocation
      ? `${selectedCity}|${selectedState}|${rotationCycle}`
      : `all-india|${rotationCycle}`;
    const seed = hashSeed(scopeKey);
    const available = isFilteredLocation ? 14 + (seed % 19) : 142 + (seed % 64);
    const completed = isFilteredLocation ? 11 + ((seed >> 1) % 15) : 96 + ((seed >> 1) % 48);
    const scheduled = isFilteredLocation ? 8 + ((seed >> 2) % 12) : 68 + ((seed >> 2) % 35);
    const cancelled = isFilteredLocation ? 1 + ((seed >> 4) % 4) : 9 + ((seed >> 4) % 8);
    return {
      available,
      completed,
      scheduled,
      cancelled,
      total: available + completed + scheduled + cancelled
    };
  }, [isFilteredLocation, selectedCity, selectedState, rotationCycle]);

  const handleCrownSecretClick = () => {
    const ref = crownClicksRef.current;
    ref.count += 1;
    if (ref.timer) clearTimeout(ref.timer);
    if (ref.count >= 3) {
      ref.count = 0;
      setIsAdminRoute(true);
      return;
    }
    ref.timer = setTimeout(() => {
      ref.count = 0;
    }, 900);
  };

  const handleMemberEnter = (e) => {
    if (e) e.preventDefault();
    const label = loginInput.trim() || 'VIP Member';
    setMemberIdentity(label);
    setIsEntered(true);
    safeSave('dbp_member_entered_v6', true);
    safeSave('dbp_member_id_v6', label);
  };

  const handleSelectSuggestion = (item) => {
    setSelectedCity(item.city);
    setSelectedState(item.state);
    setIsFilteredLocation(true);
    setSearchQuery(`${item.city}, ${item.state}`);
    setShowSuggestions(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      setIsFilteredLocation(false);
      setShowSuggestions(false);
      return;
    }
    const exact = allLocationEntries.find(
      (item) =>
        item.city.toLowerCase() === q.toLowerCase() ||
        item.state.toLowerCase() === q.toLowerCase() ||
        item.label.toLowerCase() === q.toLowerCase()
    );
    if (exact) {
      setSelectedCity(exact.city);
      setSelectedState(exact.state);
      setIsFilteredLocation(true);
      setSearchQuery(`${exact.city}, ${exact.state}`);
    } else {
      const partial = allLocationEntries.find(
        (item) =>
          item.city.toLowerCase().includes(q.toLowerCase()) ||
          item.state.toLowerCase().includes(q.toLowerCase())
      );
      if (partial) {
        setSelectedCity(partial.city);
        setSelectedState(partial.state);
        setIsFilteredLocation(true);
        setSearchQuery(`${partial.city}, ${partial.state}`);
      } else {
        const formattedCity = q.charAt(0).toUpperCase() + q.slice(1);
        setSelectedCity(formattedCity);
        setSelectedState('India');
        setIsFilteredLocation(true);
      }
    }
    setShowSuggestions(false);
  };

  const resetToAllIndiaLive = () => {
    setSearchQuery('');
    setIsFilteredLocation(false);
    setSelectedCity('');
    setSelectedState('');
    setShowSuggestions(false);
  };

  const openProfileModal = (profile) => {
    const randToken = `DBP-${Math.floor(100000 + Math.random() * 900000)}`;
    setTokenCode(randToken);
    setActiveProfile(profile);
  };

  const notifyAdmin = (msg) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(''), 2600);
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (
      adminEmailField.trim().toLowerCase() === config.adminEmail.trim().toLowerCase() &&
      adminPassField === config.adminPass
    ) {
      setAdminAuthed(true);
      setAdminError('');
    } else {
      setAdminError('Invalid admin credentials. Access denied.');
    }
  };

  const handleAddCustomProfile = (e) => {
    e.preventDefault();
    if (!newProfName.trim()) return;
    const created = {
      id: `custom-${Date.now()}`,
      memberCode: `DBP-${Math.floor(100 + Math.random() * 899)}`,
      name: newProfName.trim(),
      gender: newProfGender,
      age: Number(newProfAge) || 24,
      city: newProfCity.trim() || 'Mumbai',
      state: newProfState.trim() || 'Maharashtra',
      profession: newProfProfession.trim() || 'Executive Member',
      status: newProfStatus,
      tier: newProfTier,
      vibe: 'Private Meetup',
      languages: 'Hindi, English',
      sessionWindow: 'Today, 08:00 PM',
      loungeZone: `${newProfCity.trim() || 'Mumbai'} VIP Lounge`,
      gradient: BG_GRADIENTS[customProfiles.length % BG_GRADIENTS.length],
      verified: true
    };
    setCustomProfiles([created, ...customProfiles]);
    setNewProfName('');
    notifyAdmin('Profile added & synced live!');
  };

  if (isAdminRoute) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#070709',
          color: '#F8FAFC',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          padding: '16px'
        }}
      >
        <div style={{ maxWidth: '520px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '14px',
              borderBottom: '1px solid rgba(212,175,55,0.25)',
              marginBottom: '18px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #FACC15, #B45309)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#09090B',
                  fontWeight: 900
                }}
              >
                ♛
              </div>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#FACC15' }}>
                  {config.brandName} — Vault
                </div>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>Private Executive Control Panel</div>
              </div>
            </div>
            <button
              onClick={() => {
                setIsAdminRoute(false);
                if (typeof window !== 'undefined' && window.location.hash) {
                  window.history.replaceState(null, '', window.location.pathname);
                }
              }}
              style={{
                background: '#18181F',
                border: '1px solid rgba(255,255,255,0.14)',
                color: '#E2E8F0',
                padding: '7px 12px',
                borderRadius: '10px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Exit Vault
            </button>
          </div>

          {!adminAuthed ? (
            <form
              onSubmit={handleAdminLogin}
              style={{
                background: '#101015',
                border: '1px solid rgba(212,175,55,0.35)',
                borderRadius: '18px',
                padding: '22px',
                boxShadow: '0 20px 45px rgba(0,0,0,0.75)'
              }}
            >
              <div style={{ fontSize: '18px', fontWeight: 800, marginBottom: '4px', color: '#FFFFFF' }}>
                Administrator Verification
              </div>
              <div style={{ fontSize: '12px', color: '#94A3B8', marginBottom: '18px' }}>
                Authorized owner credentials required to manage profiles, fees & Telegram routing.
              </div>

              {adminError && (
                <div
                  style={{
                    background: 'rgba(220,38,38,0.16)',
                    border: '1px solid rgba(220,38,38,0.45)',
                    color: '#FCA5A5',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    fontSize: '12px',
                    marginBottom: '14px'
                  }}
                >
                  {adminError}
                </div>
              )}

              <label style={{ display: 'block', fontSize: '12px', color: '#CBD5E1', marginBottom: '6px' }}>
                Admin Email
              </label>
              <input
                type="email"
                value={adminEmailField}
                onChange={(e) => setAdminEmailField(e.target.value)}
                placeholder="admin@dannyboss.com"
                required
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  background: '#09090D',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#FFFFFF',
                  padding: '12px',
                  borderRadius: '11px',
                  fontSize: '14px',
                  marginBottom: '14px',
                  outline: 'none'
                }}
              />

              <label style={{ display: 'block', fontSize: '12px', color: '#CBD5E1', marginBottom: '6px' }}>
                Secret Password
              </label>
              <input
                type="password"
                value={adminPassField}
                onChange={(e) => setAdminPassField(e.target.value)}
                placeholder="••••••••"
                required
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  background: '#09090D',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#FFFFFF',
                  padding: '12px',
                  borderRadius: '11px',
                  fontSize: '14px',
                  marginBottom: '18px',
                  outline: 'none'
                }}
              />

              <button
                type="submit"
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #FACC15 0%, #D97706 100%)',
                  color: '#09090B',
                  border: 'none',
                  padding: '13px',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                Unlock Admin Dashboard
              </button>
            </form>
          ) : (
            <div>
              {adminToast && (
                <div
                  style={{
                    background: 'rgba(16,185,129,0.18)',
                    border: '1px solid #10B981',
                    color: '#6EE7B7',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 700,
                    marginBottom: '14px'
                  }}
                >
                  ✓ {adminToast}
                </div>
              )}

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '8px',
                  marginBottom: '16px'
                }}
              >
                {[
                  { id: 'profiles', label: 'Profiles' },
                  { id: 'payments', label: 'Fee & Payment' },
                  { id: 'security', label: 'Security & Sync' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setAdminTab(t.id)}
                    style={{
                      padding: '10px 8px',
                      borderRadius: '11px',
                      border:
                        adminTab === t.id
                          ? '1.5px solid #FACC15'
                          : '1px solid rgba(255,255,255,0.1)',
                      background: adminTab === t.id ? 'rgba(250,204,21,0.14)' : '#101015',
                      color: adminTab === t.id ? '#FACC15' : '#94A3B8',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {adminTab === 'profiles' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <form
                    onSubmit={handleAddCustomProfile}
                    style={{
                      background: '#101015',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '16px',
                      padding: '16px'
                    }}
                  >
                    <div style={{ fontSize: '14px', fontWeight: 800, color: '#FACC15', marginBottom: '12px' }}>
                      + Add Priority Member Profile
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px', gap: '8px', marginBottom: '8px' }}>
                      <input
                        value={newProfName}
                        onChange={(e) => setNewProfName(e.target.value)}
                        placeholder="Full Name (e.g. Kavya Sharma)"
                        required
                        style={{
                          background: '#09090D',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#FFF',
                          padding: '10px',
                          borderRadius: '10px',
                          fontSize: '13px'
                        }}
                      />
                      <input
                        type="number"
                        value={newProfAge}
                        onChange={(e) => setNewProfAge(e.target.value)}
                        placeholder="Age"
                        style={{
                          background: '#09090D',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#FFF',
                          padding: '10px',
                          borderRadius: '10px',
                          fontSize: '13px'
                        }}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
                      <input
                        value={newProfCity}
                        onChange={(e) => setNewProfCity(e.target.value)}
                        placeholder="City (e.g. Mumbai)"
                        style={{
                          background: '#09090D',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#FFF',
                          padding: '10px',
                          borderRadius: '10px',
                          fontSize: '13px'
                        }}
                      />
                      <input
                        value={newProfState}
                        onChange={(e) => setNewProfState(e.target.value)}
                        placeholder="State (e.g. Maharashtra)"
                        style={{
                          background: '#09090D',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#FFF',
                          padding: '10px',
                          borderRadius: '10px',
                          fontSize: '13px'
                        }}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                      <select
                        value={newProfGender}
                        onChange={(e) => setNewProfGender(e.target.value)}
                        style={{
                          background: '#09090D',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#FFF',
                          padding: '10px',
                          borderRadius: '10px',
                          fontSize: '12px'
                        }}
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                      </select>
                      <select
                        value={newProfStatus}
                        onChange={(e) => setNewProfStatus(e.target.value)}
                        style={{
                          background: '#09090D',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#FFF',
                          padding: '10px',
                          borderRadius: '10px',
                          fontSize: '12px'
                        }}
                      >
                        <option value="Available">Available</option>
                        <option value="Completed">Completed</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="Pending">Pending</option>
                      </select>
                      <select
                        value={newProfTier}
                        onChange={(e) => setNewProfTier(e.target.value)}
                        style={{
                          background: '#09090D',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#FFF',
                          padding: '10px',
                          borderRadius: '10px',
                          fontSize: '12px'
                        }}
                      >
                        {CLUB_TIERS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="submit"
                      style={{
                        width: '100%',
                        background: 'linear-gradient(135deg, #FACC15, #D97706)',
                        color: '#09090B',
                        border: 'none',
                        padding: '11px',
                        borderRadius: '10px',
                        fontWeight: 800,
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      Save & Publish Profile
                    </button>
                  </form>

                  <div
                    style={{
                      background: '#101015',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '16px',
                      padding: '16px'
                    }}
                  >
                    <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '10px' }}>
                      Custom Pinned Profiles ({customProfiles.length})
                    </div>
                    {customProfiles.length === 0 ? (
                      <div style={{ fontSize: '12px', color: '#64748B' }}>
                        All-India multi-state auto-rotation is active across all 36 States/UTs every {config.autoRotateSeconds}s. Add custom pinned profiles above anytime.
                      </div>
                    ) : (
                      customProfiles.map((cp) => (
                        <div
                          key={cp.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '10px',
                            background: '#09090D',
                            borderRadius: '10px',
                            marginBottom: '8px',
                            border: '1px solid rgba(255,255,255,0.08)'
                          }}
                        >
                          <div>
                            <div style={{ fontSize: '13px', fontWeight: 700 }}>
                              {cp.name} ({cp.age}) • {cp.status}
                            </div>
                            <div style={{ fontSize: '11px', color: '#94A3B8' }}>
                              {cp.city}, {cp.state} • {cp.tier}
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setCustomProfiles(customProfiles.filter((item) => item.id !== cp.id));
                              notifyAdmin('Profile removed');
                            }}
                            style={{
                              background: 'rgba(220,38,38,0.2)',
                              color: '#FCA5A5',
                              border: 'none',
                              padding: '6px 10px',
                              borderRadius: '8px',
                              fontSize: '11px',
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {adminTab === 'payments' && (
                <div
                  style={{
                    background: '#101015',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  <div style={{ fontSize: '14px', fontWeight: 800, color: '#FACC15' }}>
                    Registration Fee & Telegram Routing
                  </div>

                  <div>
                    <label style={{ fontSize: '11px', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>
                      Registration Fee (₹)
                    </label>
                    <input
                      type="number"
                      value={config.registrationFee}
                      onChange={(e) => setConfig({ ...config, registrationFee: Number(e.target.value) || 0 })}
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        background: '#09090D',
                        border: '1px solid rgba(255,255,255,0.14)',
                        color: '#FFF',
                        padding: '10px',
                        borderRadius: '10px'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '11px', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>
                      Telegram Support Link
                    </label>
                    <input
                      value={config.telegramUrl}
                      onChange={(e) => setConfig({ ...config, telegramUrl: e.target.value })}
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        background: '#09090D',
                        border: '1px solid rgba(255,255,255,0.14)',
                        color: '#FFF',
                        padding: '10px',
                        borderRadius: '10px',
                        fontSize: '12px'
                      }}
                    />
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: '#09090D',
                      padding: '12px',
                      borderRadius: '12px',
                      border: '1px solid rgba(250,204,21,0.25)'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700 }}>Show UPI / Bank Details in Popup</div>
                      <div style={{ fontSize: '11px', color: '#94A3B8' }}>
                        Toggle payment details visibility inside registration modal
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setConfig({ ...config, showPaymentDetails: !config.showPaymentDetails });
                        notifyAdmin('Payment visibility updated');
                      }}
                      style={{
                        background: config.showPaymentDetails ? '#10B981' : '#334155',
                        color: '#FFFFFF',
                        border: 'none',
                        padding: '7px 14px',
                        borderRadius: '999px',
                        fontWeight: 800,
                        fontSize: '12px',
                        cursor: 'pointer'
                      }}
                    >
                      {config.showPaymentDetails ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {config.showPaymentDetails && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <input
                        value={config.upiId}
                        onChange={(e) => setConfig({ ...config, upiId: e.target.value })}
                        placeholder="UPI ID"
                        style={{
                          background: '#09090D',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#FFF',
                          padding: '10px',
                          borderRadius: '10px',
                          fontSize: '12px'
                        }}
                      />
                      <input
                        value={config.bankName}
                        onChange={(e) => setConfig({ ...config, bankName: e.target.value })}
                        placeholder="Bank Name"
                        style={{
                          background: '#09090D',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#FFF',
                          padding: '10px',
                          borderRadius: '10px',
                          fontSize: '12px'
                        }}
                      />
                      <input
                        value={config.accountNumber}
                        onChange={(e) => setConfig({ ...config, accountNumber: e.target.value })}
                        placeholder="Account Number"
                        style={{
                          background: '#09090D',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#FFF',
                          padding: '10px',
                          borderRadius: '10px',
                          fontSize: '12px'
                        }}
                      />
                      <input
                        value={config.ifscCode}
                        onChange={(e) => setConfig({ ...config, ifscCode: e.target.value })}
                        placeholder="IFSC Code"
                        style={{
                          background: '#09090D',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#FFF',
                          padding: '10px',
                          borderRadius: '10px',
                          fontSize: '12px'
                        }}
                      />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => notifyAdmin('Payment & Telegram settings saved!')}
                    style={{
                      background: 'linear-gradient(135deg, #FACC15, #D97706)',
                      color: '#09090B',
                      border: 'none',
                      padding: '11px',
                      borderRadius: '10px',
                      fontWeight: 800,
                      fontSize: '13px',
                      cursor: 'pointer'
                    }}
                  >
                    Save Changes
                  </button>
                </div>
              )}

              {adminTab === 'security' && (
                <div
                  style={{
                    background: '#101015',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  <div style={{ fontSize: '14px', fontWeight: 800, color: '#FACC15' }}>
                    Admin Credentials & Auto-Sync
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>
                      Admin Login Email
                    </label>
                    <input
                      value={config.adminEmail}
                      onChange={(e) => setConfig({ ...config, adminEmail: e.target.value })}
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        background: '#09090D',
                        border: '1px solid rgba(255,255,255,0.14)',
                        color: '#FFF',
                        padding: '10px',
                        borderRadius: '10px'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>
                      Admin Password
                    </label>
                    <input
                      value={config.adminPass}
                      onChange={(e) => setConfig({ ...config, adminPass: e.target.value })}
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        background: '#09090D',
                        border: '1px solid rgba(255,255,255,0.14)',
                        color: '#FFF',
                        padding: '10px',
                        borderRadius: '10px'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>
                      All-India Auto State Rotation Interval (Seconds)
                    </label>
                    <input
                      type="number"
                      value={config.autoRotateSeconds}
                      onChange={(e) =>
                        setConfig({ ...config, autoRotateSeconds: Math.max(10, Number(e.target.value) || 22) })
                      }
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        background: '#09090D',
                        border: '1px solid rgba(255,255,255,0.14)',
                        color: '#FFF',
                        padding: '10px',
                        borderRadius: '10px'
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setRotationCycle((c) => c + 1);
                      notifyAdmin('Security updated & states rotated!');
                    }}
                    style={{
                      background: 'linear-gradient(135deg, #FACC15, #D97706)',
                      color: '#09090B',
                      border: 'none',
                      padding: '11px',
                      borderRadius: '10px',
                      fontWeight: 800,
                      fontSize: '13px',
                      cursor: 'pointer'
                    }}
                  >
                    Save & Rotate States Now
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!isEntered) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'radial-gradient(circle at 50% 0%, #1d170c 0%, #070709 62%)',
          color: '#F8FAFC',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '18px'
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '410px',
            background: '#0E0E13',
            border: '1px solid rgba(212, 175, 55, 0.35)',
            borderRadius: '24px',
            padding: '26px 22px',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.85)'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '22px' }}>
            <div
              onClick={handleCrownSecretClick}
              style={{
                width: '58px',
                height: '58px',
                margin: '0 auto 12px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #FDE047 0%, #B45309 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#09090B',
                fontSize: '28px',
                fontWeight: 900,
                boxShadow: '0 10px 25px rgba(250, 204, 21, 0.3)',
                cursor: 'pointer'
              }}
            >
              ♛
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: '23px',
                fontWeight: 900,
                letterSpacing: '0.3px',
                background: 'linear-gradient(90deg, #FFFFFF 0%, #FDE047 55%, #D97706 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              {config.brandName}
            </h1>
            <p style={{ margin: '5px 0 0', fontSize: '12px', color: '#94A3B8' }}>
              {config.tagline}
            </p>
          </div>

          <form onSubmit={handleMemberEnter}>
            <label style={{ display: 'block', fontSize: '11px', color: '#CBD5E1', marginBottom: '6px', fontWeight: 600 }}>
              Member Email or Access ID
            </label>
            <input
              type="text"
              value={loginInput}
              onChange={(e) => setLoginInput(e.target.value)}
              placeholder="Enter any email or member ID..."
              style={{
                width: '100%',
                boxSizing: 'border-box',
                background: '#08080B',
                border: '1px solid rgba(255,255,255,0.14)',
                color: '#FFFFFF',
                padding: '13px 14px',
                borderRadius: '12px',
                fontSize: '14px',
                marginBottom: '12px',
                outline: 'none'
              }}
            />

            <label style={{ display: 'block', fontSize: '11px', color: '#CBD5E1', marginBottom: '6px', fontWeight: 600 }}>
              Passcode
            </label>
            <input
              type="password"
              value={loginPassInput}
              onChange={(e) => setLoginPassInput(e.target.value)}
              placeholder="Enter any passcode..."
              style={{
                width: '100%',
                boxSizing: 'border-box',
                background: '#08080B',
                border: '1px solid rgba(255,255,255,0.14)',
                color: '#FFFFFF',
                padding: '13px 14px',
                borderRadius: '12px',
                fontSize: '14px',
                marginBottom: '16px',
                outline: 'none'
              }}
            />

            <button
              type="submit"
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #FACC15 0%, #D97706 100%)',
                color: '#09090B',
                border: 'none',
                padding: '14px',
                borderRadius: '13px',
                fontSize: '14px',
                fontWeight: 900,
                letterSpacing: '0.3px',
                cursor: 'pointer',
                boxShadow: '0 8px 22px rgba(250, 204, 21, 0.25)',
                marginBottom: '10px'
              }}
            >
              Instant Login →
            </button>

            <button
              type="button"
              onClick={() => handleMemberEnter()}
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.04)',
                color: '#CBD5E1',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '11px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Enter Directly as Guest
            </button>
          </form>

          <div
            style={{
              marginTop: '18px',
              paddingTop: '14px',
              borderTop: '1px solid rgba(255,255,255,0.07)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '11px',
              color: '#64748B'
            }}
          >
            <span>🔒 256-Bit Privacy Shield</span>
            <a
              href={config.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#FACC15', textDecoration: 'none', fontWeight: 700 }}
            >
              Telegram Desk ↗
            </a>
          </div>
        </div>
      </div>
    );
  }

  const activeScopeTitle = isFilteredLocation
    ? `${selectedCity}, ${selectedState}`
    : `${currentSpotlightLocation.city}, ${currentSpotlightLocation.state} & Live India`;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#070709',
        color: '#F8FAFC',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        paddingBottom: '42px'
      }}
    >
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          background: 'rgba(7, 7, 9, 0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(212, 175, 55, 0.22)',
          padding: '12px 16px'
        }}
      >
        <div
          style={{
            maxWidth: '520px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              onClick={handleCrownSecretClick}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #FDE047 0%, #B45309 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#09090B',
                fontSize: '18px',
                fontWeight: 900,
                cursor: 'pointer'
              }}
            >
              ♛
            </div>
            <div>
              <div
                style={{
                  fontSize: '16px',
                  fontWeight: 900,
                  letterSpacing: '0.2px',
                  background: 'linear-gradient(90deg, #FFFFFF 0%, #FDE047 70%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                {config.brandName}
              </div>
              <div style={{ fontSize: '10px', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ color: '#10B981' }}>●</span> Live Verified Desk • {memberIdentity}
              </div>
            </div>
          </div>

          <a
            href={config.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: 'rgba(250, 204, 21, 0.12)',
              border: '1px solid rgba(250, 204, 21, 0.45)',
              color: '#FDE047',
              padding: '7px 12px',
              borderRadius: '999px',
              fontSize: '11px',
              fontWeight: 800,
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            <span>✈</span> Support
          </a>
        </div>
      </header>

      <main style={{ maxWidth: '520px', margin: '0 auto', padding: '14px 16px 0' }}>
        <div style={{ position: 'relative', marginBottom: '14px' }}>
          <form
            onSubmit={handleSearchSubmit}
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#101016',
              border: '1.5px solid rgba(212, 175, 55, 0.38)',
              borderRadius: '14px',
              padding: '4px 6px 4px 14px',
              boxShadow: '0 10px 28px rgba(0,0,0,0.55)'
            }}
          >
            <span style={{ fontSize: '15px', marginRight: '8px', color: '#FACC15' }}>🔍</span>
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                const val = e.target.value;
                setSearchQuery(val);
                setShowSuggestions(true);
                if (!val.trim()) {
                  setIsFilteredLocation(false);
                }
              }}
              placeholder="Search any city or state in India..."
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                color: '#FFFFFF',
                fontSize: '14px',
                padding: '10px 4px',
                outline: 'none'
              }}
            />
            {(searchQuery || isFilteredLocation) && (
              <button
                type="button"
                onClick={resetToAllIndiaLive}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#94A3B8',
                  fontSize: '13px',
                  padding: '6px',
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            )}
            <button
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #FACC15, #D97706)',
                color: '#09090B',
                border: 'none',
                borderRadius: '10px',
                padding: '9px 14px',
                fontSize: '12px',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              Search
            </button>
          </form>

          {showSuggestions && searchSuggestions.length > 0 && (
            <div
              style={{
                position: 'absolute',
                top: '54px',
                left: 0,
                right: 0,
                zIndex: 40,
                background: '#121219',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                borderRadius: '14px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.85)'
              }}
            >
              {searchSuggestions.map((item, index) => (
                <button
                  key={`${item.label}-${index}`}
                  type="button"
                  onClick={() => handleSelectSuggestion(item)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    background: 'transparent',
                    border: 'none',
                    borderBottom:
                      index < searchSuggestions.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    padding: '11px 14px',
                    color: '#F8FAFC',
                    fontSize: '13px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer'
                  }}
                >
                  <span>
                    <strong style={{ color: '#FDE047' }}>{item.city}</strong>, {item.state}
                  </span>
                  <span style={{ fontSize: '10px', color: '#94A3B8', textTransform: 'uppercase' }}>
                    {item.type}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Live Meeting Status Summary Strip (Available, Completed, Scheduled, Cancelled) */}
        <div
          onClick={() => setShowMeetingPopup(true)}
          style={{
            background: '#101016',
            border: '1px solid rgba(255,255,255,0.09)',
            borderRadius: '14px',
            padding: '11px 12px',
            marginBottom: '14px',
            cursor: 'pointer'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '8px'
            }}
          >
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#E2E8F0', letterSpacing: '0.2px' }}>
              📊 {activeScopeTitle} — Live Desk
            </span>
            <span style={{ fontSize: '10px', color: '#FACC15', fontWeight: 700 }}>View Report ›</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
            <div
              style={{
                background: 'rgba(16,185,129,0.1)',
                border: '1px solid rgba(16,185,129,0.28)',
                borderRadius: '9px',
                padding: '6px 4px',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 900, color: '#34D399' }}>{meetingStats.available}</div>
              <div style={{ fontSize: '9px', color: '#A7F3D0', fontWeight: 700 }}>Available</div>
            </div>
            <div
              style={{
                background: 'rgba(139,92,246,0.12)',
                border: '1px solid rgba(139,92,246,0.32)',
                borderRadius: '9px',
                padding: '6px 4px',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 900, color: '#C4B5FD' }}>{meetingStats.completed}</div>
              <div style={{ fontSize: '9px', color: '#DDD6FE', fontWeight: 700 }}>Completed</div>
            </div>
            <div
              style={{
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.28)',
                borderRadius: '9px',
                padding: '6px 4px',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 900, color: '#60A5FA' }}>{meetingStats.scheduled}</div>
              <div style={{ fontSize: '9px', color: '#BFDBFE', fontWeight: 700 }}>Scheduled</div>
            </div>
            <div
              style={{
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.28)',
                borderRadius: '9px',
                padding: '6px 4px',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 900, color: '#F87171' }}>{meetingStats.cancelled}</div>
              <div style={{ fontSize: '9px', color: '#FECACA', fontWeight: 700 }}>Cancelled</div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '7px',
            overflowX: 'auto',
            paddingBottom: '6px',
            marginBottom: '12px'
          }}
        >
          {['All', ...CLUB_TIERS].map((tier) => (
            <button
              key={tier}
              onClick={() => setTierFilter(tier)}
              style={{
                whiteSpace: 'nowrap',
                padding: '6px 12px',
                borderRadius: '999px',
                border:
                  tierFilter === tier
                    ? '1px solid #FACC15'
                    : '1px solid rgba(255,255,255,0.1)',
                background: tierFilter === tier ? 'rgba(250,204,21,0.16)' : '#101016',
                color: tierFilter === tier ? '#FDE047' : '#94A3B8',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {tier}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px'
          }}
        >
          <div style={{ fontSize: '13px', fontWeight: 800, color: '#FFFFFF' }}>
            {isFilteredLocation ? (
              <>
                Active Profiles in <span style={{ color: '#FACC15' }}>{selectedCity}</span>
              </>
            ) : (
              <>
                Live Feed • <span style={{ color: '#FACC15' }}>{currentSpotlightLocation.state}</span> & Multi-State
              </>
            )}
          </div>
          {isFilteredLocation ? (
            <button
              type="button"
              onClick={resetToAllIndiaLive}
              style={{
                background: 'rgba(250,204,21,0.12)',
                border: '1px solid rgba(250,204,21,0.35)',
                color: '#FDE047',
                fontSize: '10px',
                fontWeight: 700,
                padding: '3px 8px',
                borderRadius: '999px',
                cursor: 'pointer'
              }}
            >
              Show Live Feed ↻
            </button>
          ) : (
            <div style={{ fontSize: '10px', color: '#34D399', fontWeight: 700 }}>
              ● Auto-updating every {config.autoRotateSeconds}s
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '22px' }}>
          {displayedProfiles.map((profile) => {
            const stBadge = getStatusBadgeStyle(profile.status);
            return (
              <div
                key={profile.id}
                onClick={() => openProfileModal(profile)}
                style={{
                  background: '#0F0F15',
                  border: '1px solid rgba(212, 175, 55, 0.25)',
                  borderRadius: '18px',
                  padding: '12px',
                  boxShadow: '0 14px 32px rgba(0,0,0,0.65)',
                  cursor: 'pointer'
                }}
              >
                <PrivacyShieldPortrait profile={profile} height={195} />

                <div style={{ paddingTop: '11px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '4px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '16px', fontWeight: 800, color: '#FFFFFF' }}>
                        {profile.name}, {profile.age}
                      </span>
                      <span
                        style={{
                          background: stBadge.bg,
                          color: '#FFFFFF',
                          fontSize: '10px',
                          fontWeight: 800,
                          padding: '2px 7px',
                          borderRadius: '999px'
                        }}
                      >
                        {stBadge.label}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 800,
                        color: '#FDE047',
                        background: 'rgba(250,204,21,0.12)',
                        border: '1px solid rgba(250,204,21,0.3)',
                        padding: '2px 8px',
                        borderRadius: '999px'
                      }}
                    >
                      {profile.tier}
                    </span>
                  </div>

                  <div style={{ fontSize: '12px', color: '#94A3B8', marginBottom: '8px' }}>
                    {profile.profession} • 📍 <strong style={{ color: '#E2E8F0' }}>{profile.city}</strong>, {profile.state}
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '6px',
                      background: '#09090D',
                      borderRadius: '10px',
                      padding: '8px 10px',
                      fontSize: '11px',
                      color: '#CBD5E1',
                      marginBottom: '10px'
                    }}
                  >
                    <div>
                      <span style={{ color: '#64748B' }}>Slot:</span> {profile.sessionWindow}
                    </div>
                    <div>
                      <span style={{ color: '#64748B' }}>Club:</span> {profile.vibe}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openProfileModal(profile);
                    }}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #FACC15 0%, #D97706 100%)',
                      color: '#09090B',
                      border: 'none',
                      borderRadius: '11px',
                      padding: '10px',
                      fontSize: '12px',
                      fontWeight: 900,
                      letterSpacing: '0.2px',
                      cursor: 'pointer'
                    }}
                  >
                    Select Profile & Request Meetup →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <section
          style={{
            background: '#0E0E14',
            border: '1px solid rgba(16, 185, 129, 0.28)',
            borderRadius: '18px',
            padding: '14px',
            pointerEvents: 'none',
            userSelect: 'none'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '10px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#10B981',
                  boxShadow: '0 0 10px #10B981'
                }}
              />
              <span style={{ fontSize: '13px', fontWeight: 800, color: '#FFFFFF' }}>
                Live Member Settlements
              </span>
            </div>
            <span style={{ fontSize: '10px', color: '#34D399', fontWeight: 700 }}>Verified Male Payouts</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {payoutFeed.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#09090D',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '12px',
                  padding: '9px 11px'
                }}
              >
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#F8FAFC' }}>{item.name}</div>
                  <div style={{ fontSize: '10px', color: '#94A3B8' }}>
                    {item.city}, {item.state} • {item.timeLabel}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '13px', fontWeight: 900, color: '#FDE047' }}>
                    ₹{item.amount.toLocaleString('en-IN')}
                  </div>
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: 800,
                      color: '#34D399',
                      background: 'rgba(16,185,129,0.14)',
                      padding: '1px 7px',
                      borderRadius: '999px',
                      marginTop: '2px'
                    }}
                  >
                    Payment Received ✓
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {activeProfile && (
        <div
          onClick={() => setActiveProfile(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'rgba(0, 0, 0, 0.84)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '420px',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#101016',
              border: '1.5px solid rgba(250, 204, 21, 0.5)',
              borderRadius: '22px',
              padding: '20px',
              boxShadow: '0 25px 60px rgba(0,0,0,0.9)'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '12px'
              }}
            >
              <span
                style={{
                  background: 'rgba(250,204,21,0.14)',
                  border: '1px solid rgba(250,204,21,0.4)',
                  color: '#FDE047',
                  fontSize: '11px',
                  fontWeight: 800,
                  padding: '3px 10px',
                  borderRadius: '999px'
                }}
              >
                Token ID: {tokenCode}
              </span>
              <button
                onClick={() => setActiveProfile(null)}
                style={{
                  background: '#1C1C24',
                  border: 'none',
                  color: '#CBD5E1',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            </div>

            <PrivacyShieldPortrait profile={activeProfile} height={155} />

            <div style={{ textAlign: 'center', marginTop: '14px', marginBottom: '14px' }}>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#FFFFFF' }}>
                {activeProfile.name}, {activeProfile.age} • {activeProfile.city}, {activeProfile.state}
              </div>
              <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>
                {activeProfile.tier} • {activeProfile.status} • {activeProfile.sessionWindow}
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(180deg, rgba(250,204,21,0.12) 0%, rgba(16,16,22,0.95) 100%)',
                border: '1px solid rgba(250,204,21,0.4)',
                borderRadius: '16px',
                padding: '15px',
                textAlign: 'center',
                marginBottom: '14px'
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  background: 'rgba(245,158,11,0.2)',
                  color: '#FBBF24',
                  fontSize: '10px',
                  fontWeight: 800,
                  padding: '3px 10px',
                  borderRadius: '999px',
                  marginBottom: '6px'
                }}
              >
                ⏳ TOKEN GENERATED
              </div>
              <div style={{ fontSize: '17px', fontWeight: 900, color: '#FFFFFF', marginBottom: '4px' }}>
                {config.processingTitle}
              </div>
              <div style={{ fontSize: '12px', color: '#CBD5E1', lineHeight: 1.45, marginBottom: '12px' }}>
                {config.processingSubtitle}
              </div>

              <div
                style={{
                  background: '#09090D',
                  border: '1px dashed rgba(250,204,21,0.55)',
                  borderRadius: '12px',
                  padding: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span style={{ fontSize: '12px', color: '#94A3B8', fontWeight: 600 }}>
                  Registration Fee
                </span>
                <span style={{ fontSize: '20px', fontWeight: 900, color: '#FDE047' }}>
                  ₹{Number(config.registrationFee).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {config.showPaymentDetails && (
              <div
                style={{
                  background: '#09090D',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '14px',
                  padding: '12px',
                  marginBottom: '14px',
                  fontSize: '12px'
                }}
              >
                <div style={{ fontWeight: 800, color: '#FACC15', marginBottom: '6px' }}>
                  Direct Payment Details
                </div>
                <div style={{ color: '#E2E8F0', marginBottom: '3px' }}>
                  <strong>UPI ID:</strong> {config.upiId}
                </div>
                <div style={{ color: '#E2E8F0', marginBottom: '3px' }}>
                  <strong>Bank:</strong> {config.bankName}
                </div>
                <div style={{ color: '#E2E8F0', marginBottom: '3px' }}>
                  <strong>A/C No:</strong> {config.accountNumber}
                </div>
                <div style={{ color: '#E2E8F0', marginBottom: '6px' }}>
                  <strong>IFSC:</strong> {config.ifscCode}
                </div>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>{config.paymentNote}</div>
              </div>
            )}

            <a
              href={config.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                width: '100%',
                boxSizing: 'border-box',
                background: 'linear-gradient(135deg, #229ED9 0%, #0088CC 100%)',
                color: '#FFFFFF',
                textDecoration: 'none',
                padding: '14px',
                borderRadius: '13px',
                fontSize: '14px',
                fontWeight: 900,
                boxShadow: '0 10px 25px rgba(0, 136, 204, 0.35)'
              }}
            >
              <span>✈</span> {config.telegramButtonText}
            </a>
          </div>
        </div>
      )}

      {/* Meeting Status Breakdown Popup (Available, Completed, Scheduled, Cancelled) */}
      {showMeetingPopup && (
        <div
          onClick={() => setShowMeetingPopup(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'rgba(0,0,0,0.82)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '400px',
              background: '#101016',
              border: '1px solid rgba(250,204,21,0.4)',
              borderRadius: '20px',
              padding: '20px'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '14px'
              }}
            >
              <div>
                <div style={{ fontSize: '16px', fontWeight: 900, color: '#FFFFFF' }}>
                  Live Meeting Status Report
                </div>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>
                  {activeScopeTitle} • Real-time Desk Log
                </div>
              </div>
              <button
                onClick={() => setShowMeetingPopup(false)}
                style={{
                  background: '#1C1C24',
                  border: 'none',
                  color: '#CBD5E1',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
              {[
                {
                  label: 'Available Meetings',
                  desc: 'Ready for immediate token booking',
                  count: meetingStats.available,
                  color: '#34D399',
                  bg: 'rgba(16,185,129,0.12)'
                },
                {
                  label: 'Completed Meetings',
                  desc: 'Successfully finished sessions today',
                  count: meetingStats.completed,
                  color: '#C4B5FD',
                  bg: 'rgba(139,92,246,0.14)'
                },
                {
                  label: 'Scheduled Meetings',
                  desc: 'Confirmed slots locked for today',
                  count: meetingStats.scheduled,
                  color: '#60A5FA',
                  bg: 'rgba(59,130,246,0.12)'
                },
                {
                  label: 'Cancelled Meetings',
                  desc: 'Released due to incomplete verification',
                  count: meetingStats.cancelled,
                  color: '#F87171',
                  bg: 'rgba(239,68,68,0.12)'
                }
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: row.bg,
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '12px',
                    padding: '11px 13px'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: '#FFFFFF' }}>{row.label}</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8' }}>{row.desc}</div>
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: 900, color: row.color }}>{row.count}</div>
                </div>
              ))}
            </div>

            <a
              href={config.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #FACC15, #D97706)',
                color: '#09090B',
                textDecoration: 'none',
                padding: '12px',
                borderRadius: '12px',
                fontSize: '13px',
                fontWeight: 900
              }}
            >
              Confirm Slot via Telegram Support →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
