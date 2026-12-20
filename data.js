const PLACES={
 airport:{n:'Lien Khuong Airport (DLI)',k:'plane',a:11.7500,o:108.3673,addr:'Liên Nghĩa, Đức Trọng, ~30 km south of the city'},
 sarah:{n:'Sarah Halal Food',k:'food',h:'self',a:11.9437,o:108.4366,addr:'2 Nguyễn Văn Cừ',ph:'+84 815 584 878',hrs:'06:30–22:30',info:'Prayer room and wudu area reported. Cash-only reports: carry VND.'},
 bach:{n:'Bạch Place Da Lat',k:'hotel',a:11.9476,o:108.4302,addr:'268–270 Hai Bà Trưng',info:'Hotel 1 · 18–20 Jan (2 nights)'},
 lake:{n:'Xuan Huong Lake',k:'sight',a:11.9419,o:108.4460,addr:'Central lake promenade'},
 lamvien:{n:'Lam Vien Square',k:'sight',a:11.9392,o:108.4447,addr:'Beside Xuan Huong Lake'},
 hawa:{n:'Halal Food Dalat Hajah Hawa',k:'food',h:'self',a:11.9420,o:108.4334,addr:'27 Hồ Tùng Mậu',ph:'+84 898 128 386',hrs:'07:00–22:00',info:'Malaysian/Indonesian food, seafood hotpot. Prayer room reported.'},
 market:{n:'Da Lat Market (Night Market)',k:'shop',a:11.9429,o:108.4373,addr:'Nguyễn Thị Minh Khai',info:'Pick sealed snacks, fruit, or items with confirmed ingredients.'},
 kampung:{n:'Kampung Melayu Halal Restaurant',k:'food',h:'self',a:11.9398,o:108.4505,addr:'27/6 Yersin',ph:'+84 933 357 633',hrs:'06:00–21:30'},
 flower:{n:'Da Lat Flower Garden',k:'sight',a:11.9509,o:108.4500,addr:'02 Trần Nhân Tông',hrs:'06:30–18:00'},
 valley:{n:'Valley of Love',k:'sight',a:11.9776,o:108.4492,addr:'Mai Anh Đào',info:'Large park: use the internal shuttle.'},
 fatimah:{n:'Fatimah Restaurant HALAL',k:'food',h:'hvn',a:11.9466,o:108.4397,addr:'20 Nguyễn Du',ph:'+84 918 825 150',hrs:'07:00–20:00',info:'HVN certificate listed valid to 21 May 2027. Ask about birthday setup / cake.'},
 datanla:{n:'Datanla Waterfall & Alpine Coaster',k:'sight',a:11.9018,o:108.4492,addr:'Prenn Pass'},
 clay:{n:'Clay Tunnel (Đường hầm đất sét)',k:'sight',a:11.8878,o:108.4168,addr:'Tuyền Lâm Lake area'},
 still:{n:'Still Café',k:'cafe',h:'none',a:11.9541,o:108.4389,addr:'59 Nguyễn Trãi',info:'Themed café complex. Food/drinks not verified halal.'},
 pineview:{n:'Pine View Hotel Dalat',k:'hotel',a:11.9392,o:108.4238,addr:'23E Hoàng Văn Thụ, Cam Ly (Ward 5)',info:'Hotel 2 · 20–22 Jan (2 nights) · ~2 km west of the centre, 5–10 min Grab to the market/lake. Pin is approximate.'},
 ismael:{n:'Halal Food ISMAEL',k:'food',h:'self',a:11.9389,o:108.4232,addr:'33 Hoàng Văn Thụ, Cam Ly',ph:'+84 911 950 526',hrs:'07:00–20:00',info:'Same street as Pine View Hotel. Check exact current address. Pin is approximate.'},
 florest:{n:'The Florest – Hoa Trong Rừng',k:'sight',a:11.9555,o:108.3800,addr:'Thôn 4, Cam Ly'},
 mongo:{n:'Mongo Land',k:'sight',a:11.9440,o:108.3640,addr:'Tổ 16, Thôn 1, Tà Nung',hrs:'07:00–18:00',info:'Plan ~2 hours. 2026 adult ticket ≈ VND120,000.'},
 hasfarm:{n:'Dalat Hasfarm flower shop',k:'shop',a:11.9406,o:108.4352,addr:'Nguyễn Văn Trỗi area',info:'Ask them to wrap flowers for travel.'}
};
// m:1 = transfer row. p = where it happens (for transfers: the destination)
const DAYS=[
{date:'2027-01-18',lbl:'Mon 18',title:'Arrival · lake & market',c:'#2F8A60',logic:'Sarah Halal Food lunch first, then check in at Bạch Place; keep the afternoon light with the lake and Lam Vien Square.',s:[
 {t:'11:10',x:'Arrive',p:'airport',r:'AirAsia AK571 from KUL',tip:'Allow time for immigration and bags.'},
 {t:'11:10–12:15',x:'Immigration + baggage',p:'airport',tip:'No tight plans right after landing.'},
 {t:'12:15–13:00',x:'Transfer to lunch',p:'sarah',m:1,r:'Grab/taxi; confirm fare in app',c:'RM50–70',tip:'Ask driver to drop at the restaurant.'},
 {t:'13:00–14:00',x:'Halal lunch',p:'sarah',c:'RM45–70',tip:'Call/WhatsApp to reconfirm operation and halal status.'},
 {t:'14:00–14:30',x:'Transfer + check-in',p:'bach',m:1,r:'Grab/taxi',c:'RM15–25'},
 {t:'14:30–16:00',x:'Rest / unpack',p:'bach',tip:'Confirm check-in and luggage storage.'},
 {t:'16:00–17:00',x:'Lakeside walk',p:'lake',c:'Free',tip:'Optional; skip if tired or raining.'},
 {t:'17:00–17:45',x:'Photo stop',p:'lamvien',c:'Free',tip:'Walkable from the lake.'},
 {t:'18:00–19:15',x:'Halal dinner',p:'hawa',c:'RM60–90'},
 {t:'19:15–20:30',x:'Market stroll',p:'market',c:'RM20–40',tip:'Avoid unverified meat skewers and sauces.'},
 {t:'20:30–21:00',x:'Return to hotel',p:'bach',m:1,r:'Grab/taxi',c:'RM15–25',tip:'Rest early.'}]},
{date:'2027-01-19',lbl:'Tue 19',title:'Birthday day 🎂',c:'#C2416F',logic:'Flower Garden + Valley of Love in the morning; back to the hotel to freshen up; birthday dinner at Fatimah, then cake at the hotel.',s:[
 {t:'07:30–08:15',x:'Breakfast',p:'bach',c:'RM30–50',tip:'If hotel breakfast isn\'t halal-verified, eat at Kampung Melayu, 27/6 Yersin.',alt:'kampung'},
 {t:'08:15–08:45',x:'Transfer',p:'flower',m:1,r:'Grab/taxi',c:'RM15–25',tip:'Start early.'},
 {t:'08:45–10:15',x:'Birthday photos',p:'flower',c:'RM30–40',tip:'Entrance estimate for 2; verify 2027 prices.'},
 {t:'10:15–10:45',x:'Transfer',p:'valley',m:1,r:'Grab/taxi',c:'RM20–30'},
 {t:'10:45–12:45',x:'Romantic sightseeing',p:'valley',c:'RM75–100',tip:'Use the internal shuttle; don\'t try to walk it all.'},
 {t:'12:45–13:45',x:'Halal lunch',p:'sarah',c:'RM45–70',tip:'Or Kampung Melayu. Call ahead.',alt:'kampung'},
 {t:'13:45–14:15',x:'Return to hotel',p:'bach',m:1,r:'Grab/taxi',c:'RM15–25'},
 {t:'14:15–17:15',x:'Birthday break',p:'bach',tip:'Shower, rest, dress up. Arrange the cake with the hotel in advance.'},
 {t:'17:15–18:00',x:'Transfer',p:'fatimah',m:1,r:'Grab/taxi',c:'RM15–25',tip:'Call before leaving to confirm they\'re open.'},
 {t:'18:00–19:30',x:'Birthday dinner',p:'fatimah',c:'RM80–120',tip:'Best strict-halal choice. Closes ~20:00, so keep it early.'},
 {t:'19:30–20:00',x:'Return to hotel',p:'bach',m:1,r:'Grab/taxi',c:'RM15–25'},
 {t:'20:00–21:00',x:'Cake + private celebration',p:'bach',c:'RM50–100',tip:'Confirm cake storage and whether candles are allowed.'}]},
{date:'2027-01-20',lbl:'Wed 20',title:'Hotel change · south side',c:'#C7811C',logic:'Check out with luggage into a pre-booked private car; Datanla and Clay Tunnel; check in at Pine View Hotel (Cam Ly, west side).',s:[
 {t:'07:00–08:00',x:'Breakfast + pack',p:'bach',c:'RM25–45',tip:'Don\'t assume hotel breakfast is halal.'},
 {t:'08:00–08:30',x:'Check out',p:'bach',tip:'Load luggage into the pre-booked car.'},
 {t:'08:30–09:00',x:'Transfer',p:'datanla',m:1,r:'Private car with driver for the day',c:'RM50–90'},
 {t:'09:00–11:30',x:'Waterfall + Alpine Coaster',p:'datanla',c:'RM80–130',tip:'Coaster queues and weather affect timing.'},
 {t:'11:30–12:15',x:'Transfer',p:'fatimah',m:1,r:'Private car',c:'Included'},
 {t:'12:15–13:15',x:'Halal lunch',p:'fatimah',c:'RM60–100'},
 {t:'13:15–13:45',x:'Transfer',p:'clay',m:1,r:'Private car',c:'Included'},
 {t:'13:45–15:15',x:'Clay Tunnel',p:'clay',c:'RM35–50',tip:'Outdoor walking route.'},
 {t:'15:15–16:00',x:'Transfer',p:'still',m:1,r:'Private car',c:'Included'},
 {t:'16:00–17:00',x:'Café stop',p:'still',c:'RM30–50',tip:'Drinks only after checking ingredients/equipment.'},
 {t:'17:00–17:30',x:'Transfer + check-in',p:'pineview',m:1,r:'Private car',c:'Included',tip:'Confirm room ready / luggage handling.'},
 {t:'18:30–19:30',x:'Dinner',p:'hawa',c:'RM60–90',tip:'Or Sarah Halal Food. If tired, order delivery from a halal-only kitchen.',alt:'sarah'}]},
{date:'2027-01-21',lbl:'Thu 21',title:'Tà Nung day · Florest & Mongo Land',c:'#3B70B8',logic:'The Florest and Mongo Land with a pre-booked driver (both outside the centre); back to town for halal food and shopping.',s:[
 {t:'07:30–08:15',x:'Breakfast',p:'pineview',c:'RM25–45',tip:'Hotel breakfast only if halal ingredients confirmed. Halal Food ISMAEL is on the same street (opens 07:00).',alt:'ismael'},
 {t:'08:15–09:00',x:'Transfer',p:'florest',m:1,r:'Private car + driver (Tà Nung/Cam Ly loop)',c:'RM100–160',tip:'Book return transport; don\'t rely on Grab out there.'},
 {t:'09:00–10:45',x:'Nature + photos',p:'florest',c:'RM30–60'},
 {t:'10:45–11:15',x:'Transfer',p:'mongo',m:1,r:'Private car',c:'Included'},
 {t:'11:15–13:45',x:'Fun + photos',p:'mongo',c:'RM60–100',tip:'Plan ~2 hours. Confirm 2027 prices and ride inclusions.'},
 {t:'13:45–14:30',x:'Return to city',p:'sarah',m:1,r:'Private car',c:'Included',tip:'Arrange the driver to wait.'},
 {t:'14:30–15:30',x:'Halal lunch',p:'sarah',c:'RM50–80',tip:'Or Hajah Hawa.',alt:'hawa'},
 {t:'15:30–16:30',x:'Flower shopping',p:'hasfarm',c:'RM30–100',tip:'Optional.'},
 {t:'16:30–18:00',x:'Rest',p:'pineview'},
 {t:'18:00–19:30',x:'Final halal dinner',p:'hawa',c:'RM60–90',tip:'Or Sarah / Kampung Melayu.',alt:'kampung'},
 {t:'19:30–20:30',x:'Final shopping',p:'market',c:'RM30–80',tip:'Packaged snacks/souvenirs. Keep passports and cash secure.'},
 {t:'20:30–21:00',x:'Return',p:'pineview',m:1,r:'Grab/taxi',c:'RM20–30',tip:'Pack tonight.'}]},
{date:'2027-01-22',lbl:'Fri 22',title:'Departure',c:'#6B5BA8',logic:'Leave Pine View around 08:00 for the 11:40 flight. No sightseeing this morning.',s:[
 {t:'06:30–07:15',x:'Wake up + breakfast',p:'pineview',c:'RM15–30',tip:'Packed/sealed breakfast if hotel food isn\'t halal-verified, or a quick stop at Halal Food ISMAEL (opens 07:00) on the same street.',alt:'ismael'},
 {t:'07:15–08:00',x:'Check out',p:'pineview',tip:'Settle bill and check the room.'},
 {t:'08:00–09:00',x:'Airport transfer',p:'airport',m:1,r:'Pre-booked car / Grab',c:'RM50–75'},
 {t:'09:00–11:00',x:'Airport check-in',p:'airport',tip:'Baggage drop, security, gate.'},
 {t:'11:40',x:'✈ Return flight AK572',p:'airport',r:'DLI → KUL T2, arrive 14:55 (GMT+8)'}]}
];
const KIND={plane:'Airport',hotel:'Hotel',food:'Halal meal',sight:'Sight',cafe:'Café',shop:'Shopping'};
const HALAL={hvn:['p-ok','HVN-certified · reconfirm'],self:['p-warn','Halal-only kitchen · self-declared'],none:['p-bad','Not verified halal']};

