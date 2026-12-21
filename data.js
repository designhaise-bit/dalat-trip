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
 fatimah:{n:'Fatimah Restaurant HALAL',k:'food',h:'hvn',a:11.9466,o:108.4397,addr:'20 Nguyễn Du',ph:'+84 918 825 150',hrs:'07:00–20:00',info:'HVN certificate listed valid to 21 May 2027. Ask about birthday setup / cake.'},
 datanla:{n:'Datanla Waterfall & Alpine Coaster',k:'sight',a:11.9018,o:108.4492,addr:'Prenn Pass'},
 plateau:{n:'Dalat Flower Plateau (Cao Nguyên Hoa)',k:'sight',a:11.9505,o:108.3745,addr:'Tiểu khu 158, Tà Nung pass (~11 km west of the market)',hrs:'07:00–18:30',info:'Ecotourism area: flower hills, rose garden, big swing, pine-forest café (Seven-T Coffee, not verified halal). Reported ticket VND140,000. Pin is approximate.'},
 still:{n:'Still Café',k:'cafe',h:'none',a:11.9541,o:108.4389,addr:'59 Nguyễn Trãi',info:'Themed café complex. Food/drinks not verified halal.'},
 pineview:{n:'Pine View Hotel Dalat',k:'hotel',a:11.9392,o:108.4238,addr:'23E Hoàng Văn Thụ, Cam Ly (Ward 5)',info:'Hotel 2 · 20–22 Jan (2 nights) · ~2 km west of the centre, 5–10 min Grab to the market/lake. Pin is approximate.'},
 ismael:{n:'Halal Food ISMAEL',k:'food',h:'self',a:11.9389,o:108.4232,addr:'33 Hoàng Văn Thụ, Cam Ly',ph:'+84 911 950 526',hrs:'07:00–20:00',info:'Same street as Pine View Hotel. Check exact current address. Pin is approximate.'},
 florest:{n:'The Florest – Hoa Trong Rừng',k:'sight',a:11.9555,o:108.3800,addr:'Thôn 4, Cam Ly'},
 mongo:{n:'Mongo Land',k:'sight',a:11.9440,o:108.3640,addr:'Tổ 16, Thôn 1, Tà Nung',hrs:'07:00–18:00',info:'Plan ~2 hours. 2026 adult ticket ≈ VND120,000.'},
 seventt:{n:'Seven-T Coffee',k:'cafe',h:'none',a:11.9512,o:108.3752,addr:'Inside Dalat Flower Plateau (Cao Nguyên Hoa), Tà Nung pass',info:'Pine-forest café inside the Flower Plateau. Not verified halal. Pin is approximate.'},
 happyhill:{n:'Happy Hill Cafe',k:'cafe',h:'none',a:11.8834,o:108.4179,addr:'Hoa Phượng Tím, near Tuyền Lâm Lake',info:'Garden/photo café (Đảo trái tim Hồ Tuyền Lâm). Not verified halal.'},
 floating:{n:'Floating Town',k:'cafe',h:'none',a:11.9210,o:108.3410,addr:'Tổ 4, Thôn 2, Tà Nung',info:'Lakeside café in the Tà Nung hills, ~20 km west of the centre. Not verified halal.'},
 thom:{n:'THƠM cafe',k:'cafe',h:'none',a:11.9237,o:108.4449,addr:'Prenn Pass (Đèo Prenn)',info:'On the Prenn Pass road, near Datanla. Not verified halal.'},
 reply1994:{n:'Reply 1994 Cafe',k:'cafe',h:'none',a:11.9411,o:108.4835,addr:'Hẻm 31 Sào Nam, Xuân Trường',info:'East of the city (~5 km from the market). Not verified halal.'},
 nomad:{n:'The Nomad Café (Miền Du Mục)',k:'cafe',h:'none',a:11.9405,o:108.4849,addr:'Lâm Văn Thạnh, Xuân Trường',hrs:'05:00–21:00',info:'Hillside camp-style café near Reply 1994. Ticket ~VND100,000 incl. a drink and a grilled skewer: skip the skewer (not halal-verified).'},
 binhyen:{n:'Suối Bình Yên Cafe',k:'cafe',h:'none',a:11.9020,o:108.4408,addr:'Hoa Cẩm Tú Cầu, Xuân Hương (near Datanla)',hrs:'07:00–18:00',info:'Stream-side garden café. Entry ~VND120,000 incl. one drink. Not verified halal.'},
 amiee:{n:'Amiee Dalat (Siti Syahida Collection)',k:'shop',a:11.9680,o:108.4423,addr:'B25 Nguyễn Hữu Cảnh, Lâm Viên',hrs:'08:00–18:00',info:'Fabric store, ~3 km north of the centre.'},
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
{date:'2027-01-19',lbl:'Tue 19',title:'Birthday day 🎂 · Tà Nung, Amiee Dalat & Fatimah',c:'#C2416F',logic:'Private driver for the whole day: Dalat Flower Plateau for birthday photos, then Mongo Land and the lakeside Floating Town café (all on the Tà Nung side, west of town). Late halal lunch in town, fabric shopping at Amiee Dalat, then the driver drops you at Fatimah at 17:30 for an early birthday dinner. Grab back to Bạch Place for cake.',s:[
 {t:'07:30–08:15',x:'Breakfast',p:'bach',c:'RM30–50',tip:'If hotel breakfast isn\'t halal-verified, eat at Kampung Melayu, 27/6 Yersin.',alt:'kampung'},
 {t:'08:15–08:45',x:'Transfer',p:'plateau',m:1,r:'Private car + driver for the full day',c:'RM120–180',tip:'~11 km west via Hoàng Văn Thụ and the Tà Nung pass. Same driver all day; they wait at each stop.'},
 {t:'08:45–10:30',x:'Birthday photos',p:'plateau',c:'RM60–80',tip:'Opens 07:00. Ticket reported VND140,000 each; verify 2027 price. Morning light is best.'},
 {t:'10:30–10:50',x:'Transfer',p:'mongo',m:1,r:'Private car (same driver)',c:'Included',tip:'Same Tà Nung area; short drive.'},
 {t:'10:50–12:30',x:'Fun + photos',p:'mongo',c:'RM60–100',tip:'About 1 h 40 min here so Floating Town fits. Confirm 2027 prices and ride inclusions.'},
 {t:'12:30–12:45',x:'Transfer',p:'floating',m:1,r:'Private car (same driver)',c:'Included',tip:'~5 km further into Tà Nung.'},
 {t:'12:45–13:45',x:'Lakeside café stop',p:'floating',c:'RM20–40',tip:'Drinks only: food isn\'t verified halal. Lunch is late today, so have a light halal snack with you.'},
 {t:'13:45–14:30',x:'Return to city',p:'sarah',m:1,r:'Private car (same driver)',c:'Included',tip:'~20 km back to town. Driver waits during lunch.'},
 {t:'14:30–15:15',x:'Halal lunch',p:'sarah',c:'RM45–70',tip:'Or Kampung Melayu. Call ahead.',alt:'kampung'},
 {t:'15:15–15:30',x:'Transfer',p:'amiee',m:1,r:'Private car (same driver)',c:'Included',tip:'~3 km north of the centre, 10–15 min.'},
 {t:'15:30–17:15',x:'Fabric shopping',p:'amiee',c:'Flexible',tip:'Open 08:00–18:00. Driver waits. Keep an eye on time: leave by 17:15.'},
 {t:'17:15–17:30',x:'Transfer',p:'fatimah',m:1,r:'Private car (same driver), last drop',c:'Included',tip:'Driver finishes at 17:30. Take all shopping bags out of the car. Call Fatimah before leaving to confirm they\'re open.'},
 {t:'17:30–19:00',x:'Birthday dinner',p:'fatimah',c:'RM80–120',tip:'Best strict-halal choice. Closes ~20:00.'},
 {t:'19:00–19:15',x:'Return to hotel',p:'bach',m:1,r:'Grab/taxi',c:'RM15–25',tip:'~10 min. Book the Grab from the restaurant.'},
 {t:'19:30–20:30',x:'Cake + private celebration',p:'bach',c:'RM50–100',tip:'Confirm cake storage and whether candles are allowed.'}]},
{date:'2027-01-20',lbl:'Wed 20',title:'Hotel change · Datanla & The Florest',c:'#C7811C',logic:'Check out with luggage into a pre-booked private car for the day: Datanla (south), halal lunch at Fatimah, The Florest (west), then check in at Pine View Hotel, which is on the way back.',s:[
 {t:'07:00–08:00',x:'Breakfast + pack',p:'bach',c:'RM25–45',tip:'Don\'t assume hotel breakfast is halal.'},
 {t:'08:00–08:30',x:'Check out',p:'bach',tip:'Load luggage into the pre-booked car.'},
 {t:'08:30–09:00',x:'Transfer',p:'datanla',m:1,r:'Private car + driver for the day (luggage on board)',c:'RM120–180',tip:'Full-day car: Datanla, lunch, The Florest, then Pine View.'},
 {t:'09:00–11:30',x:'Waterfall + Alpine Coaster',p:'datanla',c:'RM80–130',tip:'Coaster queues and weather affect timing.'},
 {t:'11:30–12:15',x:'Transfer',p:'fatimah',m:1,r:'Private car (same driver)',c:'Included'},
 {t:'12:15–13:15',x:'Halal lunch',p:'fatimah',c:'RM60–100',tip:'Certified status per 2026 guide; verify before trip.'},
 {t:'13:15–13:45',x:'Transfer',p:'florest',m:1,r:'Private car (same driver)',c:'Included',tip:'West side, towards Cam Ly.'},
 {t:'13:45–15:45',x:'Nature + photos',p:'florest',c:'RM30–60',tip:'Ticket/drink bundle estimate; confirm 2027 entry rules and opening.'},
 {t:'15:45–16:15',x:'Transfer + check-in',p:'pineview',m:1,r:'Private car (same driver)',c:'Included',tip:'Pine View is on the way back to town. Confirm room ready / luggage handling.'},
 {t:'16:15–18:00',x:'Rest',p:'pineview',tip:'Unpack and rest.'},
 {t:'18:00–19:30',x:'Dinner',p:'ismael',c:'RM40–70',tip:'Same street as the hotel, so no ride needed. Closes ~20:00. Or Hajah Hawa by Grab.',alt:'hawa'}]},
{date:'2027-01-21',lbl:'Thu 21',title:'City day · flowers, café & shopping',c:'#3B70B8',logic:'Everything today is in central Da Lat, so short Grab rides from Pine View (5–10 min): Flower Garden and Still Café in the morning, halal lunch, flower shopping, rest and pack, final dinner and night market.',s:[
 {t:'07:30–08:15',x:'Breakfast',p:'pineview',c:'RM25–45',tip:'Hotel breakfast only if halal ingredients confirmed. Halal Food ISMAEL is on the same street (opens 07:00).',alt:'ismael'},
 {t:'08:15–08:45',x:'Transfer',p:'flower',m:1,r:'Grab/taxi',c:'RM15–25',tip:'Flower Garden listed 06:30–18:00.'},
 {t:'08:45–10:15',x:'Flower photos',p:'flower',c:'RM30–40',tip:'Entrance estimate for 2; verify 2027 prices.'},
 {t:'10:15–10:30',x:'Transfer',p:'still',m:1,r:'Grab/taxi',c:'RM10–15',tip:'Close by.'},
 {t:'10:30–11:45',x:'Café stop',p:'still',c:'RM30–50',tip:'Drinks only after checking ingredients/equipment.'},
 {t:'11:45–12:00',x:'Transfer',p:'sarah',m:1,r:'Grab/taxi',c:'RM10–20'},
 {t:'12:00–13:00',x:'Halal lunch',p:'sarah',c:'RM50–80',tip:'Or Hajah Hawa.',alt:'hawa'},
 {t:'13:00–14:00',x:'Flower shopping',p:'hasfarm',c:'RM30–100',tip:'Optional. Ask them to wrap flowers for travel.'},
 {t:'14:00–14:30',x:'Return to hotel',p:'pineview',m:1,r:'Grab/taxi',c:'RM15–25'},
 {t:'14:30–17:30',x:'Rest + pack',p:'pineview',tip:'Pack most bags now so tomorrow morning is easy.'},
 {t:'17:30–18:00',x:'Transfer',p:'hawa',m:1,r:'Grab/taxi',c:'RM15–25'},
 {t:'18:00–19:30',x:'Final halal dinner',p:'hawa',c:'RM60–90',tip:'Or Sarah / Kampung Melayu.',alt:'kampung'},
 {t:'19:30–20:30',x:'Final shopping',p:'market',c:'RM30–80',tip:'Packaged snacks/souvenirs. Keep passports and cash secure.'},
 {t:'20:30–21:00',x:'Return',p:'pineview',m:1,r:'Grab/taxi',c:'RM15–25',tip:'Finish packing.'}]},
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
const CAFES=[
 {p:'still',when:'Thu 21 Jan · 10:30–11:45'},
 {p:'seventt',when:'Tue 19 Jan · optional'},
 {p:'floating',when:'Tue 19 Jan · 12:45–13:45'},{p:'happyhill'},{p:'thom'},{p:'reply1994'},{p:'nomad'},{p:'binhyen'}];
