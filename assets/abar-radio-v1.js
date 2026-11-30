/* ABAR RADIO — Echo of Mobon
 * Web radio player with stream URL configuration and local audio signal test.
 * A real broadcast stream still requires a hosted Icecast/Shoutcast source.
 */
(()=> {
  const DEFAULT_STREAM = "";
  const STORAGE_KEY = "eom_abar_radio_stream_v1";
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
          <div class="abar-radio-brand"><div class="abar-radio-mark" aria-hidden="true">📻</div><div><div class="abar-radio-kicker">RADIO DIGITAL · ECHO OF MOBON</div><h2>ABAR RADIO</h2><p class="abar-radio-tagline">Aktual · Bersinergi · Akurat · Responsif</p></div>
          <div class="abar-radio-live"><span class="abar-radio-dot" id="abarRadioDot"></span><span id="abarRadioStatus">SIAP MENGUDARA</span></div>
        </div>
        <div class="abar-radio-content">
          <div class="abar-radio-player">
            <h3>Suara Fayfiye, menemani hari</h3>
            <p>Musik, kabar, cerita, dan suara masyarakat Halmahera Timur.</p>
            <div class="abar-radio-controls">
              <button class="abar-radio-play" id="abarRadioPlay" type="button">▶ PUTAR RADIO</button>
              <button class="abar-radio-reconnect" id="abarRadioReconnect" type="button">↻ Hubungkan ulang</button>
            </div>
            <audio id="abarRadioAudio" controls preload="none" aria-label="Pemutar ABAR Radio"></audio>
            <label class="abar-radio-volume" for="abarRadioVolume">🔊 Volume</label>
            <input id="abarRadioVolume" type="range" min="0" max="1" step="0.05" value="0.8" aria-label="Volume radio">
            <p id="abarRadioHint" class="abar-radio-hint">Masukkan URL stream radio pada konfigurasi di bawah. Anda juga dapat mencoba sinyal audio untuk memastikan pemutar berfungsi.</p>
            <button id="abarRadioTest" class="abar-radio-reconnect" type="button">♫ Uji suara pemutar</button>
            <details class="abar-radio-config"><summary>⚙️ Konfigurasi & mulai siaran</summary>
              <p><b>Belum ada penyedia streaming terhubung.</b> Buat server radio terlebih dahulu, lalu masukkan URL stream HTTPS pada kolom ini. Untuk opsi awal gratis, MyRadioStream menyediakan server Shoutcast gratis, tetapi akun gratis memiliki batas dan stream terkunci pada player/halaman layanan—tidak tersedia URL stream langsung untuk player Echo of Mobon.</p>
              <a class="abar-radio-host-link" href="https://myradiostream.com/register" target="_blank" rel="noopener noreferrer">📻 Daftar Hosting Radio Gratis</a>
              <p>Alamat stream yang Anda masukkan tersimpan hanya di browser/perangkat ini. Untuk seluruh pengunjung, sumber streaming perlu dipasang sebagai konfigurasi situs.</p>
              <input id="abarRadioStreamUrl" type="url" inputmode="url" placeholder="https://alamat-stream-radio/live.mp3">
              <div class="abar-radio-controls"><button id="abarRadioSave" class="abar-radio-play" type="button">Simpan alamat</button><button id="abarRadioClear" class="abar-radio-reconnect" type="button">Hapus</button></div>
            </details>
          </div>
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
    const play=section.querySelector("#abarRadioPlay"),audio=section.querySelector("#abarRadioAudio"),status=section.querySelector("#abarRadioStatus"),hint=section.querySelector("#abarRadioHint"),urlInput=section.querySelector("#abarRadioStreamUrl"),dot=section.querySelector("#abarRadioDot");
    let testCtx=null,testOsc=null,testGain=null;
    const getStream=()=>{try{return localStorage.getItem(STORAGE_KEY)||DEFAULT_STREAM}catch{return DEFAULT_STREAM}};
    const setStatus=(msg,live=false)=>{status.textContent=msg;dot.style.background=live?"#62e6b0":"#ffb45c";dot.style.boxShadow=live?"0 0 0 4px rgba(98,230,176,.18)":"0 0 0 4px rgba(255,180,92,.17)"};
    const stopTest=()=>{try{if(testOsc){testOsc.stop();testOsc.disconnect();}if(testGain)testGain.disconnect();}catch{}testOsc=null;testGain=null;};
    const connect=()=>{
      const url=getStream();
      stopTest();audio.pause();audio.removeAttribute("src");
      if(!url){audio.style.display="none";setStatus("MENUNGGU SUMBER LIVE");hint.textContent="Belum ada URL streaming live. Konfigurasikan sumber stream untuk memutar radio live.";play.textContent="▶ PUTAR RADIO";return false;}
      audio.src=url;audio.style.display="block";audio.load();setStatus("STREAM SIAP DIPUTAR");hint.textContent="Tekan Putar Radio untuk mendengarkan stream.";play.textContent="▶ PUTAR RADIO";return true;
    };
    urlInput.value=getStream();
    section.querySelector("#abarRadioVolume").addEventListener("input",e=>audio.volume=Number(e.target.value));
    audio.volume=.8;
    play.addEventListener("click",async()=>{
      if(!getStream()){hint.textContent="Sumber live belum disetel. Gunakan Konfigurasi sumber streaming untuk memasukkan URL radio.";setStatus("BELUM ADA STREAM");section.querySelector("#abarRadioStreamUrl").focus();return;}
      if(audio.paused){try{await audio.play();setStatus("SEDANG MENGUDARA",true);play.textContent="Ⅱ JEDA RADIO";hint.textContent="Radio sedang diputar.";}catch(e){setStatus("GAGAL TERHUBUNG");hint.textContent="Stream tidak dapat diputar. Periksa URL, koneksi, dan dukungan HTTPS.";}}
      else{audio.pause();play.textContent="▶ LANJUTKAN RADIO";setStatus("RADIO DIJEDA");}
    });
    section.querySelector("#abarRadioReconnect").addEventListener("click",()=>{connect();if(getStream())hint.textContent="Sumber stream dimuat ulang. Tekan Putar Radio.";});
    section.querySelector("#abarRadioSave").addEventListener("click",()=>{const url=urlInput.value.trim();if(url&&!/^https:\/\//i.test(url)){hint.textContent="Gunakan alamat stream HTTPS.";return;}try{if(url)localStorage.setItem(STORAGE_KEY,url);else localStorage.removeItem(STORAGE_KEY);}catch{}connect();hint.textContent=url?"Alamat stream tersimpan di browser ini.":"Konfigurasi stream dihapus.";});
    section.querySelector("#abarRadioClear").addEventListener("click",()=>{urlInput.value="";try{localStorage.removeItem(STORAGE_KEY);}catch{}connect();hint.textContent="Alamat stream dihapus dari browser ini.";});
    audio.addEventListener("playing",()=>{setStatus("SEDANG MENGUDARA",true);play.textContent="Ⅱ JEDA RADIO";});
    audio.addEventListener("pause",()=>{if(audio.src)setStatus("RADIO DIJEDA");play.textContent="▶ PUTAR RADIO";});
    audio.addEventListener("error",()=>{if(getStream())setStatus("STREAM TIDAK TERSEDIA");});
    audio.addEventListener("waiting",()=>setStatus("BUFFERING"));
    audio.addEventListener("ended",()=>{setStatus("STREAM BERAKHIR");play.textContent="▶ PUTAR RADIO";});
    section.querySelector("#abarRadioTest").addEventListener("click",async()=>{
      stopTest();audio.pause();
      try{
        testCtx=new (window.AudioContext||window.webkitAudioContext)();await testCtx.resume();
        testGain=testCtx.createGain();testGain.gain.value=.045;testGain.connect(testCtx.destination);
        testOsc=testCtx.createOscillator();testOsc.type="sine";testOsc.frequency.value=440;testOsc.connect(testGain);testOsc.start();
        setStatus("SINYAL UJI AUDIO",true);hint.textContent="Sinyal uji lokal aktif selama 5 detik. Ini bukan siaran live.";play.textContent="▶ PUTAR RADIO";
        setTimeout(()=>{stopTest();try{testCtx.close()}catch{}testCtx=null;setStatus(getStream()?"STREAM SIAP DIPUTAR":"MENUNGGU SUMBER LIVE");},5000);
      }catch(e){hint.textContent="Audio tidak dapat diaktifkan pada browser ini.";setStatus("UJI AUDIO GAGAL");}
    });
    connect();
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();