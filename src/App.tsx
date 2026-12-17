import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode, FormEvent, CSSProperties } from 'react'

const paths: Record<string, ReactNode> = {
  hash:<><path d="M5 9h15M4 15h15M11 4 7 20M17 4l-4 16"/></>,
  logo:<><path d="m9 7-5 5 5 5m6-10 5 5-5 5m-2-13-2 16"/></>,
  layers:<><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
  game:<><path d="M7 7h10c2 0 3 2 4 7s-2 6-4 3l-1-1H8l-1 1c-2 3-5 2-4-3s2-7 4-7Z"/><path d="M8 10v4m-2-2h4m5 0h.01M18 11h.01"/></>,
  plus:<path d="M12 5v14M5 12h14"/>, chevron:<path d="m6 9 6 6 6-6"/>, right:<path d="m9 6 6 6-6 6"/>,
  volume:<><path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/></>,
  search:<><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></>,
  pin:<><path d="m15 3 6 6-4 1-3 3v4l-7-7h4l3-3 1-4ZM4 20l6-6"/></>,
  users:<><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-15a3 3 0 0 1 0 6m0 3a4 4 0 0 1 4 4v2"/></>,
  mic:<><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3"/></>,
  headphones:<><path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/></>,
  settings:<><path d="m9 3-.7 2.6-2 .9-2.4-.7L2 9l1.9 1.9v2.2L2 15l1.9 3.2 2.4-.7 2 .9L9 21h4l.7-2.6 2-.9 2.4.7L20 15l-1.9-1.9v-2.2L20 9l-1.9-3.2-2.4.7-2-.9L13 3Z"/><circle cx="11" cy="12" r="3"/></>,
  smile:<><circle cx="12" cy="12" r="9"/><path d="M8 14a4.5 4.5 0 0 0 8 0M9 9h.01M15 9h.01"/></>,
  send:<><path d="m3 4 18 8-18 8 3-8-3-8Zm3 8h15"/></>,
  reply:<path d="m9 5-6 6 6 6v-4h5a6 6 0 0 1 6 6v-3a6 6 0 0 0-6-6H9V5Z"/>,
  edit:<><path d="m14 6 4 4M4 20l4-1 12-12a2.8 2.8 0 0 0-4-4L4 15l-1 5h1Z"/></>,
  trash:<><path d="M4 6h16M9 6V3h6v3m3 0-1 15H7L6 6m4 4v7m4-7v7"/></>,
  close:<path d="m6 6 12 12M6 18 18 6"/>, check:<path d="m5 12 4 4L19 6"/>,
  file:<><path d="M6 3h8l4 4v14H6V3Zm7 0v5h5m-9 5h6m-6 4h6"/></>,
  download:<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>,
  camera:<><rect x="3" y="6" width="12" height="12" rx="2"/><path d="m15 10 6-3v10l-6-3"/></>,
  screen:<><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>,
  phone:<path d="M3 14c0-7 18-7 18 0v3h-5v-4a11 11 0 0 0-8 0v4H3v-3Z"/>,
  menu:<path d="M4 6h16M4 12h16M4 18h16"/>,
  message:<path d="M21 11a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/>,
  bell:<><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Zm-8 12a2 2 0 0 0 4 0"/></>,
  poll:<path d="M4 4v16h16M8 15v-3m5 3V7m5 8V9"/>,
  tasks:<><rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/></>,
  logout:<path d="M10 4H4v16h6m-1-8h12m-4-4 4 4-4 4"/>,
  more:<><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
}
function Icon({name, size=19, slash=false}: {name:string; size?:number; slash?:boolean}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">{paths[name]}{slash && <path d="m3 3 18 18" strokeWidth="2"/>}</svg>
}
const btn = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors hover:bg-hov'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#5946db] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#6b56ee] disabled:opacity-50'
const field = 'min-h-11 w-full rounded-lg border border-line bg-chat px-3 text-sm text-ink placeholder:text-muted'
function IconButton({name, label, onClick, active, slash, className='', size=19}: {name:string;label:string;onClick:()=>void;active?:boolean;slash?:boolean;className?:string;size?:number}) {
  return <button type="button" title={label} aria-label={label} aria-pressed={active} onClick={onClick} className={`inline-flex size-11 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-hov hover:text-ink ${active ? 'bg-hov text-accent' : 'text-muted'} ${className}`}><Icon name={name} size={size} slash={slash}/></button>
}

type Person = {id:string;name:string;tag:string;role:string;bio:string;status:string;colors:string[];hair:number}
const people: Person[] = [
  {id:'nad',name:'Nadia Putri',tag:'nadia.p',role:'Admin',bio:'Koordinator Ilkom 25 · Suka desain dan kopi susu.',status:'Online',colors:['#384e6c','#ebae8c','#202639','#698ac5'],hair:1},
  {id:'dim',name:'Dimas Pratama',tag:'dimas.p',role:'Admin',bio:'Ngoding, ngopi, ulangi.',status:'Online',colors:['#513c2d','#dca17b','#241c23','#bc754c'],hair:0},
  {id:'ray',name:'Rayhan Akbar',tag:'rayhan.a',role:'Moderator',bio:'Frontend enthusiast. Boleh tanya soal tugas kapan saja!',status:'Online',colors:['#514482','#da9a77','#201b28','#a38ce3'],hair:2},
  {id:'kin',name:'Kinara Dewi',tag:'kinara.d',role:'Moderator',bio:'Tim catatan rapi dan playlist lofi.',status:'Online',colors:['#743f59','#edb79c','#311e30','#de8aa5'],hair:1},
  {id:'bay',name:'Bayu Saputra',tag:'bayu.s',role:'Anggota',bio:'Lagi belajar algoritma sambil main game.',status:'Online',colors:['#345457','#bf8263','#222827','#74afb0'],hair:0},
  {id:'cel',name:'Celine Wijaya',tag:'celine.w',role:'Anggota',bio:'UI/UX & segala hal tentang ilustrasi.',status:'Online',colors:['#6a4858','#efba9c','#472a32','#d988a3'],hair:1},
  {id:'fah',name:'Fahri Ramadhan',tag:'fahri.r',role:'Anggota',bio:'Selalu siap diskusi sistem operasi.',status:'Idle',colors:['#64523e','#cb936a','#2a2423','#c9a373'],hair:2},
  {id:'gin',name:'Gina Maharani',tag:'gina.m',role:'Anggota',bio:'Belajar pelan-pelan, yang penting jalan.',status:'Online',colors:['#3d5169','#ba8268','#282536','#779ac4'],hair:1},
  {id:'iko',name:'Iko Firmansyah',tag:'iko.f',role:'Anggota',bio:'Pecinta Linux dan mi ayam.',status:'Offline',colors:['#49465a','#af8e7b','#282532','#82789a'],hair:0},
  {id:'jes',name:'Jessica Tan',tag:'jessica.t',role:'Anggota',bio:'Hobi fotografi dan baca komik.',status:'Offline',colors:['#50464e','#d6ab92','#2b2530','#947e8b'],hair:1},
]
const initialMe:Person = {id:'me',name:'Adit Prakoso',tag:'adit.p',role:'Anggota',bio:'Mahasiswa Ilmu Komputer angkatan 2025.',status:'Online',colors:['#493a76','#d99f7f','#292034','#9074e1'],hair:2}
const statusColors:Record<string,string> = {Online:'#44cf96',Idle:'#f5b952',DND:'#ff687f',Offline:'#828699'}
function Avatar({p, size=34, dot=false}: {p:Person;size?:number;dot?:boolean}) {
  const [bg,skin,hair,shirt]=p.colors
  return <span className="relative inline-flex shrink-0 align-middle" style={{width:size,height:size}}>
    <svg className="h-full w-full rounded-full" viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" fill={bg}/><circle cx="35" cy="13" r="19" fill={shirt} opacity=".19"/>
      {p.hair===1 && <path d="M10 36V20C10 5 37 3 38 22l1 17Z" fill={hair}/>}
      <path d="M3 48c1-10 9-14 20-14s20 4 22 14" fill={shirt}/><path d="M20 29h8v9c0 4-8 4-8 0Z" fill={skin}/>
      <ellipse cx="24" cy="22" rx="10.5" ry="13" fill={skin}/><path d={p.hair===1?'M13 24C7 6 33 2 36 19c-7-1-11-5-13-8-2 6-6 8-10 9Z':p.hair===2?'M13 24c-7-10 0-18 7-17 8-6 19 2 15 12-5-1-9-3-13-4-3 3-5 4-8 4Z':'M13 22c-3-6-1-14 7-15 9-2 17 2 15 13-3-1-4-4-5-6-5 3-12 3-16 3Z'} fill={hair}/>
      <path d="M19 23h.1m9 0h.1" stroke="#302330" strokeWidth="2" strokeLinecap="round"/><path d="M22 28q2 2 4 0" fill="none" stroke="#884d4a" strokeWidth="1.2" strokeLinecap="round"/>
      {(p.id==='ray'||p.id==='me'||p.id==='gin')&&<path d="M15 21h7v5h-7Zm10 0h7v5h-7Zm-3 1h3" fill="none" stroke={hair} strokeWidth="1"/>}
    </svg>
    {dot && <span className="absolute -right-0.5 -bottom-0.5 size-[12px] rounded-full border-2 border-side" style={{background:statusColors[p.status]}}/>}
  </span>
}