const FLIGHTS=[
 {code:'AK571',date:'Mon 18 Jan',from:'KUL T2',dep:'09:55',to:'DLI',arr:'11:10',note:'Arrival times in Vietnam time'},
 {code:'AK572',date:'Fri 22 Jan',from:'DLI',dep:'11:40',to:'KUL T2',arr:'14:55',note:'Arrival in Malaysia time (GMT+8)'}];
const HOTELS=[{p:'bach',dates:'18–20 Jan · 2 nights'},{p:'pineview',dates:'20–22 Jan · 2 nights'}];
const HALAL_GUIDE=[
 {p:'fatimah',use:'Birthday dinner (19 Jan); lunch 20 Jan',note:'Strongest strict-halal choice. Call to reconfirm certificate, hours, reservation, cake policy.'},
 {p:'sarah',use:'Arrival lunch (18 Jan); lunch 19 or 21 Jan',note:'Cash-only reports exist; carry VND.'},
 {p:'hawa',use:'Dinner 18 Jan; alt dinner 20/21 Jan',note:'Da Lat branch not covered by the group\'s Sapa HVN certificates.'},
 {p:'kampung',use:'Breakfast 19 Jan / alternative meal',note:'Malay/Vietnamese menu. Verify prayer space.'},
 {p:'ismael',use:'Breakfast 21/22 Jan; easy dinner near Pine View',note:'Same street as the hotel. Check exact current address and hours.'},
 {x:{n:'Sagar Indian Cuisine',addr:'46 Tăng Bạt Hổ',ph:'+84 974 875 877',hrs:'10:00–22:00',h:'none'},use:'Not a primary pick',note:'Advertises halal meat but serves beer/wine.'}];
