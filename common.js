/* 本棚ウィジェット共通ロジック（描画）。データは data.js を参照。
   各ページは必要な render 関数だけを呼ぶ。 */
var PALETTE = [
  { bg:"#c8402f", fg:"#ffffff" }, { bg:"#2456a6", fg:"#ffffff" },
  { bg:"#2e7d5b", fg:"#ffffff" }, { bg:"#e8a13a", fg:"#33241a" },
  { bg:"#5b4a8a", fg:"#ffffff" }, { bg:"#1f8a8c", fg:"#ffffff" },
  { bg:"#e56b9f", fg:"#ffffff" }, { bg:"#333a45", fg:"#f5f1e6" }
];

function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function parseDate(iso){ if(!iso) return null; var p=iso.split("-");
  return new Date(Number(p[0]), Number(p[1])-1, Number(p[2])); }
function fmtDate(iso){ var d=parseDate(iso); if(!d) return "";
  return d.getFullYear()+"年"+(d.getMonth()+1)+"月"+d.getDate()+"日"; }
function starsHTML(r){ if(r==null) return '<span style="color:var(--soft);font-size:11px">未評価</span>';
  var o='<span class="stars">'; for(var i=1;i<=5;i++) o+= i<=r ? "★" : '<span class="off">★</span>';
  return o+"</span>"; }
function spineOf(b,i){ return b.spine || PALETTE[i % PALETTE.length]; }
function bookLinkOpen(b){ return b && b.notionUrl
  ? '<a class="book-link" href="'+esc(b.notionUrl)+'" target="_blank" rel="noopener" title="Notionで開く">'
  : ""; }
function bookLinkClose(b){ return b && b.notionUrl ? "</a>" : ""; }

var NOW = new Date();
var THIS_YEAR = NOW.getFullYear();

function finishedIn(year){
  return BOOKS.filter(function(b){
    if(b.status!=="読了") return false;
    var d=parseDate(b.finishedAt);
    return d ? d.getFullYear()===year : b.year===year;
  });
}
function statsOf(books){
  var pages=0, hasPages=false, ratings=[], months={}, five=0;
  books.forEach(function(b){
    if(b.pages){ pages+=b.pages; hasPages=true; }
    if(b.rating!=null){ ratings.push(b.rating); if(b.rating===5) five++; }
    var d=parseDate(b.finishedAt);
    if(d) months[d.getMonth()+1]=(months[d.getMonth()+1]||0)+1;
  });
  var bestMonth=null,bestCount=0;
  Object.keys(months).forEach(function(m){ if(months[m]>bestCount){bestCount=months[m];bestMonth=Number(m);} });
  return {
    pages: hasPages?pages:null, five:five,
    avg: ratings.length? (ratings.reduce(function(a,c){return a+c;},0)/ratings.length) : null,
    bestMonth:bestMonth, bestCount:bestCount
  };
}