const channels = [
  {id:'umum',topic:'Ngobrol santai seputar Ilkom 25'},
  {id:'pengumuman',topic:'Kabar dan informasi penting komunitas'},
  {id:'tugas-kuliah',topic:'Diskusi tugas, praktikum, dan materi kuliah'},
  {id:'mabar',topic:'Cari teman main dan atur jadwal mabar'},
]
const voiceRooms = [{name:'Ruang Diskusi',members:['ray','cel']},{name:'Santai Bareng',members:[]}]
type Space = {id:string;name:string;icon:string;unread:number}
type Attachment = {name:string;size:string;url:string;image?:boolean}
type Poll = {options:string[];votes:number[];choice:number|null}
type Message = {id:string;author:string;text:string;time:string;badge?:string;pinned?:boolean;reply?:string;edited?:boolean;file?:Attachment;poll?:Poll;reactions?:{emoji:string;count:number;mine?:boolean}[]}
type Task = {id:string;title:string;done:boolean}
type Notice = {id:string;thread:string;message:string;kind:'mention'|'reply';read:boolean}
const initialSpaces:Space[]=[{id:'ilkom',name:'Ilkom 25',icon:'logo',unread:0},{id:'proyek',name:'Tim Proyek',icon:'layers',unread:2},{id:'game',name:'Komunitas Game',icon:'game',unread:3}]
const seed:Record<string,Message[]> = {
  'ilkom/umum':[
    {id:'a',author:'nad',text:'Pagi semuanya! 👋 Jangan lupa nanti sore ada diskusi persiapan praktikum di Ruang Diskusi ya, mulai jam 16.00 WIB.',time:'09:02',pinned:true,reactions:[{emoji:'🙌',count:5},{emoji:'💜',count:3}]},
    {id:'b',author:'ray',text:'Siap, Nad! Aku udah rangkum materi minggu ini. Siapa tahu bisa bantu buat persiapan nanti.',time:'09:08',file:{name:'Rangkuman Praktikum.md',size:'Catatan · 1 KB',url:'data:text/markdown;charset=utf-8,'+encodeURIComponent('# Rangkuman Praktikum\n\n- Latihan percabangan dan perulangan\n- Uji input kosong dan angka negatif\n- Diskusi: 16.00 WIB')}},
    {id:'c',author:'cel',text:'Makasih, Ray! Ini membantu banget. Aku masih suka ketuker bagian perulangan 😅',time:'09:12',reply:'b'},
    {id:'d',author:'bay',text:'Aku juga ikut nanti. Sampai ketemu di voice! 🎧',time:'09:15'},
  ],
  'ilkom/pengumuman':[{id:'e',author:'nad',text:'Selamat datang, Ilkom 25! Jadwal diskusi minggu ini ada di pesan yang disematkan.',time:'08:30',pinned:true}],
  'ilkom/tugas-kuliah':[
    {id:'f',author:'kin',text:'Ada yang mau bahas soal rekursi bareng? Aku bisa setelah kelas siang.',time:'10:00'},
    {id:'mention-lab',author:'ray',text:'@adit.p, aku sudah masukin latihan rekursi ke Papan Tugas. Cek kalau sempat, ya!',time:'10:04'},
    {id:'poll-lab',author:'kin',text:'Mau bahas materi apa dulu di sesi belajar?',time:'10:08',poll:{options:['Rekursi','Perulangan','Array'],votes:[3,2,1],choice:null}},
  ],
  'ilkom/mabar':[{id:'g',author:'bay',text:'Ada slot mabar Jumat malam, siapa mau ikut?',time:'11:20'}],
  'proyek/umum':[{id:'h',author:'ray',text:'Hai tim! Kita pakai saluran ini untuk koordinasi demo proyek.',time:'09:00'}],
  'game/umum':[{id:'i',author:'bay',text:'Selamat datang! Tulis game favorit kalian sebelum cari teman mabar.',time:'08:45'}],
  '@nad':[
    {id:'dm-nad-1',author:'me',text:'Nad, diskusi praktikum nanti jadi jam empat?',time:'09:19'},
    {id:'dm-nad-2',author:'nad',text:'Jadi, Dit! Kita mulai di Ruang Diskusi jam 16.00 WIB.',time:'09:22',reply:'dm-nad-1'},
  ],
  '@ray':[
    {id:'dm-ray-1',author:'ray',text:'Dit, kabarin kalau kamu mau latihan soal rekursi bareng, ya.',time:'08:40'},
    {id:'dm-ray-2',author:'me',text:'Siap, Ray. Aku baca rangkumanmu dulu.',time:'08:46'},
  ],
  '@cel':[{id:'dm-cel-1',author:'cel',text:'Hai, Dit! Makasih sudah bantu cek slide presentasi tadi.',time:'08:30'}],
}
const initialNotices:Notice[]=[
  {id:'notice-lab',thread:'ilkom/tugas-kuliah',message:'mention-lab',kind:'mention',read:false},
  {id:'notice-nad',thread:'@nad',message:'dm-nad-2',kind:'reply',read:false},
]
const initialTasks:Record<string,Task[]>={'ilkom/tugas-kuliah':[
  {id:'task-1',title:'Kerjakan latihan rekursi',done:false},
  {id:'task-2',title:'Susun laporan praktikum minggu ini',done:false},
  {id:'task-3',title:'Unduh materi perulangan',done:true},
]}
const emojis=['🙌','💜','😂','👍','🔥','✨']
const groups=[{label:'Admin',ids:['nad','dim'],color:'text-accent'},{label:'Moderator',ids:['ray','kin'],color:'text-teal'},{label:'Online',ids:['bay','cel','fah','gin','me'],color:'text-muted'},{label:'Offline',ids:['iko','jes'],color:'text-muted'}]
const date=new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric'}).format(new Date())
const now=()=>new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit'}).format(new Date()).replace('.',':')
const preview=(m?:Message)=>m?.text||m?.file?.name||'Belum ada pesan'
function Orbit() {
  return <svg viewBox="0 0 320 148" className="pointer-events-none absolute inset-y-0 right-0 h-full w-auto max-w-[59%] opacity-90 max-sm:opacity-35" aria-hidden="true">
    <defs><radialGradient id="globe" cx=".34" cy=".27" r=".75"><stop stopColor="#a58afa"/><stop offset=".57" stopColor="#6751cc"/><stop offset="1" stopColor="#31246e"/></radialGradient><radialGradient id="halo"><stop stopColor="#8b61ff" stopOpacity=".42"/><stop offset="1" stopColor="#8b61ff" stopOpacity="0"/></radialGradient><pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#b7a2ff" opacity=".35"/></pattern></defs>
    <path d="M0 0h320v148H0Z" fill="url(#dots)"/><ellipse cx="214" cy="75" rx="106" ry="75" fill="url(#halo)"/>
    <g transform="rotate(-22 208 75)" fill="none"><ellipse cx="208" cy="75" rx="96" ry="29" stroke="#a78efa" opacity=".42"/><ellipse cx="208" cy="75" rx="113" ry="41" stroke="#a78efa" opacity=".22"/><circle cx="208" cy="75" r="45" fill="url(#globe)" stroke="#a68af8" strokeOpacity=".8"/><ellipse cx="208" cy="75" rx="22" ry="45" stroke="#bca5ff" opacity=".5"/><path d="M165 65q43 17 86 0m-84 21q42 16 82 0m-41-56v90" stroke="#bca5ff" opacity=".48"/><path d="M112 75a96 29 0 0 0 192 0m-209 0a113 41 0 0 0 226 0" stroke="#c1acff" opacity=".65"/><circle cx="115" cy="81" r="3" fill="#cbbbff"/><circle cx="289" cy="60" r="3" fill="#d2bfff"/></g>
    <path d="M99 31v13m-6-6h12m174 59v16m-8-8h16M249 12v10m-5-5h10" stroke="#cbbaff" strokeLinecap="round"/><circle cx="140" cy="118" r="2" fill="#cbbaff"/><circle cx="285" cy="32" r="2" fill="#cbbaff"/>
  </svg>
}
const ToastContext=createContext('')
function Toast({text,inside=false}:{text:string;inside?:boolean}) {
  return text?<div role="status" className={`pointer-events-none z-50 flex items-center gap-2 rounded-xl border border-line bg-panel px-4 py-3 font-medium text-ink shadow-xl ${inside?'sticky bottom-0 mt-4':'fixed right-3 bottom-3 max-w-[calc(100%-1.5rem)] sm:right-5 sm:bottom-5'}`}><span className="text-teal"><Icon name="check" size={17}/></span>{text}</div>:null
}
function Modal({title,children,close,wide=false,drawer=false}: {title:string;children:ReactNode;close:()=>void;wide?:boolean;drawer?:boolean}) {
  const ref=useRef<HTMLDialogElement>(null)
  const toast=useContext(ToastContext)
  useEffect(()=>{const el=ref.current;el?.showModal();return()=>{el?.close()}},[])
  return <dialog ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}} className={`overflow-auto border-line bg-side p-0 text-ink shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-[3px] ${drawer?'inset-y-0 right-0 left-auto h-dvh max-h-none w-[min(100%,420px)] border-l':'m-auto max-h-[90dvh] w-[calc(100%-2rem)] rounded-2xl border '+(wide?'max-w-2xl':'max-w-md')}`}>
    <div className="p-5 sm:p-6"><header className="mb-4 flex items-center justify-between gap-3"><h2 className="text-xl font-bold">{title}</h2><IconButton name="close" label="Tutup" onClick={close}/></header>{children}<Toast inside text={toast}/></div>
  </dialog>
}