const BUDGET=[['Flights',1733.92,'Booked'],['Hotels',700,'To confirm'],['Food & drinks',520,'Estimate'],['Ground transport',420,'Estimate'],['Attractions',300,'Estimate'],['Shopping / souvenirs',150,'Flexible'],['Contingency',200,'Recommended']];
const CHECK=[
 ['Confirm Fatimah halal certificate + 19 Jan dinner booking','Call +84 918 825 150; ask about cake/decoration.'],
 ['Confirm Sarah and Hajah Hawa are operating','Call/WhatsApp before relying on them.'],
 ['Ask Bạch Place about early luggage storage / check-in','Private car on 20 Jan is easiest with luggage.'],
 ['Book private car + driver for 20 Jan','Hotel change + Datanla + Clay Tunnel; luggage space.'],
 ['Book private car + driver for 21 Jan','The Florest + Mongo Land; arrange return pickup.'],
 ['Confirm 2027 attraction prices and hours','Mongo Land, The Florest, Valley of Love, Datanla.'],
 ['Ask Pine View Hotel about breakfast ingredients','Don\'t assume buffet breakfast is halal. Halal Food ISMAEL (33 Hoàng Văn Thụ) is the backup.'],
 ['Arrange birthday cake','Hotel fridge, delivery, candles, surprise setup.'],
 ['Prepare offline map and VND cash','Open each day in this app once on Wi-Fi so the map is cached.']];