/* ---------- panel ---------- */
function renderPanel(){
  if(!document.getElementById("panelYear")) return;
  document.getElementById("panelYear").textContent = "in " + THIS_YEAR;

  var q = document.getElementById("quote");
  if(QUOTE.text){
    q.innerHTML = '<div class="label">quote</div><p class="quote-text">'+esc(QUOTE.text)+'</p>'
      + (QUOTE.source ? '<div class="quote-src">'+esc(QUOTE.source)+'</div>' : "");
  } else {
    q.innerHTML = '<div class="label">quote</div><p class="empty">心に残った一節を、ここに。</p>';
  }

  var reading = BOOKS.filter(function(b){ return b.status==="読んでる"; });
  var rn = document.getElementById("readingNow");
  if(reading.length){
    var b = reading[0];
    rn.innerHTML = bookLinkOpen(b)
      + (b.cover ? '<img class="reading-cover" src="'+esc(b.cover)+'" alt="『'+esc(b.title)+'』の表紙">' : "")
      + '<div class="reading-title">'+esc(b.title)+'</div>'
      + '<div class="reading-author">'+esc(b.author)+'</div>' + bookLinkClose(b)
      + reading.slice(1).map(function(x){
          return '<div class="wish-item">'+bookLinkOpen(x)+'<div class="wish-title">'+esc(x.title)+'</div>'
               + '<div class="wish-author">'+esc(x.author)+'</div>'+bookLinkClose(x)+'</div>'; }).join("");
  } else {
    rn.innerHTML = '<p class="empty" style="margin-top:12px">いま読んでいる本は<br>ありません</p>';
  }

  var wish = BOOKS.filter(function(b){ return b.status==="読みたい"; });
  document.getElementById("wishlist").innerHTML = wish.length
    ? wish.map(function(b){
        return '<div class="wish-item">'+bookLinkOpen(b)+'<div class="wish-title">'+esc(b.title)+'</div>'
             + '<div class="wish-author">'+esc(b.author)+'</div>'+bookLinkClose(b)+'</div>'; }).join("")
    : '<p class="empty" style="margin-top:12px">読みたい本を<br>ここに集める</p>';

  var fin = finishedIn(THIS_YEAR), st = statsOf(fin);
  var pct = Math.min(100, Math.round(fin.length / YEARLY_GOAL * 100));
  var html = '<div class="big-num">'+fin.length+'<span class="goal"> / '+YEARLY_GOAL+'冊</span></div>'
    + '<div class="bar"><i style="width:'+pct+'%"></i></div><div class="pct">'+pct+'%</div>';
  if(st.pages!=null) html += '<div class="stat"><div class="label">読んだページ</div><div class="v">'+st.pages.toLocaleString()+'<small> ページ</small></div></div>';
  if(st.bestMonth) html += '<div class="stat"><div class="label">一番読んだ月</div><div class="v">'+st.bestMonth+'月<small> ・ '+st.bestCount+'冊</small></div></div>';
  if(st.avg!=null) html += '<div class="stat"><div class="label">評価の平均</div><div class="v">★ '+st.avg.toFixed(1)+'</div></div>';
  document.getElementById("thisYear").innerHTML = html;
}

/* ---------- calendar ---------- */
var calCursor = (function(){
  var q = new URLSearchParams(location.search);
  var y = parseInt(q.get("year"),10), m = parseInt(q.get("month"),10);
  if(y>=2000 && y<=2100 && m>=1 && m<=12) return new Date(y, m-1, 1);
  return new Date(NOW.getFullYear(), NOW.getMonth(), 1);
})();
var MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function renderCalendar(){
  if(!document.getElementById("calGrid")) return;
  var y=calCursor.getFullYear(), m=calCursor.getMonth();
  document.getElementById("calTitle").textContent = MONTHS[m]+"' "+y;
  var first=new Date(y,m,1);
  var lead=(first.getDay()+6)%7;               /* 月曜始まり */
  var start=new Date(y,m,1-lead);
  var html=["MON","TUE","WED","THU","FRI","SAT","SUN"].map(function(d){
    return '<div class="cal-dow">'+d+'</div>'; }).join("");
  for(var i=0;i<42;i++){
    var d=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i);
    var inMonth=d.getMonth()===m;
    var isToday=d.getFullYear()===NOW.getFullYear()&&d.getMonth()===NOW.getMonth()&&d.getDate()===NOW.getDate();
    var covers="", bars="";
    BOOKS.forEach(function(b,bi){
      var s=parseDate(b.startedAt), f=parseDate(b.finishedAt);
      if(f && f.getTime()===d.getTime() && b.cover)
        covers += bookLinkOpen(b)+'<img class="cal-cover" src="'+esc(b.cover)+'" alt="『'+esc(b.title)+'』読了" title="『'+esc(b.title)+'』 '+esc(fmtDate(b.finishedAt))+' 読了">'+bookLinkClose(b);
      var end=f || (b.status==="読んでる" ? NOW : null);
      if(s && end && d>=new Date(s.getFullYear(),s.getMonth(),s.getDate())
                  && d<=new Date(end.getFullYear(),end.getMonth(),end.getDate()))
        bars += '<div class="cal-bar" style="background:'+esc(spineOf(b,bi).bg)+'" title="『'+esc(b.title)+'』"></div>';
    });
    html += '<div class="cal-cell'+(inMonth?"":" out")+(isToday?" today":"")+'">'
          + '<span class="d">'+d.getDate()+'</span>'+covers
          + (bars ? '<div class="cal-bars">'+bars+'</div>' : "") + '</div>';
    if(i>=34 && new Date(start.getFullYear(),start.getMonth(),start.getDate()+i+1).getMonth()!==m && (i+1)%7===0) break;
  }
  document.getElementById("calGrid").innerHTML = html;
}
(document.getElementById("calPrev")||{addEventListener:function(){}}).addEventListener("click",function(){
  calCursor=new Date(calCursor.getFullYear(),calCursor.getMonth()-1,1); renderCalendar(); });