function PollCard({poll,onVote}: {poll:Poll;onVote:(index:number)=>void}) {
  const total=poll.votes.reduce((sum,vote)=>sum+vote,0)
  return <div className="mt-2 w-full max-w-md rounded-xl border border-line bg-panel p-3">
    <p className="mb-2 flex items-center gap-2 font-semibold text-accent"><Icon name="poll" size={17}/> Jajak Pendapat</p>
    <div className="grid gap-2">{poll.options.map((option,i)=>{
      const percent=total?Math.round(100*poll.votes[i]/total):0
      return <button key={i} type="button" aria-pressed={poll.choice===i} onClick={()=>onVote(i)} className={`relative isolate flex min-h-11 items-center justify-between gap-2 overflow-hidden rounded-lg border px-3 py-1 text-left ${poll.choice===i?'border-accent':'border-line hover:border-muted'}`}>
        <span aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 bg-hov transition-[width]" style={{width:`${percent}%`}}/>
        <span className="flex min-w-0 items-center gap-2 font-medium text-body">{poll.choice===i&&<span className="text-accent"><Icon name="check" size={16}/></span>}<span className="wrap-anywhere">{option}</span></span><span className="shrink-0 font-semibold text-accent">{percent}%</span>
      </button>
    })}</div>
    <p className="mt-2 text-muted" aria-live="polite">{total} suara · {poll.choice===null?'Pilih satu opsi':'Pilih lagi untuk mengubah atau batalkan suara'}</p>
  </div>
}

function PollForm({close,publish}: {close:()=>void;publish:(question:string,options:string[])=>void}) {
  const [count,setCount]=useState(2)
  const [error,setError]=useState('')
  return <form className="space-y-4" onSubmit={e=>{
    e.preventDefault()
    const data=new FormData(e.currentTarget)
    const question=String(data.get('question')??'').trim()
    const options=data.getAll('option').map(v=>String(v).trim())
    if(!question||options.some(v=>!v)){setError('Isi pertanyaan dan semua opsi.');return}
    if(new Set(options.map(v=>v.toLowerCase())).size!==options.length){setError('Pilihan jawaban harus berbeda.');return}
    publish(question,options)
  }}>
    <label className="block font-medium">Pertanyaan<input autoFocus name="question" required maxLength={120} placeholder="Contoh: Kapan kita belajar bareng?" className={`${field} mt-1`}/></label>
    <fieldset className="space-y-2"><legend className="mb-1 font-medium">Pilihan jawaban</legend>{Array.from({length:count},(_,i)=><input key={i} className={field} name="option" aria-label={`Pilihan ${i+1}`} required maxLength={60} placeholder={`Pilihan ${i+1}`}/> )}
      <div className="flex flex-wrap gap-1"><button type="button" className={`${btn} text-accent disabled:opacity-50`} disabled={count===5} onClick={()=>setCount(count+1)}><Icon name="plus" size={17}/> Tambah pilihan</button>{count>2&&<button type="button" className={`${btn} text-muted`} onClick={()=>setCount(count-1)}>Hapus pilihan terakhir</button>}</div>
    </fieldset>
    {error&&<p role="alert" className="text-body">{error}</p>}
    <div className="flex flex-wrap justify-end gap-2"><button type="button" className={btn} onClick={close}>Batal</button><button className={primary}>Bagikan Polling</button></div>
  </form>
}

