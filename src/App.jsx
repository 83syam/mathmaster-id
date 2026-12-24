import React, { useEffect, useMemo, useState } from 'react'
import { supabase, isSupabaseConfigured } from './supabase'

const modules = [
  ['home','Beranda'],['curriculum','Kurikulum'],['visual','Visual Belajar'],
  ['practice','Latihan'],['calculator','Kalkulator'],['notes','Catatan Saya'],
  ['progress','Progres Belajar'],['attalla','Attalla'],['settings','Pengaturan']
]
const palettes = [{id:'emerald',name:'Hijau Emas',main:'#103b31',accent:'#d8b86a'},{id:'ocean',name:'Biru Laut',main:'#173b66',accent:'#62b7d8'},{id:'violet',name:'Ungu',main:'#49356f',accent:'#c3a5f2'},{id:'teal',name:'Teal',main:'#075b5b',accent:'#73d6c2'},{id:'rose',name:'Merah Muda',main:'#713c55',accent:'#f0a6bd'}]
const lessons = [
  {title:'Bilangan dan Operasinya',grade:'VII',topic:'Bilangan bulat, pecahan, dan operasi hitung'},
  {title:'Aljabar',grade:'VII',topic:'Variabel dan bentuk aljabar'},
  {title:'Persamaan Linear',grade:'VIII',topic:'Persamaan dan penerapannya'},
  {title:'Fungsi dan Grafik',grade:'X',topic:'Relasi, fungsi, domain, dan grafik'}
]
function readSaved(){try{const value=JSON.parse(localStorage.getItem('mmid_saved')||'[]');return Array.isArray(value)?value.filter(x=>typeof x==='string'):[]}catch{return []}}
function readProgress(){try{const value=JSON.parse(localStorage.getItem('mmid_progress')||'{"answered":0,"correct":0}');return {answered:Math.max(0,Number(value.answered)||0),correct:Math.max(0,Number(value.correct)||0)}}catch{return {answered:0,correct:0}}}
function evaluateMath(expression){
  const tokens=expression.match(/\d+(?:\.\d+)?|[()+*/%\-]/g)||[]
  if(tokens.join('')!==expression.replace(/\s+/g,''))throw new Error('Karakter tidak diizinkan')
  let i=0
  const primary=()=>{const t=tokens[i++];if(t==='('){const v=add();if(tokens[i++]!==')')throw new Error('Kurung belum lengkap');return v}if(t==='-')return -primary();if(t==='+')return primary();if(t===undefined||!/^\d/.test(t))throw new Error('Angka tidak valid');return Number(t)}
  const term=()=>{let v=primary();while(tokens[i]==='*'||tokens[i]==='/'||tokens[i]==='%'){const op=tokens[i++],b=primary();if((op==='/'||op==='%')&&b===0)throw new Error('Tidak boleh dibagi nol');v=op==='*'?v*b:op==='/'?v/b:v%b}return v}
  const add=()=>{let v=term();while(tokens[i]==='+'||tokens[i]==='-'){const op=tokens[i++],b=term();v=op==='+'?v+b:v-b}return v}
  if(!tokens.length)throw new Error('Masukkan perhitungan')
  const value=add();if(i!==tokens.length||!Number.isFinite(value))throw new Error('Perhitungan tidak valid');return value
}
function deviceId(){
  let id=localStorage.getItem('mmid_device_id')
  if(!id){id=crypto.randomUUID();localStorage.setItem('mmid_device_id',id)}
  return id
}
async function anonymousSession(){
  const {data:{session},error}=await supabase.auth.getSession()
  if(error) throw error
  if(session) return session
  const {data,error:e}=await supabase.auth.signInAnonymously()
  if(e) throw e
  return data.session
}
export default function App(){
  const [student,setStudent]=useState(null),[ready,setReady]=useState(false)
  const [id,setId]=useState(''),[pin,setPin]=useState(''),[message,setMessage]=useState('')
  const [page,setPage]=useState('home'),[query,setQuery]=useState('')
  const [note,setNote]=useState(localStorage.getItem('mmid_note')||'')
  const [theme,setTheme]=useState(localStorage.getItem('mmid_theme')||'light')
  const [palette,setPalette]=useState(localStorage.getItem('mmid_palette')||'emerald')
  const [calc,setCalc]=useState(''),[result,setResult]=useState('')
  const [saved,setSaved]=useState(readSaved)
  const [progress,setProgress]=useState(readProgress)
  const [practiceChoice,setPracticeChoice]=useState('')
  const [serverLessons,setServerLessons]=useState([])
  const [lessonsLoading,setLessonsLoading]=useState(false)
  const [lessonError,setLessonError]=useState('')
  const [selectedLesson,setSelectedLesson]=useState(null)
  const [lessonActionBusy,setLessonActionBusy]=useState(false)
  const [attalla,setAttalla]=useState('')
  useEffect(()=>{let active=true;(async()=>{
    try{
      if(!isSupabaseConfigured) throw new Error('Supabase belum dikonfigurasi.')
      const {data:{session}}=await supabase.auth.getSession()
      if(session){
        const {data,error}=await supabase.functions.invoke('mm-auth-siswa',{body:{action:'session',device_id:deviceId()}})
        if(error||!data?.success) throw error||new Error(data?.error||'Sesi tidak aktif.')
        if(active) setStudent(data.siswa)
      }
    }catch(e){if(active)setMessage(e.message||'Tidak dapat memulihkan sesi.')}
    finally{if(active)setReady(true)}
  })();return()=>{active=false}},[])
  async function login(e){
    e.preventDefault();setMessage('')
    if(!/^[a-z0-9][a-z0-9._-]{3,29}$/i.test(id.trim())||!/^[0-9]{4,12}$/.test(pin)){setMessage('ID siswa atau PIN tidak sesuai format.');return}
    try{
      await anonymousSession()
      const {data,error}=await supabase.functions.invoke('mm-auth-siswa',{body:{action:'login',id_siswa:id.trim(),pin,device_id:deviceId(),nama_perangkat:navigator.userAgent.slice(0,100)}})
      if(error) throw error
      if(!data?.success) throw new Error(data?.error||'Login gagal.')
      setStudent(data.siswa);setId('');setPin('')
    }catch(e){setMessage(e.message||'Login gagal. Periksa koneksi dan data akun.')}
  }
  async function logout(){
    try{await supabase.functions.invoke('mm-auth-siswa',{body:{action:'logout',device_id:deviceId()}})}catch{}
    await supabase.auth.signOut();setStudent(null);setPage('home')
  }
  useEffect(()=>{
    if(!student||page!=='curriculum')return
    let active=true
    setLessonsLoading(true);setLessonError('')
    supabase.functions.invoke('mm-auth-siswa',{body:{action:'lessons',device_id:deviceId()}})
      .then(({data,error})=>{
        if(!active)return
        if(error)throw error
        if(!data?.success)throw new Error(data?.error||'Materi belum dapat dimuat')
        setServerLessons(Array.isArray(data.lessons)?data.lessons:[])
      })
      .catch(e=>{if(active)setLessonError(e.message||'Gagal memuat materi')})
      .finally(()=>{if(active)setLessonsLoading(false)})
    return()=>{active=false}
  },[student,page])
  const filtered=useMemo(()=>lessons.filter(x=>(x.title+' '+x.topic+' '+x.grade).toLowerCase().includes(query.toLowerCase())),[query])

  function calcNow(){
    try{setResult(String(evaluateMath(calc)))}catch(e){setResult(e.message||'Periksa kembali perhitungan.')}
  }
  function answerPractice(value){
    if(practiceChoice) return
    setPracticeChoice(value)
    const correct=value==='3'
    const next={answered:progress.answered+1,correct:progress.correct+(correct?1:0)}
    setProgress(next);localStorage.setItem('mmid_progress',JSON.stringify(next))
    setMessage(correct?'Benar! Bagus, pertahankan.':'Belum tepat. Coba pahami kembali persamaan 3x + 2 = 11.')
  }

  const title=modules.find(x=>x[0]===page)?.[1]||'Beranda'
  return <div className={'app '+theme+' theme-'+palette}>
    <aside className="sidebar"><div className="brand"><div className="brand-mark">4S</div><div><b>MathMaster ID</b><small>SYAM SATHORIK</small></div></div><div className="nav-label">MENU BELAJAR</div>
      {modules.map(([key,label])=><button key={key} className={'nav-item '+(page===key?'active':'')} onClick={()=>setPage(key)}>{label}</button>)}
      <div className="sidebar-foot"><span className="status-dot"/> {student?'Sesi terverifikasi':'Belum login'}</div>
    </aside>
    <main className="main"><header className="topbar"><div className="mobile-brand">MathMaster ID</div><div className="crumb">Ruang Belajar / {title}</div><div className="top-actions"><button className="icon-btn" onClick={()=>{const t=theme==='light'?'dark':'light';setTheme(t);localStorage.setItem('mmid_theme',t)}}>◐</button>{student&&<span className="user-chip">{student.nama}</span>}</div></header>
    {!ready?<section className="welcome-layout"><div className="welcome-copy"><h1>Menyiapkan ruang belajar...</h1><p>Memeriksa sesi dan lisensi siswa.</p></div></section>:!student?<section className="welcome-layout"><div className="welcome-copy"><div className="welcome-brandline"><span className="welcome-symbol">∑</span><span><b>MATHMASTER ID</b><small>SYAM SATHORIK · 4S LEARNING</small></span></div><span className="eyebrow">BELAJAR MATEMATIKA JADI LEBIH MUDAH</span><h1>Pahami konsep.<br/><em>Taklukkan tantangan.</em></h1><p>Ruang belajar interaktif kelas VII–XII. Jelajahi materi visual, tantangan harian, latihan bertahap, dan pendamping belajar Attalla.</p><div className="welcome-pills"><span>✦ Materi visual</span><span>◎ Latihan adaptif</span><span>♧ Progres belajar</span></div><div className="welcome-equation"><span>2x + 5 = 17</span><b>x = 6</b><small>Matematika jadi lebih menyenangkan.</small></div></div>
      <form className="login-card" onSubmit={login}><div className="card-kicker">LOGIN SISWA</div><h2>Masuk belajar</h2><p className="muted">Gunakan ID siswa dan PIN yang telah didaftarkan.</p><label>ID siswa<input autoComplete="username" value={id} onChange={e=>setId(e.target.value)} required/></label><label>PIN siswa<input type="password" inputMode="numeric" autoComplete="current-password" value={pin} onChange={e=>setPin(e.target.value)} required/></label><button className="primary full" disabled={!isSupabaseConfigured}>Masuk ke MathMaster ID →</button>{message&&<div className="form-message">{message}</div>}<small className="tiny">Validasi akun, PIN, lisensi, dan perangkat dilakukan server.</small></form></section>:<section className="content">
      {page==='home'&&<><div className="hero-card"><div><span className="eyebrow pale">✦ RUANG BELAJAR PRIBADI</span><h1>Halo, {student.nama}!</h1><p>Setiap langkah kecil membawamu lebih dekat pada penguasaan matematika.</p><button className="hero-button" onClick={()=>setPage('curriculum')}>Mulai petualangan →</button><div className="hero-meta"><span>TINGKAT KELAS {student.kelas}</span><span>•</span><span>4S LEARNING JOURNEY</span></div></div><div className="hero-orbit"><div className="orbit-ring"/><div className="math-orb">∑<small>4S</small></div></div></div><div className="student-stats"><article><span>◷</span><small>Target hari ini</small><b>15 menit</b></article><article><span>✧</span><small>Materi tersedia</small><b>Siap dijelajahi</b></article><article><span>◎</span><small>Perjalanan belajar</small><b>Terus bertumbuh</b></article></div><div className="section-head"><h2>Jelajahi ruang belajarmu</h2><p>Pilih aktivitas yang ingin kamu mulai.</p></div><div className="quick-grid">{modules.slice(1,5).map(m=><button className="quick-card" key={m[0]} onClick={()=>setPage(m[0])}><span className="quick-icon">{({curriculum:"▤",visual:"◈",practice:"✎",calculator:"＋",notes:"▧",progress:"↗",attalla:"✦",settings:"⚙"})[m[0]]||"✧"}</span><b>{m[1]}</b><small>Jelajahi sekarang <span>→</span></small></button>)}</div></>}
      {page==='curriculum'&&<><div className="page-intro"><h1>Jelajahi materi</h1><p>Materi resmi ditampilkan setelah melalui pemeriksaan dan persetujuan Owner.</p></div><input aria-label="Cari materi" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari materi terbit..."/>{lessonsLoading&&<div className="notice">Memuat materi untuk kelas {student.kelas}…</div>}{lessonError&&<div className="notice" role="alert">{lessonError}</div>}<div className="lesson-grid">{serverLessons.filter(x=>(x.judul+' '+(x.deskripsi||'')+' '+(x.bab||'')).toLowerCase().includes(query.toLowerCase())).map(x=><article className="lesson-card" key={x.id}><span className="tag">KELAS {x.kelas} · {x.mata_pelajaran}</span><h3>{x.judul}</h3><p>{x.deskripsi||x.bab||'Materi pembelajaran resmi MathMaster ID.'}</p><button className="secondary" disabled={lessonActionBusy} onClick={async()=>{setLessonActionBusy(true);setMessage('');try{const {data,error}=await supabase.functions.invoke('mm-auth-siswa',{body:{action:'save_progress',device_id:deviceId(),materi_id:x.id,aktivitas:'materi_dibuka',progres:0}});if(error||!data?.success)throw error||new Error(data?.error||'Gagal membuka materi');setSelectedLesson(x)}catch(e){setMessage(e.message||'Riwayat belum tersimpan.')}finally{setLessonActionBusy(false)}}}>Buka materi →</button></article>)}{!lessonsLoading&&!lessonError&&serverLessons.length===0&&<div className="notice">Belum ada materi resmi yang diterbitkan untuk kelas {student.kelas}. Materi contoh tidak ditampilkan sebagai kurikulum resmi.</div>}</div>{selectedLesson&&<article className="lesson-reader"><button className="secondary" onClick={()=>setSelectedLesson(null)}>← Kembali ke daftar materi</button><span className="tag">KELAS {selectedLesson.kelas} · {selectedLesson.mata_pelajaran}</span><h2>{selectedLesson.judul}</h2><p>{selectedLesson.deskripsi||selectedLesson.bab||'Materi resmi MathMaster ID.'}</p><h3>Tujuan dan isi pembelajaran</h3>{Array.isArray(selectedLesson.mm_versi_materi?.[0]?.tujuan_pembelajaran)?<ul>{selectedLesson.mm_versi_materi[0].tujuan_pembelajaran.map((v,i)=><li key={i}>{typeof v==='string'?v:v?.judul||v?.deskripsi||JSON.stringify(v)}</li>)}</ul>:null}{Array.isArray(selectedLesson.mm_versi_materi?.[0]?.konten?.sections)?selectedLesson.mm_versi_materi[0].konten.sections.map((section,i)=><section key={i}><h3>{section.title||section.judul||'Pembahasan'}</h3><p>{section.body||section.isi||section.content||''}</p></section>):<p>Konten lengkap materi akan ditampilkan sesuai struktur versi yang diterbitkan.</p>}</article>}{message&&<div className="notice" role="status">{message}</div>}</>}
      {page==='visual'&&<div className="visual-card"><div><span className="tag">VISUAL BELAJAR</span><h3>Garis bilangan</h3><p>Bilangan yang berada lebih ke kanan memiliki nilai lebih besar.</p></div></div>}
      {page==='practice'&&<div className="practice-card"><span className="tag">LATIHAN PEMANASAN · PRATINJAU</span><h3>Jika 3x + 2 = 11, berapakah x?</h3><p>Pilih jawaban yang menurutmu benar.</p>{['2','3','4','5'].map(v=><button key={v} className={practiceChoice===v?'selected':''} onClick={()=>answerPractice(v)}>{v}</button>)}{message&&<p role="status">{message}</p>}<small>Latihan ini masih contoh dan progres disimpan pada perangkat ini.</small></div>}
      {page==='calculator'&&<div className="calculator"><input value={calc} onChange={e=>setCalc(e.target.value)} placeholder="Contoh: (12 + 8) / 4"/><button className="primary" onClick={calcNow}>Hitung</button><div className="calc-result">{result}</div></div>}
      {page==='notes'&&<><div className="page-intro"><h1>Catatan saya</h1><p>Catatan tersimpan di perangkat ini.</p></div><textarea className="notes-area" value={note} onChange={e=>{setNote(e.target.value);localStorage.setItem('mmid_note',e.target.value)}}/></>}
      {page==='progress'&&<><div className="page-intro"><h1>Progres belajarku</h1><p>Ringkasan aktivitas latihan pada perangkat ini.</p></div><div className="student-stats"><article><span>✎</span><small>Soal dijawab</small><b>{progress.answered}</b></article><article><span>✓</span><small>Jawaban benar</small><b>{progress.correct}</b></article><article><span>◎</span><small>Akurasi latihan</small><b>{progress.answered?Math.round(progress.correct/progress.answered*100):0}%</b></article></div><div className="notice">Data ini tersimpan lokal di perangkat ini. Sinkronisasi progres ke akun siswa belum diaktifkan.</div></>}
      {page==='attalla'&&<><div className="attalla-card"><div className="robot">A<span>✦</span></div><div className="chat-bubble">Halo {student.nama}! Aku Attalla. Ada konsep matematika yang ingin kamu pelajari?</div></div><div className="chat-compose"><input value={attalla} onChange={e=>setAttalla(e.target.value)} placeholder="Tulis pertanyaan..."/><button className="primary" onClick={()=>setMessage('Attalla AI belum diaktifkan. Tidak ada API berbayar yang digunakan.')}>Kirim</button></div>{message&&<div className="notice">{message}</div>}</>}
      {page==='settings'&&<><div className="settings-card"><div><b>Warna tampilan</b><small>Pilih warna ruang belajar. Pilihan tersimpan di perangkat ini.</small><div className="palette-options">{palettes.map(p=><button type="button" key={p.id} className={'palette-choice '+(palette===p.id?'selected':'')} onClick={()=>{setPalette(p.id);localStorage.setItem('mmid_palette',p.id)}}><span style={{background:p.main}}/><span style={{background:p.accent}}/>{p.name}</button>)}</div></div></div><div className="settings-card"><div><b>Profil siswa</b><small>{student.nama} · Kelas {student.kelas} · ID {student.id_siswa}</small></div><button className="secondary" onClick={logout}>Keluar</button></div><div className="settings-card"><div><b>Materi favorit</b><small>{saved.length} materi</small></div></div><div className="notice">Maksimal dua perangkat aktif. Lisensi offline berlaku paling lama tujuh hari sejak verifikasi server.</div></>}
    </section>}
    <footer className="footer">© SYAM SATHORIK 4S · MathMaster ID <span>{isSupabaseConfigured?'Supabase':'Perlu konfigurasi Supabase'}</span></footer></main></div>
}