(document.getElementById("calNext")||{addEventListener:function(){}}).addEventListener("click",function(){
  calCursor=new Date(calCursor.getFullYear(),calCursor.getMonth()+1,1); renderCalendar(); });
(document.getElementById("calToday")||{addEventListener:function(){}}).addEventListener("click",function(){
  calCursor=new Date(NOW.getFullYear(),NOW.getMonth(),1); renderCalendar(); });

/* ---------- shelf of years ---------- */
function renderShelves(){
  if(!document.getElementById("shelves")) return;
  var byYear={};
  BOOKS.forEach(function(b){ (byYear[b.year]=byYear[b.year]||[]).push(b); });
  if(!byYear[THIS_YEAR]) byYear[THIS_YEAR]=[];
  var years=Object.keys(byYear).map(Number).sort(function(a,b){return b-a;});
  var root=document.getElementById("shelves"); root.innerHTML="";

  years.forEach(function(year){
    var books=byYear[year]||[];
    var fin=finishedIn(year), st=statsOf(fin);
    var pct=Math.min(100,Math.round(fin.length/YEARLY_GOAL*100));
    var sec=document.createElement("div"); sec.className="year";
    sec.setAttribute("aria-label",year+"年の本棚");
    sec.innerHTML='<div class="year-num">'+year+'</div>';

    var spines=document.createElement("div"); spines.className="spines";
    if(!books.length) spines.innerHTML='<div class="shelf-empty">まだ本がありません</div>';

    books.forEach(function(b,i){
      var sp=spineOf(b,i);
      var wrap=document.createElement("div"); wrap.className="book";
      var btn=document.createElement("button");
      btn.type="button"; btn.className="spine";
      btn.style.width=(sp.w||24)+"px"; btn.style.height=(sp.h||150)+"px";
      btn.style.backgroundColor=sp.bg; btn.style.color=sp.fg;
      if(b.cover){ btn.style.backgroundImage="url("+b.cover+")";
                   btn.style.backgroundPosition=sp.pos||"center 22%"; }
      btn.setAttribute("aria-label",b.title+"（"+b.author+"）の詳細");
      btn.innerHTML='<span class="spine-title">'+esc(b.title)+'</span>';

      var pop=document.createElement("div"); pop.className="popup";
      pop.innerHTML=(b.cover?'<img src="'+esc(b.cover)+'" alt="『'+esc(b.title)+'』の表紙">':"")
        +'<div class="meta"><p class="p-title">'+esc(b.title)+'</p>'
        +'<p class="p-author">'+esc(b.author)+'</p>'
        +(b.finishedAt?'<p class="p-date">'+esc(fmtDate(b.finishedAt))+' 読了</p>':"")
        +'<p class="p-status">'+esc(b.status)+(b.pages?' ・ '+b.pages+'ページ':"")+'</p>'
        +'<div>'+starsHTML(b.rating)+'</div></div>';

      function flipCheck(){
        wrap.classList.toggle("flip",
          wrap.getBoundingClientRect().right > window.innerWidth-200);
      }
      btn.addEventListener("mouseenter",flipCheck);
      btn.addEventListener("focus",flipCheck);
      if(b.notionUrl){
        btn.style.cursor="pointer"; pop.style.cursor="pointer";
        pop.title="Notionで開く";
        pop.addEventListener("click",function(ev){
          ev.stopPropagation();
          window.open(b.notionUrl,"_blank","noopener");
        });
      }
      btn.addEventListener("click",function(ev){
        ev.stopPropagation();
        if(b.notionUrl){ window.open(b.notionUrl,"_blank","noopener"); return; }
        flipCheck();
        var was=wrap.classList.contains("active");
        document.querySelectorAll(".book.active").forEach(function(el){el.classList.remove("active");});
        if(!was) wrap.classList.add("active");
      });
      wrap.appendChild(btn); wrap.appendChild(pop); spines.appendChild(wrap);
    });
    sec.appendChild(spines);

    var stats=[];
    if(st.pages!=null) stats.push('読んだページ <b>'+st.pages.toLocaleString()+'</b>');
    if(st.bestMonth) stats.push('一番読んだ月 <b>'+st.bestMonth+'月</b>');
    if(st.five) stats.push('★5 <b>'+st.five+'冊</b>');
    if(st.avg!=null) stats.push('評価の平均 <b>★'+st.avg.toFixed(1)+'</b>');
    var meta=document.createElement("div"); meta.className="shelf-meta";
    meta.innerHTML='<span class="count"><strong>'+books.length+'</strong>冊 '
      +'<span class="sub2">（読了'+fin.length+'冊 ・ 目標'+YEARLY_GOAL+'冊の'+pct+'%）</span></span>'
      +(stats.length?'<span class="shelf-stats">'+stats.map(function(s){return "<span>"+s+"</span>";}).join("")+"</span>":"");
    sec.appendChild(meta);
    root.appendChild(sec);
  });
}

