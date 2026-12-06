// Fatah content catalogue.
// Apps: launched by package name if installed on the TV.
window.APPS = [
  {n:"Shahid",      p:"net.mbc.shahidTV",                  c:"#14b37d"},
  {n:"OSN+",        p:"com.osn.go",                        c:"#111111"},
  {n:"Netflix",     p:"com.netflix.ninja",                 c:"#b20710"},
  {n:"YouTube",     p:"com.google.android.youtube.tv",     c:"#cc0000"},
  {n:"Disney+",     p:"com.disney.disneyplus",             c:"#0b3a7e"},
  {n:"Prime Video", p:"com.amazon.amazonvideo.livingroom", c:"#0f79af"},
  {n:"STARZPLAY",   p:"com.parsifal.starz",                c:"#26115a"},
  {n:"NEXT+",       p:"com.code.next",                     c:"#4a8f1c"},
  {n:"iQIYI",       p:"com.iqiyi.i18n.tv",                 c:"#00a35c"},
  {n:"Browser",     p:"com.tcl.browser",                   c:"#2c3e50"},
  {n:"Files",       p:"com.alphainventor.filemanager",     c:"#6d4c41"},
  {n:"Play Store",  p:"com.android.vending",               c:"#34495e"},
  {n:"Settings",    p:"com.android.tv.settings",           c:"#455a64"}
];

// Live channels.
// hls = the broadcaster's own public web stream (played inside Fatah).
// yt  = the broadcaster's official YouTube channel (opened live in the YouTube app if hls fails or is absent).
// q   = YouTube search used when no official channel id is listed.
window.CHANNELS = [
  {n:"Al Jazeera",         a:"الجزيرة",            c:"#c8a24a", hls:"https://live-hls-web-aja.getaj.net/AJA/index.m3u8", yt:"UCfiwzLy-8yKzIbsmZTzxDgw", g:"news"},
  {n:"Al Jazeera English", a:"الجزيرة الإنجليزية", c:"#c8a24a", hls:"https://live-hls-web-aje.getaj.net/AJE/index.m3u8", yt:"UCNye-wNBqNL5ZzHSJj3l8Bg", g:"news"},
  {n:"Al Arabiya",         a:"العربية",            c:"#e67e22", hls:"https://live.alarabiya.net/alarabiapublish/alarabiya.smil/playlist.m3u8", yt:"UCahpxixMCwoANAftn6IxkTg", g:"news"},
  {n:"Al Hadath",          a:"الحدث",              c:"#c0392b", hls:"https://live.alarabiya.net/alarabiapublish/alhadath.smil/playlist.m3u8", q:"قناة الحدث بث مباشر", g:"news"},
  {n:"Sky News Arabia",    a:"سكاي نيوز عربية",    c:"#2980b9", yt:"UCIJXOvggjKtCagMfxvcCzAA", g:"news"},
  {n:"France 24 Arabic",   a:"فرانس 24",           c:"#16a085", yt:"UCdTyuXgmJkG_O8_75eqej-w", g:"news"},
  {n:"Al Mamlaka",         a:"قناة المملكة",       c:"#8e44ad", q:"قناة المملكة بث مباشر", g:"yt"},
  {n:"Roya TV",            a:"رؤيا",               c:"#d35400", q:"قناة رؤيا بث مباشر", g:"yt"},
  {n:"Jordan TV",          a:"التلفزيون الأردني",   c:"#27ae60", q:"التلفزيون الأردني بث مباشر", g:"yt"},
  {n:"Saudi Quran TV",     a:"قناة القرآن الكريم",  c:"#1e7a55", q:"قناة القرآن الكريم بث مباشر مكة", g:"yt"},
  {n:"SBC",                a:"SBC السعودية",        c:"#2c3e50", q:"قناة SBC بث مباشر", g:"yt"},
  {n:"Kids — Majid",       a:"ماجد للأطفال",        c:"#f39c12", q:"قناة ماجد للأطفال", g:"yt"}
];

// Fatah Movies demo catalogue — openly licensed films only.
var GS = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/";
window.MOVIES = [
  {id:"bbb", c1:"#7cb342", c2:"#1b5e20",  t:"Big Buck Bunny",   y:2008, d:"10 min", cat:["Featured","Animation"], u:GS+"BigBuckBunny.mp4",   img:GS+"images/BigBuckBunny.jpg",
   s:"A giant, gentle rabbit takes a comical revenge on three bullying rodents. The classic open animated short.", lic:"© Blender Foundation · CC BY 3.0 · peach.blender.org"},
  {id:"sin", c1:"#b71c1c", c2:"#3e2723",  t:"Sintel",           y:2010, d:"15 min", cat:["Featured","Animation","Adventure"], u:GS+"Sintel.mp4", img:GS+"images/Sintel.jpg",
   s:"A lonely young woman searches the world for the baby dragon she once rescued.", lic:"© Blender Foundation · CC BY 3.0 · durian.blender.org"},
  {id:"tos", c1:"#0277bd", c2:"#102027",  t:"Tears of Steel",   y:2012, d:"12 min", cat:["Featured","Sci-Fi"], u:GS+"TearsOfSteel.mp4", img:GS+"images/TearsOfSteel.jpg",
   s:"In a future Amsterdam, scientists try to save the world from robots using a memory from the past.", lic:"© Blender Foundation · CC BY 3.0 · mango.blender.org"},
  {id:"ed", c1:"#6a1b9a", c2:"#1a237e",   t:"Elephants Dream",  y:2006, d:"11 min", cat:["Animation","Sci-Fi"], u:GS+"ElephantsDream.mp4", img:GS+"images/ElephantsDream.jpg",
   s:"Two men explore a strange, ever-changing mechanical world — the first open movie.", lic:"© Blender Foundation · CC BY 2.5 · orange.blender.org"},
  {id:"bbbh", c1:"#558b2f", c2:"#0b3d2e", t:"Bunny HLS Test", y:2008, d:"10 min", cat:["Streaming tests"], u:"https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8", img:GS+"images/BigBuckBunny.jpg",
   s:"Same film delivered as adaptive HLS — the format a real Fatah streaming service would use.", lic:"© Blender Foundation · CC BY 3.0 · stream: Mux test streams"},
  {id:"blz", c1:"#ef6c00", c2:"#3e2723",  t:"For Bigger Blazes", y:2014, d:"15 sec", cat:["Short clips"], u:GS+"ForBiggerBlazes.mp4", img:GS+"images/ForBiggerBlazes.jpg",
   s:"Short sample clip for testing playback quality.", lic:"Google public sample media"},
  {id:"esc", c1:"#00838f", c2:"#0d1b2a",  t:"For Bigger Escapes", y:2014, d:"15 sec", cat:["Short clips"], u:GS+"ForBiggerEscapes.mp4", img:GS+"images/ForBiggerEscapes.jpg",
   s:"Short sample clip for testing playback quality.", lic:"Google public sample media"},
  {id:"joy", c1:"#c2185b", c2:"#311b92",  t:"For Bigger Joyrides", y:2014, d:"15 sec", cat:["Short clips"], u:GS+"ForBiggerJoyrides.mp4", img:GS+"images/ForBiggerJoyrides.jpg",
   s:"Short sample clip for testing playback quality.", lic:"Google public sample media"}
];
window.MOVIE_ROWS = ["Featured","Animation","Sci-Fi","Adventure","Streaming tests","Short clips"];
