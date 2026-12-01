(()=>{
const CATEGORY='Non-Store Retailers';
const STATUS='Inactive';
const NAME={poiname:'NA',transliteration:'NA'};
const ADDR={streetname:'NA',province:'NA',city:'NA',district:'NA',subdistrict:'NA',postalcode:'10400',postcode:'10400',zipcode:'10400'};
const BASE={province:'Bangkok',city:'Bangkok',district:'Ratchathewi',subdistrict:'Thanon Phaya Thai',postalcode:'10400'};
const ROADS={'Phetchaburi Rd':{q:'Phetchaburi',addr:{streetname:'Phetchaburi Road',housenumber:'',...BASE}},'Ratchaprarop Rd':{q:'Ratchaprarop',addr:{streetname:'Ratchaprarop Road',housenumber:'',...BASE}},'Phaya Thai Rd':{q:'Phaya Thai',addr:{streetname:'Phaya Thai Road',housenumber:'',...BASE}},'Ratchawithi Rd':{q:'Ratchawithi',addr:{streetname:'Ratchawithi Road',housenumber:'',...BASE}},'Rang Nam Rd':{q:'Rang Nam',addr:{streetname:'Rang Nam Road',housenumber:'',...BASE}},'Si Ayutthaya Rd':{q:'Si Ayutthaya',addr:{streetname:'Si Ayutthaya Road',housenumber:'',...BASE}}};
const MAIN_ROADS=['Phetchaburi Rd','Ratchaprarop Rd'];
const W=['W','Thanon Phaya Thai'],E=['E','Thung Phaya Thai'],S=['S','Thanon Phetchaburi'];
const N=['N','Thanon Phaya Thai'],MK=['Mk','Makkasan'];
const SIDES={'Phaya Thai Rd':[W,E,S],'Si Ayutthaya Rd':[W,E],'Phetchaburi Rd':[N,S,MK],'Ratchaprarop Rd':[W,MK]};
const BLD={
Baiyoke2:{q:'Baiyoke Tower II',street:'Baiyoke Tower II, Ratchaprarop Road',house:'222',sub:'Thanon Phaya Thai',main:1},
KrungThong:{q:'Krung Thong Plaza',street:'Krung Thong Plaza, Phetchaburi Road',house:'813/8',sub:'Thanon Phaya Thai',main:1},
Indra:{q:'Indra Square',street:'Indra Square, Ratchaprarop Road',house:'120/126',sub:'Thanon Phaya Thai',main:1},
PratunamMkt:{q:'Pratunam Market',street:'Pratunam Market, Soi Phetchaburi 21, Phetchaburi Road',house:'',sub:'Thanon Phaya Thai',main:1},
Platinum:{q:'Platinum Fashion Mall',street:'The Platinum Fashion Mall, Phetchaburi Road',house:'222',sub:'Thanon Phetchaburi',main:1},
CityComplex:{q:'City Complex Pratunam',street:'City Complex, Phetchaburi Road',house:'831',sub:'Thanon Phaya Thai',main:1},
GrandDiamond:{q:'Grand Diamond Pratunam',street:'Grand Diamond Pratunam, Phetchaburi Road',house:'888/1',sub:'Thanon Phetchaburi',main:1},
Shibuya:{q:'Shibuya 19 Pratunam',street:'Shibuya 19 Pratunam Building, Phetchaburi Road',house:'919',sub:'Thanon Phaya Thai',main:1},
Phenix:{q:'Phenix Pratunam',street:'Phenix Pratunam, Phetchaburi Road',house:'604/3',sub:'Thanon Phetchaburi',main:1},
Center1:{q:'Center One',street:'Center One Shopping Plaza, Ratchawithi Road',house:'1',sub:'Thanon Phaya Thai'},
Century:{q:'Century',street:'Century The Movie Plaza Victory Monument, Phaya Thai Road',house:'15',sub:'Thanon Phaya Thai'},
Wannasorn:{q:'Wannasorn',street:'Wannasorn Tower, Phaya Thai Road',house:'35',sub:'Thanon Phaya Thai'},
CP3:{q:'CP Tower 3',street:'C.P. Tower 3, Phaya Thai Road',house:'34',sub:'Thung Phaya Thai',towers:['A','B','C']},
PhayaThaiP:{q:'Phayathai Plaza',street:'Phayathai Plaza Building, Phaya Thai Road',house:'128',sub:'Thung Phaya Thai'},
VictoryHub:{q:'Victory Hub',street:'Victory Hub, Ratchawithi Road',house:'459/13-15',sub:'Thanon Phaya Thai'},
OnnAnu:{q:'ONN ANU',street:'ONN ANU, Ratchawithi Road',house:'6/2',sub:'Thanon Phaya Thai'},
King:{q:'King Power Rangnam',street:'King Power Rangnam, Rang Nam Road',house:'8',sub:'Thanon Phaya Thai'},
Phyathai1:{q:'Phyathai 1 Hospital',street:'Phyathai 1 Hospital, Si Ayutthaya Road',house:'364/1',sub:'Thanon Phaya Thai'},
'BTS Phaya Thai':{q:'BTS Phaya Thai',street:'BTS Phaya Thai Station, Phaya Thai Road',house:'',sub:'Thanon Phaya Thai'}
};
const ord=n=>{n=+n;const t=n-Math.floor(n/100)*100;return n+((t>=11&&t<=13)?'th':({1:'st',2:'nd',3:'rd'}[n-Math.floor(n/10)*10]||'th'));};
const flr=f=>(f==='G'?'G':ord(f))+' Floor';
const bAddr=(k,f,t)=>{const b=BLD[k];return {...BASE,subdistrict:b.sub,streetname:[f?flr(f):'',t?'Tower '+t:'',b.street].filter(Boolean).join(', '),housenumber:b.house};};
const norm=s=>(s||'').replace(/^\s*\d+\.\s*/,'').toLowerCase().replace(/[^a-z]/g,'');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const waitFor=async(fn,max,step)=>{step=step||60;for(let t=0;t<max;t+=step){try{const v=fn();if(v)return v;}catch(e){}await sleep(step);}try{return fn();}catch(e){return null;}};
const after=(a,b)=>!!(a.compareDocumentPosition(b)&4);
let UB=null,undoing=false;const UNDO=[];
const rawSet=(el,v)=>{const p=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(p,'value').set.call(el,v);['input','change','blur'].forEach(n=>el.dispatchEvent(new Event(n,{bubbles:true})));};
const set=(el,v)=>{if(!undoing&&!(el.closest&&el.closest('#nameCat,#pasteBox,#fillMenu,#fillMenu2,#fillBld'))&&el.value!==v){const now=Date.now();if(!UB||now-UB.t>1200){UB={t:now,list:[]};UNDO.push(UB);if(UNDO.length>20)UNDO.shift();}UB.t=now;if(!UB.list.some(x=>x[0]===el))UB.list.push([el,el.value]);}rawSet(el,v);};
const doUndo=()=>{const b=UNDO.pop();UB=null;if(!b){toast('Nothing to undo');return;}undoing=true;let n=0;try{for(const [el,v] of b.list.slice().reverse())if(document.body.contains(el)){rawSet(el,v);n++;}}finally{undoing=false;}toast('↶ Undone '+n+' field'+(n===1?'':'s'),2500,true);};
const tap=el=>{['pointerdown','mousedown','pointerup','mouseup','click'].forEach(n=>el.dispatchEvent(new MouseEvent(n,{bubbles:true,cancelable:true,view:window})));};
let flog=null,tT=0;const swipeAway=(b,onGone)=>{let x0=null,y0=0,dx=0;b.addEventListener('touchstart',e=>{const t=e.touches[0];x0=t.clientX;y0=t.clientY;dx=0;b.style.transition='none';},{passive:true});b.addEventListener('touchmove',e=>{if(x0===null)return;const t=e.touches[0];dx=t.clientX-x0;const dy=t.clientY-y0;if(Math.abs(dy)>Math.abs(dx)&&dy<0)dx=dy;b.style.transform=Math.abs(t.clientX-x0)>=Math.abs(dy)?'translateX('+dx+'px)':'translateY('+Math.min(0,dy)+'px)';b.style.opacity=String(Math.max(.2,1-Math.abs(dx)/200));},{passive:true});b.addEventListener('touchend',()=>{if(x0===null)return;x0=null;b.style.transition='transform .2s,opacity .2s';if(Math.abs(dx)>60){b.style.opacity='0';b.style.transform+=' scale(.9)';setTimeout(()=>{b.remove();onGone&&onGone();},200);}else{b.style.transform='';b.style.opacity='1';}});};
const xBtn=(b,onGone)=>{const x=document.createElement('span');x.textContent='×';x.style.cssText='position:absolute;top:2px;right:4px;width:28px;height:28px;line-height:26px;text-align:center;font-size:20px;font-weight:bold;color:#fff;opacity:.75;cursor:pointer';x.onclick=e=>{e.preventDefault();e.stopPropagation();b.remove();onGone&&onGone();};b.appendChild(x);};
const tBox=()=>{let b=document.getElementById('fToast');if(!b){b=document.createElement('div');b.id='fToast';b.dataset.ftop='1';const t=document.createElement('div');t.className='fTxt';b.appendChild(t);xBtn(b,()=>clearTimeout(tT));swipeAway(b,()=>clearTimeout(tT));['pointerdown','mousedown','click'].forEach(ev=>b.addEventListener(ev,e=>e.stopPropagation()));document.body.appendChild(b);}b.style.cssText='position:fixed;top:10px;left:10px;right:10px;z-index:99999;background:#111;color:#fff;padding:10px 34px 10px 12px;border-radius:10px;font-size:13px;line-height:1.4;white-space:pre-wrap;box-shadow:0 4px 12px rgba(0,0,0,.35);touch-action:pan-y';return b;};
const tSet=m=>{tBox().querySelector('.fTxt').textContent=m;};
const toast=(m,ms,noU)=>{const bx=tBox();let ub=bx.querySelector('.fUndo');if(!ub){ub=document.createElement('button');ub.className='fUndo';ub.type='button';ub.textContent='\u21b6 Undo';ub.style.cssText='display:none;margin-top:8px;border:none;border-radius:8px;background:#fff;color:#111;font-weight:bold;font-size:14px;padding:7px 14px;touch-action:manipulation';ub.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();doUndo();});bx.appendChild(ub);}ub.style.display=(!noU&&UB&&UNDO.length&&Date.now()-UB.t<3000)?'inline-block':'none';if(flog){flog.push(m);tSet('▶ Inactive\n'+flog.join('\n'));}else tSet(m);clearTimeout(tT);if(!flog)tT=setTimeout(()=>{const x=document.getElementById('fToast');if(x)x.remove();},ms||(ub.style.display!=='none'?6000:4000));};
const label=k=>{const ls=[...document.querySelectorAll('label,h1,h2,h3,h4,h5,h6,p,span,div')].filter(e=>norm(e.textContent)===k);return ls[ls.length-1];};
const leaf=(txt,from)=>[...document.querySelectorAll('body *')].filter(e=>e.textContent.trim()===txt&&![...e.children].some(c=>c.textContent.trim()===txt)&&(!from||after(from,e)));
const fields=()=>[...document.querySelectorAll('input,textarea')].filter(e=>!['hidden','file','checkbox','radio','submit','button'].includes(e.type)&&!e.disabled&&!e.readOnly&&!e.closest('#fillMenu'));
const run=(map,ow,done,skip)=>{for(const k in map){const l=label(k);if(!l)continue;const f=fields().find(e=>after(l,e));if(!f)continue;if(f.value&&!ow&&f.value!==map[k]){skip.push(k+'='+f.value);continue;}set(f,map[k]);done.push(k);}};
const report=(t,done,skip,warn)=>{if(flog){toast('• '+(done.length?done.join(', '):'(nothing)')+(warn.length?'  ! '+warn.join(', '):''));return;}toast(t+(done.length?'Filled: '+done.join(', '):'Nothing filled on this page')+(skip.length?'\nKept: '+skip.join(', '):'')+(warn.length?'\n! '+warn.join(', '):''));};
function fillAddr(m,tag){const done=[],skip=[];run(m,true,done,skip);report('['+tag+'] ',done,skip,[]);}
const cardName=()=>{const isLeaf=e=>!e.children.length&&e.textContent.trim();
const dh=[...document.querySelectorAll('body *')].find(e=>isLeaf(e)&&/^location\s*[-\u2013]\s*directions$/i.test(e.textContent.trim())&&e.offsetParent!==null);
if(dh){const n=[...document.querySelectorAll('body *')].find(e=>isLeaf(e)&&after(dh,e)&&!e.closest('button,#fillMenu,#fillMenu2,#fillBld')&&!/^(add details|\u00d7|x|close)$/i.test(e.textContent.trim()));if(n)return n.textContent.trim();}
const va=[...document.querySelectorAll('a,button,span,div,p')].find(e=>e.textContent.trim()==='View on Map'&&![...e.children].some(c=>c.textContent.trim()==='View on Map'));let p=va;
while(p&&p!==document.body){const t=[...p.querySelectorAll('*')].filter(e=>!e.children.length&&e.textContent.trim()&&!/view on map|^id\s*:|^[\u00b7|\s]+$/i.test(e.textContent.trim()));if(t.length)return t[0].textContent.trim();p=p.parentElement;}const nl=label('poiname');const nf=nl&&fields().find(e=>after(nl,e));const nv=nf&&nf.value.trim();return nv&&nv!=='NA'?nv:'';};
const goApp=u=>{const a=document.createElement('a');a.href=u;a.style.display='none';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500);};
function mapsFallback(web,lbl){let left=false;const onHide=()=>{left=true;};document.addEventListener('visibilitychange',onHide);window.addEventListener('blur',onHide);
setTimeout(()=>{document.removeEventListener('visibilitychange',onHide);window.removeEventListener('blur',onHide);if(left||document.hidden)return;
const b=document.createElement('a');b.href=web;b.target='_blank';b.rel='noopener';b.dataset.ftop='1';b.textContent='Google Maps app did not open - tap to search “'+lbl+'” in browser';b.style.cssText='position:fixed;top:10px;left:10px;right:10px;z-index:99999;background:#1a73e8;color:#fff;padding:14px;border-radius:10px;font-size:15px;font-weight:bold;text-decoration:none;display:block';b.style.paddingRight='40px';b.style.position='fixed';b.onclick=()=>setTimeout(()=>b.remove(),100);xBtn(b);swipeAway(b);document.body.appendChild(b);setTimeout(()=>b.remove(),8000);},2500);}
function openMaps(q){q=q.trim();if(!q){toast('POI name not found on this page');return;}
goApp('comgooglemaps://?q='+encodeURIComponent(q));mapsFallback('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q),q);}
function openMapsUrl(u,lbl){if(!/^https:\/\//.test(u)){openMaps(lbl);return;}goApp('comgooglemapsurl://'+u.slice(8));mapsFallback(u,lbl);}
function openGoogle(q){q=q.trim();if(!q){toast('POI name not found on this page');return;}
const u='https://www.google.com/search?q='+encodeURIComponent(q);let w=null;try{w=window.open(u,'_blank');}catch(e){}
if(!w){const b=document.createElement('a');b.href=u;b.target='_blank';b.rel='noopener';b.textContent='Tap to search \u201c'+q+'\u201d on Google';b.style.cssText='position:fixed;top:10px;left:10px;right:10px;z-index:99999;background:#1a73e8;color:#fff;padding:14px;border-radius:10px;font-size:15px;font-weight:bold;text-decoration:none;display:block';b.onclick=()=>setTimeout(()=>b.remove(),100);document.body.appendChild(b);setTimeout(()=>b.remove(),8000);}}
const CATS=["Administrative Region", "Administrative Region-Streets", "Adult Entertainment", "Adult Shop", "Advertising-Marketing, PR and Market Research", "Aerial Tramway", "Airport", "Airport Cargo", "Airport Terminal", "Ambulance Services", "Amusement Park", "Animal Park", "Apartment Rental-Flat Rental", "Aquarium", "Art Museum", "Arts and Crafts Supplies", "Ashram", "ATM", "Attorney", "Automobile Club", "Automobile Dealership-New Cars", "Automobile Dealership-Used Cars", "Auto Parts", "Aviation", "B2B Restaurant Services", "B2B Sales and Services", "Badminton", "Bakery and Baked Goods Store", "Bank", "Banquet Hall", "Barber", "Bar or Pub", "Basketball", "Bay-Harbor", "Beach", "Bed and Breakfast", "Beer Garden", "Bicycle and Bicycle Accessories Shop", "Bicycle Parking", "Bicycle Service", "Bicycle Service and Maintenance", "Bicycle Sharing Location", "Bike Park", "Billiards-Pool Hall", "Bill Payment Service", "Bistro", "Blood Bank", "BMX Shop", "BMX Track", "Boat Ferry", "Boating", "Body of water", "Body Piercing and Tattoos", "Bookstore", "Border Crossing", "Bowling Center", "Brewery", "Building", "Business Facility", "Business Service", "Bus Rapid Transit", "Bus Station", "Bus Stop", "Butcher", "Cafeteria", "Campground", "Camping-Hiking Shop", "Campsite", "Canal", "Canoe-Kayak Shop", "Cargo Center", "Cargo Transportation", "Car Repair", "Car Repair-Service", "Car Wash-Detailing", "Casino", "Castle", "Casual Dining", "Catering and Other Food Services", "Cellphone Parking Lot", "Cemetery", "Check Cashing Service-Currency Exchange", "Children's Apparel", "Children's Museum", "Chiropractor", "Church", "Cigar and Tobacco Shop", "Cinema", "City Hall", "City, Town or Village", "Civic-Community Center", "Clothing and Accessories", "Clubhouse", "Coaching Institute", "Cocktail Lounge", "Coffee Shop", "Coffee-Tea", "Collective Community", "Commercial Services", "Communication-Media", "Commuter Rail Station", "Commuter Train", "Complete Rest Area", "Computer and Software", "Construction", "Consumer Electronics Store", "Consumer Goods", "Consumer Services", "Convenience Store", "Convention-Exhibition Center", "County Council", "Couriers", "Courthouse", "COVID-19 Testing Site", "Crematorium", "Cross Country Ski Shop", "Customer Care-Service Center", "Dairy Goods", "Dancing", "Deli", "Delivery Entrance", "Dentist-Dental Office", "Department Store", "Discount Store", "Distillery", "Diving Center", "Doughnut Shop", "Drugstore", "Drugstore or Pharmacy", "Dry Cleaning and Laundry", "Education Facility", "Electrical", "Embassy", "Emission Testing", "Engineering and Scientific Services", "Entertainment and Recreation", "Entertainment Electronics", "EV Battery Swap Station", "EV Charging Station", "Event Spaces", "Facilities", "Family-General Practice Physicians", "Farming", "Fast Food", "Ferry Terminal", "Finance and Insurance", "Financial Investment Firm", "Fine Arts", "Fine Dining", "Fire Department", "Fitness-Health Club", "Floor and Carpet", "Florist", "Flowers and Jewelry", "Food-Beverage Specialty Store", "Food Market-Stall", "Food Production", "Forest, Heath or Other Vegetation", "Fueling Station", "Funeral Director", "Furniture Store", "Gallery", "Gambling-Lottery-Betting", "Garden", "Garden Center", "General Merchandise", "Gift, Antique and Art", "Glass and Window", "Golf Course", "Golf Practice Range", "Government Office", "Government or Community Facility", "Grocery", "Guest House", "Gurdwara", "Hair and Beauty", "Hair Salon", "Hamlet", "Hardware, House and Garden", "Healthcare and Healthcare Support Services", "Higher Education", "Highway Exit", "Historical Monument", "History Museum", "Hockey", "Holiday Park", "Home Improvement-Hardware Store", "Home Specialty Store", "Hospital", "Hospital Emergency Room", "Hospital or Health Care Facility", "Hostel", "Hotel", "Hotel or Motel", "Human Resources and Recruiting Services", "Hunting-Fishing Shop", "Hydrogen Fueling Station", "Ice Skating Rink", "Inclined Rail", "Indoor Ski", "Indoor Sports", "Industrial Zone", "Interior and Exterior Design", "Internet Cafe", "Intersection", "Investigation Services", "Island", "IT and Office Equipment Services", "Jazz Club", "Jeweler", "Karaoke", "Kindergarten and Childcare", "Lake", "Landmark-Attraction", "Landscaping Services", "Language Studies", "Legal Services", "Leisure", "Library", "Lightrail", "Live Entertainment-Music", "Loading Dock", "Loading Zone", "Local Transit", "Locksmiths and Security Systems Services", "Lodging", "Lottery Booth", "Lumber", "Maid Services", "Major Appliance", "Management and Consulting Services", "Manufacturing", "Marina", "Market", "Marriage and Match Making Services", "Medical Services-Clinics", "Meeting Point", "Men's Apparel", "Military Base", "Mining", "Mobile Retailer", "Mobile Service Center", "Modeling Agencies", "Money Transferring Service", "Monorail", "Mosque", "Motel", "Motorcycle Accessories", "Motorcycle Dealership", "Motorcycle, Moped and Scooter Parking", "Motorcycle Service and Maintenance", "Motorway Service Rest Area", "Mountain or Hill", "Mountain Passes", "Mountain Peaks", "Mover", "Museum", "Nail Salon", "Named Intersection-Chowk", "Named Place", "Natural and Geographical", "Neighborhood", "Night Club", "Nightlife-Entertainment", "Non-Store Retailers", "Nursing Home", "Office Supply and Services Store", "Off Road Trailhead", "Off-Road Vehicle Area", "Optical", "Organizations and Societies", "Other Bookshop", "Other Library", "Other Place of Worship", "Outdoor Area-Complex", "Outdoor-Recreation", "Outdoor Service", "Pagoda", "Paint Store", "Park and Ride", "Parking", "Parking and Restroom Only Rest Area", "Parking Garage-Parking House", "Parking Lot", "Parking Only Rest Area", "Park-Recreation Area", "Pawnshop", "Performing Arts", "Pet Care", "Petrol-Gasoline Station", "Pet Supply", "Pharmacy", "Photography", "Plumbing", "Police Box", "Police Services-Security", "Police Station", "Postal Area", "Post Office", "Power Equipment Dealer", "Printing and Publishing", "Property Management", "Psychiatric Institute", "Public Administration", "Public Restroom-Toilets", "Public Sports Airport", "Public Transit Access", "Race Track", "Racquetball Court", "Rail Ferry", "Rail Yard", "Ranger Station", "Real Estate Services", "Record, CD and Video", "Recreation Center", "Recycling Center", "Registration Office", "Religious Place", "Rental and Leasing", "Rental Car Agency", "Repair and Maintenance Services", "Repair Service", "Reservoir", "Residential Area-Building", "Rest Area", "Restaurant", "River", "Road Assistance", "Rugby", "Running Track", "Running-Walking Shop", "RV Parks", "Ryokan", "Scenic Overlook Rest Area", "Scenic Point", "School", "Science Museum", "Seaport-Harbour", "Shoes-Footwear", "Shooting Range", "Shopping Mall", "Short-Time Motel", "Shrine", "Skate Shop", "Ski Lift", "Ski Resort", "Ski Shop", "Snowboard Shop", "Soccer Club", "Social Service", "Specialty Clothing Store", "Specialty Food Store", "Specialty Store", "Specialty Trade Contractors", "Sporting Goods Store", "Sporting Instruction and Camps", "Sports Activities", "Sports Complex-Stadium", "Sports Facility-Venue", "Sports Field", "Squash Court", "Storage", "Street or Square", "Surf Shop", "Sweet Shop", "Swimming Pool", "Synagogue", "Tack Shop", "Tailor and Alteration", "Take Out and Delivery Only", "Tanning Salon", "Taqueria", "Taxi Stand", "Tax Service", "Tea House", "Telephone Service", "Temple", "Tennis Court", "Theatre, Music and Culture", "Therapist", "Tire Repair", "Tollbooth", "Tourist Attraction", "Tourist Information", "Towing Service", "Toy Store", "Trailhead", "Training and Development", "Train Station", "Translation and Interpretation Services", "Transportation Service", "Travel Agent-Ticketing", "Truck Dealership", "Truck Parking", "Truck Repair", "Truck-Semi Dealer-Services", "Truck Stop-Plaza", "Truck Wash", "Underground Train-Subway", "Undersea Feature", "Used-Second Hand Merchandise Stores", "Utilities", "Van Repair", "Vaping Store", "Variety Store", "Veterinarian", "Video and Game Rental", "Video Arcade-Game Room", "Warehouse-Wholesale Store", "Waste and Sanitary", "Waterfall", "Water Park", "Water Transit", "Wedding Services and Bridal Studio", "Weigh Station", "Wellness Center and Services", "Wild Animal Park", "Wildlife Refuge", "Wine and Liquor", "Winery", "Women's Apparel", "Zoo"];
const KW=[
[/ทันต|dental|dentist|ฟัน/i,['Dentist-Dental Office']],
[/สัตวแพทย์|รักษาสัตว์|vet\b|veterinar|pet ?hospital/i,['Veterinarian']],
[/โรงพยาบาล|hospital|รพ\./i,['Hospital','Hospital or Health Care Facility']],
[/คลินิก|clinic|เวชกรรม|medical|แพทย์/i,['Medical Services-Clinics','Healthcare and Healthcare Support Services']],
[/ร้านยา|เภสัช|ขายยา|pharma|drug ?store|boots|watsons/i,['Pharmacy','Drugstore or Pharmacy']],
[/บาร์เบอร์|barber|ตัดผมชาย/i,['Barber']],
[/ซาลอน|salon|เสริมสวย|ทำผม|ตัดผม|hair/i,['Hair Salon','Hair and Beauty']],
[/เล็บ|nail/i,['Nail Salon']],
[/นวด|massage|มาสสาจ|มาสาจ|แมสสาจ|สปา|spa\b/i,['Wellness Center and Services','Hair and Beauty']],
[/ความงาม|beauty|aesthetic|ผิวหนัง|skin|เลเซอร์|laser/i,['Medical Services-Clinics','Hair and Beauty']],
[/ฟิตเนส|fitness|\bgym\b|ยิม|anytime|muay|มวย|โยคะ|yoga/i,['Fitness-Health Club','Sports Activities']],
[/ชาบู|สุกี้|shabu|suki|หมูกระทะ|ปิ้งย่าง|bbq|บุฟเฟ่ต์|buffet|ซูชิ|sushi|ราเมน|ramen|ก๋วยเตี๋ยว|noodle|ข้าวมัน|ตามสั่ง|ส้มตำ|ร้านอาหาร|restaurant|อาหาร|ครัว|kitchen|diner|steak|สเต็ก|izakaya|pizza|พิซซ่า/i,['Restaurant','Casual Dining']],
[/kfc|mcdonald|แมคโดนัลด์|burger|เบอร์เกอร์|fried chicken|ไก่ทอด|subway|fast ?food/i,['Fast Food']],
[/เบเกอรี่|bakery|ขนมปัง|bread|เค้ก|cake|puff|pie\b|พาย|croissant|ครัวซอง/i,['Bakery and Baked Goods Store']],
[/คาเฟ่|cafe|café|กาแฟ|coffee|amazon|อเมซอน|starbucks|สตาร์บัคส์|espresso/i,['Coffee Shop','Coffee-Tea']],
[/ชานม|bubble|boba|ไข่มุก|ชาไทย|\btea\b|ชา\b/i,['Coffee-Tea','Tea House']],
[/ขนมหวาน|dessert|sweet|ไอติม|ไอศกรีม|ice ?cream|บิงซู|bingsu|ขนม/i,['Sweet Shop']],
[/บาร์\b|\bbar\b|\bpub\b|ผับ|beer|เบียร์/i,['Bar or Pub']],
[/คาราโอเกะ|karaoke/i,['Karaoke']],
[/เซเว่น|7-?eleven|seven ?eleven|sewen|ilefawen|eleven|แฟมิลี่มาร์ท|family ?mart|lawson|ลอว์สัน|มินิมาร์ท|mini ?mart|convenience|cj ?more|ซีเจ/i,['Convenience Store']],
[/ซุปเปอร์|supermarket|super ?market|tops|ท็อปส์|lotus|โลตัส|big ?c|บิ๊กซี|grocery|ของชำ|โชห่วย|villa market/i,['Grocery']],
[/ตลาด|market/i,['Market','Food Market-Stall']],
[/โรงแรม|hotel/i,['Hotel','Hotel or Motel']],
[/โฮสเทล|hostel/i,['Hostel']],
[/เกสต์|guest ?house/i,['Guest House']],
[/อพาร์ท|apartment|ideo|ไอดีโอ|ศุภาลัย|supalai|lumpini|ลุมพินี|แมนชั่น|mansion|หอพัก|ห้องพัก|residence|เรสซิเดนซ์|คอนโด|condo/i,['Apartment Rental-Flat Rental','Residential Area-Building']],
[/\batm\b|ตู้เอทีเอ็ม/i,['ATM']],
[/ธนาคาร|\bbank\b|กสิกร|ไทยพาณิชย์|กรุงไทย|กรุงศรี|ออมสิน|ธ\.ก\.ส|scb|kbank|ktb|krungsri|ttb|uob|cimb/i,['Bank']],
[/แลกเงิน|exchange|superrich|ซุปเปอร์ริช/i,['Check Cashing Service-Currency Exchange']],
[/ประกัน|insurance/i,['Finance and Insurance']],
[/สินเชื่อ|ลีสซิ่ง|leasing|เงินด่วน|loan|finance/i,['Finance and Insurance','Financial Investment Firm']],
[/โรงรับจำนำ|จำนำ|pawn/i,['Pawnshop']],
[/ทนาย|lawyer|law ?firm|legal|กฎหมาย/i,['Legal Services','Attorney']],
[/บัญชี|accounting|audit|ภาษี|\btax\b/i,['Tax Service','Business Service']],
[/อสังหา|real ?estate|property|พร็อพเพอร์ตี้/i,['Real Estate Services','Property Management']],
[/ท่องเที่ยว|travel|\btour\b|ทัวร์|ticket|ตั๋ว/i,['Travel Agent-Ticketing']],
[/อนุบาล|kindergarten|nursery|เนอสเซอรี่|daycare|เด็กเล็ก/i,['Kindergarten and Childcare']],
[/มหาวิทยาลัย|university|วิทยาลัย|college/i,['Higher Education']],
[/ภาษา|language|english|อังกฤษ|จีน|ญี่ปุ่น/i,['Language Studies','Coaching Institute']],
[/กวดวิชา|ติว|tutor|academy|อะคาเดมี่|สถาบัน|institute|learning|เรียน/i,['Coaching Institute','Education Facility']],
[/โรงเรียน|school/i,['School','Education Facility']],
[/สถานทูต|embassy/i,['Embassy']],
[/ตำรวจ|police|สน\./i,['Police Station','Police Services-Security']],
[/ไปรษณีย์|post ?office|thailand ?post/i,['Post Office']],
[/สำนักงานเขต|กรม|กระทรวง|ministry|department of|สำนักงาน.*(ส่งเสริม|แห่งชาติ|ราชการ)|การไฟฟ้า|การประปา|government/i,['Government Office','Public Administration']],
[/วัด|temple/i,['Temple']],[/โบสถ์|church/i,['Church']],[/มัสยิด|mosque/i,['Mosque']],[/ศาลเจ้า|shrine|ศาลพระภูมิ/i,['Shrine']],
[/kerry|flash ?express|j&t|เคอรี่|แฟลช|ขนส่ง|courier|ems|dhl|fedex/i,['Couriers','Cargo Transportation']],
[/มือถือ|mobile|โทรศัพท์|\bphone\b|\bais\b|true ?move|ทรู|dtac|ดีแทค/i,['Telephone Service','Consumer Electronics Store']],
[/คอมพิวเตอร์|computer|notebook|โน้ตบุ๊ก|\bit\b|ไอที|software/i,['Computer and Software','IT and Office Equipment Services']],
[/ไฟฟ้า|electronic|electric|เครื่องใช้ไฟฟ้า|appliance/i,['Consumer Electronics Store','Major Appliance']],
[/รองเท้า|shoe|sneaker/i,['Shoes-Footwear']],
[/แว่น|optic|eyewear|lens|เลนส์|คอนแทค/i,['Optical']],
[/ทอง|jewel|เพชร|gold|จิวเวลรี่/i,['Jeweler']],
[/เสื้อผ้า|fashion|แฟชั่น|clothing|boutique|บูติก|apparel|ชุด|เสื้อ|กางเกง/i,['Clothing and Accessories','Specialty Clothing Store']],
[/ตัดเสื้อ|tailor|ซ่อมผ้า|แก้ผ้า/i,['Tailor and Alteration']],
[/ดอกไม้|flower|florist/i,['Florist']],
[/หนังสือ|book/i,['Bookstore']],
[/เครื่องเขียน|stationery|ถ่ายเอกสาร|copy|print|พิมพ์/i,['Office Supply and Services Store','Printing and Publishing']],
[/ซักรีด|ซักผ้า|ซักแห้ง|laundry|wash ?&? ?dry|otteri|หยอดเหรียญ/i,['Dry Cleaning and Laundry']],
[/อู่|ซ่อมรถ|car ?repair|garage|car ?care|คาร์แคร์/i,['Car Repair','Car Wash-Detailing']],
[/มอเตอร์ไซค์|motorcycle|มอไซค์|honda|yamaha/i,['Motorcycle Service and Maintenance','Motorcycle Dealership']],
[/จักรยาน|bicycle/i,['Bicycle and Bicycle Accessories Shop']],
[/ปั๊ม|ptt|ปตท|shell|เชลล์|bangchak|บางจาก|esso|caltex|gas ?station/i,['Petrol-Gasoline Station']],
[/ที่จอดรถ|จอดรถ|parking/i,['Parking','Parking Lot']],
[/สัตว์เลี้ยง|pet ?shop|pet\b|อาหารสัตว์|grooming|อาบน้ำสัตว์/i,['Pet Supply','Pet Care']],
[/บุหรี่ไฟฟ้า|vape|vaping/i,['Vaping Store']],[/บุหรี่|tobacco|cigar/i,['Cigar and Tobacco Shop']],
[/สุรา|เหล้า|wine|ไวน์|liquor/i,['Wine and Liquor']],
[/ล็อตเตอรี่|ลอตเตอรี่|หวย|lottery/i,['Lottery Booth']],
[/ห้าง|shopping ?mall|\bmall\b|plaza|พลาซ่า/i,['Shopping Mall']],
[/อาคาร|building|tower|ทาวเวอร์/i,['Building','Business Facility']],
[/บริษัท|company|co\.?,? ?ltd|จำกัด|ห้างหุ้นส่วน|หจก|corporation|group/i,['Business Service','Commercial Services']],
[/ป้ายรถเมล์|bus ?stop/i,['Bus Stop']],[/สถานี|bts|mrt|station/i,['Public Transit Access','Lightrail']],
[/ร้าน|shop|store/i,['Specialty Store','Variety Store']]
];
const suggestCats=n=>{const r=[];for(const [re,cs] of KW)if(re.test(n||''))for(const c of cs)if(!r.includes(c))r.push(c);return r.slice(0,4);};
const TH_I={'ก':'k','ข':'kh','ฃ':'kh','ค':'kh','ฅ':'kh','ฆ':'kh','ง':'ng','จ':'ch','ฉ':'ch','ช':'ch','ซ':'s','ฌ':'ch','ญ':'y','ฎ':'d','ฏ':'t','ฐ':'th','ฑ':'th','ฒ':'th','ณ':'n','ด':'d','ต':'t','ถ':'th','ท':'th','ธ':'th','น':'n','บ':'b','ป':'p','ผ':'ph','ฝ':'f','พ':'ph','ฟ':'f','ภ':'ph','ม':'m','ย':'y','ร':'r','ล':'l','ว':'w','ศ':'s','ษ':'s','ส':'s','ห':'h','ฬ':'l','อ':'','ฮ':'h'};
const TH_F={'ก':'k','ข':'k','ค':'k','ฆ':'k','ง':'ng','จ':'t','ช':'t','ซ':'t','ญ':'n','ฎ':'t','ฏ':'t','ฐ':'t','ฑ':'t','ฒ':'t','ณ':'n','ด':'t','ต':'t','ถ':'t','ท':'t','ธ':'t','น':'n','บ':'p','ป':'p','พ':'p','ฟ':'p','ภ':'p','ม':'m','ย':'i','ร':'n','ล':'n','ว':'o','ศ':'t','ษ':'t','ส':'t','ฬ':'n'};
function thRom(txt){
let t=(txt||'').replace(/[่-๋ํ]/g,'').replace(/[ก-ฮ][ิุ]?์/g,'').replace(/ฯ/g,'');
t=t.replace(/(\S+)\s*ๆ/g,'$1 $1');
const C='ก-ฮ',V='ะัาำิีึืุู็';
const isC=c=>!!c&&c>='ก'&&c<='ฮ';const isV=c=>!!c&&V.includes(c);
const clu=(s,i)=>{const a=s[i],b=s[i+1];if(!isC(a))return null;
if(b&&'กขคตปพผบ'.includes(a)&&'รลว'.includes(b)&&!(b==='ร'&&s[i+2]==='ร')&&(b==='ว'?isV(s[i+2]):(isV(s[i+2])||isC(s[i+2])||'เแโใไ'.includes(s[i+2]||'x'))))return [TH_I[a]+(b==='ร'?'r':b==='ล'?'l':'w'),2];
if(b&&a==='ห'&&'งญนมยรลว'.includes(b))return [TH_I[b],2];
if(a==='อ'&&b==='ย')return ['y',2];
return [TH_I[a],1];};
const fin=(s,i)=>{const c=s[i];if(!isC(c)||!(c in TH_F))return null;const n=s[i+1]||'';if(isV(n))return null;if(n==='อ'&&!isC(s[i+2]))return null;if(n==='ร'&&s[i+2]==='ร')return null;return [TH_F[c],1];};
let out='',i=0;const s=t;
while(i<s.length){const c=s[i];
if(!(c>='฀'&&c<='๿')){out+=c;i++;continue;}
let pre='';if('เแโใไ'.includes(c)){pre=c;i++;}
const cl=clu(s,i);if(!cl){i++;continue;}let [ini,n]=cl;i+=n;let v='',f='';
const nx=s[i]||'',nx2=s[i+1]||'';
const takeF=()=>{const r=fin(s,i);if(r){f=r[0];i+=r[1];}};
if(pre==='เ'){
 if(nx==='า'&&nx2==='ะ'){v='o';i+=2;}
 else if(nx==='า'){v='ao';i++;}
 else if(nx==='ี'&&nx2==='ย'){v='ia';i+=2;if(s[i]==='ะ')i++;else takeF();}
 else if(nx==='ื'&&nx2==='อ'){v='uea';i+=2;if(s[i]==='ะ')i++;else takeF();}
 else if(nx==='อ'){v='oe';i++;if(s[i]==='ะ')i++;else takeF();}
 else if(nx==='ิ'){v='oe';i++;takeF();}
 else if(nx==='ะ'){v='e';i++;}
 else if(nx==='็'){v='e';i++;takeF();}
 else {v='e';takeF();}
}else if(pre==='แ'){if(nx==='ะ'){v='ae';i++;}else{if(nx==='็')i++;v='ae';takeF();}}
else if(pre==='โ'){if(nx==='ะ'){v='o';i++;}else{v='o';takeF();}}
else if(pre==='ใ'||pre==='ไ'){v='ai';if(s[i]==='ย'&&!isV(s[i+1]))i++;}
else if(nx==='ั'&&nx2==='ว'){v='ua';i+=2;if(s[i]==='ะ')i++;else takeF();}
else if(nx==='ั'){v='a';i++;takeF();}
else if(nx==='า'){v='a';i++;takeF();}
else if(nx==='ำ'){v='am';i++;}
else if(nx==='ิ'||nx==='ี'){v='i';i++;takeF();}
else if(nx==='ึ'||nx==='ื'){v='ue';i++;if(s[i]==='อ'&&!isV(s[i+1]))i++;takeF();}
else if(nx==='ุ'||nx==='ู'){v='u';i++;takeF();}
else if(nx==='ะ'){v='a';i++;}
else if(nx==='็'){i++;v='o';takeF();}
else if(nx==='ร'&&nx2==='ร'){i+=2;const r=fin(s,i);if(r){v='a';f=r[0];i+=r[1];}else{v='a';f='n';}}
else if(nx==='อ'&&!isV(nx2)){v='o';i++;takeF();}
else if(nx==='ว'&&isC(nx2)&&!isV(s[i+2])){v='ua';i++;takeF();}
else {const r=fin(s,i);if(r){v='o';f=r[0];i+=r[1];}else v='a';}
if(ini===''&&v==='')continue;
out+=ini+v+f;}
return out.replace(/\s+/g,' ').trim().split(' ').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}
const OURS='#fillMenu,#fillMenu2,#fillBld,#nameCat,#pasteBox,#catSug,#trIcoN,#trIcoT,#trIcoG,#prevAddr,#statBox,#fillBtn,#statBar';
const RKEY='fillRecentCat',AKEY='fillPrevAddr';
const getRecent=()=>{try{return JSON.parse(localStorage.getItem(RKEY))||[];}catch(e){return [];}};
const pushRecent=c=>{if(!c)return;const a=[c,...getRecent().filter(x=>x!==c)].slice(0,6);try{localStorage.setItem(RKEY,JSON.stringify(a));}catch(e){}};
const curCat=()=>{const cl=label('category');if(!cl)return '';const e=[...document.querySelectorAll('body *')].find(e=>after(cl,e)&&!cl.contains(e)&&!e.children.length&&e.textContent.trim()&&!e.closest(OURS));const t=e&&e.textContent.trim();return t&&CATS.includes(t)?t:'';};
const AF=['streetname','housenumber','province','city','district','subdistrict','postalcode'];
const readAddr=()=>{const o={};for(const k of AF){const l=label(k),f=l&&fields().find(e=>after(l,e));if(f)o[k]=f.value.trim();}return o;};
const getPrevAddr=()=>{try{return JSON.parse(localStorage.getItem(AKEY));}catch(e){return null;}};
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('button,a');if(!b||b.closest(OURS)||b.id==='fillBtn')return;if(!/^(next|review answers|continue|submit)\b/i.test(b.textContent.trim()))return;
try{if(label('streetname')){const a=readAddr();if(a.streetname&&a.streetname!=='NA')localStorage.setItem(AKEY,JSON.stringify(a));}}catch(_){}try{pushRecent(curCat());}catch(_){}},true);
function addPrevBtn(){const l=label('streetname');if(!l)return;const P=getPrevAddr();let b=l.querySelector('#prevAddr');if(!P||!P.streetname){if(b)b.remove();return;}if(b)return;
b=document.createElement('span');b.id='prevAddr';b.setAttribute('role','button');b.textContent='↻ ก่อนหน้า';b.style.cssText='float:right;display:inline-flex;align-items:center;height:30px;padding:0 12px;margin:-4px 0 0 8px;border-radius:15px;background:#e0f2f1;color:#00695c;font-size:13px;font-weight:bold;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none';
['pointerdown','mousedown','touchstart'].forEach(t=>b.addEventListener(t,e=>{e.stopPropagation();b.style.background='#b2dfdb';}));['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>{b.style.background='#e0f2f1';}));
b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const P2=getPrevAddr();if(!P2)return;const m={};for(const k of AF)if(P2[k])m[k]=P2[k];const done=[],skip=[];run(m,true,done,skip);toast('↻ Previous address\n'+P2.streetname+(P2.housenumber?' · '+P2.housenumber:''));});l.appendChild(b);}
async function setCategory(cat){const cl=label('category');if(!cl)return false;
const cur=[...document.querySelectorAll('body *')].find(e=>after(cl,e)&&!cl.contains(e)&&!e.children.length&&e.textContent.trim()&&!e.closest(OURS));
if(cur&&cur.textContent.trim()===cat){pushRecent(cat);return true;}
const findS=()=>[...document.querySelectorAll('input[placeholder*="search" i]')].find(e=>!e.closest(OURS));
let s=findS();
if(!s){const tr=[...document.querySelectorAll('button,[role=combobox],[aria-haspopup]')].find(e=>after(cl,e)&&!cl.contains(e)&&!e.closest(OURS)&&e.id!=='fillBtn')||cur;if(tr)tap(tr);await sleep(450);s=findS();}
if(s){set(s,cat);await sleep(450);}
const o=leaf(cat,s||cl).find(e=>!e.closest('input,'+OURS));if(o){tap(o);pushRecent(cat);return true;}return false;}
const EN2TH={the:'เดอะ',shop:'ช็อป',store:'สโตร์',coffee:'คอฟฟี่',cafe:'คาเฟ่',café:'คาเฟ่',clinic:'คลินิก',dental:'เดนทัล',dentist:'เดนทิสท์',beauty:'บิวตี้',salon:'ซาลอน',spa:'สปา',massage:'มาสสาจ',hotel:'โฮเทล',hostel:'โฮสเทล',plaza:'พลาซ่า',mall:'มอลล์',center:'เซ็นเตอร์',centre:'เซ็นเตอร์',one:'วัน',century:'เซ็นจูรี่',movie:'มูฟวี่',tower:'ทาวเวอร์',dtac:'ดีแทค',ais:'เอไอเอส',true:'ทรู',seven:'เซเว่น',eleven:'อีเลฟเว่น','7-eleven':'เซเว่นอีเลฟเว่น',family:'แฟมิลี่',mart:'มาร์ท',kfc:'เคเอฟซี',"mcdonald's":'แมคโดนัลด์',mcdonalds:'แมคโดนัลด์',starbucks:'สตาร์บัคส์',amazon:'อเมซอน',tops:'ท็อปส์',lotus:'โลตัส',"lotus's":'โลตัส',fitness:'ฟิตเนส',gym:'ยิม',anytime:'เอนี่ไทม์',victory:'วิคตอรี่',monument:'มอนูเมนต์',bakery:'เบเกอรี่',house:'เฮาส์',home:'โฮม',little:'ลิตเติ้ล',grand:'แกรนด์',mom:'มัม',noodle:'นู้ดเดิ้ล',noodles:'นู้ดเดิ้ล',sushi:'ซูชิ',ramen:'ราเมน',shabu:'ชาบู',bar:'บาร์',pub:'ผับ',restaurant:'เรสเตอรองต์',kitchen:'คิทเช่น',studio:'สตูดิโอ',nail:'เนล',nails:'เนลส์',hair:'แฮร์',cut:'คัท',smile:'สไมล์',smiles:'สไมล์',all:'ออล',lens:'เลนส์',optic:'ออพติก',optical:'ออพติคอล',perfect:'เพอร์เฟคท์',bank:'แบงก์',express:'เอ็กซ์เพรส',mini:'มินิ',big:'บิ๊ก',c:'ซี',king:'คิง',power:'พาวเวอร์',ideo:'ไอดีโอ',q:'คิว',phayathai:'พญาไท',phaya:'พญา',thai:'ไทย',ratchathewi:'ราชเทวี',ratchawithi:'ราชวิถี',and:'แอนด์','&':'แอนด์',of:'ออฟ',pie:'พาย',puff:'พัฟ',fortune:'ฟอร์จูน',suki:'สุกี้',teenoi:'ตี๋น้อย',tea:'ที',milk:'มิลค์',bubble:'บับเบิ้ล',burger:'เบอร์เกอร์',pizza:'พิซซ่า',chicken:'ชิคเก้น',fried:'ฟรายด์',green:'กรีน',happy:'แฮปปี้',lucky:'ลัคกี้',golden:'โกลเด้น',gold:'โกลด์',city:'ซิตี้',park:'พาร์ค',place:'เพลส',residence:'เรสซิเดนซ์',condo:'คอนโด',mobile:'โมบาย',phone:'โฟน',service:'เซอร์วิส',services:'เซอร์วิส',market:'มาร์เก็ต',food:'ฟู้ด',street:'สตรีท',fast:'ฟาสต์',area1:'แอเรียวัน',area:'แอเรีย',drinks:'ดริ๊งค์',drink:'ดริ๊งค์',steak:'สเต็ก',coffeeshop:'คอฟฟี่ช็อป',company:'คอมพานี',group:'กรุ๊ป',international:'อินเตอร์เนชั่นแนล',school:'สคูล',academy:'อะคาเดมี่',english:'อิงลิช',language:'แลงเกวจ',learning:'เลิร์นนิ่ง',center1:'เซ็นเตอร์วัน',boutique:'บูติก',fashion:'แฟชั่น',style:'สไตล์',shoes:'ชูส์',watch:'วอทช์',gadget:'แกดเจ็ต',it:'ไอที',computer:'คอมพิวเตอร์',print:'พริ้นท์',copy:'ก๊อปปี้',laundry:'ลอนดรี้',wash:'วอช',care:'แคร์',pet:'เพ็ท',dog:'ด็อก',cat:'แคท',vet:'เว็ท',pharmacy:'ฟาร์มาซี',drug:'ดรัก',health:'เฮลท์',medical:'เมดิคอล',hospital:'ฮอสพิทอล',skin:'สกิน',laser:'เลเซอร์',aesthetic:'เอสเธติก',wellness:'เวลเนส',yoga:'โยคะ',muay:'มวย',boxing:'บ็อกซิ่ง',karaoke:'คาราโอเกะ',lounge:'เลาจน์',club:'คลับ',hub:'ฮับ',co:'โค',ltd:'แอลทีดี',inc:'อิงค์'};
const hasTH=t=>/[฀-๿]/.test(t||''),hasEN=t=>/[A-Za-z]/.test(t||'');
const E2T=(()=>{const ON={Q:'คว',S:'ซ',str:'สตร',spr:'สปร',scr:'สกร',thr:'ธร',chr:'คร',sch:'สค',bl:'บล',br:'บร',cl:'คล',cr:'คร',dr:'ดร',fl:'ฟล',fr:'ฟร',gl:'กล',gr:'กร',pl:'พล',pr:'พร',tr:'ทร',st:'สต',sp:'สป',sk:'สก',sc:'สก',sm:'สม',sn:'สน',sw:'สว',sl:'สล',tw:'ทว',dw:'ดว',kn:'น',wr:'ร',wh:'ว',qu:'คว',th:'ท',ch:'ช',sh:'ช',ph:'ฟ',ck:'ค',gh:'ก',b:'บ',c:'ค',d:'ด',f:'ฟ',g:'ก',h:'ฮ',j:'จ',k:'ค',l:'ล',m:'ม',n:'น',p:'พ',q:'ค',r:'ร',s:'ส',t:'ท',v:'ว',w:'ว',x:'ซ',y:'ย',z:'ซ'};
const CO={S:'ซ',ng:'ง',nk:'งก์',ck:'ค',ch:'ช',sh:'ช',th:'ธ',ph:'ฟ',ss:'ส',ll:'ล',ff:'ฟ',tt:'ท',pp:'ป',dd:'ด',gg:'ก',mm:'ม',nn:'น',zz:'ซ',b:'บ',c:'ค',d:'ด',f:'ฟ',g:'ก',j:'จ',k:'ค',l:'ล',m:'ม',n:'น',p:'ป',q:'ค',r:'ร์',s:'ส',t:'ท',v:'ฟ',x:'กซ์',z:'ซ'};
const mapSeq=(s,T)=>{let o='',i=0;while(i<s.length){let hit=false;for(const L of [3,2,1]){const k=s.substr(i,L);if(k.length===L&&T[k]!==undefined){o+=T[k];i+=L;hit=true;break;}}if(!hit)i++;}return o;};
const isV=c=>'aeiou'.includes(c);
function word(w){w=w.toLowerCase().replace(/[^a-z]/g,'');if(!w)return '';
let suf='';if(/tion$/.test(w)){suf='ชั่น';w=w.slice(0,-4);if(!w)return suf;}
const magic=/[aeiou][^aeiouy]e$/.test(w)&&w.length>3;
let s=w.replace(/qu/g,'Q').replace(/c(?=[eiy])/g,'S').replace(/ay/g,'ai').replace(/ey/g,'ei').replace(/oy/g,'oi').replace(/aw/g,'au').replace(/([^aeiou])e$/,'$1').replace(/y(?=[^aeiou]|$)/g,'Y');
if(!/[aeiouY]/.test(s))return mapSeq(s,ON)+suf;
const parts=[];let re=/([^aeiouY]*)([aeiouY]+)/g,m,last=0;
while((m=re.exec(s))){parts.push({on:m[1],v:m[2]});last=re.lastIndex;}
let tail=s.slice(last);
for(let i=0;i<parts.length;i++){const nx=parts[i+1];if(!nx)break;let c=nx.on;let keep=c;
if(c.length>=2){const two=c.slice(-2),three=c.slice(-3);let on=c.slice(-1);if(ON[three]&&c.length>3)on=three;else if(ON[two]&&!(CO[two]&&c.length===2&&['ng','ck','ss','ll','ff','tt','pp','dd','mm','nn'].includes(two)))on=two;else if(['ng','ck','ss','ll','ff','tt','pp','dd','mm','nn','zz','gg'].includes(two)){on=c.slice(-1);}
parts[i].co=c.slice(0,c.length-on.length);nx.on=on;}else{parts[i].co='';}}
parts[parts.length-1].co=tail;
let out='';
for(let pi=0;pi<parts.length;pi++){const p=parts[pi];const isLast=pi===parts.length-1;let on=p.on?mapSeq(p.on,ON):'อ';let v=p.v,co=p.co||'';let pre='',post='';
if(co[0]==='r'&&/^(e|i|u|ea|ou)$/.test(v)){pre='เ';post='อร์';co=co.slice(1);}
else if(co[0]==='r'&&v==='a'){post='า';co='r'+co.slice(1);}
else if(co[0]==='r'&&/^(o|oo|ou)$/.test(v)){post='อ';}
else if(/^(ai|ay)$/.test(v)&&(co[0]==='r'||!co)&&p!==parts[parts.length-1]){pre='แ';}
else if(isLast&&magic&&v.length===1){const M={a:['เ',''],i:['ไ',''],o:['โ',''],u:['','ู'],e:['','ี']}[v];pre=M[0];post=M[1];}
else {const closed=!!co;const V0=(v==='a'&&closed&&pi>0)?['','ั']:null;const V={a:closed?['แ','']:['','า'],e:closed?['เ','']:['เ',''],i:closed?['','ิ']:['','ิ'],o:closed?['','็อ']:['โ',''],u:closed?['','ั']:['','ู'],Y:['','ี่'],ee:[ '',isLast&&!co?'ี่':'ี'],eau:['','ิว'],ea:['','ี'],ie:['','ี'],oo:['','ู'],ou:['เ','า'],ow:['เ','า'],ai:['เ','ย์'],ay:['เ','ย์'],oa:['โ',''],oi:['','อย'],oy:['','อย'],au:['','อ'],aw:['','อ'],ei:['เ',''],ey:['เ',''],ue:['','ู'],ui:['','ู'],eu:['','ู'],io:['','ิโอ'],ia:['','ีย'],eo:['','ีโอ']}[v];const VV=V0||V;
if(VV){pre=VV[0];post=VV[1];}else if(false){pre=V[0];post=V[1];}else{post=mapSeq(v,{a:'า',e:'เ',i:'ิ',o:'โ',u:'ู'});}}
let c='';if(co){const f=co.slice(0,2)in CO&&co.length>=2?co.slice(0,2):co[0];c=CO[f]||'';const rest=co.slice(f.length);if(rest){c+=mapSeq(rest,ON);if(!c.endsWith('์'))c+='์';}else if(isLast&&magic&&/^[lSz]$/.test(f))c+='์';}
if(c==='ร์'&&post==='า')c='ร์';
if(pre&&on.length===2&&on[0]==='ส'&&on[1]!=='ต')out+='ส'+pre+on[1]+post+c;else out+=pre+on+post+c;}
return (out+suf).replace(/ร์([ก-ฮ]+)์/g,'ร์$1').replace(/ร์ร์/g,'ร์');}
return t=>(t||'').split(/\s+/).filter(Boolean).map(word).join(' ');})();
const enToTh=en=>{const w=(en||'').trim().split(/\s+/).filter(Boolean);if(!w.length)return '';const out=[];for(const x of w){const k=x.toLowerCase().replace(/^[^a-z0-9&]+|[^a-z0-9&'\-]+$/g,'');if(!k)continue;if(/^\d+$/.test(k)){out.push(k);continue;}const v=EN2TH[k]||E2T(k);if(v)out.push(v);}return out.join(' ');};
const onlyTH=t=>(t||'').replace(/[A-Za-z][A-Za-z0-9&'.\-]*/g,' ').replace(/(^|\s)[^฀-๿\s\d]+(?=\s|$)/g,' ').replace(/\s+/g,' ').trim();
const onlyEN=t=>(t||'').replace(/[฀-๿]+/g,' ').replace(/(^|\s)[^A-Za-z0-9\s]+(?=\s|$)/g,' ').replace(/\s+/g,' ').trim();
const thRomW=th=>{th=(th||'').trim();if(!th)return '';let ws=[th];try{if(window.Intl&&Intl.Segmenter){const sg=new Intl.Segmenter('th',{granularity:'word'});ws=[...sg.segment(th)].filter(x=>x.isWordLike).map(x=>x.segment);}}catch(e){}return ws.map(w=>hasTH(w)?thRom(w):w).filter(Boolean).map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');};
const pairNames=src=>{const th=hasTH(src)?onlyTH(src):'',en=hasEN(src)?onlyEN(src):'';return {en:en||(th?thRomW(th):''),th:th||enToTh(en),enDraft:!en&&!!th,thFromDict:!th&&!!en};};
const gTranslate=t=>{const u='https://translate.google.com/?sl=en&tl=th&op=translate&text='+encodeURIComponent(t);let w=null;try{w=window.open(u,'_blank');}catch(e){}if(!w){const b=document.createElement('a');b.href=u;b.target='_blank';b.rel='noopener';b.textContent='Tap here to open Google Translate';b.style.cssText='position:fixed;top:10px;left:10px;right:10px;z-index:100002;background:#1a73e8;color:#fff;padding:14px;border-radius:10px;font-size:15px;font-weight:bold;text-decoration:none;display:block';b.onclick=()=>setTimeout(()=>b.remove(),100);document.body.appendChild(b);setTimeout(()=>b.remove(),8000);}};
function openNameCat(){
if(!label('poiname')&&!label('category')){toast('Go to the POI Details page first');return;}
const nl=label('poiname'),nf=nl&&fields().find(e=>after(nl,e)),tl=label('transliteration'),tf=tl&&fields().find(e=>after(tl,e));
const fv=nf&&nf.value.trim(),tv=tf&&tf.value.trim();const src=[fv&&fv!=='NA'?fv:'',tv&&tv!=='NA'?tv:''].filter(Boolean).join(' ')||poiName();
const P=pairNames(src);
const ov=document.createElement('div');ov.id='nameCat';ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:100001;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;padding-top:20px';
['pointerdown','mousedown','touchstart','click'].forEach(t=>ov.addEventListener(t,e=>e.stopPropagation()));
const box=document.createElement('div');box.style.cssText='background:#fff;border-radius:16px;padding:14px;width:min(92vw,420px);max-height:86vh;overflow:auto;display:flex;flex-direction:column;gap:6px;font-family:-apple-system,sans-serif;color:#111';
const lab=t=>{const d=document.createElement('div');d.textContent=t;d.style.cssText='font-size:12px;color:#666;margin-top:4px';return d;};
const inp=v=>{const i=document.createElement('input');i.value=v;i.style.cssText='font-size:16px;padding:9px;border:1px solid #ccc;border-radius:8px';return i;};
const warnEl=()=>{const d=document.createElement('div');d.style.cssText='font-size:12px;color:#c62828;min-height:0';return d;};
const srcL=lab('From system: '+src);srcL.style.color='#999';
const iN=inp(P.en),iT=inp(P.th),wN=warnEl(),wT=warnEl();
const chk=()=>{wN.textContent=hasTH(iN.value)?'⚠ POI Name must be English only':(P.enDraft&&iN.value===P.en?'Draft from Thai — please check':'');
wT.textContent=hasEN(iT.value)?'⚠ Transliteration must be Thai only':(!iT.value.trim()?'Empty — tap 🌐 Translate':(P.thFromDict&&iT.value===P.th?'Draft from word list — please check':''));
iN.style.borderColor=hasTH(iN.value)?'#c62828':'#ccc';iT.style.borderColor=hasEN(iT.value)?'#c62828':'#ccc';};
iN.addEventListener('input',()=>{chk();renderSug();});iT.addEventListener('input',()=>{chk();renderSug();});
const tb=document.createElement('button');tb.textContent='\ud83c\udf10 Translate';tb.style.cssText='align-self:flex-start;border:none;border-radius:10px;padding:8px 12px;background:#1a73e8;color:#fff;font-size:14px;font-weight:bold';const doTr=async()=>{const v=iN.value.trim();if(!v){wT.textContent='Type the POI Name first';return;}if(hasTH(v)){const th=onlyTH(v);iT.value=th;iN.value=onlyEN(v)||thRomW(th);chk();renderSug();return;}tb.textContent='Translating…';const r=await toThai(v);tb.textContent='\ud83c\udf10 Translate';if(r.th){iT.value=r.th;P.thFromDict=r.src==='draft';P.th=r.th;chk();renderSug();}else gTranslate(v);};tb.onclick=doTr;
let sel='';const selLine=document.createElement('div');selLine.style.cssText='font-size:15px;font-weight:bold;margin-top:6px';
const showSel=()=>{selLine.textContent='Category: '+(sel||'— (unchanged)');[...box.querySelectorAll('[data-cat]')].forEach(b=>{b.style.background=b.dataset.cat===sel?'#1a73e8':'#f1f3f4';b.style.color=b.dataset.cat===sel?'#fff':'#111';});};
const chip=c=>{const b=document.createElement('button');b.dataset.cat=c;b.textContent=c;b.style.cssText='border:none;border-radius:16px;padding:8px 12px;font-size:14px;background:#f1f3f4;color:#111;text-align:left';b.onclick=()=>{sel=sel===c?'':c;showSel();};return b;};
const sug=document.createElement('div');sug.style.cssText='display:flex;flex-wrap:wrap;gap:6px';
const renderSug=()=>{sug.innerHTML='';const s=[...new Set([...getRecent().slice(0,4),...suggestCats(iN.value+' '+iT.value)])];if(!s.length){const d=document.createElement('div');d.textContent='No suggestion — search below';d.style.cssText='font-size:13px;color:#999';sug.appendChild(d);}s.forEach(c=>sug.appendChild(chip(c)));showSel();};
const iS=inp('');iS.placeholder='Find category…';const res=document.createElement('div');res.style.cssText='display:flex;flex-wrap:wrap;gap:6px;max-height:30vh;overflow:auto';
iS.addEventListener('input',()=>{res.innerHTML='';const q=iS.value.trim().toLowerCase();if(!q)return;CATS.filter(c=>c.toLowerCase().includes(q)).slice(0,30).forEach(c=>res.appendChild(chip(c)));showSel();});
const row=document.createElement('div');row.style.cssText='display:flex;gap:8px;margin-top:8px';
const mk=(t,c,f)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='flex:1;padding:12px;border:none;border-radius:10px;background:'+c+';color:#fff;font-size:15px;font-weight:bold';b.onclick=f;row.appendChild(b);};
mk('Apply','#e30613',async()=>{if(hasTH(iN.value)||hasEN(iT.value)){chk();return;}const n=iN.value.trim(),t=iT.value.trim(),c=sel;ov.remove();const done=[],warn=[];
if(nf&&n){set(nf,n);done.push('name (EN)');}if(tf&&t){set(tf,t);done.push('translit (TH)');}else if(tf)warn.push('Transliteration empty');
if(c){if(await setCategory(c))done.push('category');else warn.push('category not set - pick manually');}
report('[Name] ',done,[],warn);});
mk('Cancel','#555',()=>ov.remove());
box.append(srcL,lab('POI Name (English only)'),iN,wN,lab('Transliteration (Thai only)'),iT,wT,tb,lab('Recent + suggested category'),sug,iS,res,selLine,row);
ov.appendChild(box);document.body.appendChild(ov);chk();renderSug();if(P.thFromDict&&iN.value.trim())doTr();}
const isReview=()=>[...document.querySelectorAll('body *')].some(e=>!e.children.length&&/^review your answers$/i.test(e.textContent.trim()));
const LKEY='fillLast';const getLast=()=>{try{const L=JSON.parse(localStorage.getItem(LKEY));if(L&&((L.t==='b'&&!BLD[L.k])||(L.t==='r'&&!ROADS[L.n])))return null;return L;}catch(e){return null;}};const setLast=o=>{try{localStorage.setItem(LKEY,JSON.stringify(o));}catch(e){}};
const sideOf=sub=>({'Thung Phaya Thai':'E','Thanon Phetchaburi':'S'})[sub]||'';
const lastText=L=>!L?'':'↻ '+(L.t==='b'?L.k+(L.f?' · '+(L.f==='G'?'G':L.f)+'F':'')+(L.tw?' · '+L.tw:''):L.n+(L.soi?' · Soi '+L.soi:'')+(sideOf(L.sub)?' · '+sideOf(L.sub):''));
function applyLast(){const L=getLast();if(!L)return;const q=L.t==='b'?BLD[L.k].q:ROADS[L.n].q;if(!isAddr()){openMaps(poiName()+' '+q);return;}
if(L.t==='b'){fillAddr(bAddr(L.k,L.f,L.tw),lastText(L));hoursFor(L.k);}else fillAddr(rAddr(L.n,L.soi,L.sub),lastText(L));}
const GTC={};
async function gtx(t,sl,tl){t=(t||'').trim();if(!t)return '';const k=sl+tl+t;if(GTC[k])return GTC[k];
const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl='+sl+'&tl='+tl+'&dt=t&q='+encodeURIComponent(t));if(!r.ok)throw r.status;
const j=await r.json();const o=(j[0]||[]).map(x=>x[0]).join('').trim();GTC[k]=o;return o;}
const cleanTH=t=>(t||'').replace(/[A-Za-z]+/g,' ').replace(/\s+/g,' ').trim();
async function toThai(en){try{const g=cleanTH(await gtx(en,'en','th'));if(g&&!hasEN(g))return {th:g,src:'google'};}catch(e){}const d=enToTh(en);return {th:d,src:'draft'};}
const nameFields=()=>{const nl=label('poiname'),nf=nl&&fields().find(e=>after(nl,e)),tl=label('transliteration'),tf=tl&&fields().find(e=>after(tl,e));return {nl,nf,tl,tf};};
const fv=f=>{const v=f&&f.value.trim();return v&&v!=='NA'?v:'';};
async function trToThai(){const {nf,tf}=nameFields();if(!tf){toast('Go to the POI Details page first');return;}
const src=fv(nf)||fv(tf)||poiName();if(!src){toast('Type the POI Name first');return;}
if(hasTH(src)){const th=onlyTH(src);set(tf,th);if(nf&&hasTH(fv(nf))){const en=onlyEN(src)||thRomW(th);set(nf,en);toast('EN: '+en+'\nTH: '+th+'\n(romanized — please check)');}else toast('TH: '+th);return;}
toast('Translating…');const r=await toThai(onlyEN(src)||src);if(!r.th){toast('Could not translate — opening Google Translate');gTranslate(src);return;}set(tf,r.th);toast('TH: '+r.th+(r.src==='draft'?'\n(draft from word list — please check)':''));}
async function trToEng(){const {nf,tf}=nameFields();if(!nf){toast('Go to the POI Details page first');return;}
const src=fv(nf)||fv(tf)||poiName();if(!src){toast('Type a name first');return;}
if(!hasTH(src)){toast('POI Name is already English');return;}
const th=onlyTH(src),en=onlyEN(src)||thRomW(th);set(nf,en);if(tf&&!fv(tf))set(tf,th);
let mean='';try{mean=await gtx(th,'th','en');}catch(e){}toast('EN: '+en+(mean&&mean.toLowerCase()!==en.toLowerCase()?'\nMeaning: '+mean:'')+'\n(romanized — please check)');}
const openGT=()=>{const {nf,tf}=nameFields();const v=fv(nf)||fv(tf)||poiName();if(!v){toast('Type the POI Name first');return;}if(hasTH(v)){const u='https://translate.google.com/?sl=th&tl=en&op=translate&text='+encodeURIComponent(onlyTH(v));goGT(u);}else gTranslate(onlyEN(v)||v);};
const goGT=u=>{const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),300);};
const mkIco=(id,txt,bg,bg2,fg,f)=>{const b=document.createElement('span');b.id=id;b.setAttribute('role','button');b.textContent=txt;b.style.cssText='display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:28px;padding:0 6px;margin-left:8px;vertical-align:middle;border-radius:14px;background:'+bg+';color:'+fg+';font-size:15px;font-weight:bold;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none;position:relative;z-index:5';
['pointerdown','mousedown','touchstart'].forEach(t=>b.addEventListener(t,e=>{e.stopPropagation();b.style.background=bg2;}));['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>{b.style.background=bg;}));
b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();f();});return b;};
function addTrBtn(){for(const [k,ids] of [['poiname',[['trIcoN','🌐',trToEng]]],['transliteration',[['trIcoT','🌐',trToThai],['trIcoG','แปล↗',openGT]]]]){const l=label(k);if(!l)continue;
for(const [id,t,f] of ids){if(document.getElementById(id)&&l.contains(document.getElementById(id)))continue;const old=document.getElementById(id);if(old)old.remove();
l.appendChild(id==='trIcoG'?mkIco(id,t,'#1a73e8','#0b3d91','#fff',f):mkIco(id,t,'#e8f0fe','#c6dafc','#111',f));}}}
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
async function fillHours(h){const hl=label('openinghours');if(!hl)return false;
const dl=()=>DAYS.map(d=>leaf(d,hl)[0]).filter(Boolean);
for(const d of dl()){const row=d.parentElement;const box=row&&row.parentElement&&[...row.parentElement.querySelectorAll('input[type=checkbox],[role=checkbox]')].find(b=>after(d,b));
if(box&&(box.checked||box.getAttribute('aria-checked')==='true')){tap(box);}}
await sleep(350);const L=dl();let n=0;
L.forEach((d,i)=>{const nx=L[i+1];const ins=fields().filter(e=>after(d,e)&&(!nx||after(e,nx)));if(ins.length>=2){set(ins[0],h[0]);set(ins[1],h[1]);n++;}});
return n;}
let pendingH=null;
async function hoursFor(k){const h=BLD[k]&&BLD[k].h;if(!h)return;
if(label('openinghours')){const n=await fillHours(h);toast('Hours '+h[0]+'\u2013'+h[1]+' \u00b7 '+n+' days');}
else{pendingH={h,poi:cardName(),t:Date.now(),k};}}
async function checkPendingH(){if(!pendingH||!label('openinghours'))return;const p=pendingH;pendingH=null;
if(Date.now()-p.t>15*60000||(p.poi&&cardName()&&p.poi!==cardName()))return;const n=await fillHours(p.h);if(n)toast('['+p.k+'] Hours '+p.h[0]+'\u2013'+p.h[1]+' \u00b7 '+n+' days');}
const typedName=()=>{const nl=label('poiname'),nf=nl&&fields().find(e=>after(nl,e));const v=nf&&nf.value.trim();return v&&v!=='NA'?v:'';};
const poiName=()=>(isAddPage()&&typedName())||cardName();
let catSrcLast=null;
function renderCatSug(){const cl=label('category');if(!cl)return;let box=document.getElementById('catSug');
const tn=typedName(),src=tn||cardName(),rc=getRecent(),key=src+'|'+rc.join(',');if(box&&catSrcLast===key)return;catSrcLast=key;
if(!box){box=document.createElement('div');box.id='catSug';box.style.cssText='display:flex;flex-direction:column;gap:6px;margin:6px 0';['mousedown','touchstart'].forEach(t=>box.addEventListener(t,e=>e.stopPropagation()));cl.insertAdjacentElement('afterend',box);}
box.innerHTML='';const sg=suggestCats(src).filter(c=>!rc.slice(0,4).includes(c));if(!sg.length&&!rc.length){box.style.display='none';return;}box.style.display='flex';
const line=(title,col,bg,bg2,fg,list)=>{if(!list.length)return;const r=document.createElement('div');r.style.cssText='display:flex;flex-wrap:wrap;gap:6px;align-items:center';const h=document.createElement('span');h.textContent=title;h.style.cssText='font-size:12px;font-weight:bold;color:'+col;r.appendChild(h);
for(const c of list){const b=document.createElement('button');b.type='button';b.textContent=c;b.style.cssText='border:none;border-radius:14px;padding:6px 10px;font-size:13px;background:'+bg+';color:'+fg+';touch-action:manipulation';
b.addEventListener('pointerdown',()=>{b.style.background=bg2;});['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>{b.style.background=bg;}));
b.addEventListener('click',async e=>{e.preventDefault();e.stopPropagation();const ok=await setCategory(c);toast(ok?'Category: '+c:'Could not set — pick manually');});r.appendChild(b);}box.appendChild(r);};
line('🕘 ล่าสุด:','#1565c0','#e3f2fd','#90caf9','#0d47a1',rc.slice(0,4));
line('✨ '+(tn?'from POI Name':'from card')+':','#7b1fa2','#f3e5f5','#ce93d8','#4a0072',sg);}
const visEl=e=>!!(e&&(e.offsetWidth||e.offsetHeight||e.getClientRects().length))&&getComputedStyle(e).visibility!=='hidden';
const SKEY='fillStats';
const dayKey=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');};
const getStats=()=>{try{return JSON.parse(localStorage.getItem(SKEY))||[];}catch(e){return [];}};
const putStats=a=>{try{localStorage.setItem(SKEY,JSON.stringify(a.slice(-5000)));}catch(e){}};
let lastMode={m:'verify',t:0};
const trackMode=()=>{if(isAddPage())lastMode={m:'new',t:Date.now()};else if(hasCard()&&(label('poiname')||label('streetname')))lastMode={m:'verify',t:Date.now()};};
const reviewVal=k=>{const re=new RegExp('^\\s*'+k+'\\s*:\\s*(.+)$','i');const el=[...document.querySelectorAll('body *')].filter(e=>!e.closest(OURS)&&e.textContent.length<120&&re.test(e.textContent)).sort((a,b)=>a.textContent.length-b.textContent.length)[0];return el?el.textContent.match(re)[1].trim():'';};
const normStatus=x=>{x=(x||'').toLowerCase();return /inactive|non-?active/.test(x)?'Inactive':/updat/.test(x)?'Updated':/active/.test(x)?'Active':'Other';};
const catOf=r=>r.m==='new'?'New':r.s;
function todayStats(){const k=dayKey(Date.now());const t=getStats().filter(r=>dayKey(r.t)===k);const c={Active:0,Inactive:0,Updated:0,Other:0,New:0};t.forEach(r=>{const k2=catOf(r);c[k2]=(c[k2]||0)+1;});return {n:t.length,c,list:t};}
let statHooks=[];const statChanged=()=>statHooks.forEach(f=>{try{f();}catch(e){}});
if(!window.__fillStatHook){window.__fillStatHook=1;document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('button,[role=button],a');if(!b||b.closest(OURS)||!/^submit$/i.test(b.textContent.trim())||!isReview())return;
const rec={t:Date.now(),s:normStatus(reviewVal('Status')),name:reviewVal('Name')||'',poi:cardName()||'',m:(Date.now()-lastMode.t<3600000?lastMode.m:'verify')};
(async()=>{for(let i=0;i<75;i++){await sleep(200);if(!isReview()){const a=getStats();const dup=a.find(r=>rec.t-r.t<180000&&r.s===rec.s&&r.poi===rec.poi&&r.name===rec.name);if(dup){toast('Already counted');return;}a.push(rec);putStats(a);statChanged();const T=todayStats();toast('✔ Counted · '+catOf(rec)+'\nToday: '+T.n);return;}}
toast('Not counted — still on the summary page (submit may have failed)');})();},true);}
function stackTop(){const els=[...document.body.children].filter(e=>e.tagName==='DIV'&&!/^(pasteBox|statBox|nameCat|fillBld|fillMenu|fillMenu2)$/.test(e.id)&&(e.dataset.ftop||(e.style.position==='fixed'&&e.style.top==='10px'&&e.style.left==='10px')));
let y=8;for(const e of els){e.dataset.ftop=1;e.style.top=y+'px';e.style.left='8px';e.style.right='8px';const h=e.offsetHeight||40;y+=h+6;}}
setInterval(()=>{try{stackTop();}catch(e){}},250);
function renderStatBar(){const add=[...document.querySelectorAll('button,a')].find(e=>/add new poi/i.test(e.textContent)&&!e.closest(OURS)&&visEl(e));let bar=document.getElementById('statBar');
if(!add){if(bar)bar.remove();return;}
if(!bar||!document.body.contains(bar)){let a=add,host=null;for(let i=0;i<8&&a.parentElement;i++,a=a.parentElement){const p=a.previousElementSibling;if(p&&!p.contains(add)&&p.querySelector('input,select,button')){host=a;break;}}
bar=document.createElement('button');bar.id='statBar';bar.type='button';bar.style.cssText='display:flex;align-items:center;gap:6px;flex-wrap:wrap;width:100'+String.fromCharCode(37)+';box-sizing:border-box;margin:12px 0;padding:10px 12px;border:1px solid #e5e7eb;border-radius:14px;background:#fff;color:#111;font-size:14px;text-align:left;box-shadow:0 1px 3px rgba(0,0,0,.08);touch-action:manipulation';
['mousedown','touchstart'].forEach(t=>bar.addEventListener(t,e=>e.stopPropagation()));bar.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openStats();});
(host||add).insertAdjacentElement('beforebegin',bar);}
const T=todayStats();const chip=(t,c)=>'<span style="padding:3px 9px;border-radius:11px;color:#fff;font-weight:bold;font-size:13px;background:'+c+'">'+t+'</span>';
bar.innerHTML='<b style="font-size:15px">📊 Today '+T.n+'</b>'+chip('A '+T.c.Active,'#2e7d32')+chip('I '+T.c.Inactive,'#c62828')+chip('U '+T.c.Updated,'#1565c0')+chip('New '+T.c.New,'#7b1fa2')+'<span style="margin-left:auto;color:#999;font-size:18px">›</span>';}
statHooks.push(renderStatBar);
function openStats(){const ov=document.createElement('div');ov.id='statBox';ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:100002;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;padding-top:20px';
['pointerdown','mousedown','touchstart','click'].forEach(t=>ov.addEventListener(t,e=>e.stopPropagation()));
const box=document.createElement('div');box.style.cssText='background:#fff;border-radius:16px;padding:14px;width:min(92vw,420px);max-height:86vh;overflow:auto;display:flex;flex-direction:column;gap:8px;font-family:-apple-system,sans-serif;color:#111;font-size:14px';
const draw=()=>{box.innerHTML='';const all=getStats(),T=todayStats();
const h=document.createElement('div');h.style.cssText='font-size:18px;font-weight:bold';h.textContent='Today: '+T.n;
const chips=document.createElement('div');chips.style.cssText='display:flex;gap:6px;flex-wrap:wrap';
[['Active','#2e7d32'],['Inactive','#c62828'],['Updated','#1565c0'],['New','#7b1fa2']].forEach(([k,c])=>{const d=document.createElement('span');d.textContent=k+' '+(T.c[k]||0);d.style.cssText='padding:4px 10px;border-radius:12px;color:#fff;font-weight:bold;background:'+c;chips.appendChild(d);});
const days={};all.forEach(r=>{const k=dayKey(r.t);days[k]=days[k]||{n:0,A:0,I:0,U:0,N:0};days[k].n++;const c2=catOf(r);if(c2==='Active')days[k].A++;if(c2==='Inactive')days[k].I++;if(c2==='Updated')days[k].U++;if(c2==='New')days[k].N++;});
const ks=Object.keys(days).sort().reverse();const tb=document.createElement('div');tb.style.cssText='background:#f6f6f6;border-radius:8px;padding:8px;white-space:pre;font-family:ui-monospace,monospace;font-size:12px;overflow:auto';
tb.textContent='Date        Total  A  I  U  N\n'+ks.slice(0,14).map(k=>k+'  '+String(days[k].n).padStart(5)+' '+String(days[k].A).padStart(2)+' '+String(days[k].I).padStart(2)+' '+String(days[k].U).padStart(2)+' '+String(days[k].N).padStart(2)).join('\n')+'\n\nAll time: '+all.length;
const li=document.createElement('div');li.style.cssText='white-space:pre-wrap;font-size:13px;max-height:30vh;overflow:auto;border-top:1px solid #eee;padding-top:6px';
li.textContent=T.list.slice().reverse().map(r=>new Date(r.t).toTimeString().slice(0,5)+'  '+catOf(r)+'  '+(r.poi||r.name||'?')).join('\n')||'No submissions counted today yet';
const row=document.createElement('div');row.style.cssText='display:flex;gap:6px;flex-wrap:wrap';
const mk=(t,bg,f)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='flex:1;padding:10px;border:none;border-radius:10px;background:'+bg+';color:#fff;font-size:14px;font-weight:bold;min-width:90px';b.onclick=f;row.appendChild(b);return b;};
const cp=async(txt,b)=>{try{await navigator.clipboard.writeText(txt);b.textContent='Copied';}catch(e){b.textContent='Copy failed';}};
const cb=mk('Copy today','#1a73e8',()=>cp(dayKey(Date.now())+' total '+T.n+' | Active '+T.c.Active+' | Inactive '+T.c.Inactive+' | Updated '+T.c.Updated+' | New '+T.c.New,cb));
const ca=mk('Copy CSV','#5f6368',()=>cp('date,time,category,form_status,poi,name\n'+all.map(r=>[dayKey(r.t),new Date(r.t).toTimeString().slice(0,5),catOf(r),r.s,'"'+(r.poi||'').replace(/"/g,"'")+'"','"'+(r.name||'').replace(/"/g,"'")+'"'].join(',')).join('\n'),ca));
mk('+1 New','#7b1fa2',()=>{const a=getStats();a.push({t:Date.now(),s:'Active',name:'',poi:'(manual)',m:'new'});putStats(a);statChanged();draw();});mk('Undo last','#ef6c00',()=>{const a=getStats();if(!a.length)return;const r=a.pop();if(confirmUndo(r)){putStats(a);statChanged();draw();}});
mk('Close','#555',()=>ov.remove());
box.append(h,chips,tb,li,row);};
const confirmUndo=r=>window.confirm('Remove last count?\n'+r.s+' · '+(r.poi||r.name||'?'));
draw();ov.appendChild(box);document.body.appendChild(ov);}
const isAddr=()=>!!label('streetname');
const hasCard=()=>[...document.querySelectorAll('a,button,span,div,p')].some(e=>e.textContent.trim()==='View on Map');
const isAddPage=()=>/add/i.test(location.pathname+location.hash)||(!!label('poiname')&&isAddr());
function askSide(n,cb){const ov=document.createElement('div');ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:100001;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center';
['pointerdown','mousedown','touchstart','click'].forEach(t=>ov.addEventListener(t,e=>e.stopPropagation()));
const box=document.createElement('div');box.style.cssText='background:#fff;border-radius:16px;padding:16px;width:270px;display:flex;flex-direction:column;gap:10px;font-family:-apple-system,sans-serif';
const h=document.createElement('div');h.textContent=n+' — which side?';h.style.cssText='font-size:15px;font-weight:bold;color:#111;text-align:center';box.appendChild(h);
const lbl={W:'West of Phaya Thai Rd',E:'East of Phaya Thai Rd',S:'South of Ratchathewi Int.'};
for(const [k,sub] of SIDES[n]){const b=document.createElement('button');b.style.cssText='padding:12px;border:none;border-radius:12px;background:#f1f3f4;text-align:left;font-size:16px;color:#111;touch-action:manipulation';
b.innerHTML='<b>'+k+'</b> · '+sub+'<div style="font-size:12px;color:#666;margin-top:2px">'+lbl[k]+'</div>';
b.addEventListener('pointerdown',()=>{b.style.background='#d2d6da';});b.onclick=()=>{ov.remove();cb(sub);};box.appendChild(b);}
const c=document.createElement('button');c.textContent='Cancel';c.style.cssText='height:44px;border:none;border-radius:12px;background:#555;color:#fff;font-size:16px;font-weight:bold';c.onclick=()=>ov.remove();box.appendChild(c);
ov.appendChild(box);document.body.appendChild(ov);}
const rAddr=(n,soi,sub)=>({...ROADS[n].addr,subdistrict:sub||BASE.subdistrict,streetname:(soi?'Soi '+ROADS[n].q+' '+soi+', ':'')+ROADS[n].addr.streetname});
function askSoi(n,cb){const ov=document.createElement('div');ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:100001;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center';
['pointerdown','mousedown','touchstart','click'].forEach(t=>ov.addEventListener(t,e=>e.stopPropagation()));
const box=document.createElement('div');box.style.cssText='background:#fff;border-radius:16px;padding:16px;width:280px;display:flex;flex-direction:column;gap:10px;font-family:-apple-system,sans-serif;color:#111';
const h=document.createElement('div');h.textContent=n+' \u2014 Soi';h.style.cssText='font-size:14px;color:#666;text-align:center';
const disp=document.createElement('div');disp.style.cssText='font-size:20px;font-weight:bold;text-align:center;min-height:28px';
let v='',sub=BASE.subdistrict;const show=()=>{disp.textContent=v?'Soi '+ROADS[n].q+' '+v:'(no soi)';};show();
box.append(h,disp);
if(SIDES[n]){const row=document.createElement('div');row.style.cssText='display:flex;gap:6px';const bs=[];
for(const [k,sd] of SIDES[n]){const b=document.createElement('button');b.innerHTML='<b>'+k+'</b><div style="font-size:10px">'+sd+'</div>';b.style.cssText='flex:1;border:none;border-radius:10px;padding:6px 2px;font-size:15px;touch-action:manipulation';
const paint=()=>bs.forEach(([x,s2])=>{x.style.background=s2===sub?'#1a73e8':'#f1f3f4';x.style.color=s2===sub?'#fff':'#111';});b.onclick=()=>{sub=sd;paint();};bs.push([b,sd]);row.appendChild(b);}
bs.forEach(([x,s2])=>{x.style.background=s2===sub?'#1a73e8':'#f1f3f4';x.style.color=s2===sub?'#fff':'#111';});box.appendChild(row);}
const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:8px';
const key=(t,bg,fg,f)=>{const k=document.createElement('button');k.textContent=t;k.style.cssText='height:52px;border:none;border-radius:12px;background:'+bg+';color:'+fg+';font-size:22px;font-weight:bold;touch-action:manipulation';
k.addEventListener('pointerdown',()=>{k.style.filter='brightness(.75)';});['pointerup','pointercancel','pointerleave'].forEach(t2=>k.addEventListener(t2,()=>{k.style.filter='';}));k.onclick=f;grid.appendChild(k);};
for(let i=1;i<=9;i++)key(String(i),'#eee','#111',()=>{if(v.length<6){v=(v+i).replace(/^0+/,'');show();}});
key('/','#ddd','#111',()=>{if(v&&!v.includes('/')){v+='/';show();}});
key('0','#eee','#111',()=>{if(v&&v.length<6){v+='0';show();}});
key('\u232B','#ddd','#111',()=>{v=v.slice(0,-1);show();});
key('OK','#e30613','#fff',()=>{ov.remove();cb(v.replace(/\/$/,''),sub);});grid.lastChild.style.gridColumn='1 / span 3';
const c=document.createElement('button');c.textContent='Cancel';c.style.cssText='height:44px;border:none;border-radius:12px;background:#555;color:#fff;font-size:16px;font-weight:bold';c.onclick=()=>ov.remove();
box.append(grid,c);ov.appendChild(box);document.body.appendChild(ov);}
function roadAction(n,dbl){if(!isAddr()){openMaps(poiName()+' '+ROADS[n].q);return;}
if(dbl)askSoi(n,(soi,sub)=>{setLast({t:'r',n,sub,soi});fillAddr(rAddr(n,soi,sub),n+(soi?' Soi '+soi:'')+(sub!==BASE.subdistrict?' / '+sub:''));});else{setLast({t:'r',n,sub:BASE.subdistrict});fillAddr(ROADS[n].addr,n);}}
function askFloor(cb){
const ov=document.createElement('div');ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:100001;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center';
['pointerdown','mousedown','touchstart','click'].forEach(t=>ov.addEventListener(t,e=>e.stopPropagation()));
const box=document.createElement('div');box.style.cssText='background:#fff;border-radius:16px;padding:16px;width:260px;display:flex;flex-direction:column;gap:10px;font-family:-apple-system,sans-serif';
const h=document.createElement('div');h.textContent='Floor';h.style.cssText='font-size:14px;color:#666;text-align:center';
const disp=document.createElement('div');disp.style.cssText='font-size:28px;font-weight:bold;text-align:center;min-height:36px;color:#111';
let v='';const show=()=>{disp.textContent=v?flr(v):'-';};show();
const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:8px';
const key=(t,bg,fg,f)=>{const k=document.createElement('button');k.textContent=t;k.style.cssText='height:56px;border:none;border-radius:12px;background:'+bg+';color:'+fg+';font-size:22px;font-weight:bold;touch-action:manipulation';
k.addEventListener('pointerdown',()=>{k.style.filter='brightness(.75)';});['pointerup','pointercancel','pointerleave'].forEach(t2=>k.addEventListener(t2,()=>{k.style.filter='';}));k.onclick=f;grid.appendChild(k);};
for(let i=1;i<=9;i++)key(String(i),'#eee','#111',()=>{if(v==='G')v='';if(v.length<3){v=(v+i).replace(/^0+/,'');show();}});
key('G','#ffe082','#111',()=>{v='G';show();});
key('0','#eee','#111',()=>{if(v&&v!=='G'&&v.length<3){v+='0';show();}});
key('⌫','#ddd','#111',()=>{v=v==='G'?'':v.slice(0,-1);show();});
key('OK','#e30613','#fff',()=>{if(!v)return;ov.remove();cb(v);});grid.lastChild.style.gridColumn='1 / span 3';
const cancel=document.createElement('button');cancel.textContent='Cancel';cancel.style.cssText='height:44px;border:none;border-radius:12px;background:#555;color:#fff;font-size:16px;font-weight:bold';cancel.onclick=()=>ov.remove();
box.append(h,disp,grid,cancel);ov.appendChild(box);document.body.appendChild(ov);}
function askTower(k,f,cb){const ov=document.createElement('div');ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;z-index:100001;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center';
['pointerdown','mousedown','touchstart','click'].forEach(t=>ov.addEventListener(t,e=>e.stopPropagation()));
const box=document.createElement('div');box.style.cssText='background:#fff;border-radius:16px;padding:16px;width:260px;display:flex;flex-direction:column;gap:10px;font-family:-apple-system,sans-serif';
const h=document.createElement('div');h.textContent='Tower';h.style.cssText='font-size:14px;color:#666;text-align:center';
const sub=document.createElement('div');sub.textContent=k+' \u00b7 '+flr(f);sub.style.cssText='font-size:20px;font-weight:bold;text-align:center;color:#111';
const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:8px';
for(const t of BLD[k].towers){const b=document.createElement('button');b.textContent=t;b.style.cssText='height:64px;border:none;border-radius:12px;background:#eee;color:#111;font-size:26px;font-weight:bold;touch-action:manipulation';
b.addEventListener('pointerdown',()=>{b.style.filter='brightness(.75)';});['pointerup','pointercancel','pointerleave'].forEach(t2=>b.addEventListener(t2,()=>{b.style.filter='';}));b.onclick=()=>{ov.remove();cb(t);};grid.appendChild(b);}
const row=document.createElement('div');row.style.cssText='display:flex;gap:8px';
const mk=(t,bg,f2)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='flex:1;height:44px;border:none;border-radius:12px;background:'+bg+';color:#fff;font-size:16px;font-weight:bold';b.onclick=f2;row.appendChild(b);};
mk('Skip','#888',()=>{ov.remove();cb('');});mk('Cancel','#555',()=>ov.remove());
box.append(h,sub,grid,row);ov.appendChild(box);document.body.appendChild(ov);}
function bldAction(k,dbl){if(!isAddr()){openMaps(poiName()+' '+BLD[k].q);return;}
if(dbl)askFloor(f=>{if(BLD[k].towers)askTower(k,f,t=>{setLast({t:'b',k,f,tw:t});fillAddr(bAddr(k,f,t),k+' '+(t?'Tower '+t+' ':'')+flr(f));hoursFor(k);});else{setLast({t:'b',k,f});fillAddr(bAddr(k,f),k+' '+flr(f));hoursFor(k);}});else{setLast({t:'b',k});fillAddr(bAddr(k,''),k);hoursFor(k);}}
function parseAddr(raw){const r={streetname:'',housenumber:'',province:'',city:'',district:'',subdistrict:'',postalcode:''};
let t=(raw||'').replace(/\s*\n\s*/g,', ').replace(/,?\s*(Thailand|ประเทศไทย)\s*$/i,'').trim();if(!t)return r;
const pm=t.match(/\b(\d{5})\b(?!.*\b\d{5}\b)/);if(pm){r.postalcode=pm[1];t=t.replace(new RegExp('\\s*\\b'+pm[1]+'\\b'),'');}
let parts=t.split(',').map(x=>x.trim()).filter(Boolean);
const isStreet=x=>/\d|\b(road|rd|soi|alley|lane|street|st|building|bldg|tower|plaza|floor|fl|hospital|market|mall|center|centre|moo|condo)\b|ถ\.|ถนน|ซอย|อาคาร|ชั้น/i.test(x);
let pv=parts.pop()||'';if(/bangkok|krung\s*thep|กรุงเทพ/i.test(pv))pv='Bangkok';pv=pv.replace(/^(Chang Wat|จ\.|จังหวัด)\s*/i,'');r.province=pv;r.city=pv;
const dRe=/^(Khet|Amphoe|เขต|อำเภอ|อ\.)\s*|\s*(District)$/i,sRe=/^(Khwaeng|Tambon|แขวง|ตำบล|ต\.)\s*|\s*(Sub-?district)$/i;
if(parts.length&&!isStreet(parts[parts.length-1]))r.district=parts.pop().replace(dRe,'');
if(parts.length&&!isStreet(parts[parts.length-1])&&parts.length>1)r.subdistrict=parts.pop().replace(sRe,'');
else if(parts.length&&sRe.test(parts[parts.length-1]))r.subdistrict=parts.pop().replace(sRe,'');
parts=parts.map(x=>{const m=x.match(/^(?:No\.?\s*)?(\d+[\d\/\-]*[A-Za-z]?)\s+(.+)$/);if(m&&!r.housenumber&&!/^\d+(st|nd|rd|th)\b/i.test(x)){r.housenumber=m[1];return m[2];}return x;});
r.streetname=parts.join(', ').replace(/\bRd\b\.?/g,'Road').replace(/\bSt\b\.?$/,'Street');return r;}
const PF=[['streetname','Street Name'],['housenumber','House Number'],['province','Province'],['city','City'],['district','District'],['subdistrict','Sub-district'],['postalcode','Postal Code']];
function openPaste(){
if(!label('streetname')){toast('Go to the Address Details page first');return;}
const box=document.createElement('div');box.id='pasteBox';box.style.cssText='position:fixed;top:10px;left:10px;right:10px;z-index:100000;background:#fff;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,.4);display:flex;flex-direction:column;gap:6px;padding:12px;max-height:85vh;overflow:auto;font-family:-apple-system,sans-serif';
['pointerdown','mousedown','touchstart','click'].forEach(t=>box.addEventListener(t,e=>e.stopPropagation()));
const h=document.createElement('div');h.textContent='Paste address';h.style.cssText='font-weight:bold;font-size:16px;color:#111';
const ta=document.createElement('textarea');ta.placeholder='Paste full address here';ta.style.cssText='font-size:14px;min-height:64px;padding:8px;border:1px solid #ccc;border-radius:8px';
box.append(h,ta);const ins={};
for(const [k,n] of PF){const l=document.createElement('div');l.textContent=n;l.style.cssText='font-size:12px;color:#666;margin-top:2px';const i=document.createElement('input');i.style.cssText='font-size:15px;padding:8px;border:1px solid #ccc;border-radius:8px';ins[k]=i;box.append(l,i);}
const fillIns=()=>{const p=parseAddr(ta.value);for(const [k] of PF)ins[k].value=p[k];};ta.addEventListener('input',fillIns);
const row=document.createElement('div');row.style.cssText='display:flex;gap:8px;margin-top:6px';
const mk=(t,c,f)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='flex:1;padding:12px;border:none;border-radius:10px;background:'+c+';color:#fff;font-size:15px;font-weight:bold';b.onclick=f;row.appendChild(b);};
mk('Confirm','#e30613',()=>{const m={};for(const [k] of PF)m[k]=ins[k].value.trim();box.remove();const done=[],skip=[];run(m,true,done,skip);report('[Paste] ',done,skip,[]);});
mk('Cancel','#555',()=>box.remove());box.appendChild(row);document.body.appendChild(box);
try{navigator.clipboard.readText().then(t=>{if(t&&!ta.value){ta.value=t;fillIns();}}).catch(()=>ta.focus());}catch(e){ta.focus();}
}
function clearPage(){const fs=fields().filter(e=>!e.closest('#fillMenu,#fillMenu2,#fillBld,#pasteBox')&&e.value);
if(!fs.length){toast('Nothing to clear on this page');return;}const prev=fs.map(e=>[e,e.value]);fs.forEach(e=>set(e,''));
const b=document.createElement('div');b.style.cssText='position:fixed;top:10px;left:10px;right:10px;z-index:99999;background:#111;color:#fff;padding:12px;border-radius:10px;font-size:14px;display:flex;align-items:center;justify-content:space-between;gap:8px';
const t=document.createElement('span');t.textContent='Cleared '+fs.length+' field'+(fs.length>1?'s':'');
const u=document.createElement('button');u.textContent='Undo';u.style.cssText='border:none;border-radius:8px;background:#fff;color:#111;font-weight:bold;padding:8px 14px;font-size:14px';
u.onclick=()=>{prev.forEach(([e,v])=>set(e,v));b.remove();toast('Restored');};
['pointerdown','mousedown','touchstart','click'].forEach(ev=>b.addEventListener(ev,e=>e.stopPropagation()));
b.append(t,u);document.body.appendChild(b);setTimeout(()=>b.remove(),6000);}
if(!document.getElementById('fillBtn')){
const RED='#e30613',DARK='#7a0008',SZ=64,BH=48;
const btn=document.createElement('button');btn.id='fillBtn';btn.textContent='Fill';const badge=document.createElement('span');badge.style.cssText='position:absolute;top:-4px;right:-4px;min-width:22px;height:22px;padding:0 5px;border-radius:11px;background:#fff;color:#e30613;border:2px solid #e30613;font-size:12px;font-weight:bold;line-height:18px;box-sizing:border-box;display:none;text-align:center';btn.appendChild(badge);const updBadge=()=>{const n=todayStats().n;badge.textContent=n;badge.style.display=n?'block':'none';};statHooks.push(updBadge);
btn.style.cssText='position:fixed;z-index:99998;width:64px;height:64px;border-radius:32px;border:none;background:'+RED+';color:#fff;font-size:16px;font-weight:bold;box-shadow:0 4px 12px rgba(0,0,0,.3);opacity:.9;touch-action:none;user-select:none;-webkit-user-select:none;transition:transform .1s,background .1s';
const col='position:fixed;z-index:99998;display:none;flex-direction:column;gap:8px;align-items:flex-end';
const top=document.createElement('div');top.id='fillMenu';top.style.cssText=col;
const below=document.createElement('div');below.id='fillMenu2';below.style.cssText=col;
const blist=document.createElement('div');blist.id='fillBld';blist.style.cssText='position:fixed;z-index:99998;display:none;flex-direction:row-reverse;flex-wrap:wrap-reverse;gap:6px;align-items:center;justify-content:flex-start';
const press=(el,on,c1,c2)=>{el.style.background=on?c2:c1;el.style.transform=on?'scale(.88)':'scale(1)';};
const flash=(el,c1,c2)=>{press(el,true,c1,c2);setTimeout(()=>press(el,false,c1,c2),180);};
const sty=(c1,fg)=>'padding:12px 16px;border-radius:12px;border:none;background:'+c1+';color:'+(fg||'#fff')+';font-size:15px;font-weight:bold;box-shadow:0 4px 12px rgba(0,0,0,.3);touch-action:manipulation;user-select:none;-webkit-user-select:none;transition:transform .1s,background .1s';
const mkB=(t,c1,c2,f,fg)=>{const x=document.createElement('button');x.textContent=t;x.style.cssText=sty(c1,fg);
x.addEventListener('pointerdown',()=>press(x,true,c1,c2));['pointerup','pointercancel','pointerleave'].forEach(t2=>x.addEventListener(t2,()=>press(x,false,c1,c2)));x.onclick=()=>{flash(x,c1,c2);f();};return x;};
const mkT=(t,c1,c2,one,two,fg)=>{const x=document.createElement('button');x.textContent=t;x.style.cssText=sty(c1,fg);let tm=null;
x.addEventListener('pointerdown',()=>press(x,true,c1,c2));x.addEventListener('pointercancel',()=>press(x,false,c1,c2));
x.addEventListener('pointerup',()=>{press(x,false,c1,c2);if(tm){clearTimeout(tm);tm=null;two();return;}tm=setTimeout(()=>{tm=null;one();},450);});return x;};
const bldBtn=mkB('Place','#ffb300','#c77c00',()=>{const o=blist.style.display!=='none';if(!o){const r=btn.getBoundingClientRect();blist.style.right=Math.max(4,window.innerWidth-r.right)+'px';blist.style.bottom=(window.innerHeight-r.top+8)+'px';blist.style.maxWidth=(window.innerWidth-8)+'px';blist.style.maxHeight=Math.max(120,r.top-12)+'px';blist.style.overflowY='auto';}blist.style.display=o?'none':'flex';top.style.display=o?'flex':'none';},'#111');
bldBtn.style.position='fixed';bldBtn.style.zIndex='99998';bldBtn.style.display='none';bldBtn.style.height=BH+'px';
const isOpen=()=>bldBtn.style.display!=='none';
const closeAll=()=>{[top,below,blist,bldBtn].forEach(e=>e.style.display='none');};
const openAll=()=>{const L=getLast();rep.textContent=lastText(L);rep.style.display=L?'block':'none';top.style.display='flex';below.style.display='flex';bldBtn.style.display='block';};
const act=f=>()=>{closeAll();f();};
const srow=document.createElement('div');srow.style.cssText='display:flex;gap:8px';
srow.append(mkB('G Maps','#1a73e8','#0b3d91',act(()=>openMaps(poiName()))),mkB('Google','#5f6368','#2b2d30',act(()=>openGoogle(poiName()))));
const uB=mkB('\u21b6 Undo','#455a64','#263238',act(()=>doUndo()));
top.append(uB,mkB('Name & Cate','#7b1fa2','#4a0072',act(()=>openNameCat())),mkB('Paste add','#188038','#0b4a1f',act(()=>openPaste())),srow);
const rep=mkB('','#00796b','#004d40',act(()=>applyLast()));below.appendChild(rep);
const mkPl=(k,c1)=>{const x=mkT(k,c1,'#5c2f00',act(()=>bldAction(k,false)),act(()=>bldAction(k,true)));x.style.padding='10px 12px';x.style.fontSize='14px';return x;};
const RPG=3,rItems=Object.keys(ROADS).map(n=>{const x=mkT(n,'#111','#555',act(()=>roadAction(n,false)),act(()=>roadAction(n,true)));below.appendChild(x);return x;});
const pKeys=Object.keys(BLD).sort((a,b)=>(BLD[b].main?1:0)-(BLD[a].main?1:0)),pPgOf=k=>BLD[k].main?0:1,pItems=pKeys.map(k=>mkPl(k,BLD[k].main?'#b35c00':'#7a4a12'));
let rp=0,pp=0;const rPages=Math.ceil(rItems.length/RPG),pPages=Math.max(...pKeys.map(pPgOf))+1;
const pgSty=x=>{x.style.padding='10px 14px';x.style.fontSize='14px';x.style.minWidth='64px';};
const rPg=mkB('','#424242','#1c1c1c',()=>{rp=rp+1>=rPages?0:rp+1;showR();});pgSty(rPg);
const pPg=mkB('','#424242','#1c1c1c',()=>{pp=pp+1>=pPages?0:pp+1;showP();});pgSty(pPg);
const showR=()=>{rItems.forEach((x,i)=>x.style.display=Math.floor(i/RPG)===rp?'block':'none');rPg.textContent=(rp+1)+'/'+rPages+' ▸';rPg.style.display=rPages>1?'block':'none';};
const showP=()=>{pItems.forEach((x,i)=>x.style.display=pPgOf(pKeys[i])===pp?'block':'none');pPg.textContent=(pp+1)+'/'+pPages+' ▸';pPg.style.display=pPages>1?'block':'none';};
below.appendChild(rPg);blist.appendChild(pPg);pItems.forEach(x=>blist.appendChild(x));showR();showP();
const vw=()=>window.innerWidth,vh=()=>window.innerHeight;
let pos=null;try{pos=JSON.parse(localStorage.getItem('fillPos'));}catch(e){}
if(!pos)pos={x:vw()-SZ-16,y:Math.round(vh()/2)};
const place=()=>{pos.x=Math.max(4,Math.min(vw()-SZ-4,pos.x));pos.y=Math.max(4,Math.min(vh()-SZ-4,pos.y));btn.style.left=pos.x+'px';btn.style.top=pos.y+'px';
const r=(vw()-pos.x-SZ)+'px';top.style.right=r;top.style.bottom=(vh()-pos.y+8)+'px';below.style.right=r;below.style.top=(pos.y+SZ+8)+'px';
const by=pos.y+(SZ-BH)/2;bldBtn.style.right=(vw()-pos.x+8)+'px';bldBtn.style.top=by+'px';};
place();window.addEventListener('resize',place);
let st=null,moved=false,timer=null;
btn.addEventListener('pointerdown',e=>{e.preventDefault();st={x:e.clientX,y:e.clientY,px:pos.x,py:pos.y};moved=false;press(btn,true,RED,DARK);try{btn.setPointerCapture(e.pointerId);}catch(_){}});
btn.addEventListener('pointermove',e=>{if(!st)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;if(!moved&&Math.hypot(dx,dy)<18)return;moved=true;if(timer){clearTimeout(timer);timer=null;}closeAll();pos.x=st.px+dx;pos.y=st.py+dy;place();e.preventDefault();});
let taps=0;
const tapF=()=>{if(!taps&&isOpen()){closeAll();return;}taps++;if(timer)clearTimeout(timer);
timer=setTimeout(()=>{const n=taps;taps=0;timer=null;
if(n>=3){clearPage();return;}if(n===1){openAll();return;}
openNameCat();},400);};
btn.addEventListener('pointerup',()=>{if(!st)return;st=null;press(btn,false,RED,DARK);if(moved){try{localStorage.setItem('fillPos',JSON.stringify(pos));}catch(_){}return;}tapF();});
btn.addEventListener('pointercancel',()=>{st=null;press(btn,false,RED,DARK);});
[top,below,blist,bldBtn,btn].forEach(el=>['pointerdown','mousedown','touchstart','click'].forEach(t=>el.addEventListener(t,e=>e.stopPropagation())));
document.body.append(top,below,blist,bldBtn,btn);statChanged();try{let tmo=null;new MutationObserver(()=>{if(tmo)return;tmo=setTimeout(()=>{tmo=null;[addTrBtn,addPrevBtn,renderCatSug,renderStatBar,trackMode,checkPendingH].forEach(f=>{try{f();}catch(e){}});},300);}).observe(document.body,{childList:true,subtree:true});}catch(e){}addTrBtn();addPrevBtn();renderCatSug();let ctm=null;document.addEventListener('input',e=>{if(e.target&&e.target.closest&&e.target.closest(OURS))return;clearTimeout(ctm);ctm=setTimeout(renderCatSug,400);},true);
toast('Fill ready \u00b7 v1201c');
}

})();