/* ---------- awards ---------- */
function awardCol(label, item, kind){
  var inner='<div class="award-label">'+esc(label)+'</div>';
  if(!item){
    return '<div class="award">'+inner+'<div class="award-ph">—</div>'
         + '<p class="empty">年末に選ぶ</p></div>';
  }
  if(kind==="passage"){
    inner += '<p class="award-note" style="font-family:var(--serif)">'+esc(item.text||"")+'</p>'
           + (item.source?'<div class="award-author" style="text-align:right">'+esc(item.source)+'</div>':"");
  } else {
    inner += item.cover
      ? '<img class="award-cover" src="'+esc(item.cover)+'" alt="">'
      : '<div class="award-ph">—</div>';
    inner += '<div class="award-title">'+esc(item.title||item.name||"")+'</div>'
           + (item.author?'<div class="award-author">'+esc(item.author)+'</div>':"");
  }
  if(item.note) inner += '<p class="award-note">'+esc(item.note)+'</p>';
  return '<div class="award">'+inner+'</div>';
}
function renderAwards(){
  if(!document.getElementById("awards")) return;
  document.getElementById("awardsTitle").textContent = AWARDS.year+" awards";
  document.getElementById("awards").innerHTML =
      awardCol("今年の文学", AWARDS.literature, "book")
    + awardCol("今年のノンフィクション", AWARDS.nonfiction, "book")
    + awardCol("今年の一節", AWARDS.passage, "passage")
    + awardCol("今年の作家", AWARDS.author, "author");
}

document.addEventListener("click",function(){
  document.querySelectorAll(".book.active").forEach(function(el){el.classList.remove("active");}); });
document.addEventListener("keydown",function(e){
  if(e.key==="Escape") document.querySelectorAll(".book.active")
    .forEach(function(el){el.classList.remove("active");}); });
