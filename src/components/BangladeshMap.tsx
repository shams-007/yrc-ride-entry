import React, { useState, useEffect, useRef, useMemo } from "react";
import { Search, MapPin, X, RotateCcw } from "lucide-react";

export type Branch = {
  id: string;
  name: string;
  coord?: string;
  cx: number;
  cy: number;
  isMain?: boolean;
  fbLink?: string; // This allows each coordinate to have its own link
};

// All branches meticulously calibrated to the 0 0 400 500 viewBox
const ALL_BRANCHES: Branch[] = [
  // 8 Main Hubs (Large Red Pins)
  { id: "dhaka", name: "🏍 DHAKA CENTRAL", coord: "Aminul Islam", cx: 210, cy: 260, isMain: true, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "chittagong", name: "🏍 CHITTAGONG HUB", coord: "Mohammad Sajid", cx: 320, cy: 390, isMain: true, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "sylhet", name: "🏍 SYLHET REGIONAL", coord: "Farhana Akter", cx: 340, cy: 150, isMain: true, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "khulna", name: "🏍 KHULNA WING", coord: "Khulna Lead", cx: 140, cy: 350, isMain: true, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "rajshahi", name: "🏍 RAJSHAHI WING", coord: "Rajshahi Lead", cx: 60, cy: 210, isMain: true, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "barishal", name: "🏍 BARISHAL WING", coord: "Barishal Lead", cx: 200, cy: 380, isMain: true, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "rangpur", name: "🏍 RANGPUR WING", coord: "Rangpur Lead", cx: 140, cy: 95, isMain: true, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "mymensingh", name: "🏍 MYMENSINGH", coord: "Mymensingh Lead", cx: 220, cy: 140, isMain: true, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "comilla", name: "🏍 COMILLA HUB", coord: "Comilla Lead", cx: 265, cy: 260, isMain: true, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  
  // Sub-Branches (Glowing Cyan Nodes)
  { id: "narayanganj", name: "YRC Narayanganj", cx: 220, cy: 270, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "brahmanbaria", name: "YRC Brahmanbaria", cx: 270, cy: 240, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "naogaon", name: "YRC Naogaon", cx: 110, cy: 170, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "bhairab", name: "YRC Bhairab", cx: 250, cy: 210, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "charfesson", name: "YRC Charfesson", cx: 225, cy: 410, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "nazipur", name: "YRC Nazipur", cx: 100, cy: 150, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "kishoreganj", name: "YRC Kishoreganj", cx: 250, cy: 180, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "chirirbondor", name: "YRC Chirirbondor", cx: 125, cy: 85, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "dhunat", name: "YRC Dhunat", cx: 170, cy: 165, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "sadardakshin", name: "YRC Sadar Dakshin", cx: 275, cy: 305, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "chhagalnaiya", name: "YRC Chhagalnaiya", cx: 300, cy: 330, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "chandpur", name: "YRC Chandpur", cx: 250, cy: 320, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "muradpur", name: "YRC Muradpur", cx: 315, cy: 395, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "mirpur", name: "Mirpur Branch", cx: 205, cy: 255, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "rangamati", name: "YRC Rangamati", cx: 365, cy: 360, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" }, 
  { id: "coxsbazar", name: "YRC Cox's Bazar", cx: 357, cy: 460, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" }, 
  { id: "chakaria", name: "YRC Chakaria", cx: 330, cy: 440, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" }, 
  { id: "paltan", name: "Paltan Branch", cx: 212, cy: 262, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "madaripur", name: "YRC Madaripur", cx: 190, cy: 310, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "khilgaon", name: "Khilgaon Branch", cx: 215, cy: 258, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "jashore", name: "YRC Jashore", cx: 110, cy: 300, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "fulgazi", name: "YRC Fulgazi", cx: 305, cy: 320, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "singair", name: "YRC Singair", cx: 190, cy: 250, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "eidgaon", name: "YRC Eidgaon", cx: 335, cy: 455, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" }, 
  { id: "laksham", name: "YRC Laksham", cx: 285, cy: 322, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "shariatpur", name: "YRC Shariatpur", cx: 210, cy: 315, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "patiya", name: "YRC Patiya", cx: 320, cy: 400, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "domar", name: "YRC Domar", cx: 135, cy: 65, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "natore", name: "YRC Natore", cx: 110, cy: 200, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "anowara", name: "YRC Anowara", cx: 355, cy: 410, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "debiganj", name: "YRC Debiganj", cx: 130, cy: 50, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "saidpur", name: "YRC Saidpur", cx: 120, cy: 75, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "kushtia", name: "YRC Kushtia", cx: 100, cy: 250, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "fatikchari", name: "YRC Fatikchari", cx: 332, cy: 375, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "sakhipur", name: "YRC Sakhipur", cx: 215, cy: 200, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "bogura", name: "YRC Bogura", cx: 160, cy: 160, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "boalkhali", name: "YRC Boalkhali", cx: 335, cy: 385, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "barguna", name: "YRC Barguna", cx: 170, cy: 410, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "satkhira", name: "YRC Satkhira", cx: 100, cy: 360, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "dinajpur", name: "YRC Dinajpur", cx: 100, cy: 80, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "badda", name: "Badda Branch", cx: 215, cy: 250, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "faridpur", name: "YRC Faridpur", cx: 170, cy: 280, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "keraniganj", name: "Keraniganj Branch", cx: 205, cy: 265, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "gafargaon", name: "YRC Gafargaon", cx: 230, cy: 165, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "pirganj", name: "YRC Pirganj", cx: 145, cy: 125, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "manikganj", name: "YRC Manikganj", cx: 180, cy: 250, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "jatrabari", name: "Jatrabari Branch", cx: 215, cy: 265, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "kalkini", name: "Kalkini Branch", cx: 195, cy: 320, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "gaibandha", name: "YRC Gaibandha", cx: 160, cy: 120, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "jhalokati", name: "YRC Jhalokati", cx: 180, cy: 380, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "pekua", name: "YRC Pekua", cx: 325, cy: 450, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" }, 
  { id: "sherpurbogura", name: "YRC Sherpur Bogura", cx: 165, cy: 170, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "birganj", name: "YRC Birganj", cx: 110, cy: 75, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "tangail", name: "YRC Tangail", cx: 180, cy: 200, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "shathibari", name: "YRC Shathibari", cx: 150, cy: 110, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "nilphamari", name: "YRC Nilphamari", cx: 130, cy: 70, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "pabna", name: "YRC Pabna", cx: 140, cy: 230, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "hathazari", name: "YRC Hathazari", cx: 322, cy: 375, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "gournadi", name: "YRC Gournadi", cx: 195, cy: 360, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "tejgaon", name: "Tejgaon Branch", cx: 210, cy: 255, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "gopalganj", name: "YRC Gopalganj", cx: 165, cy: 320, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "uttara", name: "Uttara Branch", cx: 210, cy: 245, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "dohar", name: "YRC Dohar", cx: 190, cy: 280, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "sadarpur", name: "YRC Sadarpur", cx: 185, cy: 295, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "nawabganj", name: "YRC Nawabganj", cx: 200, cy: 275, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "panchagarh", name: "YRC Panchagarh", cx: 130, cy: 30, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "purandhaka", name: "YRC Puran Dhaka", cx: 212, cy: 265, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "jhenaidah", name: "YRC Jhenaidah", cx: 110, cy: 275, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "habiganj", name: "YRC Habiganj", cx: 300, cy: 190, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "pirojpur", name: "YRC Pirojpur", cx: 170, cy: 360, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "bhaluka", name: "YRC Bhaluka", cx: 210, cy: 180, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "katiadi", name: "YRC Katiadi", cx: 240, cy: 185, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "ashulia", name: "YRC Ashulia", cx: 205, cy: 235, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "ghatail", name: "YRC Ghatail", cx: 195, cy: 190, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "daulatpur", name: "Khulna - Daulatpur", cx: 145, cy: 345, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "meherpur", name: "YRC Meherpur", cx: 60, cy: 250, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "muradnagar", name: "YRC Muradnagar", cx: 265, cy: 260, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "savar", name: "Savar Branch", cx: 200, cy: 245, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "baniyachong", name: "Baniyachong Wing", cx: 290, cy: 180, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "joypurhat", name: "YRC Joypurhat", cx: 125, cy: 160, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "boda", name: "YRC Boda", cx: 125, cy: 40, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "kurigram", name: "YRC Kurigram", cx: 180, cy: 95, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "phulpur", name: "YRC Phulpur", cx: 220, cy: 155, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "sapahar", name: "YRC Sapahar", cx: 100, cy: 160, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "babuganj", name: "YRC Babuganj", cx: 205, cy: 370, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "dhanbari", name: "YRC Dhanbari", cx: 185, cy: 180, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
  { id: "manirampur", name: "YRC Manirampur", cx: 125, cy: 315, fbLink: "https://www.facebook.com/groups/YamahaRidersClubBD" },
];

const BIKE_PATH =
  "M 310,390 Q 265,260 210,260 Q 250,150 340,150 Q 280,175 220,140 Q 160,160 60,210 Q 100,320 140,350 Q 200,420 310,390";

const DEFAULT_MAP_PATHS: string[] = [
  "m25.212 83.944s-2.3768 1.6376-4.7535 1.6376c-2.3768 0-1.9806 2.4563-3.9613 1.6376-1.9806-0.8188-5.5458-3.6845-4.3574-5.7315 1.1884-2.0469 3.5651-3.2751 1.5845-7.369s2.7729 0 1.5845-4.5033-0.39614-2.0469 1.1884-5.7314 0-2.047 0.79225-6.5503c0.79225-4.5032 4.7535-9.8253 7.1303-9.8253s7.1303-0.40938 7.9225-2.8657c0.79225-2.4563-0.39615-6.5502 3.5651-9.8253 3.9613-3.2751 6.7342-1.2282 8.3186-2.8657 1.5845-1.6376 0.39615-3.2751-1.1884-5.322-1.5845-2.0469 0-3.6845-3.5651-4.0939-3.5651-0.40938-4.3574-4.0939-5.9419-0.81876s-2.3768 6.9596-3.5651 2.0469c-1.1884-4.9127-1.1884-4.9127 1.1884-8.5971 2.3768-3.6845 1.9806-9.0066 4.7535-8.5972 2.7729 0.40942 2.3768-1.6376 2.7729 2.047 0.39615 3.6845-0.39615 5.7314 3.169 6.9596 3.5651 1.2281 3.9613 2.4563 5.9419 4.5032s3.9613-1.6376 5.5458 0.81876c1.5845 2.4563 0.79225 4.0939 3.169 4.5033 2.3768 0.40938 2.3768 2.0469 4.3574 4.9127 1.9806 2.8657 3.169 0 5.1496 2.8657s0.39611 3.6845 4.7535 4.9127 7.1303-1.2282 9.1109 0.8188 0.39615 2.8657 5.5458 2.4563c5.1496-0.40934 8.3187-1.6376 3.5651-4.0939-4.7535-2.4564-4.3574-7.7784-7.5264-6.5502-3.169 1.2281-6.7342-3.2751-4.7535-4.9127 1.9806-1.6376 0.79226-3.2751 3.5651-2.8657 2.7729 0.40938 1.1884 2.4563 6.338 3.6845s2.7729-2.0469 5.1496 2.8657c2.3768 4.9127 5.5458 4.9127 3.9613 7.369-1.5845 2.4564-1.5845 0 0.39615 5.3221 1.9806 5.322-1.5845 6.9596 3.9613 9.4159s2.3768 2.4563 6.338 4.5033c3.9613 2.0469 9.9032 0.40938 14.261 3.6845 4.3574 3.2751 5.5458 1.2282 7.9225 3.2751 2.3768 2.0469 2.3768-4.5032 4.3574-4.9127 1.9806-0.40938 4.7535-2.4564 2.3768-4.5033-2.3768-2.0469-5.1496-2.8657-3.169-5.7315 1.9806-2.8657 3.9613-1.2281 4.3574-2.8657 0.39611-1.6376-1.5845-2.8657-0.39615-3.6845 1.1884-0.81876 3.5651-2.8657 3.9613-0.81876 0.39611 2.047-2.3768 4.9127 0.39611 5.7314 2.7729 0.8188 5.1496 1.2282 2.7729 0.8188-2.3768-0.40938 5.5458 4.0939 5.9419 5.7315 0.39611 1.6376-1.1884 5.7315 0.39611 6.9596 1.5845 1.2282 0.79226 0.81876 2.7729 2.4563 1.9806 1.6376-0.39614 4.9127 1.5845 4.9127s3.5651-1.2282 2.7729 0.40938c-0.79225 1.6376-3.5651 4.5033-3.5651 4.5033s-1.5845 2.4563-0.79225 6.5502 1.9806 9.8253 1.9806 13.1c0 3.2751 1.1884 17.194 0.79225 20.469-0.3961 3.2751-3.5651 11.872-1.9806 13.51 1.5845 1.6376 1.5845 4.5033 4.7535 2.4563 3.169-2.0469 3.9613-1.6376 7.1303-0.40938s3.169 3.6845 9.1109 3.6845 6.7341 2.4563 11.488 3.6845c4.7535 1.2282 9.507 2.8657 15.449 3.2751 5.9419 0.40937 3.9613-2.0469 8.7148-2.0469s7.9225-3.6845 11.488-1.2282c3.5651 2.4564 1.9806 2.4564 6.7341 1.2282s7.1303-0.40942 9.507 0.40937c2.3768 0.81881 4.3574 1.2282 13.072-2.4563 8.7148-3.6845 11.092 0 13.864-1.2281 2.7729-1.2282 9.9032 0.81876 13.468 0.81876 3.5651 0 5.9419-1.2282 8.7148 0.81879 2.7729 2.0469 7.1303 0 10.299-0.81879 3.169-0.81876-0.79225 1.2282 6.338 1.6376 7.1303 0.40938 11.884-6.5502 13.864-5.322 1.9806 1.2282 13.468 1.2282 17.43 0.81875 3.9612-0.40938 5.9419-0.40938 7.5264 1.2282s1.5845-3.2751 7.1303 2.0469c5.5458 5.3221 2.7729 5.7314 8.7148 7.7784 5.9419 2.0469 7.5263-0.40941 10.695 5.322 3.1691 5.7314 4.7535 3.2751 4.3573 7.7784-0.39623 4.5033-1.5844 6.1408-7.9224 5.322-6.3381-0.81875-8.3187-6.9596-10.299-4.9127-1.9806 2.0469-3.9613 0.8188-1.5845 4.5033s5.5458 3.6845 4.3574 8.5971c-1.1883 4.9127-4.3574 6.5503-4.3574 10.235 0 3.6845 3.9613 7.369 1.9806 11.872-1.9806 4.5033-2.3768 1.6376-5.5457 1.6376-3.169 0-4.3574 0.81875-3.169 4.0939 1.1884 3.2751 2.7729 3.2751-0.79225 6.1408-3.5651 2.8657-14.261 0-13.072 2.8657 1.1884 2.8657 5.5458 6.1408 1.9806 6.1408-3.5651 0-7.1303-1.2282-5.5458 2.0469s2.3768 10.644-1.5845 12.282c-3.9613 1.6376-1.1884 0.40937-5.9419-2.8657s-6.7342-4.9127-6.7342-2.4564c0 2.4564 3.5651 8.5972 0.79225 9.0066-2.7729 0.40938-7.9225-4.9127-7.9225-4.9127s1.9806 1.6376-1.5845 6.5502-18.618 5.3221-19.41 4.5033c-0.79225-0.8188 3.169 2.4564-0.79225 5.7314-3.9613 3.2751-4.7535 0.81876-7.1303 3.2751s-4.3574 5.322-5.1496 9.0066c-0.79225 3.6845-2.3768 11.463-2.3768 11.463s-9.507-1.6376-5.9419 2.4563 11.092 2.4564 5.9419 4.0939c-5.1496 1.6375-9.1109 1.2282-4.7535 6.1408 4.3574 4.9127 7.5264 2.4563 7.5264 8.1878 0 5.7314 4.3574 19.241 4.7535 23.335 0.3961 4.0939-1.1884 9.4159 0.3961 10.644s7.9225 3.2751 7.9225 3.2751-1.5845-1.2282-0.79226-9.416c0.79226-8.1878-0.39611-10.644 1.5845-10.235 1.9806 0.40938 2.3768 2.8657 3.169 6.1408 0.79226 3.2751 1.5845 2.0469 2.7729 7.369 1.1884 5.322 1.1884 7.369 3.9613 10.235 2.7729 2.8657 0 6.9596 5.9419 4.5033s6.7342-1.6376 10.695-6.1408c3.9613-4.5033 6.338-4.9127 5.1496-9.4159-1.1884-4.5033-1.9806-12.691-3.9613-15.147-1.9806-2.4564 1.1884-0.8188 1.1884-4.5033s-1.5845-7.369 0.79226-6.9596c2.3768 0.40938 2.3768 5.3221 4.7535 2.047 2.3768-3.2751 2.3768 2.8657 5.5458-4.0939s1.5845-11.053 1.5845-15.966c0-4.9127 1.1884-9.8253 3.9613-6.9596s-1.5845 6.9596 2.7729 6.9596 11.488-9.0066 11.488-9.0066 2.7729 5.7314 3.9612 6.9596c1.1884 1.2282-1.9806-4.9126 1.5845-5.322 3.5652-0.40938 3.5652 3.6845 3.5652 7.369s1.1884 5.322 1.9806 9.8253c0.79225 4.5033 0.79225 0.81879 1.9807 6.5502 1.1884 5.7315 4.7535 6.1408 4.3574 9.0066-0.39623 2.8657 1.9806 3.2751 1.1883 6.1408-0.79221 2.8657-3.9612 2.0469-3.9612 6.9596s5.5458 5.7315 4.7536 10.235c-0.79237 4.5033-1.9806 11.053-0.79237 12.691 1.1884 1.6376 7.9226 0 8.7148 7.369 0.79233 7.369 3.169 9.8253 3.9613 13.1 0.79218 3.2751 0.79218 2.8657 0.79218 9.0066 0 6.1408 1.1884 6.9596 2.3768 10.644 1.1884 3.6845 1.1884 4.5032 1.1884 7.7783s1.5845 3.6845 1.9806 6.5502c0.39623 2.8657 0.79225 1.6376 1.5845 7.369 0.79225 5.7315 2.3768 5.322 0.79225 9.416-1.5845 4.0939-3.5652 0.40938-2.7729 4.0939 0.79221 3.6845-0.79229 3.6845 0.79221 8.1878s3.169 6.9596 3.169 10.644c0 3.6845-1.1884 11.872-1.1884 14.329 0 2.4563 2.7729 26.201 4.3574 32.751 1.5845 6.5502 3.169 6.9596 3.169 8.5971 0 1.6376 3.169 3.2751-2.7729 4.0939s-4.3574-7.369-5.9419-9.0065c-1.5845-1.6376-9.5071 3.2751-11.884-1.2283-2.3768-4.5032 0.79221-9.4159-3.9613-9.4159s1.1884 2.8657-4.7535 3.6845c-5.9419 0.81875-7.5264-4.9127-7.1303 2.047 0.39623 6.9596-2.7729 1.2281-3.169 6.9596-0.39622 5.7314 5.1496 4.9126 1.9806 9.0066-3.169 4.0938-5.9419 2.0469-7.9225-3.6846-1.9806-5.7314-5.1497-13.919-1.5845-13.919 3.5651 0 6.7342 10.235 7.1302 3.2751 0.39622-6.9596 0.79229-6.9596-2.7729-11.053-3.5652-4.0939-2.3767-3.6845-3.169-6.9596-0.79225-3.2751-1.1884 0.40938-1.1884-6.1408s-6.7341-2.8657-1.5845-6.5502 11.884 5.322 9.1109-4.5033c-2.7729-9.8253-3.5652-12.691-4.3574-8.5972-0.79224 4.0939 2.7729 13.1-1.9806 6.9596-4.7535-6.1408-9.507-6.5502-5.5458-9.8253 3.9613-3.2751 4.7535 0.81876 7.1303-2.8658 2.3767-3.6844 1.9806-5.7314-0.39622-11.463-2.3768-5.7315 1.5845-0.40942 0.39622-8.1878-1.1884-7.7783-1.5846-4.9126-1.5846-9.0065s3.169-10.235-0.79225-9.0066c-3.9613 1.2281-17.826 6.5502-18.618 8.1878-0.79224 1.6376-3.9612 2.8658-4.7535 7.7784-0.79225 4.9127 0 6.1408-1.5845 6.1408s-3.9613-2.4563-3.9613-9.0066c0-6.5502-5.5458-14.738-7.5264-19.651-1.9806-4.9127-15.053-18.013-15.449-20.469-0.39611-2.4564 0-12.282-0.39611-15.557-0.39615-3.2751-1.9806 3.6845-3.5651 6.9596s-3.169 0-6.7342 3.2751c-3.5651 3.2751-2.7729 6.5502-5.5458 8.5972-2.7729 2.0469-7.5264-2.4564-7.5264 0.40938 0 2.8657 4.3574 5.322 4.3574 9.0066 0 3.6845 1.9806 5.7314-2.3768 6.9596s-6.338-0.40937-9.1109-1.2282c-2.7729-0.81876-3.169-7.369-4.7535-4.9127-1.5845 2.4564 1.5845 8.1878-5.5458 3.6845-7.1303-4.5032-11.488 9.4159-11.488 13.919 0 4.5032-0.79225 13.51-1.1884 19.241-0.39611 5.7314 1.5845 11.053-1.9806 15.147-3.5651 4.0939-7.9225 2.047-8.7148 2.8657-0.79225 0.81876-1.5845-6.5502-1.5845-6.5502s-4.7535 2.4564-3.9613 4.5033c0.79226 2.0469-5.5458-10.235-8.3186-6.9596-2.7729 3.2751-5.1496 9.0065-7.5264 6.9596-2.3768-2.047-3.169 4.5032-4.7535 6.9596-1.5845 2.4563-3.169 10.644-6.7342 12.691-3.5651 2.047-16.637 5.3221-16.241 3.2751 0.39613-2.0469 6.338-9.0065 1.9806-6.5502-4.3574 2.4564-5.5458-2.4563-5.5458-5.7315 0-3.2751 1.1884-4.5032-1.9806-4.0939-3.169 0.40939 1.5845 8.5972-3.5651 1.6376s-8.3187-11.053-8.3187-3.6845c0 7.369 2.7729 8.5972-1.9806 12.691s-7.5264 4.9127-9.1109 1.2281c-1.5845-3.6845-0.39611-3.6845-4.3574-3.6845s-5.1496 1.2282-2.7729 4.5033c2.3768 3.2751 6.338 5.7314 2.3768 6.1408-3.9612 0.40942-3.9612 1.2282-8.3186-2.0469s-11.092 2.8657-13.864 4.5032c-2.7729 1.6376-3.169 1.2282-4.7535-1.6376-1.5845-2.8657-4.3574-3.6844-5.1496-9.0065-0.79226-5.3221-2.7729-8.5972-0.79226-11.053 1.9806-2.4564-2.3768-11.463-3.169-7.7784-0.79225 3.6845-3.5651 2.8658-5.5458 6.1408-1.9806 3.2751-1.9806 2.047-1.9806 6.9596 0 4.9127 2.3768 0.81883 1.1884 7.7784s-0.39615 13.919-3.9613 10.235c-3.5652-3.6845-5.9419-18.013-7.9225-21.288-1.9806-3.2751-0.39611-4.0939 0-9.8254 0.3961-5.7314-2.7729-14.738 0-15.557 2.7729-0.81879-1.9806-10.644-4.7535-13.919-2.7729-3.2751-5.1496-0.8188-3.169-7.369s3.5651-3.2751 1.5845-9.0066c-1.9806-5.7314-5.9419-2.8657-3.9613-8.1878 1.9806-5.322-1.5845-4.0939-0.79226-9.0065 0.79226-4.9127-5.1496-4.9127-1.9806-8.5972s9.9032-3.6845 5.9419-6.9596c-3.9613-3.2752-6.7341-10.235-6.7341-10.235s-0.79226 4.0939-1.9806-0.40938c-1.1884-4.5033 0 0 0.79226-6.5502 0.79225-6.5502-2.7729 1.2281 4.3574-8.5972s7.1303-10.235 0.79225-10.644c-6.338-0.40938-4.3574 6.9596-9.9032 3.2751s-10.695-7.7784-7.9225-8.5971c2.7729-0.81876 2.7729 0.40938 2.7729-2.4564 0-2.8657 0.79226-3.2751 1.1884-6.1408 0.39615-2.8657 1.9806-2.8657 2.3768-5.3221 0.39611-2.4563-5.9419-4.0939-8.3187-5.7314-2.3768-1.6376-1.9806-0.8188-6.7341-4.5033s-5.1496-2.8657-4.7535-8.5972c0.39611-5.7314-2.7729-5.7314 0.79225-8.1878 3.5651-2.4563 3.169-2.0469 6.7342-3.6845 3.5651-1.6376 7.9225-4.0939 7.9225-6.5502 0-2.4564-2.7729-2.8657-2.3768-6.1408 0.39615-3.2751-1.9806-8.5972-2.7729-8.5972-0.79225 0 3.5651 2.0469 3.5651-3.2751s0-6.1408-4.7535-7.369c-4.7535-1.2281-8.3187-1.2281-11.092-1.2281-2.7729 0-4.3574 0-9.9032-5.7315-5.5458-5.7314-5.5458-2.8657-13.072-4.0939-7.5264-1.2281-8.3187-3.2751-9.9032-9.0065s-8.7148-10.235-12.28-11.872c-3.5651-1.6376-3.5651-7.369-1.9806-7.369s4.3574-1.6376 5.5458-4.9127 4.3574-4.0939 4.3574-4.0939 3.169-2.4564 3.5651-6.1408c0.39615-3.6845 1.1884-12.691 3.5651-12.282 2.3768 0.40937 0.39615 7.369 3.9613 7.7784 3.5651 0.40938 11.488 3.2751 9.1109 0-2.3768-3.2751-5.1496-2.4563-0.79225-4.9127s11.092-12.282 8.7148-18.013c-2.3768-5.7314-1.1884-9.8253-1.1884-9.8253s2.7729-1.2282 7.1303 2.0469c4.3574 3.2752 1.5845 1.2282 7.5264 0.81881 5.9419-0.40938 8.3187 2.4563 13.072 0.81875 4.7535-1.6376 1.1884-5.322 5.5458-2.8657s5.1496 6.1408 6.7342 0c1.5845-6.1408 6.7342-6.1408 4.3574-7.7784-2.3768-1.6375-3.5651 2.4563-7.9225-1.2282s-5.9419-15.147-7.5264-17.194c-1.5845-2.0469-2.3768 1.2282-5.5458 1.2282s1.5845 1.6376-4.7535 1.6376-6.338-2.0469-9.507-2.8657c-3.169-0.81879-4.7535-0.81879-5.1496-2.4563-0.39611-1.6376-4.3574-2.8657-5.1496-6.1408-0.79225-3.2751-3.9613-5.322-4.7535-7.7784-0.79225-2.4564-0.39615-1.6376-3.5651-3.2751-3.169-1.6376-8.3187-8.5972-7.1303-7.7784z",
];

function formatBranchName(name: string): string {
  return name.replace(/^🏍\s*/, "").trim();
}

export function BranchSearchBar({
  selectedBranchId,
  onSelectBranch,
  className = "",
}: {
  selectedBranchId: string | null;
  onSelectBranch: (branchId: string | null) => void;
  className?: string;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedBranch = useMemo(
    () => ALL_BRANCHES.find((b) => b.id === selectedBranchId) ?? null,
    [selectedBranchId],
  );

  useEffect(() => {
    if (selectedBranch) {
      setQuery(formatBranchName(selectedBranch.name));
    } else if (selectedBranchId === null) {
      setQuery((prev) => (prev && !open ? "" : prev));
    }
  }, [selectedBranch, selectedBranchId, open]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredBranches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sorted = [...ALL_BRANCHES].sort((a, b) => {
      if (Boolean(a.isMain) !== Boolean(b.isMain)) return a.isMain ? -1 : 1;
      return formatBranchName(a.name).localeCompare(formatBranchName(b.name));
    });
    if (!q) return sorted;
    return sorted.filter((b) => {
      const cleanName = formatBranchName(b.name).toLowerCase();
      const coord = (b.coord ?? "").toLowerCase();
      return cleanName.includes(q) || b.id.toLowerCase().includes(q) || coord.includes(q);
    });
  }, [query]);

  useEffect(() => {
    setHighlightedIdx(0);
  }, [query]);

  const selectBranch = (branch: Branch) => {
    setQuery(formatBranchName(branch.name));
    setOpen(false);
    onSelectBranch(branch.id);
  };

  const clearSelection = () => {
    setQuery("");
    setOpen(false);
    onSelectBranch(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter")) {
      setOpen(true);
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIdx((idx) => Math.min(idx + 1, Math.max(0, filteredBranches.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIdx((idx) => Math.max(0, idx - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredBranches[highlightedIdx] ?? filteredBranches[0];
      if (target) {
        selectBranch(target);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={`relative z-30 w-full max-w-md mx-auto ${className}`}>
      <div
        className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 transition-shadow focus-within:ring-2 focus-within:ring-[#0047cc]/40"
        style={{
          border: "1.5px solid rgba(0, 48, 135, 0.2)",
          boxShadow: "0 6px 20px rgba(0, 48, 135, 0.08)",
        }}
      >
        <Search className="h-4 w-4 shrink-0 text-[#003087]" />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            if (!e.target.value.trim() && selectedBranchId) {
              onSelectBranch(null);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search branch location (e.g. Dhaka, Sylhet)..."
          aria-label="Search YRC branch location"
          aria-expanded={open}
          role="combobox"
          aria-autocomplete="list"
          className="w-full bg-transparent font-sans text-sm text-[#0d0d0d] placeholder:text-gray-400 focus:outline-none"
        />
        {(query || selectedBranchId) && (
          <button
            type="button"
            onClick={clearSelection}
            aria-label="Clear branch search"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-[#e60012] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 mt-2 max-h-64 overflow-y-auto rounded-2xl bg-white py-1.5"
          style={{
            border: "1px solid rgba(0, 48, 135, 0.14)",
            boxShadow: "0 16px 36px rgba(0, 48, 135, 0.18)",
          }}
        >
          {filteredBranches.length === 0 ? (
            <div className="px-4 py-3 text-center font-sans text-xs text-gray-500">
              No matching branch found
            </div>
          ) : (
            filteredBranches.map((branch, idx) => {
              const isHighlighted = idx === highlightedIdx;
              const isSelected = branch.id === selectedBranchId;
              return (
                <button
                  key={branch.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIdx(idx)}
                  onClick={() => selectBranch(branch)}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left font-sans text-sm transition-colors cursor-pointer ${
                    isHighlighted || isSelected ? "bg-[#f0f4ff]" : "hover:bg-[#f8f9ff]"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <MapPin
                      className="h-4 w-4 shrink-0"
                      style={{ color: branch.isMain ? "#e60012" : "#0047cc" }}
                    />
                    <span className="truncate font-semibold text-[#003087]">
                      {formatBranchName(branch.name)}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      branch.isMain
                        ? "bg-[#e60012]/10 text-[#e60012]"
                        : "bg-[#0047cc]/10 text-[#0047cc]"
                    }`}
                  >
                    {branch.isMain ? "Main Hub" : "Branch"}
                  </span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

const ZOOM_SCALE = 2.5;

export function BangladeshMap({
  height = 500,
  label = "47+ BRANCHES NATIONWIDE",
  showSearch = true,
  selectedBranchId: controlledBranchId,
  onSelectBranch,
  mapContainerRef,
}: {
  height?: number | string;
  label?: string;
  showSearch?: boolean;
  selectedBranchId?: string | null;
  onSelectBranch?: (branchId: string | null) => void;
  mapContainerRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const [hover, setHover] = useState<string | null>(null);
  const [internalSelectedId, setInternalSelectedId] = useState<string | null>(null);
  const [mapPaths, setMapPaths] = useState<string[]>(DEFAULT_MAP_PATHS);
  const [stageSize, setStageSize] = useState<{ width: number; height: number } | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const internalMapRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const activeMapRef = mapContainerRef ?? internalMapRef;

  const selectedId =
    controlledBranchId !== undefined ? controlledBranchId : internalSelectedId;

  const setSelectedId = (id: string | null) => {
    if (onSelectBranch) {
      onSelectBranch(id);
    }
    if (controlledBranchId === undefined) {
      setInternalSelectedId(id);
    }
  };

  const selectedBranch = useMemo(
    () => ALL_BRANCHES.find((b) => b.id === selectedId) ?? null,
    [selectedId],
  );

  // Scroll smoothly to the map when a branch is selected
  useEffect(() => {
    if (selectedId && activeMapRef.current) {
      activeMapRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [selectedId, activeMapRef]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) {
        const width = Math.floor(Math.min(w, h * 0.8));
        const height = Math.floor(Math.min(h, w * 1.25));
        setStageSize((prev) =>
          prev && prev.width === width && prev.height === height ? prev : { width, height },
        );
      }
    };

    measure();
    const rafId = requestAnimationFrame(measure);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measure);
      ro.observe(el);
    }
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    fetch("/bangladesh.svg")
      .then((res) => (res.ok ? res.text() : ""))
      .then((text) => {
        if (!text) return;
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, "image/svg+xml");
        const paths = Array.from(doc.querySelectorAll("path"))
          .map((p) => p.getAttribute("d"))
          .filter(Boolean) as string[];
        if (paths.length > 0) {
          setMapPaths(paths);
        }
      })
      .catch(() => {});
  }, []);

  const handleMouseEnter = (id: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setHover(id);
  };

  const handleMouseLeave = () => {
    timerRef.current = setTimeout(() => {
      setHover(null);
    }, 250);
  };

  const handleSearchSelect = (branchId: string | null) => {
    setHover(null);
    setSelectedId(branchId);
  };

  const zoomTransform = useMemo(() => {
    if (!selectedBranch) {
      return "scale(1) translate(0%, 0%)";
    }
    const px = (selectedBranch.cx / 400) * 100;
    const py = (selectedBranch.cy / 500) * 100;
    const tx = 50 - px;
    const ty = 50 - py + 8 / ZOOM_SCALE;
    return `scale(${ZOOM_SCALE}) translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%)`;
  }, [selectedBranch]);

  const currentZoom = selectedBranch ? ZOOM_SCALE : 1;

  return (
    <div
      className="relative w-full flex flex-col items-center"
      style={{ backgroundColor: "transparent", height: height }}
    >
      <style>{`
        .yrc-animate-map {
          fill: #003087;
          fill-opacity: 1;
          stroke: #0047cc;
          stroke-width: 1.5px;
          stroke-dasharray: 1;
          stroke-dashoffset: 0;
          animation: yrcDrawMap 1.2s ease-in-out;
          filter: drop-shadow(0 0 12px rgba(0, 71, 204, 0.6));
        }
        @keyframes yrcDrawMap {
          0% { stroke-dashoffset: 1; fill-opacity: 0.45; }
          60% { stroke-dashoffset: 0; fill-opacity: 0.75; }
          100% { stroke-dashoffset: 0; fill-opacity: 1; }
        }
        @keyframes yrcDotEnter {
          from { opacity: 0.85; transform: scale(0.6); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes yrcDotPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.8; }
        }
        @keyframes yrcLocatorPing {
          0% { transform: scale(0.6); opacity: 0.9; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @keyframes yrcLocatorBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2.5px); }
        }
        .yrc-bd-dot {
          opacity: 1;
          transform-box: fill-box;
          transform-origin: center;
          animation:
            yrcDotEnter 400ms ease backwards var(--enter-delay, 0.2s),
            yrcDotPulse 2s ease-in-out infinite var(--pulse-delay, 0.7s);
        }
        .yrc-bd-trail {
          stroke-dasharray: 6 6;
          opacity: 1;
        }
        .yrc-bd-bike {
          opacity: 1;
        }
        .yrc-locator-ping {
          transform-box: fill-box;
          transform-origin: center;
          animation: yrcLocatorPing 1.6s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .yrc-locator-pin {
          transform-box: fill-box;
          transform-origin: bottom center;
          animation: yrcLocatorBounce 1.4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .yrc-animate-map {
            animation: none;
            stroke-dashoffset: 0;
            fill-opacity: 1;
          }
          .yrc-bd-dot,
          .yrc-bd-trail,
          .yrc-bd-bike,
          .yrc-locator-ping,
          .yrc-locator-pin {
            animation: none;
            opacity: 1;
          }
        }
      `}</style>

      {showSearch && (
        <div className="relative z-30 mb-4 w-full shrink-0">
          <BranchSearchBar
            selectedBranchId={selectedId}
            onSelectBranch={handleSearchSelect}
          />
        </div>
      )}

      <div
        ref={activeMapRef}
        className="relative flex flex-1 min-h-[260px] h-full w-full flex-col items-center overflow-hidden"
      >
        <div
          ref={viewportRef}
          className="relative w-full h-full flex-1 min-h-[260px] max-w-[800px] flex items-center justify-center overflow-hidden rounded-2xl"
        >
          {selectedBranch && (
            <button
              type="button"
              onClick={() => handleSearchSelect(null)}
              className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 font-sans text-xs font-semibold text-[#003087] shadow-md transition-transform hover:scale-105 cursor-pointer"
              style={{ border: "1px solid rgba(0, 48, 135, 0.18)" }}
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#e60012]" />
              Reset View
            </button>
          )}

          {/* 4:5 stage aligned pixel-for-pixel with SVG viewBox="0 0 400 500" */}
          <div
            className="relative"
            style={{
              width: stageSize ? `${stageSize.width}px` : "auto",
              height: stageSize ? `${stageSize.height}px` : "100%",
              maxWidth: "100%",
              aspectRatio: "4 / 5",
              transform: zoomTransform,
              transformOrigin: "50% 50%",
              transition: "transform 750ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <svg
              viewBox="0 0 400 500"
              className="block w-full h-full pointer-events-none"
              preserveAspectRatio="xMidYMid meet"
              style={{ overflow: "visible" }}
            >
              <defs>
                <path id="yrc-bike-motion-path" d={BIKE_PATH} />
              </defs>

              {mapPaths.map((d, idx) => (
                <path key={idx} d={d} className="yrc-animate-map" pathLength="1" />
              ))}

              <path
                className="yrc-bd-trail"
                d={BIKE_PATH}
                fill="none"
                stroke="#00e5ff"
                strokeOpacity={0.3}
                strokeWidth={2}
                strokeDasharray="6 6"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: "drop-shadow(0 0 3px rgba(0, 229, 255, 0.3))" }}
              />

              {ALL_BRANCHES.map((branch, i) => {
                const isSelected = branch.id === selectedId;
                return (
                  <g
                    key={branch.id}
                    className="yrc-bd-dot pointer-events-auto"
                    style={
                      {
                        ["--enter-delay" as string]: `${0.4 + (i % 8) * 0.08}s`,
                        ["--pulse-delay" as string]: `${0.9 + (i % 4) * 0.3}s`,
                        cursor: "pointer",
                      } as React.CSSProperties
                    }
                    onMouseEnter={() => handleMouseEnter(branch.id)}
                    onMouseLeave={handleMouseLeave}
                    onClick={() => handleSearchSelect(isSelected ? null : branch.id)}
                  >
                    <circle
                      cx={branch.cx}
                      cy={branch.cy}
                      r={branch.isMain ? 2.5 : 1.2}
                      fill={isSelected ? "#ffcc00" : branch.isMain ? "#e60012" : "#00e5ff"}
                      stroke="#ffffff"
                      strokeWidth={branch.isMain || isSelected ? 0.8 : 0.4}
                      style={{
                        filter: branch.isMain
                          ? "drop-shadow(0 0 4px rgba(230,0,18,0.9))"
                          : "drop-shadow(0 0 4px rgba(0,229,255,1))",
                      }}
                    />
                    <circle
                      cx={branch.cx}
                      cy={branch.cy}
                      r={branch.isMain ? 10 : 7}
                      fill="transparent"
                    />
                  </g>
                );
              })}

              <g className="yrc-bd-bike">
                <g transform="translate(-10,-10)">
                  <svg
                    x="0"
                    y="0"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="#ffffff"
                    stroke="#e60012"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      borderRadius: "50%",
                      filter: "drop-shadow(0 0 6px rgba(255,255,255,0.7))",
                    }}
                  >
                    <circle cx="5.5" cy="16.5" r="3.5" />
                    <circle cx="18.5" cy="16.5" r="3.5" />
                    <path d="M5.5 16.5h6l3-6h-4" />
                    <path d="M14.5 10.5l4 6" />
                  </svg>
                  <animateMotion dur="15s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#yrc-bike-motion-path" />
                  </animateMotion>
                </g>
              </g>

              {/* Animated Locator Pin Symbol on the selected branch */}
              {selectedBranch && (
                <g
                  transform={`translate(${selectedBranch.cx}, ${selectedBranch.cy})`}
                  style={{ pointerEvents: "none" }}
                >
                  <circle
                    cx={0}
                    cy={0}
                    r={7}
                    fill="rgba(230, 0, 18, 0.25)"
                    stroke="#e60012"
                    strokeWidth={1.1}
                    className="yrc-locator-ping"
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={2.8}
                    fill="#ffcc00"
                    stroke="#ffffff"
                    strokeWidth={0.9}
                  />
                  <g className="yrc-locator-pin">
                    <path
                      d="M 0 0 C -4.2 -5.8 -7.5 -9.6 -7.5 -13.8 A 7.5 7.5 0 1 1 7.5 -13.8 C 7.5 -9.6 4.2 -5.8 0 0 Z"
                      fill="#e60012"
                      stroke="#ffffff"
                      strokeWidth={1.3}
                      style={{
                        filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45))",
                      }}
                    />
                    <circle cx={0} cy={-13.8} r={2.8} fill="#ffffff" />
                  </g>
                </g>
              )}
            </svg>

            {ALL_BRANCHES.map((m) => {
              const active = hover ? hover === m.id : selectedId === m.id;
              const isSelected = selectedId === m.id;
              const verticalOffsetPx = isSelected ? -26 / currentZoom : -10 / currentZoom;
              return (
                <div
                  key={m.id}
                  aria-hidden={!active}
                  className="absolute"
                  style={{
                    left: `${(m.cx / 400) * 100}%`,
                    top: `${(m.cy / 500) * 100}%`,
                    transformOrigin: "bottom center",
                    transform: `translate(-50%, -100%) translateY(${active ? verticalOffsetPx : 5}px) scale(${1 / currentZoom})`,
                    opacity: active ? 1 : 0,
                    transition: "opacity 200ms ease, transform 200ms ease",
                    zIndex: active ? 100 : -1,
                    pointerEvents: active ? "auto" : "none",
                  }}
                  onMouseEnter={() => handleMouseEnter(m.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div
                    className="rounded-lg bg-white font-sans pointer-events-auto"
                    style={{
                      padding: "8px 12px",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                      color: "#003087",
                      whiteSpace: "nowrap",
                      fontSize: 12,
                      lineHeight: 1.35,
                      border: m.isMain || isSelected ? "2px solid #e60012" : "1.5px solid #00e5ff",
                    }}
                  >
                    <div style={{ fontWeight: 800, fontSize: 13 }}>{m.name}</div>
                    {m.coord && (
                      <div style={{ fontSize: 11, color: "#666", marginTop: 2 }}>{m.coord}</div>
                    )}

                    <a
                      href={m.fbLink || "https://www.facebook.com/groups/YamahaRidersClubBD"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 font-bold transition-transform hover:scale-105"
                      style={{ color: "#0047cc", fontSize: 11 }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M13 22v-8h3l1-4h-4V7.5c0-1.1.3-2 2-2h2V2.2C16.6 2.1 15.4 2 14 2c-3 0-5 1.8-5 5.2V10H6v4h3v8h4z" />
                      </svg>
                      Join Facebook Group
                    </a>
                  </div>
                  <div style={{ height: "16px", width: "100%", background: "transparent" }} />
                </div>
              );
            })}
          </div>
        </div>

        {label ? (
          <div className="mt-4 shrink-0 flex flex-col items-center">
            <span
              className="font-display tracking-wider"
              style={{ color: "#003087", fontSize: 18, lineHeight: 1 }}
            >
              {label}
            </span>
            <span
              aria-hidden
              className="mt-3 block"
              style={{ width: 60, height: 3, backgroundColor: "#e60012" }}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
