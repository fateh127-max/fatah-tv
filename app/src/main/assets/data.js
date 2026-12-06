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

// Live channels — free-to-air broadcasters' own public streams.
// hls = stream played inside Fateh; q = YouTube search opened if the stream is offline or absent.
window.CHANNEL_GROUPS = [{"id": "news", "t": "News"}, {"id": "jordan", "t": "Jordan"}, {"id": "saudi", "t": "Saudi Arabia"}, {"id": "gulf", "t": "Gulf"}, {"id": "arab", "t": "Arab world"}, {"id": "docs", "t": "Documentary & culture"}, {"id": "quran", "t": "Quran & religious"}, {"id": "kids", "t": "Kids"}];
window.CHANNELS = [
  {"n": "Al Jazeera", "a": "الجزيرة", "c": "#c8a24a", "g": "news", "q": "قناة الجزيرة بث مباشر", "hls": "https://live-hls-web-aja.getaj.net/AJA/index.m3u8"},
  {"n": "Al Jazeera Mubasher", "a": "الجزيرة مباشر", "c": "#c8a24a", "g": "news", "q": "الجزيرة مباشر بث مباشر", "hls": "https://live-hls-web-ajm.getaj.net/AJM/index.m3u8"},
  {"n": "Al Arabiya", "a": "العربية", "c": "#e67e22", "g": "news", "q": "قناة العربية بث مباشر", "hls": "https://live.alarabiya.net/alarabiapublish/alarabiya.smil/playlist.m3u8"},
  {"n": "Al Hadath", "a": "الحدث", "c": "#c0392b", "g": "news", "q": "قناة الحدث بث مباشر", "hls": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-hadath/2ff87ec4c2f3ede35295a20637d9f8fd/index.m3u8"},
  {"n": "Sky News Arabia", "a": "سكاي نيوز عربية", "c": "#2980b9", "g": "news", "q": "سكاي نيوز عربية بث مباشر", "hls": "https://live-stream.skynewsarabia.com/c-horizontal-channel/horizontal-stream/index.m3u8"},
  {"n": "Asharq News", "a": "الشرق للأخبار", "c": "#16a085", "g": "news", "q": "الشرق للأخبار بث مباشر", "hls": "https://live-news.asharq.com/asharq.m3u8"},
  {"n": "Al Araby", "a": "العربي", "c": "#8e44ad", "g": "news", "q": "التلفزيون العربي بث مباشر", "hls": "https://live.kwikmotion.com/alaraby1live/alaraby_abr/playlist.m3u8"},
  {"n": "Al Ekhbariya", "a": "الإخبارية", "c": "#1e7a55", "g": "news", "q": "قناة الإخبارية بث مباشر", "hls": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-al-ekhbaria/297b3ef1cd0633ad9cfba7473a686a06/index.m3u8"},
  {"n": "Al Arabiya Business", "a": "العربية Business", "c": "#d35400", "g": "news", "q": "العربية Business بث مباشر", "hls": "https://live.alarabiya.net/alarabiapublish/aswaaq.smil/playlist.m3u8"},
  {"n": "CNBC Arabia", "a": "سي إن بي سي عربية", "c": "#2c3e50", "g": "news", "q": "CNBC Arabia live", "hls": "https://cnbc-live.akamaized.net/cnbc/master.m3u8"},
  {"n": "Al Jazeera English", "a": "الجزيرة الإنجليزية", "c": "#c8a24a", "g": "news", "q": "Al Jazeera English live", "hls": "https://live-hls-apps-aje-fa.getaj.net/AJE/index.m3u8"},
  {"n": "Al Arabiya English", "a": "العربية الإنجليزية", "c": "#e67e22", "g": "news", "q": "Al Arabiya English live", "hls": "https://live.alarabiya.net/alarabiapublish/english/playlist_dvr.m3u8"},
  {"n": "France 24 Arabic", "a": "فرانس 24", "c": "#16a085", "g": "news", "q": "فرانس 24 بث مباشر"},
  {"n": "Jordan TV", "a": "التلفزيون الأردني", "c": "#27ae60", "g": "jordan", "q": "التلفزيون الأردني بث مباشر", "hls": "https://jrtv-live.ercdn.net/jordanhd/jordanhd.m3u8"},
  {"n": "Roya TV", "a": "رؤيا", "c": "#d35400", "g": "jordan", "q": "قناة رؤيا بث مباشر", "hls": "https://live.kwikmotion.com/royatvpublic/royatv.smil/playlist.m3u8"},
  {"n": "Amman TV", "a": "عمّان", "c": "#c0392b", "g": "jordan", "q": "قناة عمان بث مباشر", "hls": "https://ammantv-live.ercdn.net/ammantvhd/ammantvhd.m3u8"},
  {"n": "Al Mamlaka", "a": "المملكة", "c": "#8e44ad", "g": "jordan", "q": "قناة المملكة بث مباشر"},
  {"n": "Al Saudiya", "a": "السعودية", "c": "#1e7a55", "g": "saudi", "q": "القناة السعودية الأولى بث مباشر", "hls": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-saudi-tv/2ad66056b51fd8c1b624854623112e43/index.m3u8"},
  {"n": "SBC", "a": "SBC", "c": "#2c3e50", "g": "saudi", "q": "قناة SBC بث مباشر", "hls": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-sbc/90e09c0c28db26435799b4a14892a167/index.m3u8"},
  {"n": "Saudi Thaqafiya", "a": "الثقافية", "c": "#7f8c8d", "g": "saudi", "q": "القناة الثقافية السعودية بث مباشر", "hls": "https://shd-gcp-live.edgenextcdn.net/live/bitmovin-thaqafeyyah/28c0d2a20dbf1dc049ce15d3973f494b/index.m3u8"},
  {"n": "Qatar TV", "a": "تلفزيون قطر", "c": "#7b1e3a", "g": "gulf", "q": "تلفزيون قطر بث مباشر", "hls": "https://qatartv.akamaized.net/hls/live/20000609/qtv1/master.m3u8"},
  {"n": "Qatar TV 2", "a": "تلفزيون قطر 2", "c": "#7b1e3a", "g": "gulf", "q": "تلفزيون قطر بث مباشر", "hls": "https://qatartv.akamaized.net/hls/live/20000611/qtv2/master.m3u8"},
  {"n": "Al Rayyan", "a": "الريان", "c": "#2980b9", "g": "gulf", "q": "قناة الريان بث مباشر", "hls": "https://alrayyancdn.vidgyor.com/pub-noalrayy3pwz0l/liveabr/playlist_dvr.m3u8"},
  {"n": "Kuwait TV 1", "a": "تلفزيون الكويت", "c": "#27ae60", "g": "gulf", "q": "تلفزيون الكويت بث مباشر", "hls": "https://kwtktv1ta.cdn.mangomolo.com/ktv1/smil:ktv1.stream.smil/chunklist.m3u8"},
  {"n": "Kuwait TV 2", "a": "الكويت 2", "c": "#27ae60", "g": "gulf", "q": "تلفزيون الكويت بث مباشر", "hls": "https://kwtktv2ta.cdn.mangomolo.com/ktv2/smil:ktv2.stream.smil/chunklist.m3u8"},
  {"n": "Kuwait News", "a": "الكويت الإخبارية", "c": "#27ae60", "g": "gulf", "q": "تلفزيون الكويت بث مباشر", "hls": "https://kwtkbta.cdn.mangomolo.com/kb/smil:kb.stream.smil/chunklist.m3u8"},
  {"n": "Kuwait Sport", "a": "الكويت الرياضية", "c": "#27ae60", "g": "gulf", "q": "الكويت الرياضية بث مباشر", "hls": "https://kwtspta.cdn.mangomolo.com/sp/smil:sp.stream.smil/chunklist.m3u8"},
  {"n": "Oman TV", "a": "تلفزيون عُمان", "c": "#c0392b", "g": "gulf", "q": "تلفزيون عمان بث مباشر", "hls": "https://partneta.cdn.mgmlcdn.com/omantv/smil:omantv.stream.smil/chunklist.m3u8"},
  {"n": "Oman Mubashir", "a": "عُمان مباشر", "c": "#c0392b", "g": "gulf", "q": "عمان مباشر بث مباشر", "hls": "https://partwota.cdn.mgmlcdn.com/omlive/smil:omlive.stream.smil/chunklist.m3u8"},
  {"n": "Sharjah TV", "a": "الشارقة", "c": "#2c3e50", "g": "gulf", "q": "تلفزيون الشارقة بث مباشر", "hls": "https://live.kwikmotion.com/smc1live/smc1tv.smil/playlist.m3u8"},
  {"n": "Fujairah TV", "a": "الفجيرة", "c": "#16a085", "g": "gulf", "q": "تلفزيون الفجيرة بث مباشر", "hls": "https://live.kwikmotion.com/fujairahlive/fujairah.smil/playlist.m3u8"},
  {"n": "Al Araby 2", "a": "العربي 2", "c": "#8e44ad", "g": "arab", "q": "العربي 2 بث مباشر", "hls": "https://live.kwikmotion.com/alaraby2live/alaraby2.smil/playlist.m3u8"},
  {"n": "Palestine TV", "a": "فلسطين", "c": "#27ae60", "g": "arab", "q": "تلفزيون فلسطين بث مباشر", "hls": "https://cdn-globecast.akamaized.net/live/eds/palestinian_satellite_channel/hls_roku/palestinian_satellite_channel.m3u8"},
  {"n": "Al Iraqia", "a": "العراقية", "c": "#2c3e50", "g": "arab", "q": "قناة العراقية بث مباشر", "hls": "https://imn-live.esite-lab.com/hls/iraqia-general.m3u8"},
  {"n": "Asharq Documentary", "a": "الشرق الوثائقية", "c": "#16a085", "g": "docs", "q": "الشرق الوثائقية بث مباشر", "hls": "https://svs.itworkscdn.net/asharqdocumentarylive/asharqdocumentary.smil/playlist_dvr.m3u8"},
  {"n": "Asharq Discovery", "a": "الشرق ديسكفري", "c": "#16a085", "g": "docs", "q": "الشرق ديسكفري", "hls": "https://svs.itworkscdn.net/asharqdiscoverylive/asharqd.smil/playlist_dvr.m3u8"},
  {"n": "Al Arabiya Programs", "a": "برامج العربية", "c": "#e67e22", "g": "docs", "q": "العربية برامج", "hls": "https://live.alarabiya.net/alarabiapublish/aaprograms.smil/playlist.m3u8"},
  {"n": "Kuwait Ethraa", "a": "إثراء", "c": "#27ae60", "g": "docs", "q": "قناة إثراء الكويت", "hls": "https://kwtethta.cdn.mangomolo.com/eth/smil:eth.stream.smil/chunklist.m3u8"},
  {"n": "Saudi Quran TV", "a": "قناة القرآن الكريم", "c": "#1e7a55", "g": "quran", "q": "قناة القرآن الكريم بث مباشر مكة", "hls": "http://m.live.net.sa:1935/live/quran/gmswf.m3u8"},
  {"n": "Saudi Sunnah TV", "a": "قناة السنة النبوية", "c": "#1e7a55", "g": "quran", "q": "قناة السنة النبوية بث مباشر", "hls": "http://m.live.net.sa:1935/live/sunnah/gmswf.m3u8"},
  {"n": "Qatar Quran TV", "a": "قطر القرآن الكريم", "c": "#7b1e3a", "g": "quran", "q": "قناة القرآن الكريم قطر", "hls": "https://qatartv.akamaized.net/hls/live/20000612/qtvquran/master.m3u8"},
  {"n": "Majid Kids", "a": "ماجد", "c": "#f39c12", "g": "kids", "q": "قناة ماجد للأطفال"},
  {"n": "Spacetoon", "a": "سبيستون", "c": "#e74c3c", "g": "kids", "q": "سبيستون بث مباشر"}
];

// Fateh Movies demo catalogue — openly licensed films only.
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
   s:"Same film delivered as adaptive HLS — the format a real Fateh streaming service would use.", lic:"© Blender Foundation · CC BY 3.0 · stream: Mux test streams"},
  {id:"blz", c1:"#ef6c00", c2:"#3e2723",  t:"For Bigger Blazes", y:2014, d:"15 sec", cat:["Short clips"], u:GS+"ForBiggerBlazes.mp4", img:GS+"images/ForBiggerBlazes.jpg",
   s:"Short sample clip for testing playback quality.", lic:"Google public sample media"},
  {id:"esc", c1:"#00838f", c2:"#0d1b2a",  t:"For Bigger Escapes", y:2014, d:"15 sec", cat:["Short clips"], u:GS+"ForBiggerEscapes.mp4", img:GS+"images/ForBiggerEscapes.jpg",
   s:"Short sample clip for testing playback quality.", lic:"Google public sample media"},
  {id:"joy", c1:"#c2185b", c2:"#311b92",  t:"For Bigger Joyrides", y:2014, d:"15 sec", cat:["Short clips"], u:GS+"ForBiggerJoyrides.mp4", img:GS+"images/ForBiggerJoyrides.jpg",
   s:"Short sample clip for testing playback quality.", lic:"Google public sample media"}
];
window.MOVIE_ROWS = ["Featured","Animation","Sci-Fi","Adventure","Streaming tests","Short clips"];