function TaskBoard({tasks,add,toggle}: {tasks:Task[];add:(title:string)=>void;toggle:(task:Task)=>void}) {
  const [filter,setFilter]=useState('Semua')
  const [input,setInput]=useState('')
  const done=tasks.filter(task=>task.done).length
  const visible=tasks.filter(task=>filter==='Semua'||task.done===(filter==='Selesai'))
  return <div className="space-y-4">
    <div className="rounded-xl border border-line bg-panel p-4"><p className="font-semibold">{done} dari {tasks.length} tugas selesai</p><progress aria-label="Progres tugas" className="mt-2 h-2 w-full accent-[#7c65f5]" max={tasks.length||1} value={done}/></div>
    <form className="flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();if(input.trim()){add(input.trim());setInput('');if(filter==='Selesai')setFilter('Belum selesai')}}}>
      <input value={input} onChange={e=>setInput(e.target.value)} maxLength={100} aria-label="Nama tugas" placeholder="Tulis tugas baru..." className={`${field} flex-1 basis-36`}/><button className={primary} disabled={!input.trim()}><Icon name="plus" size={16}/> Tambah Tugas</button>
    </form>
    <div className="flex flex-wrap gap-1" role="group" aria-label="Filter tugas">{['Semua','Belum selesai','Selesai'].map(label=><button type="button" key={label} aria-pressed={filter===label} className={`${btn} ${filter===label?'bg-hov text-accent':'text-muted'}`} onClick={()=>setFilter(label)}>{label}</button>)}</div>
    <ul className="space-y-2">{visible.map(task=><li key={task.id}><label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-line bg-panel px-3 py-2"><input type="checkbox" checked={task.done} onChange={()=>toggle(task)} className="size-5 shrink-0 accent-[#6c54ee]"/><span className={`wrap-anywhere ${task.done?'text-muted line-through':'text-ink'}`}>{task.title}</span></label></li>)}</ul>
    {!visible.length&&<p className="rounded-xl bg-panel p-4 text-center text-muted">{tasks.length?'Tidak ada tugas dengan filter ini.':'Belum ada tugas. Tambahkan tugas pertama!'}</p>}
  </div>
}

export default function App() {
  const [spaces,setSpaces]=useState(initialSpaces)
  const [spaceId,setSpaceId]=useState('ilkom')
  const [channel,setChannel]=useState('umum')
  const [logs,setLogs]=useState(seed)
  const [tasks,setTasks]=useState(initialTasks)
  const [notices,setNotices]=useState(initialNotices)
  const [signedIn,setSignedIn]=useState(true)
  const [dmIds,setDmIds]=useState(['nad','ray','cel'])
  const [lastDm,setLastDm]=useState('nad')
  const [me,setMe]=useState(initialMe)
  const [theme,setTheme]=useState('Dark')
  const [notifyPref,setNotifyPref]=useState(true)
  const [sounds,setSounds]=useState(true)
  const [memberOpen,setMemberOpen]=useState(()=>window.innerWidth>=1050)
  const [sideOpen,setSideOpen]=useState(false)
  const [textOpen,setTextOpen]=useState(true)
  const [voiceOpen,setVoiceOpen]=useState(true)
  const [drop,setDrop]=useState('')
  const [query,setQuery]=useState('')
  const [draft,setDraft]=useState('')
  const [reply,setReply]=useState<Message|null>(null)
  const [edit,setEdit]=useState<Message|null>(null)
  const [file,setFile]=useState<Attachment|null>(null)
  const [modal,setModal]=useState('')
  const [profile,setProfile]=useState<Person|null>(null)
  const [deleting,setDeleting]=useState<Message|null>(null)
  const [muted,setMuted]=useState(false)
  const [deaf,setDeaf]=useState(false)
  const [camera,setCamera]=useState(false)
  const [screen,setScreen]=useState(false)
  const [room,setRoom]=useState('')
  const [roomSpace,setRoomSpace]=useState('')
  const [toast,setToast]=useState('')
  const [announcementRead,setAnnouncementRead]=useState(false)
  const notificationButton=useRef<HTMLButtonElement>(null)
  const sessionActive=useRef(true)
  const timer=useRef<number>(0)
  const replyTimers=useRef<number[]>([])
  const pendingDms=useRef(new Set<string>())
  const attachmentUrls=useRef<string[]>([])
  const composer=useRef<HTMLInputElement>(null)
  const upload=useRef<HTMLInputElement>(null)
  const feed=useRef<HTMLDivElement>(null)
  const last=useRef<HTMLDivElement>(null)
  const space=spaces.find(s=>s.id===spaceId)!
  const dm=channel.startsWith('@') ? people.find(p=>p.id===channel.slice(1)) : undefined
  const title=dm?.name ?? channel
  const topic=dm?'Percakapan langsung':spaceId==='ilkom'&&channel==='umum'?channels[0].topic:channel==='umum'?`Ngobrol santai di ${space.name}`:channels.find(c=>c.id===channel)?.topic
  const logKey=dm?channel:`${spaceId}/${channel}`
  const messages=logs[logKey] ?? []
  const pinned=messages.filter(m=>m.pinned)
  const inbox=notices.filter(n=>logs[n.thread]?.some(m=>m.id===n.message))
  const unread=inbox.filter(n=>!n.read).length
  const person=(id:string)=>id==='me'?me:people.find(p=>p.id===id) ?? me
  const filtered=messages.filter(m=>[m.text,person(m.author).name,m.file?.name,...(m.poll?.options??[])].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const say=(text:string)=>{setToast(text);window.clearTimeout(timer.current);timer.current=window.setTimeout(()=>setToast(''),2900)}
  const close=()=>setModal('')
  const toggleDrop=(key:string)=>setDrop(drop===key?'':key)
  const reset=()=>{setQuery('');setDraft('');setFile(null);setReply(null);setEdit(null);setDrop('');setSideOpen(false);if(feed.current)feed.current.scrollTop=0}
  const go=(id:string)=>{setChannel(id);if(id==='pengumuman'&&spaceId==='ilkom')setAnnouncementRead(true);reset()}
  const openDm=(id:string,showList=false)=>{
    setDmIds(ids=>ids.includes(id)?ids:[id,...ids]);setLastDm(id);go('@'+id)
    if(window.innerWidth<1050)setMemberOpen(false)
    if(showList&&window.innerWidth<1024)setSideOpen(true)
  }
  const jump=(id:string)=>requestAnimationFrame(()=>{const target=document.getElementById(`pesan-${id}`);target?.focus({preventScroll:true});target?.scrollIntoView({block:'center'})})
  function openNotice(n:Notice) {
    setNotices(items=>items.map(item=>item.id===n.id?{...item,read:true}:item))
    if(n.thread.startsWith('@'))openDm(n.thread.slice(1))
    else {const [space,channel]=n.thread.split('/');setSpaceId(space);go(channel)}
    jump(n.message)
  }
  function logout(){
    reset();setModal('');setRoom('');setRoomSpace('');setCamera(false);setScreen(false);setToast('')
    sessionActive.current=false;setSignedIn(false)
  }
  const actions=(fn:(items:Message[])=>Message[])=>setLogs(prev=>({...prev,[logKey]:fn(prev[logKey]??[])}))
  const change=(id:string,fn:(msg:Message)=>Message)=>actions(items=>items.map(m=>m.id===id?fn(m):m))
  const toggle=(value:boolean,set:(v:boolean)=>void,on:string,off:string)=>{set(!value);say(value?off:on)}
  function send(e:FormEvent) {
    e.preventDefault()
    if(!draft.trim()&&(edit||!file))return
    if(edit){change(edit.id,m=>({...m,text:draft.trim(),edited:true}));say('Pesan diperbarui.')}
    else {
      const id=crypto.randomUUID()
      actions(items=>[...items,{id,author:'me',text:draft.trim(),time:now(),reply:reply?.id,file:file??undefined}])
      say('Pesan terkirim.');setQuery('');requestAnimationFrame(()=>last.current?.scrollIntoView({block:'end',behavior:'instant'}))
      if(dm&&dm.status!=='Offline'&&!pendingDms.current.has(dm.id)){
        pendingDms.current.add(dm.id)
        let audio:AudioContext|undefined
        if(notifyPref&&sounds&&me.status!=='DND'&&!deaf&&window.AudioContext){try{audio=new AudioContext();void audio.resume().catch(()=>{})}catch{/* suara opsional */}}
        replyTimers.current.push(window.setTimeout(()=>{
          pendingDms.current.delete(dm.id)
          const message=crypto.randomUUID()
          setLogs(prev=>({...prev,[logKey]:[...(prev[logKey]??[]),{id:message,author:dm.id,text:'Hai! Pesanmu sudah aku baca. Nanti kita lanjut ngobrol, ya!',time:now(),reply:id}]}))
          setNotices(items=>[{id:message,thread:logKey,message,kind:'reply',read:false},...items])
          if(sessionActive.current&&notifyPref&&me.status!=='DND')say(`Pesan baru dari ${dm.name}.`)
          if(sessionActive.current&&audio&&audio.state==='running'){
            const tone=audio.createOscillator();const volume=audio.createGain();tone.frequency.value=530
            volume.gain.setValueAtTime(.035,audio.currentTime);volume.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.15)
            tone.connect(volume);volume.connect(audio.destination);tone.onended=()=>{void audio.close()};tone.start();tone.stop(audio.currentTime+.16)
          }else if(audio)void audio.close()
        },1200))
      }
    }
    setDraft('');setEdit(null);setReply(null);setFile(null);setDrop('')
  }
  function react(m:Message,emoji:string) {
    const existing=m.reactions?.find(r=>r.emoji===emoji)
    const reactions=(m.reactions??[]).filter(r=>r.emoji!==emoji || r.count>1 || !r.mine).map(r=>r.emoji===emoji?{...r,count:r.count+(r.mine?-1:1),mine:!r.mine}:r)
    if(!existing) reactions.push({emoji,count:1,mine:true})
    change(m.id,item=>({...item,reactions}));setDrop('');say(existing?.mine?'Reaksi dihapus.':'Reaksi ditambahkan.')
  }
  function pin(m:Message){change(m.id,item=>({...item,pinned:!item.pinned}));say(m.pinned?'Sematan dilepas.':'Pesan disematkan.')}
  function vote(m:Message,index:number){
    const poll=m.poll
    if(!poll)return
    const choice=poll.choice===index?null:index
    change(m.id,msg=>({...msg,poll:{...poll,choice,votes:poll.votes.map((v,i)=>v-Number(poll.choice===i)+Number(choice===i))}}))
    say(choice===null?'Suara dibatalkan.':'Suara dihitung.')
  }
  function join(name:string){
    if(room!==name||roomSpace!==spaceId){setRoom(name);setRoomSpace(spaceId);setCamera(false);setScreen(false);say(`Bergabung ke ${name}.`)}
    setSideOpen(false);setModal('voice')
  }
  const voiceMembers=(name:string,id=spaceId)=>id==='ilkom'?voiceRooms.find(r=>r.name===name)?.members??[]:[]
  useEffect(()=>{
    const dismiss=(e:KeyboardEvent)=>{if(e.key==='Escape'){if(document.getElementById('daftar-notifikasi'))notificationButton.current?.focus();setDrop('');setSideOpen(false)}}
    const dismissOutside=(e:PointerEvent)=>{
      const panel=document.getElementById('daftar-notifikasi')
      if(panel&&e.target instanceof Node&&!panel.contains(e.target)&&!notificationButton.current?.contains(e.target))setDrop('')
    }
    window.addEventListener('keydown',dismiss)
    window.addEventListener('pointerdown',dismissOutside)
    return()=>{window.removeEventListener('keydown',dismiss);window.removeEventListener('pointerdown',dismissOutside);window.clearTimeout(timer.current);replyTimers.current.forEach(window.clearTimeout);attachmentUrls.current.forEach(URL.revokeObjectURL)}
  },[])
  const scheme:CSSProperties|undefined=theme==='Light'?{
    '--chat':'#f8f8fc','--side':'#eeeeF6','--rail':'#e5e5ef','--panel':'#fff','--hov':'#e1def2','--line':'#d6d5e2','--ink':'#202033','--body':'#303044','--muted':'#51536a','--accent':'#5033be','--teal':'#08745e'
  } as CSSProperties:theme==='Midnight'?{
    '--chat':'#0d1120','--side':'#101626','--rail':'#090d18','--panel':'#171e31','--hov':'#212a43','--line':'#28314a'
  } as CSSProperties:undefined

  if(!signedIn)return <main style={scheme} className="grid min-h-dvh place-items-center overflow-hidden bg-rail px-4 py-8 text-sm text-ink">
    <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-line bg-side shadow-2xl md:grid-cols-[1.1fr_1fr]">
      <section className="relative isolate flex min-h-48 flex-col justify-end overflow-hidden border-b border-[#524284] bg-linear-to-br from-[#261e43] to-[#392859] p-6 text-white sm:p-9 md:min-h-[420px] md:border-r md:border-b-0">
        <Orbit/>
        <span className="relative mb-4 grid size-12 place-items-center rounded-xl bg-[#6651eb] text-white shadow-[0_4px_18px_#654de950]"><Icon name="logo" size={25}/></span>
        <h1 className="relative text-4xl font-bold tracking-tight">RuangIlkom</h1>
        <p className="relative mt-3 max-w-xs text-base leading-relaxed text-[#e0d7f3]">Ruang untuk ngobrol, belajar bareng, dan tetap terhubung.</p>
      </section>
      <section className="flex flex-col justify-center gap-5 p-6 sm:p-9">
        <div><span className="inline-flex rounded-md bg-hov px-2 py-1 text-xs font-semibold text-accent">AKUN DEMO</span><h2 className="mt-3 text-2xl font-bold tracking-tight">Selamat datang kembali</h2><p className="mt-2 leading-relaxed text-muted">Masuk sebagai akun demo untuk melanjutkan dari tempat terakhir.</p></div>
        <div className="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-panel p-3"><Avatar p={me} size={42}/><div className="min-w-0"><strong className="block truncate">{me.name}</strong><span className="block truncate text-muted">@{me.tag}</span></div></div>
        <button autoFocus className={primary} onClick={()=>{sessionActive.current=true;setSignedIn(true);say('Selamat datang kembali.')}}>Masuk <Icon name="right" size={17}/></button>
        <p className="text-center text-muted">Simulasi lokal · Tanpa kata sandi</p>
      </section>
    </div>
  </main>

  return <ToastContext.Provider value={toast}><div style={scheme} className="relative flex h-dvh min-h-0 w-full overflow-hidden bg-chat text-sm text-ink">
    <nav aria-label="Daftar ruang" className="z-30 flex w-[57px] shrink-0 flex-col items-center gap-3 border-r border-line bg-rail py-[15px] sm:w-[76px]">
      <button title="Beranda · Pesan Langsung" aria-label="Beranda RuangIlkom: Pesan Langsung" aria-current={dm?'page':undefined} onClick={()=>openDm(lastDm,true)} className={`relative flex size-11 items-center justify-center rounded-[13px] bg-[#6651eb] text-white shadow-[0_4px_18px_#654de950] hover:bg-[#745eff] ${dm?'ring-2 ring-[#ac9bff] ring-offset-2 ring-offset-rail':''}`}><Icon name="logo" size={23}/></button>
      <div className="w-8 border-t border-line"/>
      <div className="flex min-h-0 w-full flex-col items-center gap-3 overflow-y-auto overflow-x-hidden py-0.5">
        {spaces.map(s=><div className="group relative flex w-full justify-center" key={s.id}>
          {!dm&&spaceId===s.id&&<span className="absolute left-0 top-1.5 h-8 w-[3px] rounded-r-full bg-[#a48bff]"/>}
          <button title={s.name} aria-label={`${s.name}${s.unread?`, ${s.unread} belum dibaca`:''}`} aria-current={!dm&&spaceId===s.id?'true':undefined} onClick={()=>{setSpaceId(s.id);setSpaces(items=>items.map(x=>x.id===s.id?{...x,unread:0}:x));go('umum');say(`Membuka ${s.name}.`)}} className={`relative grid size-11 place-items-center rounded-[13px] border transition-colors ${!dm&&spaceId===s.id?'border-[#7765e8] bg-[#342951] text-[#cbbcff]':'border-line bg-panel text-muted hover:bg-hov hover:text-ink'}`}>
            {s.icon?<Icon name={s.icon} size={21}/>:<span className="font-bold">{s.name.slice(0,2).toUpperCase()}</span>}
            {!!s.unread&&<span className="absolute -right-1 -bottom-1 grid min-w-[19px] place-items-center rounded-lg border-2 border-rail bg-[#df4568] px-0.5 text-[12px] leading-[15px] font-bold text-white">{s.unread}</span>}
          </button>
        </div>)}
      </div>
      <button title="Buat ruang" aria-label="Buat ruang" onClick={()=>setModal('space')} className="grid size-11 shrink-0 place-items-center rounded-[13px] border border-dashed border-line text-accent transition-colors hover:bg-hov"><Icon name="plus" size={21}/></button>
      <button title="Pengaturan" aria-label="Pengaturan" onClick={()=>setModal('settings')} className="mt-auto grid size-11 shrink-0 place-items-center rounded-[13px] border border-line bg-panel text-muted hover:bg-hov"><Icon name="settings" size={19}/></button>
    </nav>

    {sideOpen&&<button aria-label="Tutup navigasi" className="absolute inset-0 z-10 bg-black/55 lg:hidden" onClick={()=>setSideOpen(false)}/>}
    <aside aria-label={dm?'Daftar pesan langsung':'Navigasi saluran'} className={`${sideOpen?'flex':'hidden'} absolute inset-y-0 left-[57px] z-20 w-[244px] max-w-[calc(100%-57px)] shrink-0 flex-col border-r border-line bg-side sm:left-[76px] lg:static lg:flex`}>
      {dm?<><div className="flex h-[72px] shrink-0 items-center justify-between gap-1 border-b border-line px-4">
        <div><h2 className="text-base font-bold">Pesan Langsung</h2><p className="text-muted">Percakapan pribadi</p></div>
        <IconButton name="plus" label="Pesan langsung baru" onClick={()=>setModal('contacts')}/>
      </div><div className="min-h-0 grow space-y-1 overflow-y-auto p-3">
        {dmIds.map(id=>{const p=person(id);const key=`@${id}`;const latest=logs[key]?.at(-1);const count=inbox.filter(n=>n.thread===key&&!n.read).length;return <button key={id} aria-current={dm.id===id?'page':undefined} onClick={()=>openDm(id)} className={`${btn} w-full min-h-14 justify-start px-2 text-left ${dm.id===id?'bg-hov text-accent':'text-body'}`}>
          <Avatar p={p} size={32} dot/><span className="min-w-0 grow"><strong className="block truncate font-semibold">{p.name}</strong><span className="block truncate text-muted">{preview(latest)}</span></span>{count>0&&<span className="shrink-0 rounded bg-hov px-1.5 py-0.5 text-xs font-semibold text-accent" aria-label={`${count} notifikasi belum dibaca`}>{count}</span>}
        </button>})}
      </div></>:<>
      <div className="relative shrink-0 border-b border-line px-3">
        <button onClick={()=>toggleDrop('space')} aria-expanded={drop==='space'} className="flex h-[71px] w-full items-center gap-3 px-2 text-left">
          <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#352852] text-[#c6b6ff]">{space.icon?<Icon name={space.icon} size={18}/>:space.name.slice(0,2)}</span><span className="min-w-0 grow"><strong className="block truncate text-[16px] leading-5">{space.name}</strong><span className="block truncate text-sm text-muted">RuangIlkom</span></span><Icon name="chevron" size={16}/>
        </button>
        {drop==='space'&&<div className="absolute inset-x-3 top-[64px] z-40 rounded-lg border border-line bg-panel p-1 shadow-xl">{spaces.map(s=><button key={s.id} className={`${btn} w-full justify-start truncate`} onClick={()=>{setSpaceId(s.id);setSpaces(items=>items.map(x=>x.id===s.id?{...x,unread:0}:x));go('umum');say(`Membuka ${s.name}.`)}}>{s.name}{s.id===spaceId&&<Icon name="check" size={16}/>}</button>)}<button className={`${btn} w-full justify-start text-accent`} onClick={()=>{setDrop('');setModal('space')}}><Icon name="plus" size={17}/> Buat ruang</button></div>}
      </div>
      <div className="min-h-0 grow overflow-y-auto px-3 pt-3">
        <button className={`${btn} w-full justify-start px-2 text-muted`} onClick={()=>setTextOpen(!textOpen)} aria-expanded={textOpen}><Icon name={textOpen?'chevron':'right'} size={13}/><span className="text-sm font-semibold">Saluran Teks</span></button>
        {textOpen&&<div className="space-y-0.5">{channels.map(c=><button key={c.id} aria-current={channel===c.id?'page':undefined} className={`${btn} relative w-full justify-start gap-2.5 overflow-hidden px-3 ${channel===c.id?'bg-hov text-accent':'text-muted'}`} onClick={()=>go(c.id)}>{channel===c.id&&<span className="absolute inset-y-2 left-0 w-[3px] rounded-r bg-[#947bff]"/>}<Icon name="hash" size={19}/>{c.id}{c.id==='pengumuman'&&spaceId==='ilkom'&&!announcementRead&&<span aria-label="Belum dibaca" className="ml-auto size-[6px] rounded-full bg-[#9d83ff]"/>}</button>)}</div>}
        <button className={`${btn} mt-4 w-full justify-start px-2 text-muted`} onClick={()=>setVoiceOpen(!voiceOpen)} aria-expanded={voiceOpen}><Icon name={voiceOpen?'chevron':'right'} size={13}/><span className="text-sm font-semibold">Saluran Suara</span></button>
        {voiceOpen&&voiceRooms.map(r=>{const occupants=voiceMembers(r.name);const here=room===r.name&&roomSpace===spaceId;const count=occupants.length+Number(here);return <div key={r.name}>
          <button className={`${btn} w-full justify-start px-3 ${here?'text-teal':'text-muted'}`} onClick={()=>join(r.name)}><Icon name="volume" size={19}/>{r.name}{count>0&&<span className="ml-auto rounded bg-panel px-1.5 py-0.5 text-xs text-muted">{count}</span>}</button>
          {[...occupants,...(here?['me']:[])].map(id=><button key={id} onClick={()=>{setProfile(person(id));setModal('profile')}} className={`${btn} ml-7 w-[calc(100%-1.75rem)] justify-start px-2 text-muted`}><Avatar p={person(id)} size={22}/><span className="truncate">{person(id).name}</span></button>)}
        </div>})}
      </div></>}
      {room&&<button onClick={()=>setModal('voice')} className="flex min-h-11 shrink-0 items-center gap-2 border-t border-line px-4 text-left font-medium text-teal hover:bg-hov"><Icon name="volume" size={17}/><span className="truncate">{room} · Terhubung</span></button>}
      <div className="relative flex min-h-[69px] shrink-0 items-center justify-between gap-0.5 border-t border-line bg-rail px-2">
        {drop==='status'&&<div className="absolute bottom-[65px] left-2 z-40 w-44 rounded-xl border border-line bg-panel p-1 shadow-xl">{['Online','Idle','DND'].map(s=><button key={s} className={`${btn} w-full justify-start`} onClick={()=>{setMe({...me,status:s});setDrop('');say(`Status diubah ke ${s}.`)}}><span className="size-2 rounded-full" style={{background:statusColors[s]}}/>{s}{s===me.status&&<span className="ml-auto"><Icon name="check" size={15}/></span>}</button>)}<div className="border-t border-line"><button className={`${btn} w-full justify-start`} onClick={logout}><Icon name="logout" size={17}/> Keluar</button></div></div>}
        <button onClick={()=>toggleDrop('status')} aria-expanded={drop==='status'} aria-label={`Menu pengguna, status ${me.status}`} className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-lg pl-1 text-left hover:bg-hov"><Avatar p={me} size={31} dot/><span className="min-w-0"><strong className="block truncate text-sm">{me.name}</strong><span className="block truncate text-sm text-muted">{me.status}</span></span></button>
        <IconButton name="mic" size={16} className={muted?'!text-[#f77c90]':''} label={muted?'Nyalakan mikrofon':'Bisukan mikrofon'} slash={muted} active={muted} onClick={()=>toggle(muted,setMuted,'Mikrofon dibisukan.','Mikrofon dinyalakan.')}/>
        <IconButton name="headphones" size={16} label={deaf?'Aktifkan audio':'Nonaktifkan audio'} slash={deaf} active={deaf} onClick={()=>toggle(deaf,setDeaf,'Audio dinonaktifkan.','Audio diaktifkan.')}/>
        <IconButton name="settings" size={16} label="Pengaturan pengguna" onClick={()=>setModal('settings')}/>
      </div>
    </aside>

    <main className="flex min-w-0 grow flex-col">
      <header className="relative flex min-h-[72px] shrink-0 flex-wrap items-center gap-x-2 border-b border-line bg-chat px-2 sm:flex-nowrap sm:px-5">
        <IconButton name="menu" label={dm?'Buka daftar pesan langsung':'Buka navigasi saluran'} active={sideOpen} className="lg:hidden" onClick={()=>setSideOpen(!sideOpen)}/>
        <div className="flex min-w-0 grow items-center gap-2.5">
          {dm?<Avatar p={dm} size={28}/>:<span className="text-accent"><Icon name="hash" size={24}/></span>}
          <h1 className="truncate text-[17px] font-bold">{title}</h1><span className="hidden h-5 border-l border-line xl:block"/><span className="hidden min-w-0 truncate text-muted xl:block">{topic}</span>
        </div>
        <div className="flex shrink-0 items-center">
          <IconButton name="pin" label={`Pesan disematkan (${pinned.length})`} active={modal==='pins'} onClick={()=>setModal('pins')}/>
          <button ref={notificationButton} type="button" title="Notifikasi" aria-label={`Notifikasi${unread?`, ${unread} belum dibaca`:''}`} aria-expanded={drop==='notifications'} aria-controls={drop==='notifications'?'daftar-notifikasi':undefined} onClick={()=>toggleDrop('notifications')} className={`relative grid size-11 place-items-center rounded-lg hover:bg-hov ${drop==='notifications'?'bg-hov text-accent':'text-muted'}`}><Icon name="bell"/>{unread>0&&<span className="absolute top-0.5 right-0.5 min-w-4 rounded-full bg-[#b3385b] px-0.5 text-center text-xs font-bold text-white">{unread>9?'9+':unread}</span>}</button>
          {!dm&&<IconButton name="users" label={memberOpen?'Sembunyikan anggota':'Tampilkan anggota'} active={memberOpen} onClick={()=>setMemberOpen(!memberOpen)}/>}
        </div>
        {drop==='notifications'&&<section id="daftar-notifikasi" aria-label="Pusat notifikasi" className="absolute top-[calc(100%-4px)] right-2 z-[45] w-[min(360px,calc(100%-1rem))] rounded-xl border border-line bg-side p-2 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-x-2 px-2"><h2 className="font-bold">Notifikasi</h2><button className={`${btn} !px-1 text-accent disabled:text-muted`} disabled={!unread} onClick={()=>{setNotices(items=>items.map(n=>({...n,read:true})));say('Semua notifikasi ditandai sudah dibaca.')}}>Tandai semua dibaca</button></div>
          <div className="max-h-[45dvh] space-y-1 overflow-y-auto">
            {inbox.map(n=>{const m=logs[n.thread].find(item=>item.id===n.message)!;const p=person(m.author);return <button key={n.id} className={`flex min-h-11 w-full items-start gap-2.5 rounded-lg p-2 text-left hover:bg-hov ${n.read?'':'bg-panel'}`} onClick={()=>openNotice(n)}>
              <Avatar p={p} size={30}/><span className="min-w-0 grow"><span className="block font-semibold text-ink">{p.name} {n.kind==='mention'?'menyebut Anda':'membalas pesan Anda'}</span><span className="block truncate text-muted">{preview(m)}</span><span className="block text-muted">{n.thread.startsWith('@')?'Pesan Langsung':`#${n.thread.split('/')[1]}`} · {m.time}</span></span>{!n.read&&<span aria-label="Belum dibaca" className="mt-1.5 size-2 shrink-0 rounded-full bg-[#a48bff]"/>}
            </button>})}
            {!inbox.length&&<p className="p-3 text-muted">Belum ada sebutan atau balasan.</p>}
          </div>
        </section>}
        <label className="relative mb-2 flex h-11 w-full shrink-0 items-center rounded-lg border border-line bg-panel px-2.5 text-muted focus-within:border-accent sm:mb-0 sm:w-[153px] 2xl:w-[181px]"><Icon name="search" size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} aria-label="Cari pesan" placeholder="Cari pesan..." className="h-full w-full min-w-0 bg-transparent px-2 text-sm text-ink outline-none placeholder:text-muted focus-visible:outline-none"/>{query&&<button title="Hapus pencarian" aria-label="Hapus pencarian" className="absolute right-0.5 grid size-11 place-items-center rounded-lg bg-panel" onClick={()=>setQuery('')}><Icon name="close" size={16}/></button>}</label>
      </header>
      {channel==='tugas-kuliah'&&<div className="flex shrink-0 flex-wrap gap-1 border-b border-line px-3 py-1 sm:px-6"><span aria-current="page" className={`${btn} bg-hov text-accent`}><Icon name="hash" size={17}/> Percakapan</span><button className={`${btn} text-muted`} aria-haspopup="dialog" onClick={()=>setModal('tasks')}><Icon name="tasks" size={17}/> Papan Tugas</button></div>}

      <div ref={feed} className="min-h-0 grow overflow-y-auto px-3 pt-4 sm:px-6 sm:pt-6">
        {!query.trim()&&!dm&&<section className="relative isolate mb-5 flex min-h-[148px] items-center overflow-hidden rounded-xl border border-[#524284] bg-linear-to-r from-[#27213e] via-[#2b2247] to-[#362753] px-4 py-4 text-white sm:px-5">
          <Orbit/>
          <div className="relative max-w-full">
            <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-md border border-[#7866a8] bg-[#40325e] px-2 py-1 text-xs font-semibold tracking-[.12em] text-[#e2d7ff]"><span className="size-1.5 rounded-full bg-[#c09cff]"/> RUANG KOMUNITAS</span>
            <h2 className="text-[21px] leading-tight font-bold tracking-[-.035em] sm:text-[26px]">Selamat datang di #{channel}!</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#e0d7f3]">{channel==='umum'?'Tempat ngobrol, berbagi, dan kenalan dengan teman-teman.':topic}</p>
          </div>
        </section>}
        {!query.trim()&&!dm&&messages.length>0&&<div className="mb-2 flex items-center gap-3 text-sm font-medium text-muted"><span className="grow border-t border-line"/> {date} <span className="grow border-t border-line"/></div>}
        {!!query.trim()&&<p className="mb-3 font-medium text-muted">{filtered.length} hasil untuk “{query.trim()}”</p>}
        {filtered.length===0&&<div className="grid min-h-45 place-content-center justify-items-center gap-2 px-4 text-center"><span className="rounded-xl bg-panel p-3 text-accent"><Icon name={query.trim()?'search':'message'} size={24}/></span><h2 className="font-semibold">{query.trim()?'Pesan tidak ditemukan':'Belum ada pesan'}</h2><p className="text-muted">{query.trim()?'Coba cari dengan kata kunci lain.':'Mulai percakapan dengan mengirim pesan pertama.'}</p></div>}
        {filtered.map(m=>{
          const author=person(m.author);const parent=messages.find(x=>x.id===m.reply);const own=m.author==='me'
          return <article key={m.id} id={`pesan-${m.id}`} tabIndex={-1} className="group relative flex scroll-mt-4 gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-panel focus-within:bg-panel focus:outline-2 focus:-outline-offset-2 focus:outline-accent sm:px-3">
            <button aria-label={`Profil ${author.name}`} className="mt-0.5 grid size-11 shrink-0 place-items-center self-start rounded-full" onClick={()=>{setProfile(author);setModal('profile')}}><Avatar p={author} size={41}/></button>
            <div className="min-w-0 grow pt-0.5 pointer-coarse:pr-8">
              {m.reply&&<div className="mb-0.5 flex min-w-0 items-center gap-2 text-sm text-muted"><Icon name="reply" size={14}/>{parent?<><span className="shrink-0 font-medium">{person(parent.author).name}</span><span className="truncate">{parent.text||parent.file?.name}</span></>:<span>Pesan asli telah dihapus</span>}</div>}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5"><strong className={`font-semibold ${author.role==='Admin'?'text-accent':author.role==='Moderator'?'text-teal':'text-ink'}`}>{author.name}</strong>{author.role!=='Anggota'&&<span className={`rounded-md bg-hov px-1.5 py-0.5 text-xs leading-4 font-semibold ${author.role==='Admin'?'text-accent':'text-teal'}`}>{author.role}</span>}<time className="text-sm text-muted">{m.time}</time>{m.pinned&&<span title="Disematkan" className="text-muted"><Icon name="pin" size={13}/></span>}{m.edited&&<span className="text-sm text-muted">(diedit)</span>}</div>
              {m.text&&<p className="mt-1 text-sm leading-[1.55] break-words whitespace-pre-wrap text-body">{m.text}</p>}
              {m.poll&&<PollCard poll={m.poll} onVote={index=>vote(m,index)}/>}
              {m.file&&<div className="mt-2 w-fit max-w-full overflow-hidden rounded-lg border border-line bg-panel">
                {m.file.image&&<img src={m.file.url} alt={m.file.name} className="max-h-52 max-w-full object-contain" onError={e=>{e.currentTarget.hidden=true}}/>}
                <div className="flex items-center gap-2 px-2 py-1 sm:gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-md bg-hov text-accent"><Icon name="file" size={18}/></span><span className="min-w-0"><strong className="block truncate font-medium">{m.file.name}</strong><span className="block text-sm text-muted">{m.file.size}</span></span><a href={m.file.url} download={m.file.name} title="Unduh lampiran" aria-label={`Unduh ${m.file.name}`} onClick={()=>say('Unduhan lampiran dimulai.')} className="grid size-11 shrink-0 place-items-center rounded-lg text-muted hover:bg-hov"><Icon name="download" size={17}/></a></div>
              </div>}
              {!!m.reactions?.length&&<div className="mt-0.5 flex flex-wrap gap-1.5">{m.reactions.map(r=><button key={r.emoji} aria-pressed={!!r.mine} aria-label={`Reaksi ${r.emoji}, ${r.count}`} onClick={()=>react(m,r.emoji)} className="flex min-h-11 items-center"><span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 ${r.mine?'border-accent bg-hov text-accent':'border-line bg-panel text-muted'}`}>{r.emoji} <span>{r.count}</span></span></button>)}</div>}
            </div>
            <div className={`absolute -top-6 right-1 z-9 flex rounded-lg border border-line bg-side shadow-lg transition-opacity ${drop===m.id||drop===`more-${m.id}`?'opacity-100':'pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100'}`}>
              <IconButton name="smile" label="Tambahkan reaksi" active={drop===m.id} onClick={()=>toggleDrop(m.id)}/>
              <IconButton name="reply" label="Balas pesan" onClick={()=>{setEdit(null);setReply(m);setDrop('');composer.current?.focus();say('Membalas pesan.')}}/>
              <IconButton name="pin" label={m.pinned?'Lepas sematan':'Sematkan pesan'} active={!!m.pinned} onClick={()=>pin(m)}/>
              {own&&<><IconButton name="edit" label="Edit pesan" onClick={()=>{setReply(null);setFile(null);setEdit(m);setDraft(m.text);setDrop('');composer.current?.focus()}}/><IconButton name="trash" label="Hapus pesan" onClick={()=>{setDeleting(m);setModal('delete')}}/></>}
              {drop===m.id&&<div className="absolute top-full right-0 z-20 flex max-w-[75vw] flex-wrap rounded-lg border border-line bg-side p-1 shadow-xl">{emojis.map(emoji=><button key={emoji} aria-label={`Reaksi ${emoji}`} className={`${btn} !px-2 text-lg`} onClick={()=>react(m,emoji)}>{emoji}</button>)}</div>}
            </div>
            <span className="absolute top-0 right-0 pointer-fine:hidden group-focus-within:invisible"><IconButton name="more" label="Aksi pesan" onClick={()=>toggleDrop(`more-${m.id}`)}/></span>
          </article>
        })}
        <div ref={last}/>
      </div>

      <form onSubmit={send} className="relative shrink-0 bg-chat px-3 pt-2 pb-3 sm:px-6">
        {(reply||edit||file)&&<div className="mb-2 flex min-h-11 min-w-0 items-center gap-2 rounded-lg border border-line bg-panel px-3 text-muted"><Icon name={edit?'edit':reply?'reply':'file'} size={17}/>{file?.image&&<img src={file.url} alt="Pratinjau lampiran" className="size-8 rounded object-cover" onError={e=>{e.currentTarget.hidden=true}}/>}<span className="grow truncate">{edit?'Mengedit pesan':reply?`Membalas ${person(reply.author).name}: ${reply.text||reply.file?.name||''}`:file?.name}{file&&reply?` · ${file.name}`:''}</span><IconButton name="close" label="Batalkan pratinjau" onClick={()=>{if(edit)setDraft('');setEdit(null);setReply(null);setFile(null);say('Pratinjau dibatalkan.')}}/></div>}
        <div className="flex min-h-[55px] items-center gap-0.5 rounded-xl border border-line bg-panel px-1.5 focus-within:border-accent max-[419px]:flex-wrap max-[419px]:pb-1 sm:gap-1 sm:px-2">
          <input type="file" className="hidden" ref={upload} onChange={e=>{const picked=e.target.files?.[0];if(picked){const url=URL.createObjectURL(picked);attachmentUrls.current.push(url);setFile({name:picked.name,size:`${Math.max(1,Math.round(picked.size/1024))} KB`,url,image:picked.type.startsWith('image/')});say('Lampiran siap dikirim.')}e.target.value=''}}/>
          <IconButton name="plus" label="Tambahkan lampiran" onClick={()=>{if(edit){say('Selesaikan edit sebelum menambahkan lampiran.');return}upload.current?.click()}}/>
          <span className="h-5 border-l border-line max-[419px]:hidden"/>
          <input ref={composer} value={draft} onChange={e=>setDraft(e.target.value)} aria-label="Tulis pesan" placeholder={edit?'Edit pesan...':`Kirim pesan ${dm?'ke '+title:'#'+title}`} className="min-h-11 w-full min-w-0 bg-transparent px-2 text-ink outline-none placeholder:text-muted focus-visible:outline-none max-[419px]:order-first"/>
          {!dm&&<IconButton name="poll" label="Buat Polling" onClick={()=>{setDrop('');setModal('poll')}}/>}
          <div className="relative"><IconButton name="smile" label="Sisipkan emoji" active={drop==='emoji'} onClick={()=>toggleDrop('emoji')}/>{drop==='emoji'&&<div className="absolute right-0 bottom-full z-20 flex w-max max-w-[75vw] flex-wrap rounded-lg border border-line bg-side p-1 shadow-xl">{emojis.map(emoji=><button type="button" key={emoji} aria-label={`Sisipkan ${emoji}`} className={`${btn} !px-2 text-lg`} onClick={()=>{setDraft(draft+emoji);setDrop('');composer.current?.focus()}}>{emoji}</button>)}</div>}</div>
          <button type="submit" title={edit?'Simpan perubahan':'Kirim pesan'} aria-label={edit?'Simpan perubahan':'Kirim pesan'} disabled={!draft.trim()&&(!!edit||!file)} className={`${primary} size-11 shrink-0 !px-0 !opacity-100 disabled:cursor-not-allowed max-[419px]:ml-auto`}><Icon name={edit?'check':'send'} size={19}/></button>
        </div>
        <div className="mt-1.5 flex items-center justify-between text-muted"><span className="truncate text-sm">Tekan Enter untuk mengirim</span><span className="hidden items-center gap-1.5 text-sm sm:flex"><span className="size-1.5 rounded-full bg-[#45cf96]"/> Terhubung</span></div>
      </form>
    </main>

    {!dm&&memberOpen&&<><button aria-label="Tutup daftar anggota" onClick={()=>setMemberOpen(false)} className="absolute inset-0 z-30 bg-black/55 min-[1050px]:hidden"/><aside aria-label="Daftar anggota" className="absolute inset-y-0 right-0 z-40 flex w-[230px] max-w-[80vw] shrink-0 flex-col border-l border-line bg-side min-[1050px]:static min-[1350px]:w-[246px]">
      <div className="flex h-[71px] shrink-0 items-center gap-2.5 border-b border-line px-4"><span className="text-accent"><Icon name="users" size={18}/></span><h2 className="font-bold">Anggota</h2><span className="rounded-md border border-line bg-panel px-1.5 py-0.5 text-xs text-muted">{people.length+1}</span><IconButton name="close" label="Tutup anggota" className="ml-auto min-[1050px]:hidden" onClick={()=>setMemberOpen(false)}/></div>
      <div className="min-h-0 grow overflow-y-auto px-3 py-3">
        {groups.map(g=>{
          const ids=g.ids.filter(id=>id!=='me'||me.status!=='Offline')
          return <section key={g.label} className="mb-3"><h3 className={`flex items-center gap-2 px-2 py-2 text-sm font-semibold ${g.color}`}><span className="size-1.5 rounded-full bg-current"/>{g.label} <span className="text-muted">· {ids.length}</span></h3>
          {ids.map(id=>{const p=person(id);return <button key={id} onClick={()=>{setProfile(p);setModal('profile')}} className={`${btn} w-full justify-start gap-2.5 px-2 text-left ${p.status==='Offline'?'text-muted':'text-body'}`}><Avatar p={p} size={31} dot/><span className="truncate">{p.name}{id==='me'&&<span className="text-muted"> (Anda)</span>}</span></button>})}</section>
        })}
      </div>
      <div className="flex min-h-[55px] shrink-0 items-center gap-2 border-t border-line px-4 text-muted"><span className="size-2 rounded-full bg-[#45cf96]"/>{people.filter(p=>p.status!=='Offline').length+1} anggota aktif</div>
    </aside></>}

    {modal==='space'&&<Modal title="Buat ruang baru" close={close}><p className="mb-4 text-muted">Buat tempat baru untuk ngobrol dan berkumpul.</p><form onSubmit={e=>{e.preventDefault();const name=String(new FormData(e.currentTarget).get('name')??'').trim();if(!name){say('Nama ruang tidak boleh kosong.');return}const id=crypto.randomUUID();setSpaces([...spaces,{id,name,icon:'',unread:0}]);setSpaceId(id);go('umum');close();say(`Ruang ${name} dibuat.`)}}><label className="block font-medium">Nama ruang<input autoFocus name="name" required maxLength={28} placeholder="Contoh: Kelompok Belajar" className={`${field} mt-2`}/></label><div className="mt-5 flex justify-end gap-2"><button type="button" className={btn} onClick={close}>Batal</button><button className={primary}>Buat ruang</button></div></form></Modal>}
    {modal==='settings'&&<Modal title="Pengaturan pengguna" close={close}><form onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);const name=String(data.get('name')).trim();if(!name){say('Nama tampilan tidak boleh kosong.');return}setMe({...me,name,bio:String(data.get('bio')).trim()});close();say('Profil disimpan.')}} className="space-y-4">
      <div className="flex items-center gap-3"><Avatar p={me} size={48}/><div><strong>{me.name}</strong><p className="text-muted">@{me.tag}</p></div></div>
      <label className="block font-medium">Nama tampilan<input name="name" required maxLength={32} className={`${field} mt-1`} defaultValue={me.name}/></label>
      <label className="block font-medium">Bio<textarea name="bio" maxLength={140} rows={2} className={`${field} mt-1 py-2.5`} defaultValue={me.bio}/></label>
      <fieldset><legend className="mb-2 font-semibold">Tema</legend><div className="flex flex-wrap gap-2">{['Dark','Midnight','Light'].map(t=><button key={t} type="button" aria-pressed={theme===t} onClick={()=>{setTheme(t);say(`Tema ${t} diterapkan.`)}} className={`${btn} grow border ${theme===t?'border-accent bg-hov text-accent':'border-line text-muted'}`}>{t}</button>)}</div></fieldset>
      <fieldset><legend className="font-semibold">Notifikasi simulasi</legend>{[{label:'Notifikasi pesan masuk',value:notifyPref,set:setNotifyPref},{label:'Suara notifikasi',value:sounds,set:setSounds}].map(n=><label key={n.label} className="flex min-h-11 cursor-pointer items-center justify-between gap-3 text-muted">{n.label}<input type="checkbox" className="size-5 accent-[#6c54ee]" checked={n.value} onChange={()=>toggle(n.value,n.set,`${n.label} aktif.`,`${n.label} nonaktif.`)}/></label>)}</fieldset>
      <div className="flex justify-end gap-2"><button type="button" className={btn} onClick={close}>Tutup</button><button className={primary}>Simpan profil</button></div>
    </form></Modal>}
    {modal==='contacts'&&<Modal title="Pesan langsung baru" close={close}><p className="mb-2 text-muted">Pilih anggota untuk membuka percakapan pribadi.</p><div className="max-h-[54dvh] overflow-y-auto">{people.map(p=><button key={p.id} className={`${btn} w-full justify-start`} onClick={()=>{openDm(p.id);close();say(`Percakapan dengan ${p.name} dibuka.`)}}><Avatar p={p} size={30} dot/>{p.name}</button>)}</div></Modal>}
    {modal==='poll'&&<Modal title="Buat Polling" close={close}><p className="mb-4 text-muted">Bagikan jajak pendapat satu pilihan di #{channel}.</p><PollForm close={close} publish={(question,options)=>{const id=crypto.randomUUID();actions(items=>[...items,{id,author:'me',text:question,time:now(),poll:{options,votes:options.map(()=>0),choice:null}}]);setQuery('');close();jump(id);say('Polling dibagikan.')}}/></Modal>}
    {modal==='tasks'&&<Modal title="Papan Tugas" close={close} wide><p className="mb-4 text-muted">{space.name} · #tugas-kuliah</p><TaskBoard tasks={tasks[logKey]??[]} add={title=>{const id=crypto.randomUUID();setTasks(prev=>({...prev,[logKey]:[...(prev[logKey]??[]),{id,title,done:false}]}));say('Tugas ditambahkan.')}} toggle={task=>{setTasks(prev=>({...prev,[logKey]:(prev[logKey]??[]).map(item=>item.id===task.id?{...item,done:!item.done}:item)}));say(task.done?'Tugas dibuka kembali.':'Tugas ditandai selesai.')}}/></Modal>}
    {modal==='pins'&&<Modal title="Pesan disematkan" close={close} drawer><p className="mb-4 text-muted">{dm?`Pesan Langsung · ${dm.name}`:`${space.name} · #${channel}`}</p><div className="space-y-3">{pinned.length?pinned.map(m=><div className="flex items-start gap-3 rounded-xl border border-line bg-panel p-3" key={m.id}><Avatar p={person(m.author)} size={33}/><div className="min-w-0 grow"><strong>{person(m.author).name}</strong><p className="mt-1 break-words text-muted">{preview(m)}</p><button className={`${btn} mt-1 !px-0 text-accent`} onClick={()=>{setQuery('');close();jump(m.id)}}>Lihat di percakapan <Icon name="right" size={15}/></button></div><IconButton name="pin" label="Lepas sematan" active onClick={()=>pin(m)}/></div>):<p className="rounded-xl bg-panel p-5 text-center text-muted">Belum ada pesan disematkan di sini.</p>}</div></Modal>}
    {modal==='profile'&&profile&&<Modal title="Profil anggota" close={close}><div className="rounded-xl border border-line bg-panel p-4"><div className="flex items-center gap-3"><Avatar p={profile} size={56} dot/><div><h3 className="text-lg font-bold">{profile.name}</h3><p className="text-muted">@{profile.tag} · {profile.status}</p></div></div><span className="mt-4 inline-block rounded-md bg-hov px-2 py-1 text-xs font-semibold text-accent">{profile.role}</span><p className="mt-3 break-words text-body">{profile.bio||'Belum menambahkan bio.'}</p></div><button className={`${primary} mt-4 w-full`} onClick={()=>{if(profile.id==='me'){setModal('settings');return}openDm(profile.id);close();say(`Percakapan dengan ${profile.name} dibuka.`)}}><Icon name={profile.id==='me'?'edit':'message'} size={18}/>{profile.id==='me'?'Edit profil':'Kirim Pesan'}</button></Modal>}
    {modal==='delete'&&deleting&&<Modal title="Hapus pesan?" close={close}><p className="text-muted">Pesan akan dihapus dari percakapan. Tindakan ini tidak dapat dibatalkan.</p><div className="mt-5 flex justify-end gap-2"><button className={btn} onClick={close}>Batal</button><button className={`${primary} !bg-[#a72c4f]`} onClick={()=>{actions(items=>items.filter(m=>m.id!==deleting.id));if(edit?.id===deleting.id){setEdit(null);setDraft('')}if(reply?.id===deleting.id)setReply(null);close();say('Pesan dihapus.')}}>Hapus pesan</button></div></Modal>}
    {modal==='voice'&&room&&<Modal title={room} close={close} wide>
      <div className="mb-4 flex flex-wrap items-center gap-2 text-muted"><span className="size-2 rounded-full bg-[#45cf96]"/>{voiceMembers(room,roomSpace).length+1} peserta · Simulasi suara dan video</div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[...voiceMembers(room,roomSpace),'me'].map((id,i)=>{const p=person(id);const speaking=i===0&&(id!=='me'||!muted);return <div key={id} className={`flex min-h-36 min-w-0 flex-col items-center justify-center gap-3 rounded-xl border bg-panel p-3 text-center ${speaking?'border-[#48c69c]':'border-line'}`}><span className={`rounded-full ${speaking?'ring-2 ring-[#48c69c] ring-offset-4 ring-offset-panel':''}`}><Avatar p={p} size={48}/></span><strong className="w-full truncate">{id==='me'?`${p.name} (Anda)`:p.name}</strong><span className={speaking?'text-teal':'text-muted'}>{id==='me'&&screen?'Berbagi layar':id==='me'&&camera?'Kamera aktif':speaking?'Sedang berbicara':id==='me'&&muted?'Mikrofon bisu':'Mendengarkan'}</span></div>})}
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <IconButton name="mic" label={muted?'Nyalakan mikrofon':'Bisukan mikrofon'} active={muted} slash={muted} onClick={()=>toggle(muted,setMuted,'Mikrofon dibisukan.','Mikrofon dinyalakan.')}/>
        <IconButton name="camera" label={camera?'Matikan kamera':'Nyalakan kamera'} active={camera} slash={!camera} onClick={()=>toggle(camera,setCamera,'Kamera simulasi aktif.','Kamera simulasi nonaktif.')}/>
        <IconButton name="screen" label={screen?'Hentikan berbagi layar':'Bagikan layar'} active={screen} onClick={()=>toggle(screen,setScreen,'Simulasi berbagi layar aktif.','Simulasi berbagi layar dihentikan.')}/>
        <button className={`${primary} !bg-[#a72c4f]`} onClick={()=>{setRoom('');setRoomSpace('');setCamera(false);setScreen(false);close();say('Anda keluar dari ruang suara.')}}><Icon name="phone" size={19}/> Keluar</button>
      </div>
    </Modal>}
    {!modal&&<Toast text={toast}/>}
  </div></ToastContext.Provider>
}
