// On phones, Projects comes after BIP and older jobs start folded behind "Full history".
// Projects is moved in the page itself, not only with CSS, so screen readers and the Tab key follow the visible order.
const phone = matchMedia('(max-width:920px)');
const work = document.querySelector('.work');
const projects = document.querySelector('#projects');
const earlierJobs = document.querySelector('.earlier');

function arrangePage() {
  if (phone.matches) work.append(projects);
  else work.prepend(projects);
  earlierJobs.open = !phone.matches;
}
arrangePage();
phone.addEventListener('change', arrangePage);

// Shows each "On repeat" link as a dark card, then puts Spotify's player over it once the rest of the page has loaded. Nothing plays until the visitor presses play.
(()=>{
const songs=[...document.querySelectorAll('#on-repeat .player a')];
const nameOf=song=>[...song.children].map(part=>part.textContent).join(' by ');
const players=[];
let done=false;
function standardPlayers(){
  if(done) return;
  done=true;
  for(const song of songs){
    const frame=document.createElement('iframe');
    frame.src=song.href.replace('/track/','/embed/track/')+'?theme=0';
    frame.title='Spotify player: '+nameOf(song);
    frame.height=80;
    frame.allow='encrypted-media; clipboard-write; fullscreen; picture-in-picture';
    frame.addEventListener('load',()=>song.remove());
    song.after(frame);
  }
}
function timedPlayers(spotify){
  if(done) return;
  done=true;
  for(const song of songs) addTimedPlayer(spotify,song);
}
function addTimedPlayer(spotify,song){
  const startSeconds=Number(song.dataset.startSeconds)||0;
  const box=song.parentElement;
  const slot=document.createElement('div');
  song.after(slot);
  spotify.createController(slot,{url:song.href,width:'100%',height:80,theme:'dark'},controller=>{
    const frame=box.querySelector('iframe');
    frame.title='Spotify player: '+nameOf(song);
    frame.loading='eager';
    controller.addListener('ready',()=>song.remove());
    const player={controller,playing:false};
    players.push(player);
    let checked=false;
    controller.addListener('playback_update',({data})=>{
      if(!data.isPaused&&!player.playing){
        // Only one song plays at a time.
        for(const other of players) if(other!==player&&other.playing) other.controller.pause();
      }
      player.playing=!data.isPaused;
      if(checked||data.isPaused||data.isBuffering||!data.duration) return;
      checked=true;
      // Visitors who aren't signed in get a short preview, which ends before the start time.
      if(data.duration>startSeconds*1000) controller.seek(startSeconds);
    });
  });
}
function load(){
  window.onSpotifyIframeApiReady=timedPlayers;
  const script=document.createElement('script');
  script.src='https://open.spotify.com/embed/iframe-api/v1';
  script.onerror=standardPlayers;
  document.body.append(script);
  setTimeout(standardPlayers,8000);
}
if(document.readyState==='complete') load();
else addEventListener('load',load,{once:true});
})();
