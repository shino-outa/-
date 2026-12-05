
/* (v6: every table was replaced with a visual panel) */
document.querySelectorAll("table").forEach(function(table){
 var rows=table.querySelectorAll("tr");
 if(rows.length<2) return;
 var heads=[];
 rows[0].querySelectorAll("th,td").forEach(function(c){heads.push(c.textContent.trim());});
 rows[0].classList.add("thead-row");
 for(var i=1;i<rows.length;i++){
  rows[i].querySelectorAll("th,td").forEach(function(c,j){
   c.setAttribute("data-th",heads[j]||"");
   if(j===0&&c.tagName==="TH") c.classList.add("rh");
  });
 }
});
var FUNCS=[
{code:"Se",name:"外向感覚",kind:"知覚（取り入れる）",def:"今この瞬間の五感・現実をそのまま味わい、場に反応する",pt:"根拠は「対象そのもの」。場に没入する"},
{code:"Si",name:"内向感覚",kind:"知覚（取り入れる）",def:"現在の体験を、蓄えた過去の印象・手順・身体感覚と照合する",pt:"根拠は「自分の蓄積」。照合が物差しになる"},
{code:"Ne",name:"外向直観",kind:"知覚（取り入れる）",def:"可能性・関連・代替案を外へ広げていく",pt:"アイデアを増殖させる方向に働く"},
{code:"Ni",name:"内向直観",kind:"知覚（取り入れる）",def:"断片の奥にあるパターンに収束し、成り行き・方向を読む",pt:"一点に絞り込む方向に働く"},
{code:"Te",name:"外向思考",kind:"判断（決める）",def:"人・課題・情報を、測れる成果に向けて外側で組織する",pt:"根拠は「共有できる基準・効率」"},
{code:"Ti",name:"内向思考",kind:"判断（決める）",def:"内面で矛盾のない論理の骨組み（定義・原理）を作る",pt:"根拠は「自分の体系の整合性」"},
{code:"Fe",name:"外向感情",kind:"判断（決める）",def:"集団の感情・調和・場の空気を読み、関係を整える",pt:"根拠は「みんなの気持ち」"},
{code:"Fi",name:"内向感情",kind:"判断（決める）",def:"内面の価値観・誠実さに照らして「自分にとって本当か」で決める",pt:"外に表すより、内に保持する"}
];
var MBTI=[
{c:"ISTJ",s:"Si-Te-Fi-Ne",core:"蓄えた事実と手順で着実に遂行する",str:"責任感、正確さ、継続力",weak:"変化への硬さ。ストレス時は劣等 Ne が噴出し、最悪の可能性を次々想像して悲観的になる（Neグリップ）",diff:"ISFJ との違いは判断軸。こちらは Te＝効率・基準が外向き"},
{c:"ISFJ",s:"Si-Fe-Ti-Ne",core:"蓄えた経験で、人の具体的な必要に応える",str:"献身、細やかな配慮、安定感",weak:"自己主張の弱さ。ストレス時は Ne グリップで破局的な未来像に囚われる",diff:"ISTJ との違いは判断軸。こちらは Fe＝人の調和が判断軸"},
{c:"INFJ",s:"Ni-Fe-Ti-Se",core:"方向性・意味を読み、人の成長に結ぶ",str:"洞察、献身、一貫したビジョン",weak:"完璧主義・燃え尽き。ストレス時は Se グリップで感覚過剰・細部への固着が出る",diff:"INTJ とは補助機能が Fe（人の感情が判断軸）。INFP とは主機能から別物（Ni vs Fi）"},
{c:"INTJ",s:"Ni-Te-Fi-Se",core:"長期構想を、体系と計画に落とす",str:"戦略性、独立性、改善志向",weak:"感情・即応の軽視。ストレス時は Se グリップで衝動的な感覚行動に出ることがある",diff:"INFJ との違いは判断軸。こちらは Te＝成果・体系が判断軸"},
{c:"ISTP",s:"Ti-Se-Ni-Fe",core:"仕組みを理解し、その場で道具・身体で解く",str:"冷静な分析、即応力、器用さ",weak:"退屈・長期計画の弱さ。ストレス時は Fe グリップで感情の爆発・過敏さが出る",diff:"INTP との違いは Se。抽象より現実・現場で検証する"},
{c:"ISFP",s:"Fi-Se-Ni-Te",core:"自分の価値に忠実に、今の感覚を生きる",str:"感受性、柔軟さ、誠実さ",weak:"対立回避・計画の弱さ。ストレス時は Te グリップで攻撃的な効率・批判モードになる",diff:"INFP との違いは Se。抽象より体験を重んじる"},
{c:"INFP",s:"Fi-Ne-Si-Te",core:"内面の価値と可能性で、意味を探る",str:"共感、想像力、価値への忠誠",weak:"現実処理・決断の遅れ。ストレス時は Te グリップで冷酷な断罪モードになる",diff:"INFJ とは主機能 Fi で全く別の構造。文字ではなく機能で区別する（最混同ペア）"},
{c:"INTP",s:"Ti-Ne-Si-Fe",core:"概念の整合性を徹底的に検証する",str:"論理性、独創性、客観性",weak:"実行・締切の弱さ。ストレス時は Fe グリップで承認欲求・感情過敏が出る",diff:"ISTP との違いは Ne。現場より概念空間で考える"},
{c:"ESTP",s:"Se-Ti-Fe-Ni",core:"現場を読み、即断即行で動かす",str:"行動力、交渉力、危機対応",weak:"退屈・先読みの弱さ。ストレス時は Ni グリップで不吉な確信・疑心に囚われる",diff:"ESFP との違いは Ti。感情より仕組みで判断する"},
{c:"ESFP",s:"Se-Fi-Te-Ni",core:"場を楽しみ、人を巻き込む表現者",str:"明るさ、適応力、実践感覚",weak:"計画性・批判への弱さ。ストレス時は Ni グリップで暗い未来への確信に囚われる",diff:"ESTP との違いは Fi。価値・好き嫌いが判断軸"},
{c:"ENFP",s:"Ne-Fi-Te-Si",core:"可能性と人の潜在力を結び、広げる",str:"発想、熱意、人への共感",weak:"拡散・飽き。ストレス時は Si グリップで身体不調・細部への固着が出る",diff:"ENTP との違いは Fi（論理より価値で判断）。INFP とは主／補助が逆"},
{c:"ENTP",s:"Ne-Ti-Fe-Si",core:"既存の枠をずらし、議論で発想を鍛える",str:"独創性、機転、概念操作",weak:"飽き・詰めの甘さ。ストレス時は Si グリップで細部・体調への執着が出る",diff:"ENFP との違いは Ti。ESTP との違いは Ne（現場より可能性）"},
{c:"ESTJ",s:"Te-Si-Ne-Fi",core:"基準と手順で組織を回す実行者",str:"組織力、決断、責任感",weak:"柔軟性・感情配慮の弱さ。ストレス時は Fi グリップで感情の噴出・被害感が出る",diff:"ENTJ との違いは Si。前例・蓄積が土台になる"},
{c:"ESFJ",s:"Fe-Si-Ne-Ti",core:"人の必要を察し、共同体を温かく保つ",str:"協調、世話、実務性",weak:"批判・対立への弱さ。ストレス時は Ti グリップで冷たい論理での断罪が出る",diff:"ENFJ との違いは Si。抽象的ビジョンより具体的な配慮"},
{c:"ENFJ",s:"Fe-Ni-Si-Ti",core:"人の可能性を見て、集団を方向づける",str:"指導力、共感、言語化",weak:"他者優先での消耗。ストレス時は Ti グリップで過剰分析・自己批判が出る",diff:"ESFJ との違いは Ni。今の配慮より将来像で動く"},
{c:"ENTJ",s:"Te-Ni-Se-Fi",core:"目標を設定し、資源を動員して達成する",str:"統率、戦略、決断力",weak:"感情・弱さの軽視。ストレス時は Fi グリップで感情的爆発・価値の揺らぎが出る",diff:"ESTJ との違いは Ni。前例より長期ビジョン"}
];
var ENN=[
{n:1,alias:"改革者／完全主義者",ctr:"gut",ctrName:"本能センター",fear:"堕落している・欠陥がある・悪いこと",desire:"善く、正しく、均衡していること",strat:"正しさで自分と環境を改善し続ける",pv:"怒り（憤り）／平静（Serenity）",str:"原則的、目的意識、自己統制",trap:"批判的・完璧主義になり、怒りを抑圧しては漏出させる",arrow:"統合 →7 ／ 分離 →4"},
{n:2,alias:"助ける人／援助者",ctr:"heart",ctrName:"感情センター",fear:"愛されない・望まれないこと",desire:"愛され、必要とされること",strat:"他者の必要を先回りして満たし愛情を得る（自己の必要は否認する）",pv:"プライド（傲慢）／謙虚さ",str:"寛大、共感、献身",trap:"人を喜ばせ依存させ、見返りがないと憤慨する",arrow:"統合 →4 ／ 分離 →8"},
{n:3,alias:"達成者／遂行者",ctr:"heart",ctrName:"感情センター",fear:"（成果を離れた）無価値であること",desire:"価値があり、成功し、称賛されること",strat:"目標とイメージに適応し、成果で価値を証明する",pv:"欺瞞（自己欺瞞）／真実・誠実さ",str:"適応力、実行力、効率",trap:"役割と同一化して本心を見失い、イメージ管理に追われる",arrow:"統合 →6 ／ 分離 →9"},
{n:4,alias:"個人主義者／芸術家",ctr:"heart",ctrName:"感情センター",fear:"アイデンティティや個人的意味がないこと",desire:"独自で本物の自分であること",strat:"感情と想像で「欠けているもの」を探し、独自性を守る",pv:"羨望／平静・等しさ（Equanimity）",str:"表現力、感受性、深さ",trap:"自己没入、メランコリー、普通さへの恐れ",arrow:"統合 →1 ／ 分離 →2"},
{n:5,alias:"調査者／観察者",ctr:"head",ctrName:"思考センター",fear:"無力・無能で、世界に侵され消耗すること",desire:"有能で、理解し、自足していること",strat:"撤退して観察・蓄積し、要求から資源を守る",pv:"貪欲（Avarice：知識・エネルギーを手放さない）／無執着",str:"知覚力、客観性、専門性",trap:"直接体験を概念で置き換え、孤立する",arrow:"統合 →8 ／ 分離 →7"},
{n:6,alias:"忠実な人／懐疑者",ctr:"head",ctrName:"思考センター",fear:"支援や導きなしに置かれること",desire:"安全・支援・確かさがあること",strat:"最悪を想定し、権威・仲間・規則で安全を確保する（恐怖に順応する型と、反恐怖的に強く出る型がいる）",pv:"恐れ／勇気",str:"協力的、責任感、危機察知",trap:"疑い・優柔不断・安心探しの反復",arrow:"統合 →9 ／ 分離 →3"},
{n:7,alias:"熱中者／楽観主義者",ctr:"head",ctrName:"思考センター",fear:"満たされず、苦痛に閉じ込められ、奪われること",desire:"満たされ、満足し、自由であること",strat:"次の刺激・計画へ進み、苦痛を回避する",pv:"暴食（Gluttony：経験の貪り）／節度・落ち着き（Sobriety）",str:"自発性、楽観、多才",trap:"充足は「どこか他にある」と追い続ける",arrow:"統合 →5 ／ 分離 →1"},
{n:8,alias:"挑戦者／統率者",ctr:"gut",ctrName:"本能センター",fear:"他者に支配・侵害・危害されること",desire:"自分を守り、自分の道を自分で決めること",strat:"強さと統制で弱さを見せず、先手を取る",pv:"欲望（Lust：強さ・過剰の追求）／無垢",str:"自信、決断力、庇護",trap:"完全な自足を装い、脆弱さを否認する",arrow:"統合 →2 ／ 分離 →5"},
{n:9,alias:"平和をもたらす人／調停者",ctr:"gut",ctrName:"本能センター",fear:"喪失・分断・分離、平和を失うこと",desire:"全体性・心の平和・調和",strat:"対立と自己主張を避け、麻痺（numbing）で平和を保つ",pv:"怠惰（Sloth：自己忘却・不関与）／行動",str:"受容的、安定、包容力",trap:"対立回避・自己主張の放棄、惰性",arrow:"統合 →3 ／ 分離 →6"}
];
var SOC=[
{q:"alpha",qn:"アルファ",c:"ILE",f:"ENTp",lead:"Ne-Ti",core:"発明家型。可能性を発散させ論理で遊ぶ、好奇心の中核"},
{q:"alpha",qn:"アルファ",c:"SEI",f:"ISFp",lead:"Si-Fe",core:"仲介者型。快適さと和やかな雰囲気を作り、緊張をほぐす"},
{q:"alpha",qn:"アルファ",c:"ESE",f:"ESFj",lead:"Fe-Si",core:"熱狂者型。場を盛り上げ人を世話するホスト"},
{q:"alpha",qn:"アルファ",c:"LII",f:"INTj",lead:"Ti-Ne",core:"分析者型。一貫した体系・原則を構築する"},
{q:"beta",qn:"ベータ",c:"EIE",f:"ENFj",lead:"Fe-Ni",core:"演者／メンター型。感情と物語で人を方向へ動かす"},
{q:"beta",qn:"ベータ",c:"LSI",f:"ISTj",lead:"Ti-Se",core:"検査官型。秩序と基準を力で維持する、厳格で粘り強い"},
{q:"beta",qn:"ベータ",c:"SLE",f:"ESTp",lead:"Se-Ti",core:"元帥型。意志と存在感で空間を制し、即断で動く"},
{q:"beta",qn:"ベータ",c:"IEI",f:"INFp",lead:"Ni-Fe",core:"抒情型。時間の流れと感情を読み、来るものを予感する"},
{q:"gamma",qn:"ガンマ",c:"SEE",f:"ESFp",lead:"Se-Fi",core:"大使／政治家型。人間関係の力関係を読み、影響力を行使する"},
{q:"gamma",qn:"ガンマ",c:"ILI",f:"INTp",lead:"Ni-Te",core:"批評家型。成り行きと欠陥を見抜き、無駄を切り捨てる"},
{q:"gamma",qn:"ガンマ",c:"LIE",f:"ENTj",lead:"Te-Ni",core:"先駆者／起業家型。効率と長期見通しで成果を最大化する"},
{q:"gamma",qn:"ガンマ",c:"ESI",f:"ISFj",lead:"Fi-Se",core:"守護者型。近しい人への倫理的忠誠を力で守る"},
{q:"delta",qn:"デルタ",c:"EII",f:"INFj",lead:"Fi-Ne",core:"人道主義者型。人の可能性と道徳的誠実さを育てる"},
{q:"delta",qn:"デルタ",c:"LSE",f:"ESTj",lead:"Te-Si",core:"管理者型。実務と品質を着実に回す運営者"},
{q:"delta",qn:"デルタ",c:"IEE",f:"ENFp",lead:"Ne-Fi",core:"助言者型。人の才能を見抜き、熱意でつなぐ"},
{q:"delta",qn:"デルタ",c:"SLI",f:"ISTp",lead:"Si-Te",core:"職人型。快適さと実用を黙々と作り出す"}
];
function esc(s){return s;}
var GLYPH={Se:"●",Si:"○",Ne:"▲",Ni:"△",Te:"■",Ti:"□",Fe:"▮",Fi:"▯"};
var FNAME={Se:"外向感覚",Si:"内向感覚",Ne:"外向直観",Ni:"内向直観",Te:"外向思考",Ti:"内向思考",Fe:"外向感情",Fi:"内向感情"};
if (document.getElementById("funcGrid")) document.getElementById("funcGrid").innerHTML=FUNCS.map(function(f){
 return '<div class="func"><span class="gly3" aria-hidden="true">'+GLYPH[f.code]+'</span><b class="code">'+f.code+'</b> <span style="font-weight:700">'+f.name+'</span><br><span class="kind">'+f.kind+'</span><p>'+f.def+'</p><p class="small">'+f.pt+'</p></div>';
}).join("");
var STACK_ROLES=["主機能","補助機能","第3機能","劣等機能"];
if (document.getElementById("mbtiGrid")) document.getElementById("mbtiGrid").innerHTML=MBTI.map(function(t){
 var parts=t.s.split("-");
 var steps=parts.map(function(p,i){
  var cls=i===0?" lv1":(i===1?" lv2":(i===3?" lv4":""));
  return '<div class="sslim'+cls+'"><span class="sr">'+(i+1)+'番目 ・ '+STACK_ROLES[i]+'</span><b>'+p+'</b><span class="sn">'+(FNAME[p]||"")+'</span></div>';
 }).join("");
 return '<article class="tcard" id="type-'+t.c.toLowerCase()+'"><a class="card-link" href="#type-'+t.c.toLowerCase()+'">このカードへのリンク</a><button type="button" class="share-open share-type-open">スクショ用に表示</button><div><span class="code">'+t.c+'</span></div><p class="catch">'+t.core+'</p><p class="diag-label">機能スタック（上から信頼の順番）</p><div class="stack-slim" role="img" aria-label="'+t.c+'の機能スタック。上から'+t.s+'の順">'+steps+'</div><ul class="tbullets"><li><b>得意なこと</b>'+t.str+'</li></ul><details class="more"><summary>もっと見る：しんどい時と、似たタイプとの違い</summary><ul class="tbullets"><li><b>しんどい時・ストレス時</b>'+t.weak+'</li><li><b>似たタイプとの違い</b>'+t.diff+'</li></ul></details></article>';
}).join("");
var ENN_ORDER=[9,1,2,3,4,5,6,7,8];
function ennPos(num){
 var idx=ENN_ORDER.indexOf(num); var a=(-90+idx*40)*Math.PI/180;
 return {x:(66+46*Math.cos(a)).toFixed(1), y:(66+46*Math.sin(a)).toFixed(1)};
}
function ennColor(num){
 if(num===8||num===9||num===1) return "#e8a04c";
 if(num===2||num===3||num===4) return "#e58aa5";
 return "#5b9bd5";
}
function ennMini(t){
 var m=t.arrow.match(/統合 →(\d).*分離 →(\d)/); var intN=+m[1], disN=+m[2];
 var c=ennPos(t.n), pi=ennPos(intN), pd=ennPos(disN);
 var dots=ENN_ORDER.map(function(num){
  var p=ennPos(num); var cur=num===t.n;
  return '<circle cx="'+p.x+'" cy="'+p.y+'" r="'+(cur?11:7)+'" fill="'+ennColor(num)+'" '+(cur?'stroke="var(--ink)" stroke-width="2"':'opacity=".55"')+'/><text x="'+p.x+'" y="'+(+p.y+3.5)+'" text-anchor="middle" font-size="'+(cur?11:8)+'" font-weight="800" fill="#fff" stroke="rgba(74,63,53,.5)" stroke-width=".9" paint-order="stroke">'+num+'</text>';
 }).join("");
 var w1=t.n===1?9:t.n-1, w2=t.n===9?1:t.n+1;
 return '<div class="enn-mini"><svg width="104" height="104" viewBox="0 0 132 132" role="img" aria-label="タイプ'+t.n+'の円図。円の上に位置し、統合はタイプ'+intN+'、分離はタイプ'+disN+'へ向かう">'
 +'<defs><marker id="ahI'+t.n+'" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" style="fill:var(--mbti)"/></marker>'
 +'<marker id="ahD'+t.n+'" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" style="fill:var(--warn)"/></marker></defs>'
 +'<circle cx="66" cy="66" r="46" fill="none" stroke="var(--line)" stroke-width="2"/>'
 +'<line x1="'+c.x+'" y1="'+c.y+'" x2="'+pi.x+'" y2="'+pi.y+'" style="stroke:var(--mbti)" stroke-width="2.5" marker-end="url(#ahI'+t.n+')"/>'
 +'<line x1="'+c.x+'" y1="'+c.y+'" x2="'+pd.x+'" y2="'+pd.y+'" style="stroke:var(--warn)" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#ahD'+t.n+')"/>'
 +dots+'</svg>'
 +'<p class="legend"><b>タイプ '+t.n+' の位置</b><br><span style="color:var(--mbti);font-weight:800">― 統合 →'+intN+'</span> 余裕があると出る面<br><span style="color:var(--warn);font-weight:800">- - 分離 →'+disN+'</span> 追い込まれると出る面<br>両隣の '+w1+' と '+w2+' がウイング（どちらにも寄らない「生粋」の '+t.n+'w'+t.n+' という読みもある）</p></div>';
}
function renderEnn(f){
 if (!document.getElementById("ennGrid")) return;
 var list=ENN.filter(function(t){return f==="all"||t.ctr===f;});
 document.getElementById("ennGrid").innerHTML=list.map(function(t){
  return '<article class="tcard" id="type-'+t.n+'"><a class="card-link" href="#type-'+t.n+'">このカードへのリンク</a><button type="button" class="share-open share-type-open">スクショ用に表示</button><div><span class="code">タイプ '+t.n+'</span><br><span class="stack">'+t.ctrName+' ／ 通称：'+t.alias+'（流派で異なる）</span></div>'+ennMini(t)+'<div class="enn-flow"><span class="ef">怖れ：'+t.fear+'</span><span aria-hidden="true">→</span><span class="ef">欲求：'+t.desire+'</span></div><ul class="tbullets"><li><b>ふだんの戦略</b>'+t.strat+'</li><li><b>強み</b>'+t.str+'</li></ul><details class="more"><summary>もっと見る：パッション／美徳と、囚われのパターン</summary><ul class="tbullets"><li><b>パッション ／ 美徳</b>'+t.pv+'</li><li><b>囚われのパターン</b>'+t.trap+'</li><li><b>統合・分離</b>'+t.arrow+'</li></ul></details></article>';
 }).join("");
}
renderEnn("all");
document.querySelectorAll("#ennFilters button").forEach(function(b){
 b.addEventListener("click",function(){
  document.querySelectorAll("#ennFilters button").forEach(function(x){x.classList.remove("on");});
  b.classList.add("on"); renderEnn(b.getAttribute("data-f"));
 });
});
function oppV(v){return v==="e"?"i":"e";}
function isRat(el){return el==="T"||el==="F";}
function modelA(lead){
 var p=lead.split("-");
 var f1={el:p[0].charAt(0),v:p[0].charAt(1)}, f2={el:p[1].charAt(0),v:p[1].charAt(1)};
 var rem=["N","S","T","F"].filter(function(e){return e!==f1.el&&e!==f2.el;});
 var e3=rem.filter(function(e){return isRat(e)===isRat(f1.el);})[0];
 var e4=rem.filter(function(e){return isRat(e)===isRat(f2.el);})[0];
 var pos=[f1.el+f1.v, f2.el+f2.v, e3+f1.v, e4+f2.v, e3+oppV(f1.v), e4+oppV(f2.v), f1.el+oppV(f1.v), f2.el+oppV(f2.v)];
 return pos;
}
var POS_NAMES=["主導","創造","役割","脆弱","示唆","動員","無視","実演"];
var BLOCK_NAMES=["Ego（得意で意識できる）","Super-Ego（苦手で意識してしまう）","Super-Id（苦手だけど人に求める）","Id（得意だけど重視しない）"];
function socMini(t){
 var pos=modelA(t.lead); var html='<div class="modela-compact" role="img" aria-label="'+t.c+'のModel A配置図。位置1主導は'+pos[0]+'、位置2創造は'+pos[1]+'、位置4脆弱は'+pos[3]+'、位置5示唆は'+pos[4]+'">';
 for(var i=0;i<8;i++){
  var cls=i<2?"ego":(i===3?"polr":(i===4?"sugg":""));
  html+='<span class="m3 '+cls+'"><span class="p">'+(i+1)+' ・ '+POS_NAMES[i]+'</span><b>'+pos[i]+'</b></span>';
 }
 return html+'</div>';
}
function renderSoc(f){
 if (!document.getElementById("socGrid")) return;
 var list=SOC.filter(function(t){return f==="all"||t.q===f;});
 document.getElementById("socGrid").innerHTML=list.map(function(t){
  return '<article class="tcard" id="type-'+t.c.toLowerCase()+'"><a class="card-link" href="#type-'+t.c.toLowerCase()+'">このカードへのリンク</a><button type="button" class="share-open share-type-open">スクショ用に表示</button><div><span class="code">'+t.c+'</span> <span class="small">（'+t.f+'）</span><br><span class="stack">主導-創造：'+t.lead+' ／ '+t.qn+'・クアドラ</span></div><p class="catch">'+t.core+'</p><p class="diag-label">図解：Model A の8つの席（4×2）</p>'+socMini(t)+'<ul class="tbullets"><li><b>読み方</b>主導 '+t.lead.split("-")[0]+' が中核、創造 '+t.lead.split("-")[1]+' がそれを実現する道具</li></ul><p class="small">緑＝Ego（得意な席）／赤＝脆弱（傷つきやすい席）／ピンク＝示唆（人に満たしてほしい席）。席の並びは上段が位置1〜4（意識の側）、下段が位置5〜8（無意識の側）</p></article>';
 }).join("");
}
renderSoc("all");
document.querySelectorAll("#socFilters button").forEach(function(b){
 b.addEventListener("click",function(){
  document.querySelectorAll("#socFilters button").forEach(function(x){x.classList.remove("on");});
  b.classList.add("on"); renderSoc(b.getAttribute("data-f"));
 });
});
