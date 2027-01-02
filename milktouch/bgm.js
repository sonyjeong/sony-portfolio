/* BGM: Wizhum - Steel Road Reverie only, through the official YouTube IFrame Player API */
(()=>{const ID='XYQbsvf9UiI',b=document.querySelector('#bgm'),box=document.querySelector('#player'),note=box.querySelector('p');let p,ready=false,want=false,asked=false;
const ui=on=>{b.setAttribute('aria-pressed',on);b.setAttribute('aria-label','Set the mood, 배경 음악 '+(on?'멈추기':'재생'));box.classList.toggle('show',on)};
const make=()=>{p=new YT.Player('ytp',{width:240,height:200,videoId:ID,playerVars:{playsinline:1,rel:0,loop:1,playlist:ID,origin:location.origin},events:{onReady:()=>{ready=true;p.setVolume(60);if(want)p.playVideo()},onStateChange:e=>{b.dataset.state=e.data;if(e.data===1){note.hidden=true;if(!want){want=true;ui(true)}}},onError:e=>{b.dataset.error=e.data;note.hidden=false;setTimeout(()=>box.classList.remove('show'),7000)}}})};
const api=()=>{if(asked)return;asked=true;if(window.YT&&YT.Player)return make();window.onYouTubeIframeAPIReady=make;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.async=true;s.onerror=()=>note.hidden=false;document.head.append(s)};
window.BGM={play(){want=true;ui(true);api();if(ready)p.playVideo()},stop(){want=false;ui(false);if(ready)p.pauseVideo()}};b.onclick=()=>want?BGM.stop():BGM.play();
const pre=()=>setTimeout(api,1800);if(document.readyState==='complete')pre();else addEventListener('load',pre)})();
