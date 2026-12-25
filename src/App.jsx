import { evaluateMath } from './math.js'
import { practiceUnits, getPracticeUnitsForGrade, getDefaultPracticeUnit } from './practice.js'
import { readStudentProgress, saveStudentProgress, readPracticeQueue, enqueuePracticeResult, removeSyncedPracticeResults } from './progress.js'
import { saveVerifiedSession, readOfflineSession, saveOfflineLessons, readOfflineLessons, removeOfflineLesson, MAX_OFFLINE_LESSONS, MAX_OFFLINE_LESSONS_BYTES } from './offline.js'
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
function renderLessonContent(value,keyPrefix='content'){
  if(value===null||value===undefined||value==='')return null
  if(typeof value==='string'||typeof value==='number')return <p key={keyPrefix} className="lesson-paragraph">{String(value)}</p>
  if(Array.isArray(value))return <div key={keyPrefix} className="lesson-content-list">{value.map((item,index)=>renderLessonContent(item,keyPrefix+'-'+index))}</div>
  if(typeof value==='object'){
    const heading=value.title||value.judul||value.heading||value.nama
    const body=value.body??value.isi??value.content??value.konten??value.text??value.teks
    const children=value.sections??value.bagian??value.items??value.poin??value.list
    const formula=value.formula??value.rumus
    const example=value.example??value.contoh
    return <section key={keyPrefix} className="lesson-content-block">{heading&&<h3>{heading}</h3>}{body!==undefined&&renderLessonContent(body,keyPrefix+'-body')}{formula&&<div className="lesson-formula">{String(formula)}</div>}{example&&<div className="lesson-example"><b>Contoh</b>{renderLessonContent(example,keyPrefix+'-example')}</div>}{children&&renderLessonContent(children,keyPrefix+'-children')}</section>
  }
  return null
}
function readSaved(){try{const value=JSON.parse(localStorage.getItem('mmid_saved')||'[]');return Array.isArray(value)?value.filter(x=>typeof x==='string'):[]}catch{return []}}
function deviceId(){
  let id=localStorage.getItem('mmid_device_id')
  if(!id){id=crypto.randomUUID();localStorage.setItem('mmid_device_id',id)}
  return id
}
async function syncPracticeQueue(studentId) {
  if (!studentId || !navigator.onLine || !isSupabaseConfigured) return 0
  const queue = readPracticeQueue(localStorage, studentId)
  let synced = 0
  for (let offset = 0; offset < queue.length; offset += 50) {
    const batch = queue.slice(offset, offset + 50)
    const { data, error } = await supabase.functions.invoke('mm-auth-siswa', {
      body: { action: 'sync_practice_results', device_id: deviceId(), items: batch }
    })
    if (error || !data?.success) break
    removeSyncedPracticeResults(localStorage, studentId, data.synced_ids || [])
    synced += (data.synced_ids || []).length
  }
  return synced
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
  const [accessCode,setAccessCode]=useState(''),[studentName,setStudentName]=useState(''),[studentClass,setStudentClass]=useState('VII'),[message,setMessage]=useState('')
  const [page,setPage]=useState('home'),[query,setQuery]=useState('')
  const [note,setNote]=useState(localStorage.getItem('mmid_note')||'')
  const [theme,setTheme]=useState(localStorage.getItem('mmid_theme')||'light')
  const [palette,setPalette]=useState(localStorage.getItem('mmid_palette')||'emerald')
  const [calc,setCalc]=useState(''),[result,setResult]=useState('')
  const [saved,setSaved]=useState(readSaved)
  const [progress,setProgress]=useState({answered:0,correct:0})
  const [pendingPractice,setPendingPractice]=useState(0)
  const [syncMessage,setSyncMessage]=useState('')
  const [practiceUnitId,setPracticeUnitId]=useState(getDefaultPracticeUnit('VII')?.id || '')
  const [practiceChoice,setPracticeChoice]=useState('')
  const [practiceIndex,setPracticeIndex]=useState(0)
  const [practiceFeedback,setPracticeFeedback]=useState(null)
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
      if(!navigator.onLine){
        const offlineStudent=readOfflineSession(localStorage)
        if(offlineStudent&&active)setStudent(offlineStudent)
        else if(active)setMessage('Hubungkan internet untuk memverifikasi lisensi. Akses offline tujuh hari mungkin telah berakhir.')
        return
      }
      if(session){
        const {data,error}=await supabase.functions.invoke('mm-auth-siswa',{body:{action:'session',device_id:deviceId()}})
        if(error||!data?.success) throw error||new Error(data?.error||'Sesi tidak aktif.')
        saveVerifiedSession(localStorage,data.siswa,data.lisensi)
        if(active) setStudent(data.siswa)
      }
    }catch(e){
      if(active&&!navigator.onLine){
        const offlineStudent=readOfflineSession(localStorage)
        if(offlineStudent)setStudent(offlineStudent)
        else setMessage('Lisensi offline tidak tersedia atau sudah melewati tujuh hari. Hubungkan internet.')
      }else if(active)setMessage(e.message||'Tidak dapat memulihkan sesi.')
    }
    finally{if(active)setReady(true)}
  })();return()=>{active=false}},[])
  async function login(e){
    e.preventDefault();setMessage('')
    const normalized=accessCode.trim().toUpperCase()
    if(studentName.trim().length<2||studentName.trim().length>80){setMessage('Nama harus 2 sampai 80 karakter.');return}
    if(!/^[A-HJ-NP-Z2-9]{4}(?:-[A-HJ-NP-Z2-9]{4}){2}$/.test(normalized)){
      setMessage('Masukkan kode akses dengan format XXXX-XXXX-XXXX.');return
    }
    try{
      await anonymousSession()
      const {data,error}=await supabase.functions.invoke('mm-auth-siswa',{body:{
        action:'activate',code:normalized,nama:studentName.trim(),kelas:studentClass,device_id:deviceId(),
        nama_perangkat:navigator.userAgent.slice(0,100)
      }})
      if(error) throw error
      if(!data?.success) throw new Error(data?.error||'Aktivasi kode gagal.')
      saveVerifiedSession(localStorage,data.siswa,data.lisensi)
      setStudent(data.siswa);setAccessCode('')
    }catch(e){setMessage(e.message||'Aktivasi gagal. Periksa kode dan koneksi internet.')}
  }
  async function logout(){
    try{await supabase.functions.invoke('mm-auth-siswa',{body:{action:'logout',device_id:deviceId()}})}catch{}
    await supabase.auth.signOut();setStudent(null);setPage('home')
  }
  useEffect(()=>{
    if(!student?.id){setProgress({answered:0,correct:0});return}
    setProgress(readStudentProgress(localStorage,student.id))
  },[student?.id])
  useEffect(()=>{
    if(!student?.id){setPendingPractice(0);setSyncMessage('');return}
    let active=true
    const updateQueue=()=>setPendingPractice(readPracticeQueue(localStorage,student.id).length)
    const sync=async()=>{
      updateQueue()
      if(!navigator.onLine){if(active)setSyncMessage('Hasil latihan menunggu koneksi internet.');return}
      try{
        const count=await syncPracticeQueue(student.id)
        if(!active)return
        updateQueue()
        const {data,error}=await supabase.functions.invoke('mm-auth-siswa',{body:{action:'practice_summary',device_id:deviceId()}})
        if(!error&&data?.success&&active){
          const pending=readPracticeQueue(localStorage,student.id)
          const local=pending.reduce((sum,item)=>({answered:sum.answered+1,correct:sum.correct+(item.benar?1:0)}),{answered:0,correct:0})
          const merged={answered:Number(data.progress?.answered||0)+local.answered,correct:Number(data.progress?.correct||0)+local.correct}
          setProgress(merged);saveStudentProgress(localStorage,student.id,merged)
        }
        setSyncMessage(count?'Hasil latihan berhasil disinkronkan.':'Progres tersimpan lokal dan diperiksa dengan server.')
      }catch{
        if(active)setSyncMessage('Sinkronisasi tertunda. Hasil tetap aman di perangkat ini.')
      }
    }
    updateQueue()
    sync()
    window.addEventListener('online',sync)
    return()=>{active=false;window.removeEventListener('online',sync)}
  },[student?.id])
  useEffect(()=>{
    if(!student||page!=='curriculum')return
    let active=true
    setLessonsLoading(true);setLessonError('')
    if(!navigator.onLine){
      const cached=readOfflineLessons(localStorage,student.id)
      setServerLessons(cached)
      setLessonError(cached.length?'Mode offline: menampilkan materi yang tersimpan di perangkat.':'Belum ada materi yang diunduh untuk akses offline.')
      setLessonsLoading(false)
      return()=>{active=false}
    }
    supabase.functions.invoke('mm-auth-siswa',{body:{action:'lessons',device_id:deviceId()}})
      .then(({data,error})=>{
        if(!active)return
        if(error)throw error
        if(!data?.success)throw new Error(data?.error||'Materi belum dapat dimuat')
        const lessons=Array.isArray(data.lessons)?data.lessons:[]
        setServerLessons(lessons)
        saveVerifiedSession(localStorage,student,data.lisensi)
      })
      .catch(e=>{
        if(!active)return
        const cached=readOfflineLessons(localStorage,student.id)
        if(cached.length){setServerLessons(cached);setLessonError('Server tidak terjangkau: menampilkan materi offline yang tersimpan.')}
        else setLessonError(e.message||'Gagal memuat materi')
      })
      .finally(()=>{if(active)setLessonsLoading(false)})
    return()=>{active=false}
  },[student,page])
  const filtered=useMemo(()=>lessons.filter(x=>(x.title+' '+x.topic+' '+x.grade).toLowerCase().includes(query.toLowerCase())),[query])

  function calcNow(){
    try{setResult(String(evaluateMath(calc)))}catch(e){setResult(e.message||'Periksa kembali perhitungan.')}
  }
  const availablePracticeUnits = getPracticeUnitsForGrade(student?.kelas)
  const practiceUnit = availablePracticeUnits.find(unit=>unit.id===practiceUnitId) || getDefaultPracticeUnit(student?.kelas)
  const practiceQuestion = practiceUnit?.questions[practiceIndex]
  function answerPractice(value){
    if(practiceChoice) return
    const correct=value===practiceQuestion.answer
    setPracticeChoice(value)
    setPracticeFeedback({correct, explanation:practiceQuestion.explanation})
    const next={answered:progress.answered+1,correct:progress.correct+(correct?1:0)}
    setProgress(next)
    if(student?.id){
      saveStudentProgress(localStorage,student.id,next)
      const queue=enqueuePracticeResult(localStorage,student.id,{
        id:crypto.randomUUID(),soal_id:practiceUnit.id+'-'+String(practiceIndex+1).padStart(2,'0'),
        jawaban:String(value),benar:correct,waktu_jawab_detik:0
      })
      setPendingPractice(queue.length)
      if(navigator.onLine)syncPracticeQueue(student.id).then(()=>setPendingPractice(readPracticeQueue(localStorage,student.id).length)).catch(()=>{})
    }
  }
  function nextPractice(){
    if(practiceIndex+1>=practiceUnit.questions.length){
      setPracticeIndex(0)
    }else{
      setPracticeIndex(index=>index+1)
    }
    setPracticeChoice('')
    setPracticeFeedback(null)
  }

  const title=modules.find(x=>x[0]===page)?.[1]||'Beranda'
  return <div className={'app '+theme+' theme-'+palette}>
    <aside className="sidebar"><div className="brand"><div className="brand-mark">4S</div><div><b>MathMaster ID</b><small>SYAM SATHORIK</small></div></div><div className="nav-label">MENU BELAJAR</div>
      {modules.map(([key,label])=><button key={key} className={'nav-item '+(page===key?'active':'')} onClick={()=>setPage(key)}>{label}</button>)}
      <div className="sidebar-foot"><span className="status-dot"/> {student?'Sesi terverifikasi':'Belum login'}</div>
    </aside>
    <main className="main"><header className="topbar"><div className="mobile-brand">MathMaster ID</div><div className="crumb">Ruang Belajar / {title}</div><div className="top-actions"><button className="icon-btn" onClick={()=>{const t=theme==='light'?'dark':'light';setTheme(t);localStorage.setItem('mmid_theme',t)}}>◐</button>{student&&<span className="user-chip">{student.nama}</span>}</div></header>
    {!ready?<section className="welcome-layout"><div className="welcome-copy"><h1>Menyiapkan ruang belajar...</h1><p>Memeriksa sesi dan lisensi siswa.</p></div></section>:!student?<section className="welcome-layout"><div className="welcome-copy"><div className="welcome-brandline"><span className="welcome-symbol">∑</span><span><b>MATHMASTER ID</b><small>SYAM SATHORIK · 4S LEARNING</small></span></div><span className="eyebrow">BELAJAR MATEMATIKA JADI LEBIH MUDAH</span><h1>Pahami konsep.<br/><em>Taklukkan tantangan.</em></h1><p>Ruang belajar interaktif kelas VII–XII. Jelajahi materi visual, tantangan harian, latihan bertahap, dan pendamping belajar Attalla.</p><div className="welcome-pills"><span>✦ Materi visual</span><span>◎ Latihan adaptif</span><span>♧ Progres belajar</span></div><div className="welcome-equation"><span>2x + 5 = 17</span><b>x = 6</b><small>Matematika jadi lebih menyenangkan.</small></div></div>
      <form className="login-card" onSubmit={login}><div className="card-kicker">KODE AKSES SISWA</div><h2>Mulai belajar</h2><p className="muted">Masukkan kode acak dari Owner MathMaster ID, lalu pilih kelasmu.</p><label>Nama siswa<input autoComplete="name" value={studentName} onChange={e=>setStudentName(e.target.value)} maxLength={80} placeholder="Nama lengkap" required/></label><label>Kode akses<input autoComplete="off" autoCapitalize="characters" value={accessCode} onChange={e=>setAccessCode(e.target.value.toUpperCase())} placeholder="XXXX-XXXX-XXXX" maxLength={14} required/></label><label>Kelas<select value={studentClass} onChange={e=>setStudentClass(e.target.value)}>{['VII','VIII','IX','X','XI','XII'].map(k=><option key={k} value={k}>Kelas {k}</option>)}</select></label><button className="primary full" disabled={!isSupabaseConfigured}>Aktifkan kode & mulai →</button>{message&&<div className="form-message">{message}</div>}<small className="tiny">Kode unik diverifikasi oleh server. Satu lisensi dapat digunakan maksimal pada dua perangkat.</small></form></section>:<section className="content">
      {page==='home'&&<><div className="hero-card"><div><span className="eyebrow pale">✦ RUANG BELAJAR PRIBADI</span><h1>Halo, {student.nama}!</h1><p>Setiap langkah kecil membawamu lebih dekat pada penguasaan matematika.</p><button className="hero-button" onClick={()=>setPage('curriculum')}>Mulai petualangan →</button><div className="hero-meta"><span>TINGKAT KELAS {student.kelas}</span><span>•</span><span>4S LEARNING JOURNEY</span></div></div><div className="hero-orbit"><div className="orbit-ring"/><div className="math-orb">∑<small>4S</small></div></div></div><div className="student-stats"><article><span>◷</span><small>Target hari ini</small><b>15 menit</b></article><article><span>✧</span><small>Materi tersedia</small><b>Siap dijelajahi</b></article><article><span>◎</span><small>Perjalanan belajar</small><b>Terus bertumbuh</b></article></div><div className="section-head"><h2>Jelajahi ruang belajarmu</h2><p>Pilih aktivitas yang ingin kamu mulai.</p></div><div className="quick-grid">{modules.slice(1,5).map(m=><button className="quick-card" key={m[0]} onClick={()=>setPage(m[0])}><span className="quick-icon">{({curriculum:"▤",visual:"◈",practice:"✎",calculator:"＋",notes:"▧",progress:"↗",attalla:"✦",settings:"⚙"})[m[0]]||"✧"}</span><b>{m[1]}</b><small>Jelajahi sekarang <span>→</span></small></button>)}</div></>}
      {page==='curriculum'&&<><div className="page-intro"><h1>Jelajahi materi</h1><p>Materi resmi ditampilkan setelah melalui pemeriksaan dan persetujuan Owner.</p></div><input aria-label="Cari materi" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari materi terbit..."/>{lessonsLoading&&<div className="notice">Memuat materi untuk kelas {student.kelas}…</div>}{lessonError&&<div className="notice" role="alert">{lessonError}</div>}{<div className="notice">Unduhan offline: {readOfflineLessons(localStorage,student.id).length}/{MAX_OFFLINE_LESSONS} materi tersimpan di perangkat ini.</div>}<div className="lesson-grid">{serverLessons.filter(x=>(x.judul+' '+(x.deskripsi||'')+' '+(x.bab||'')).toLowerCase().includes(query.toLowerCase())).map(x=><article className="lesson-card" key={x.id}><span className="tag">KELAS {x.kelas} · {x.mata_pelajaran}</span><h3>{x.judul}</h3><p>{x.deskripsi||x.bab||'Materi pembelajaran resmi MathMaster ID.'}</p><button className="secondary" disabled={lessonActionBusy} onClick={async()=>{setLessonActionBusy(true);setMessage('');try{if(navigator.onLine){const {data,error}=await supabase.functions.invoke('mm-auth-siswa',{body:{action:'save_progress',device_id:deviceId(),materi_id:x.id,aktivitas:'materi_dibuka',progres:0}});if(error||!data?.success)throw error||new Error(data?.error||'Gagal membuka materi')}setSelectedLesson(x)}catch(e){setMessage(e.message||'Riwayat belum tersimpan.')}finally{setLessonActionBusy(false)}}}>Buka materi →</button><button className="secondary" onClick={()=>{const current=readOfflineLessons(localStorage,student.id);const next=[...current.filter(item=>item.id!==x.id),x];if(saveOfflineLessons(localStorage,student.id,next))setMessage('Materi tersimpan offline. Batas: '+MAX_OFFLINE_LESSONS+' materi atau sekitar '+Math.round(MAX_OFFLINE_LESSONS_BYTES/1024/1024)+' MB per siswa.');else setMessage('Unduhan tidak disimpan: batas jumlah/ukuran tercapai atau ruang perangkat tidak cukup. Hapus materi lama terlebih dahulu.')}}>Unduh offline ↓</button></article>)}{!lessonsLoading&&!lessonError&&serverLessons.length===0&&<div className="notice">Belum ada materi resmi yang diterbitkan untuk kelas {student.kelas}. Materi contoh tidak ditampilkan sebagai kurikulum resmi.</div>}</div>{selectedLesson&&<article className="lesson-reader"><button className="secondary" onClick={()=>setSelectedLesson(null)}>← Kembali ke daftar materi</button><button className="secondary" onClick={()=>{if(removeOfflineLesson(localStorage,student.id,selectedLesson.id))setMessage('Materi dihapus dari penyimpanan offline perangkat ini.')}}>Hapus unduhan</button><span className="tag">KELAS {selectedLesson.kelas} · {selectedLesson.mata_pelajaran}</span><h2>{selectedLesson.judul}</h2><p>{selectedLesson.deskripsi||selectedLesson.bab||'Materi resmi MathMaster ID.'}</p><h3>Tujuan dan isi pembelajaran</h3>{(()=>{const version=Array.isArray(selectedLesson.mm_versi_materi)?selectedLesson.mm_versi_materi[0]:selectedLesson.mm_versi_materi;const objectives=version?.tujuan_pembelajaran;const content=version?.konten;return <>{objectives&&<section className="lesson-objectives"><h3>Tujuan pembelajaran</h3>{renderLessonContent(objectives,'objectives')}</section>}{content?renderLessonContent(content,'lesson-content'):<p>Konten lengkap belum tersedia pada versi terbit ini. Silakan hubungi pengelola materi.</p>}</>})()}</article>}{message&&<div className="notice" role="status">{message}</div>}</>}
      {page==='visual'&&<div className="visual-card"><div><span className="tag">VISUAL BELAJAR</span><h3>Garis bilangan</h3><p>Bilangan yang berada lebih ke kanan memiliki nilai lebih besar.</p></div></div>}
      {page==='practice'&&(availablePracticeUnits.length===0?<div className="notice">Latihan kelas {student.kelas} sedang disiapkan. Soal dari kelas lain tidak akan ditampilkan.</div>:!practiceUnit||!practiceQuestion?<div className="notice">Unit latihan belum tersedia. Silakan pilih kembali kelas atau muat ulang aplikasi.</div>:<div className="practice-card"><span className="tag">PILIH UNIT LATIHAN</span><div className="practice-unit-picker">{availablePracticeUnits.map(unit=><button type="button" key={unit.id} className={practiceUnitId===unit.id?'primary':'secondary'} onClick={()=>{setPracticeUnitId(unit.id);setPracticeIndex(0);setPracticeChoice('');setPracticeFeedback(null)}}>{unit.title}</button>)}</div><span className="tag">KELAS {practiceUnit.grade} · {practiceUnit.title.toUpperCase()}</span><p>{practiceUnit.description}</p><h3>{practiceQuestion.question}</h3><p>Soal {practiceIndex+1} dari {practiceUnit.questions.length} · Tingkat {practiceQuestion.level}</p><div className="practice-options">{practiceQuestion.options.map((option,index)=><button type="button" key={option} disabled={Boolean(practiceChoice)} className={practiceChoice===option?'selected':''} onClick={()=>answerPractice(option)}>{String.fromCharCode(65+index)}. {option}</button>)}</div>{practiceFeedback&&<div className="notice" role="status"><b>{practiceFeedback.correct?'Jawaban benar!':'Belum tepat.'}</b><p>{practiceFeedback.explanation}</p><button className="primary" onClick={nextPractice}>{practiceIndex+1===practiceUnit.questions.length?'Ulangi dari awal':'Soal berikutnya →'}</button></div>}<small>Jawaban tersimpan aman di perangkat ini. {pendingPractice} hasil menunggu sinkronisasi.</small>{syncMessage&&<small role="status">{syncMessage}</small>}</div>)}
      {page==='calculator'&&<div className="calculator"><input value={calc} onChange={e=>setCalc(e.target.value)} placeholder="Contoh: (12 + 8) / 4"/><button className="primary" onClick={calcNow}>Hitung</button><div className="calc-result">{result}</div></div>}
      {page==='notes'&&<><div className="page-intro"><h1>Catatan saya</h1><p>Catatan tersimpan di perangkat ini.</p></div><textarea className="notes-area" value={note} onChange={e=>{setNote(e.target.value);localStorage.setItem('mmid_note',e.target.value)}}/></>}
      {page==='progress'&&<><div className="page-intro"><h1>Progres belajarku</h1><p>Ringkasan aktivitas latihan pada perangkat ini.</p></div><div className="student-stats"><article><span>✎</span><small>Soal dijawab</small><b>{progress.answered}</b></article><article><span>✓</span><small>Jawaban benar</small><b>{progress.correct}</b></article><article><span>◎</span><small>Akurasi latihan</small><b>{progress.answered?Math.round(progress.correct/progress.answered*100):0}%</b></article></div><div className="notice">Ringkasan tersimpan lokal per akun siswa. {pendingPractice} hasil latihan menunggu sinkronisasi ke akun.</div></>}
      {page==='attalla'&&<><div className="attalla-card"><div className="robot">A<span>✦</span></div><div className="chat-bubble">Halo {student.nama}! Aku Attalla. Ada konsep matematika yang ingin kamu pelajari?</div></div><div className="chat-compose"><input value={attalla} onChange={e=>setAttalla(e.target.value)} placeholder="Tulis pertanyaan..."/><button className="primary" onClick={()=>setMessage('Attalla AI belum diaktifkan. Tidak ada API berbayar yang digunakan.')}>Kirim</button></div>{message&&<div className="notice">{message}</div>}</>}
      {page==='settings'&&<><div className="settings-card"><div><b>Warna tampilan</b><small>Pilih warna ruang belajar. Pilihan tersimpan di perangkat ini.</small><div className="palette-options">{palettes.map(p=><button type="button" key={p.id} className={'palette-choice '+(palette===p.id?'selected':'')} onClick={()=>{setPalette(p.id);localStorage.setItem('mmid_palette',p.id)}}><span style={{background:p.main}}/><span style={{background:p.accent}}/>{p.name}</button>)}</div></div></div><div className="settings-card"><div><b>Profil siswa</b><small>{student.nama} · Kelas {student.kelas} · Kode akses terhubung</small></div><button className="secondary" onClick={logout}>Keluar</button></div><div className="settings-card"><div><b>Materi favorit</b><small>{saved.length} materi</small></div></div><div className="notice">Maksimal dua perangkat aktif. Lisensi offline berlaku paling lama tujuh hari sejak verifikasi server.</div></>}
    </section>}
    <footer className="footer">© SYAM SATHORIK 4S · MathMaster ID <span>{isSupabaseConfigured?'Supabase':'Perlu konfigurasi Supabase'}</span></footer></main></div>
}
