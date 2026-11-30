/* ABAR RADIO — added as a new Echo of Mobon program.
 * Configure STREAM_URL below when a valid radio stream is ready.
 */
(()=> {
  const STREAM_URL = ""; // e.g. https://stream.example/radio.mp3
  const mount=()=>{
    if(document.getElementById("abar-radio"))return;
    const anchor=document.getElementById("mobon-listens");
    if(!anchor)return;
    const section=document.createElement("section");
    section.id="abar-radio";
    section.className="section-shell";
    section.innerHTML=`
      <div class="abar-radio-shell">
        <div class="abar-radio-top">
          <div class="abar-radio-brand"><div class="abar-radio-mark" aria-hidden="true">📻</div><div><div class="abar-radio-kicker">PROGRAM BARU · ECHO OF MOBON</div><h2>ABAR RADIO</h2><p class="abar-radio-tagline">Aktual · Bersinergi · Akurat · Responsif</p></div>
          <div class="abar-radio-live"><span class="abar-radio-dot"></span><span id="abarRadioStatus">STREAM SIAP DIKONFIGURASI</span></div>
        </div>
        <div class="abar-radio-content">
          <div class="abar-radio-player"><h3>Suara Fayfiye, menemani hari</h3><p>Radio digital untuk musik, informasi, percakapan, dan cerita dari Halmahera Timur serta dunia.</p><button class="abar-radio-play" id="abarRadioPlay" type="button">▶ Dengarkan ABAR RADIO</button><audio id="abarRadioAudio" controls preload="none" aria-label="Pemutar ABAR Radio" style="display:none"></audio><p id="abarRadioHint" style="margin-top:12px;font-size:.8rem">Pemutar akan aktif setelah alamat streaming radio dihubungkan.</p></div>
          <div class="abar-radio-programs">
            <article class="abar-radio-program"><span class="icon">🎵</span><strong>ABAR MUSIC</strong><p>Musik pilihan, tembang lokal, dan lagu yang menemani pendengar.</p></article>
            <article class="abar-radio-program"><span class="icon">📰</span><strong>ABAR NEWS</strong><p>Info terkini, kabar Haltim, Maluku Utara, nasional, dan dunia.</p></article>
            <article class="abar-radio-program"><span class="icon">🎙️</span><strong>ABAR TALK</strong><p>Dialog, opini, inspirasi, dan perbincangan bersama narasumber.</p></article>
            <article class="abar-radio-program"><span class="icon">🎧</span><strong>ABAR PODCAST</strong><p>Obrolan dan kisah yang dapat didengar kapan saja.</p></article>
          </div>
        </div>
        <div class="abar-radio-footer">ABAR RADIO — ruang audio digital Echo of Mobon. Suara Fayfiye, dekat dengan masyarakat.</div>
      </div>`;
    anchor.parentNode.insertBefore(section,anchor);
    const play=section.querySelector("#abarRadioPlay"),audio=section.querySelector("#abarRadioAudio"),status=section.querySelector("#abarRadioStatus"),hint=section.querySelector("#abarRadioHint");
    if(STREAM_URL){
      audio.src=STREAM_URL;audio.style.display="block";play.textContent="▶ Putar ABAR RADIO";hint.textContent="Tekan putar untuk mulai mendengarkan.";status.textContent="STREAM TERHUBUNG";
      play.addEventListener("click",async()=>{try{await audio.play();status.textContent="SEDANG DIPUTAR";}catch(e){hint.textContent="Browser belum dapat memutar stream. Tekan tombol play pada pemutar audio.";audio.style.display="block";}});
      audio.addEventListener("pause",()=>{if(!audio.ended)status.textContent="STREAM TERHUBUNG";});audio.addEventListener("playing",()=>status.textContent="SEDANG DIPUTAR");audio.addEventListener("ended",()=>status.textContent="STREAM TERHUBUNG");
    }else{
      play.addEventListener("click",()=>{hint.textContent="ABAR RADIO sudah ditambahkan ke Echo of Mobon. Stream live menunggu alamat server radio agar dapat diputar.";status.textContent="MENUNGGU STREAM";});
    }
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();