const HOTELS=[{p:'bach',dates:'18–20 Jan · 2 nights'},{p:'pineview',dates:'20–22 Jan · 2 nights'}];
const HALAL_GUIDE=[
 {p:'fatimah',use:'Birthday dinner (19 Jan); lunch 20 Jan',note:'Strongest strict-halal choice. Call to reconfirm certificate, hours, reservation, cake policy.'},
 {p:'sarah',use:'Lunch 18, 19 and 21 Jan',note:'Cash-only reports exist; carry VND.'},
 {p:'hawa',use:'Dinner 18 Jan; final dinner 21 Jan',note:'Da Lat branch not covered by the group\'s Sapa HVN certificates.'},
 {p:'kampung',use:'Breakfast 19 Jan / alternative meal',note:'Malay/Vietnamese menu. Verify prayer space.'},
 {p:'ismael',use:'Dinner 20 Jan; breakfast 21/22 Jan (near Pine View)',note:'Same street as the hotel. Check exact current address and hours.'},
 {x:{n:'Sagar Indian Cuisine',addr:'46 Tăng Bạt Hổ',ph:'+84 974 875 877',hrs:'10:00–22:00',h:'none'},use:'Not a primary pick',note:'Advertises halal meat but serves beer/wine.'}];
const BUDGET=[['Flights',1733.92,'Booked'],['Hotels',700,'To confirm'],['Food & drinks',520,'Estimate'],['Ground transport',420,'Estimate'],['Attractions',300,'Estimate'],['Shopping / souvenirs',150,'Flexible'],['Contingency',200,'Recommended']];
const CHECK=[
 ['Confirm Fatimah halal certificate + 19 Jan dinner booking','Call +84 918 825 150; ask about cake/decoration.'],
 ['Confirm Sarah and Hajah Hawa are operating','Call/WhatsApp before relying on them.'],
 ['Ask Bạch Place about early luggage storage / check-in','Private car on 20 Jan is easiest with luggage.'],
 ['Book private car + driver for 19 Jan (full day)','08:15–17:30: Flower Plateau, Mongo Land, Floating Town, Sarah lunch, Amiee Dalat, drop at Fatimah. Driver waits at each stop.'],
 ['Book private car + driver for 20 Jan (full day)','Hotel change with luggage + Datanla + Fatimah lunch + The Florest + Pine View.'],
 ['Confirm 2027 attraction prices and hours','Flower Plateau, Mongo Land, The Florest, Datanla, Flower Garden.'],
 ['Ask Pine View Hotel about breakfast ingredients','Don\'t assume buffet breakfast is halal. Halal Food ISMAEL (33 Hoàng Văn Thụ) is the backup.'],
 ['Arrange birthday cake','Hotel fridge, delivery, candles, surprise setup.'],
 ['Prepare offline map and VND cash','Open each day in this app once on Wi-Fi so the map is cached.']];
const PLAN_REV=6; // bump when the base itinerary changes; saved phone edits are replaced by the new plan
