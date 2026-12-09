import{A as e,At as t,B as n,Ct as r,E as i,F as a,I as o,L as s,N as c,O as l,U as u,a as d,b as f,ct as p,dt as m,g as h,ht as g,j as _,jt as v,lt as y,ot as b,pt as x,q as S,st as C,tt as w,wt as T,z as E}from"./CTqRXdr_.js";import{c as D}from"./BzmGFoTh.js";import"./xihTtKlq.js";import{t as O}from"./j8ZEo2IL.js";import{t as k}from"./zYzAorIn.js";import{i as A,n as j}from"./-KnWL39g.js";import{t as M}from"./u7CY4XgT.js";import{n as N}from"./D0uzUuO4.js";import{t as P}from"./C7ezcy1d.js";import{t as F}from"./qi-l1Ec-.js";import{_ as I,a as L,c as R,g as z,h as B,i as V,l as H,m as U,n as W,o as G,r as K,s as q,t as J}from"./DRAcMyNo.js";import{t as ee}from"./DKSSxww-.js";import{t as Y}from"./sgMwsiGm.js";import{t as te}from"./CUoOBF39.js";import{n as ne,t as X}from"./ByAqHmH7.js";import{n as Z,r as Q}from"./Dy7ybZ-l.js";import{t as re}from"./FUldD_Tf.js";import{n as ie,t as ae}from"./CAWr3rOZ.js";import{n as oe}from"./N3U5AZdd.js";import{t as se}from"./BrwzbEBQ.js";var ce=s(`<!> <span class="create-label svelte-12u08ka"> </span>`,1),le=s(`<div class="brand svelte-12u08ka"><!> <strong class="svelte-12u08ka">Soya Workspace</strong></div> <!> <div class="header-actions svelte-12u08ka"><!> <!></div>`,1),ue=s(`<nav class="su-grid su-gap-1"></nav>`),de=s(`<span> </span><strong> </strong><small> </small>`,1),fe=s(`<span> </span><strong>5</strong><small>-1</small>`,1),pe=s(`<span> </span><strong>28</strong><small>+8</small>`,1),me=s(`<!> <p><strong> </strong> <small> </small></p> <time class="svelte-12u08ka">10:42</time>`,1),he=s(`<!> <p><strong> </strong> <small> </small></p> <time class="svelte-12u08ka">09:18</time>`,1),ge=s(`<div class="activity-heading svelte-12u08ka"><h3> </h3> <!></div> <ul class="svelte-12u08ka"><li><!></li> <li><!></li></ul>`,1),_e=s(`<section class="app-shell-block svelte-12u08ka"><!> <div class="shell-body svelte-12u08ka"><!> <section class="workspace-main svelte-12u08ka"><div class="page-heading svelte-12u08ka"><div><p class="svelte-12u08ka"> </p> <h2 class="svelte-12u08ka"> </h2></div></div> <div class="summary-grid svelte-12u08ka"><!> <!> <!></div> <!></section></div></section>`);function ve(e,i){let o=E();T(i,!0);let s=d(i,`locale`,3,`ko`);function u(e,t){return s()===`en`?t:e}let f=`app-shell-navigation-${o}`,_=x(!1),y=x(`overview`),D=x(!1),j=g(()=>[{id:`overview`,label:u(`개요`,`Overview`)},{id:`projects`,label:u(`프로젝트`,`Projects`)},{id:`activity`,label:u(`활동`,`Activity`)}]),M=g(()=>S(j).find(e=>e.id===S(y))?.label??S(j)[0].label);var N=_e(),I=b(N);F(I,{padding:`compact`,class:`shell-header`,children:(e,r)=>{var i=le(),o=C(i),s=b(o);P(s,{children:(e,r)=>{t();var i=n(`S`);a(e,i)},$$slots:{default:!0}}),t(2),v(o);var l=p(o,2);{let e=g(()=>S(_)?u(`메뉴 닫기`,`Close menu`):u(`메뉴 열기`,`Open menu`));k(l,{class:`menu-button`,size:`sm`,variant:`secondary`,get label(){return S(e)},get"aria-expanded"(){return S(_)},get"aria-controls"(){return f},onclick:()=>m(_,!S(_)),children:(e,t)=>{{let t=g(()=>S(_)?`close`:`menu`);A(e,{get name(){return S(t)},size:`1rem`})}},$$slots:{default:!0}})}var d=p(l,2),h=b(d);P(h,{tone:`success`,children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>u(`동기화됨`,`Synced`)]),a(e,i)},$$slots:{default:!0}});var y=p(h,2);{let e=g(()=>S(D)?u(`프로젝트 추가됨`,`Project added`):u(`새 프로젝트`,`New project`));O(y,{class:`create-button`,size:`sm`,get disabled(){return S(D)},onclick:()=>m(D,!0),get"aria-label"(){return S(e)},children:(e,t)=>{var n=ce(),r=C(n);{let e=g(()=>S(D)?`check`:`plus`);A(r,{get name(){return S(e)},size:`1rem`})}var i=p(r,2),o=b(i,!0);v(i),w(e=>c(o,e),[()=>S(D)?u(`프로젝트 추가됨`,`Project added`):u(`새 프로젝트`,`New project`)]),a(e,n)},$$slots:{default:!0}})}v(d),a(e,i)},$$slots:{default:!0}});var L=p(I,2),R=b(L);{let e=g(()=>S(_)?`navigation-card open`:`navigation-card`);F(R,{get id(){return f},padding:`compact`,get class(){return S(e)},children:(e,r)=>{var i=ue();l(i,21,()=>S(j),e=>e.id,(e,r)=>{{let i=g(()=>S(y)===S(r).id?`secondary`:`ghost`),o=g(()=>S(y)===S(r).id?`page`:void 0);O(e,{class:`navigation-action`,get variant(){return S(i)},get"aria-current"(){return S(o)},onclick:()=>{m(y,S(r).id,!0),m(_,!1)},children:(e,i)=>{t();var o=n();w(()=>c(o,S(r).label)),a(e,o)},$$slots:{default:!0}})}}),v(i),w(e=>h(i,`aria-label`,e),[()=>u(`워크스페이스 메뉴`,`Workspace menu`)]),a(e,i)},$$slots:{default:!0}})}var z=p(R,2),B=b(z),V=b(B),H=b(V),U=b(H,!0);v(H);var W=p(H,2),G=b(W,!0);v(W),v(V),v(B);var K=p(B,2),q=b(K);{let e=g(()=>u(`진행 중`,`In progress`));F(q,{padding:`compact`,class:`summary-card`,role:`group`,get"aria-label"(){return S(e)},children:(e,t)=>{var n=de(),r=C(n),i=b(r,!0);v(r);var o=p(r),s=b(o,!0);v(o);var l=p(o),d=b(l,!0);v(l),w(e=>{c(i,e),c(s,S(D)?13:12),c(d,S(D)?`+4`:`+3`)},[()=>u(`진행 중`,`In progress`)]),a(e,n)},$$slots:{default:!0}})}var J=p(q,2);{let e=g(()=>u(`검토 대기`,`Waiting for review`));F(J,{padding:`compact`,class:`summary-card`,role:`group`,get"aria-label"(){return S(e)},children:(e,n)=>{var r=fe(),i=C(r),o=b(i,!0);v(i),t(2),w(e=>c(o,e),[()=>u(`검토 대기`,`Waiting for review`)]),a(e,r)},$$slots:{default:!0}})}var ee=p(J,2);{let e=g(()=>u(`이번 주 완료`,`Completed this week`));F(ee,{padding:`compact`,class:`summary-card`,role:`group`,get"aria-label"(){return S(e)},children:(e,n)=>{var r=pe(),i=C(r),o=b(i,!0);v(i),t(2),w(e=>c(o,e),[()=>u(`이번 주 완료`,`Completed this week`)]),a(e,r)},$$slots:{default:!0}})}v(K);var Y=p(K,2);{let e=g(()=>`recent-activity-title-${o}`);F(Y,{padding:`comfortable`,class:`activity`,get"aria-labelledby"(){return S(e)},children:(e,r)=>{var i=ge(),s=C(i),l=b(s),d=b(l,!0);v(l);var f=p(l,2);P(f,{children:(e,r)=>{t();var i=n(`2`);a(e,i)},$$slots:{default:!0}}),v(s);var m=p(s,2),g=b(m),_=b(g);F(_,{padding:`compact`,class:`activity-row`,children:(e,r)=>{var i=me(),o=C(i);P(o,{children:(e,r)=>{t();var i=n(`MJ`);a(e,i)},$$slots:{default:!0}});var s=p(o,2),l=b(s),d=b(l,!0);v(l);var f=p(l,2),m=b(f,!0);v(f),v(s),t(2),w((e,t)=>{c(d,e),c(m,t)},[()=>u(`검색 색인 검토`,`Search index review`),()=>u(`Alex가 검토를 요청했습니다.`,`Alex requested a review.`)]),a(e,i)},$$slots:{default:!0}}),v(g);var y=p(g,2),x=b(y);F(x,{padding:`compact`,class:`activity-row`,children:(e,r)=>{var i=he(),o=C(i);P(o,{children:(e,r)=>{t();var i=n(`SJ`);a(e,i)},$$slots:{default:!0}});var s=p(o,2),l=b(s),d=b(l,!0);v(l);var f=p(l,2),m=b(f,!0);v(f),v(s),t(2),w((e,t)=>{c(d,e),c(m,t)},[()=>u(`권한 정책 업데이트`,`Permission policy update`),()=>u(`Jamie가 새 버전을 게시했습니다.`,`Jamie published a new version.`)]),a(e,i)},$$slots:{default:!0}}),v(y),v(m),w(e=>{h(l,`id`,`recent-activity-title-${o}`),c(d,e)},[()=>u(`최근 활동`,`Recent activity`)]),a(e,i)},$$slots:{default:!0}})}v(z),v(L),v(N),w((e,t)=>{h(N,`aria-label`,e),c(U,t),c(G,S(M))},[()=>u(`프로젝트 관리 화면`,`Project workspace`),()=>u(`워크스페이스`,`Workspace`)]),a(e,N),r()}var ye=s(`<!> <!>`,1),be=s(`<div><strong> </strong><small class="svelte-1013uh1"> </small></div> <!>`,1),xe=s(`<li><!></li>`),Se=s(`<ul class="svelte-1013uh1"></ul>`),Ce=s(`<div class="section-heading svelte-1013uh1"><div><h2 class="svelte-1013uh1"> </h2> <p class="svelte-1013uh1"> </p></div> <!></div> <form class="svelte-1013uh1"><!> <!> <!> <!></form> <!> <section class="results svelte-1013uh1" aria-live="polite"><p class="svelte-1013uh1"><strong> </strong> </p> <!></section>`,1);function we(e,i){let o=E();T(i,!0);let s=d(i,`locale`,3,`ko`);function f(e,t){return s()===`en`?t:e}let D=x(``),k=x(`all`),A=x(`all`),j=x(y({keyword:``,status:`all`,owner:`all`})),L=g(()=>[{id:`SR-1048`,title:f(`검색 색인 검증`,`Search index validation`),owner:`alex`,ownerLabel:`Alex`,status:`ready`,statusLabel:f(`준비됨`,`Ready`),tone:`success`},{id:`SR-1047`,title:f(`권한 스냅샷 비교`,`Permission snapshot comparison`),owner:`jamie`,ownerLabel:`Jamie`,status:`running`,statusLabel:f(`실행 중`,`Running`),tone:`info`},{id:`SR-1046`,title:f(`첨부 파일 경로 점검`,`Attachment path audit`),owner:`alex`,ownerLabel:`Alex`,status:`done`,statusLabel:f(`완료`,`Done`),tone:`neutral`}]),R=g(()=>[{value:`all`,label:f(`모든 상태`,`All statuses`)},{value:`ready`,label:f(`준비됨`,`Ready`)},{value:`running`,label:f(`실행 중`,`Running`)},{value:`done`,label:f(`완료`,`Done`)}]),z=g(()=>[{value:`all`,label:f(`모든 담당자`,`All owners`)},{value:`alex`,label:`Alex`},{value:`jamie`,label:`Jamie`}]),B=g(()=>S(L).filter(e=>{let t=S(j).keyword.trim().toLocaleLowerCase();return(!t||`${e.title} ${e.ownerLabel}`.toLocaleLowerCase().includes(t))&&(S(j).status===`all`||e.status===S(j).status)&&(S(j).owner===`all`||e.owner===S(j).owner)})),V=g(()=>Number(!!S(j).keyword)+Number(S(j).status!==`all`)+Number(S(j).owner!==`all`));function H(e){e.preventDefault(),m(j,{keyword:S(D),status:S(k),owner:S(A)},!0)}function W(){m(D,``),m(k,`all`),m(A,`all`),m(j,{keyword:``,status:`all`,owner:`all`},!0)}{let r=g(()=>`filter-title-${o}`);F(e,{padding:`comfortable`,class:`filter-block`,role:`region`,get"aria-labelledby"(){return S(r)},children:(e,r)=>{var i=Ce(),s=C(i),d=b(s),y=b(d),x=b(y,!0);v(y);var T=p(y,2),E=b(T,!0);v(T),v(d);var j=p(d,2),L=e=>{P(e,{tone:`info`,children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>f(`${S(V)}개 적용`,`${S(V)} active`)]),a(e,i)},$$slots:{default:!0}})};_(j,e=>{S(V)&&e(L)}),v(s);var G=p(s,2),K=b(G);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;{let t=g(()=>f(`작업명 또는 담당자 검색`,`Search task or owner`));M(e,{get id(){return n()},get"aria-describedby"(){return r()},get invalid(){return i()},get placeholder(){return S(t)},get value(){return S(D)},set value(e){m(D,e,!0)}})}},t=g(()=>f(`검색어`,`Search`));N(K,{get label(){return S(t)},children:e,$$slots:{default:!0}})}var q=p(K,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;ne(e,{get id(){return n()},get"aria-describedby"(){return r()},get invalid(){return i()},get options(){return S(R)},get value(){return S(k)},set value(e){m(k,e,!0)}})},t=g(()=>f(`상태`,`Status`));N(q,{get label(){return S(t)},children:e,$$slots:{default:!0}})}var J=p(q,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;ne(e,{get id(){return n()},get"aria-describedby"(){return r()},get invalid(){return i()},get options(){return S(z)},get value(){return S(A)},set value(e){m(A,e,!0)}})},t=g(()=>f(`담당자`,`Owner`));N(J,{get label(){return S(t)},children:e,$$slots:{default:!0}})}var ee=p(J,2);{let e=g(()=>f(`필터 작업`,`Filter actions`));U(ee,{class:`filter-actions`,get label(){return S(e)},attached:!1,children:(e,r)=>{var i=ye(),o=C(i);O(o,{type:`button`,variant:`ghost`,onclick:W,children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>f(`초기화`,`Reset`)]),a(e,i)},$$slots:{default:!0}});var s=p(o,2);O(s,{type:`submit`,children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>f(`필터 적용`,`Apply filters`)]),a(e,i)},$$slots:{default:!0}}),a(e,i)},$$slots:{default:!0}})}v(G);var Y=p(G,2);I(Y,{class:`results-separator`});var X=p(Y,2),Z=b(X),Q=b(Z),re=b(Q,!0);v(Q);var ie=p(Q);v(Z);var ae=p(Z,2),oe=e=>{var r=Se();l(r,21,()=>S(B),e=>e.id,(e,r)=>{var i=xe(),o=b(i);F(o,{padding:`compact`,class:`result-card`,children:(e,i)=>{var o=be(),s=C(o),l=b(s),u=b(l,!0);v(l);var d=p(l),f=b(d);v(d),v(s);var m=p(s,2);P(m,{get tone(){return S(r).tone},children:(e,i)=>{t();var o=n();w(()=>c(o,S(r).statusLabel)),a(e,o)},$$slots:{default:!0}}),w(()=>{c(u,S(r).title),c(f,`${S(r).id??``} · ${S(r).ownerLabel??``}`)}),a(e,o)},$$slots:{default:!0}}),v(i),a(e,i)}),v(r),a(e,r)},se=e=>{{let t=g(()=>f(`조건에 맞는 작업이 없습니다.`,`No tasks match these filters.`)),n=g(()=>f(`검색어나 필터 조건을 변경해 보세요.`,`Try changing the search or filter criteria.`));te(e,{get title(){return S(t)},get description(){return S(n)}})}};_(ae,e=>{S(B).length?e(oe):e(se,-1)}),v(X),w((e,t,n,r,i)=>{h(y,`id`,`filter-title-${o}`),c(x,e),c(E,t),h(X,`aria-label`,n),c(re,r),c(ie,` ${i??``}`)},[()=>f(`작업 필터`,`Task filters`),()=>f(`필요한 작업만 빠르게 좁혀보세요.`,`Narrow the task list to what matters.`),()=>f(`필터 결과`,`Filter results`),()=>f(`${S(B).length}개 작업`,`${S(B).length} tasks`),()=>S(V)?f(` · 필터 적용됨`,` · Filters applied`):f(` · 전체 결과`,` · All results`)]),u(`submit`,G,H),a(e,i)},$$slots:{default:!0}})}r()}var Te=s(`<!> <!>`,1),Ee=s(`<!> <div class="header-row svelte-1qbr59d"><div class="title-group svelte-1qbr59d"><div class="su-flex su-flex-wrap su-items-center su-gap-3 eyebrow svelte-1qbr59d"><!> <span>FLOW-248</span></div> <h2 class="svelte-1qbr59d"> </h2> <p class="su-max-w-prose svelte-1qbr59d"> </p></div> <!></div> <!> <span class="sr-status svelte-1qbr59d" aria-live="polite"> </span>`,1);function De(e,r){let i=E(),o=d(r,`locale`,3,`ko`);function s(e,t){return o()===`en`?t:e}let l=x(!1),u=x(!1),f=g(()=>[{label:s(`프로젝트`,`Projects`)},{label:s(`검색 고도화`,`Search quality`),current:!0}]),_=g(()=>[{term:s(`담당자`,`Owner`),value:`Alex Morgan`},{term:s(`마감일`,`Due date`),value:`2026. 10. 02.`},{term:s(`우선순위`,`Priority`),value:s(`높음`,`High`)}]);{let r=g(()=>`page-title-${i}`);F(e,{padding:`comfortable`,class:`page-header-block`,role:`region`,get"aria-labelledby"(){return S(r)},children:(e,r)=>{var o=Ee(),d=C(o);{let e=g(()=>s(`현재 위치`,`Breadcrumb`));oe(d,{get label(){return S(e)},get items(){return S(f)},separator:`/`})}var y=p(d,2),x=b(y),T=b(x),E=b(T);{let e=g(()=>S(u)?`info`:`success`);P(E,{get tone(){return S(e)},children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>S(u)?s(`검토 대기`,`Awaiting review`):s(`진행 중`,`In progress`)]),a(e,i)},$$slots:{default:!0}})}t(2),v(T);var D=p(T,2),k=b(D,!0);v(D);var A=p(D,2),j=b(A,!0);v(A),v(x);var M=p(x,2);{let e=g(()=>s(`페이지 작업`,`Page actions`));U(M,{class:`header-actions`,get label(){return S(e)},attached:!1,children:(e,r)=>{var i=Te(),o=C(i);O(o,{variant:`secondary`,onclick:()=>m(l,!S(l)),children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>S(l)?s(`저장됨`,`Saved`):s(`임시 저장`,`Save draft`)]),a(e,i)},$$slots:{default:!0}});var d=p(o,2);O(d,{get disabled(){return S(u)},onclick:()=>m(u,!0),children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>S(u)?s(`검토 요청됨`,`Review requested`):s(`검토 요청`,`Request review`)]),a(e,i)},$$slots:{default:!0}}),a(e,i)},$$slots:{default:!0}})}v(y);var N=p(y,2);{let e=g(()=>s(`프로젝트 상세`,`Project details`));Z(N,{class:`page-details`,get label(){return S(e)},columns:2,get items(){return S(_)}})}var F=p(N,2),I=b(F,!0);v(F),w((e,t,n)=>{h(D,`id`,`page-title-${i}`),c(k,e),c(j,t),c(I,n)},[()=>s(`검색 결과 품질 개선`,`Improve search result quality`),()=>s(`검색 평가 지표와 권한 필터 결과를 한 곳에서 검토합니다.`,`Review search evaluation metrics and permission filtering in one place.`),()=>S(u)?s(`검토를 요청했습니다.`,`Review requested.`):S(l)?s(`초안이 저장되었습니다.`,`Draft saved.`):``]),a(e,o)},$$slots:{default:!0}})}}var Oe=s(`<header class="svelte-159qbh6"><div><!> <h3 class="svelte-159qbh6"> </h3></div> <!></header> <div class="summary svelte-159qbh6" aria-live="polite"><strong class="svelte-159qbh6"> </strong> <span> </span></div> <!>`,1);function ke(e,i){T(i,!0);let o=d(i,`locale`,3,`ko`);function s(e,t){return o()===`en`?t:e}let l=[16,22,18,27,24,33,29,36,42,37].map((e,t)=>({date:new Date(2026,11,t+1),value:e})),u=x(y({start:l[0].date,end:l[6].date})),f=g(()=>s(`ko-KR`,`en-US`)),h=g(()=>new Intl.DateTimeFormat(S(f),{month:`short`,day:`numeric`})),_=g(()=>{let e=S(u)&&!(S(u)instanceof Date)?S(u).start:null,t=S(u)&&!(S(u)instanceof Date)?S(u).end:null;return l.filter(({date:n})=>(!e||n>=e)&&(!t||n<=t)).map(({date:e,value:t})=>({label:S(h).format(e),value:t}))}),E=g(()=>S(_).reduce((e,t)=>e+t.value,0));function D(e){return e?e instanceof Date?S(h).format(e):e.start&&e.end?S(h).formatRange(e.start,e.end):e.start?S(h).format(e.start):``:``}F(e,{class:`period-report`,children:(e,r)=>{var i=Oe(),o=C(i),d=b(o),h=b(d);P(h,{tone:`info`,children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>s(`운영 보고서`,`Operations report`)]),a(e,i)},$$slots:{default:!0}});var y=p(h,2),x=b(y,!0);v(y),v(d);var T=p(d,2);{let e=g(()=>s(`보고 기간`,`Reporting period`)),t=g(()=>s(`기간 선택`,`Choose dates`)),n=g(()=>s(`이전 달`,`Previous month`)),r=g(()=>s(`다음 달`,`Next month`));L(T,{mode:`range`,get locale(){return S(f)},get label(){return S(e)},get placeholder(){return S(t)},formatValue:D,get previousMonthLabel(){return S(n)},get nextMonthLabel(){return S(r)},get min(){return l[0].date},get max(){return l[l.length-1].date},get value(){return S(u)},set value(e){m(u,e,!0)}})}v(o);var O=p(o,2),k=b(O),A=b(k,!0);v(k);var j=p(k,2),M=b(j,!0);v(j),v(O);var N=p(O,2);{let e=g(()=>s(`선택 기간의 일별 요청 처리량`,`Daily requests handled in the selected period`)),t=g(()=>s(`선택 기간에 데이터가 없습니다.`,`No data for the selected period.`));R(N,{get data(){return S(_)},get label(){return S(e)},height:174,get emptyLabel(){return S(t)}})}w((e,t,n)=>{c(x,e),c(A,t),c(M,n)},[()=>s(`일별 요청 처리량`,`Requests handled per day`),()=>S(E).toLocaleString(S(f)),()=>s(`처리한 요청`,`requests handled`)]),a(e,i)},$$slots:{default:!0}}),r()}var Ae=s(`<div class="result svelte-14xkldc" aria-live="polite"><!> <!></div>`),je=s(`<header class="svelte-14xkldc"><h3 class="svelte-14xkldc"> </h3> <p class="svelte-14xkldc"> </p></header> <!>`,1);function Me(e,r){let i=d(r,`locale`,3,`ko`);function o(e,t){return i()===`en`?t:e}let s=x(null),l=g(()=>[{id:`kind`,kind:`single`,required:!0,label:o(`어떤 도움이 필요한가요?`,`What do you need help with?`),options:[{value:`access`,label:o(`접근 권한`,`Access permissions`)},{value:`question`,label:o(`기능 문의`,`Product question`)}]},{id:`summary`,kind:`text`,required:!0,label:o(`요청 내용을 적어 주세요.`,`Describe your request.`),placeholder:o(`예: 검토 프로젝트에 참여하고 싶어요.`,`Example: I need access to the review project.`)}]),u=g(()=>({progress:o(`단계`,`Step`),back:o(`이전`,`Back`),next:o(`다음`,`Next`),submit:o(`요청 접수`,`Submit request`)}));F(e,{class:`request-intake`,children:(e,r)=>{var i=je(),d=C(i),f=b(d),h=b(f,!0);v(f);var y=p(f,2),x=b(y,!0);v(y),v(d);var T=p(d,2),E=e=>{var r=Ae(),i=b(r);{let e=g(()=>o(`예제 요청이 접수되었습니다.`,`Sample request submitted.`)),t=g(()=>o(`요청 내용: ${S(s).summary}`,`Request: ${S(s).summary}`));ee(i,{tone:`success`,get title(){return S(e)},get description(){return S(t)}})}var l=p(i,2);O(l,{variant:`secondary`,onclick:()=>m(s,null),children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>o(`새 요청 작성`,`Start another request`)]),a(e,i)},$$slots:{default:!0}}),v(r),a(e,r)},D=e=>{{let t=g(()=>o(`지원 요청 양식`,`Support request form`));W(e,{get questions(){return S(l)},get labels(){return S(u)},get label(){return S(t)},onsubmit:e=>m(s,e,!0)})}};_(T,e=>{S(s)?e(E):e(D,-1)}),w((e,t)=>{c(h,e),c(x,t)},[()=>o(`지원 요청`,`Support request`),()=>o(`요청 유형과 설명을 입력하세요.`,`Choose a request type and provide a short description.`)]),a(e,i)},$$slots:{default:!0}})}var Ne=s(`<div class="state-message compact svelte-11uxd1k"><!> <div class="svelte-11uxd1k"><strong> </strong> <span class="svelte-11uxd1k"> </span></div></div> <!>`,1),Pe=s(`<span>Wiki</span><strong>128</strong><small class="svelte-11uxd1k"> </small>`,1),Fe=s(`<span>Posts</span><strong>42</strong><small class="svelte-11uxd1k"> </small>`,1),Ie=s(`<span>Comments</span><strong>316</strong><small class="svelte-11uxd1k"> </small>`,1),Le=s(`<div class="success-heading svelte-11uxd1k"><div class="svelte-11uxd1k"><!> <strong> </strong></div> <span class="svelte-11uxd1k">2.4s</span></div> <ul class="svelte-11uxd1k"><li><!></li> <li><!></li> <li><!></li></ul>`,1),Re=s(`<header class="svelte-11uxd1k"><div><h2 class="svelte-11uxd1k"> </h2> <p class="svelte-11uxd1k"> </p></div> <!></header> <!> <div class="result-content svelte-11uxd1k" aria-live="polite"><!></div>`,1);function ze(e,r){let i=E(),s=e=>{O(e,{variant:`secondary`,onclick:()=>m(T,`success`),children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>y(`전체 결과 보기`,`Show all results`)]),a(e,i)},$$slots:{default:!0}})},u=e=>{O(e,{onclick:()=>m(T,`success`),children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>y(`다시 시도`,`Try again`)]),a(e,i)},$$slots:{default:!0}})},f=d(r,`locale`,3,`ko`);function y(e,t){return f()===`en`?t:e}let T=x(`success`),D=g(()=>[{id:`loading`,label:y(`로딩`,`Loading`)},{id:`empty`,label:y(`빈 결과`,`Empty`)},{id:`error`,label:y(`오류`,`Error`)},{id:`success`,label:y(`성공`,`Success`)}]);{let r=g(()=>`result-title-${i}`);F(e,{padding:`none`,class:`result-block`,role:`region`,get"aria-labelledby"(){return S(r)},children:(e,r)=>{var d=Re(),f=C(d),x=b(f),E=b(x),k=b(E,!0);v(E);var A=p(E,2),j=b(A,!0);v(A),v(x);var M=p(x,2);{let e=g(()=>y(`결과 상태 선택`,`Choose result state`));U(M,{get label(){return S(e)},attached:!1,children:(e,r)=>{var i=o(),s=C(i);l(s,17,()=>S(D),e=>e.id,(e,r)=>{{let i=g(()=>S(T)===S(r).id?`primary`:`secondary`),o=g(()=>S(T)===S(r).id);O(e,{size:`sm`,get variant(){return S(i)},get"aria-pressed"(){return S(o)},onclick:()=>m(T,S(r).id,!0),children:(e,i)=>{t();var o=n();w(()=>c(o,S(r).label)),a(e,o)},$$slots:{default:!0}})}}),a(e,i)},$$slots:{default:!0}})}v(f);var N=p(f,2);I(N,{});var L=p(N,2),R=b(L),B=e=>{var t=Ne(),n=C(t),r=b(n);{let e=g(()=>y(`결과 불러오는 중`,`Loading results`));z(r,{get label(){return S(e)}})}var i=p(r,2),o=b(i),s=b(o,!0);v(o);var l=p(o,2),u=b(l,!0);v(l),v(i),v(n);var d=p(n,2);{let e=g(()=>y(`결과 자리 표시자`,`Result placeholders`));Y(d,{lines:4,get label(){return S(e)}})}w((e,t)=>{c(s,e),c(u,t)},[()=>y(`결과를 불러오는 중입니다`,`Loading your results`),()=>y(`권한과 최신 데이터를 확인하고 있습니다.`,`Checking permissions and the latest data.`)]),a(e,t)},V=e=>{{let t=g(()=>y(`조건에 맞는 결과가 없습니다`,`No matching results`)),n=g(()=>y(`검색어나 필터 조건을 변경해 보세요.`,`Try changing your search or filter criteria.`));te(e,{get title(){return S(t)},get description(){return S(n)},get actions(){return s}})}},H=e=>{{let t=g(()=>y(`결과를 불러오지 못했습니다`,`Results could not be loaded`)),n=g(()=>y(`잠시 후 다시 시도해 주세요.`,`Please try again in a moment.`));te(e,{get title(){return S(t)},get description(){return S(n)},get actions(){return u}})}},W=e=>{var r=Le(),i=C(r),o=b(i),s=b(o);P(s,{tone:`success`,children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>y(`완료`,`Complete`)]),a(e,i)},$$slots:{default:!0}});var l=p(s,2),u=b(l,!0);v(l),v(o),t(2),v(i);var d=p(i,2),f=b(d),m=b(f);F(m,{padding:`compact`,children:(e,t)=>{var n=Pe(),r=p(C(n),2),i=b(r,!0);v(r),w(e=>c(i,e),[()=>y(`변경 없음`,`No changes`)]),a(e,n)},$$slots:{default:!0}}),v(f);var h=p(f,2),g=b(h);F(g,{padding:`compact`,children:(e,t)=>{var n=Fe(),r=p(C(n),2),i=b(r);v(r),w(e=>c(i,`+6 ${e??``}`),[()=>y(`업데이트`,`updated`)]),a(e,n)},$$slots:{default:!0}}),v(h);var _=p(h,2),x=b(_);F(x,{padding:`compact`,children:(e,t)=>{var n=Ie(),r=p(C(n),2),i=b(r);v(r),w(e=>c(i,`+18 ${e??``}`),[()=>y(`업데이트`,`updated`)]),a(e,n)},$$slots:{default:!0}}),v(_),v(d),w(e=>c(u,e),[()=>y(`3개 항목을 동기화했습니다`,`3 items synced`)]),a(e,r)};_(R,e=>{S(T)===`loading`?e(B):S(T)===`empty`?e(V,1):S(T)===`error`?e(H,2):e(W,-1)}),v(L),w((e,t)=>{h(E,`id`,`result-title-${i}`),c(k,e),c(j,t),h(L,`aria-busy`,S(T)===`loading`)},[()=>y(`동기화 결과`,`Sync results`),()=>y(`실행 결과의 주요 상태를 같은 영역에서 전환합니다.`,`Present each major result state in the same region.`)]),a(e,d)},$$slots:{default:!0}})}}var Be=s(`<li class="svelte-xtw2l6"><!></li>`),Ve=s(`<header class="svelte-xtw2l6"><h3 class="svelte-xtw2l6"> </h3> <div aria-live="polite"><!></div></header> <!> <ol class="svelte-xtw2l6"></ol>`,1);function He(e,r){let i=d(r,`locale`,3,`ko`);function o(e,t){return i()===`en`?t:e}let s=x(184),u=g(()=>S(s)>184),f=g(()=>({success:o(`완료`,`Completed`),queued:o(`대기 중`,`Queued`),error:o(`오류`,`Error`)})),h=g(()=>[{key:`load`,title:o(`대상 목록 읽기`,`Load records`),status:`success`,description:o(`검증 대상 42건을 읽었습니다.`,`Loaded 42 records for validation.`),details:{total:42,elapsedMs:118}},{key:`verify`,title:o(`첨부 파일 검증`,`Validate attachments`),status:S(u)?`success`:`error`,description:S(u)?o(`모든 첨부 파일을 확인했습니다.`,`All attachments were validated.`):o(`첨부 파일 1건의 응답 시간이 초과됐습니다.`,`One attachment request timed out.`),details:{checked:S(u)?42:41,timedOut:+!S(u)}},{key:`save`,title:o(`검증 보고서 저장`,`Save validation report`),status:S(u)?`success`:`queued`,description:S(u)?o(`보고서를 저장했습니다.`,`The report was saved.`):o(`첨부 파일 검증이 끝나면 보고서를 저장합니다.`,`The report is saved after attachment validation.`),details:{saved:S(u)}}]);F(e,{class:`run-history`,children:(e,r)=>{var i=Ve(),d=C(i),_=b(d),y=b(_,!0);v(_);var x=p(_,2),T=b(x);{let e=g(()=>S(u)?`success`:`danger`);P(T,{get tone(){return S(e)},children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>S(u)?o(`완료`,`Completed`):o(`실패`,`Failed`)]),a(e,i)},$$slots:{default:!0}})}v(x),v(d);var E=p(d,2);{let e=e=>{A(e,{name:`file`})},r=e=>{O(e,{size:`sm`,variant:`secondary`,onclick:()=>m(s,S(s)+1),children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>o(`다시 실행`,`Run again`)]),a(e,i)},$$slots:{default:!0}})},i=g(()=>o(`실행 #${S(s)}`,`Run #${S(s)}`)),l=g(()=>o(`일별 첨부 파일 검증`,`Daily attachment validation`));V(E,{get title(){return S(i)},get description(){return S(l)},variant:`outline`,media:e,action:r,$$slots:{media:!0,action:!0}})}var D=p(E,2);l(D,21,()=>S(h),e=>e.key,(e,r)=>{var i=Be(),s=b(i);J(s,{get title(){return S(r).title},get status(){return S(r).status},get statusLabel(){return S(f)[S(r).status]},description:e=>{t();var i=n();w(()=>c(i,S(r).description)),a(e,i)},children:(e,t)=>{{let t=g(()=>JSON.stringify(S(r).details,null,2)),n=g(()=>o(`단계 결과`,`Step result`));ie(e,{get code(){return S(t)},language:`json`,get label(){return S(n)},copy:!1})}},$$slots:{description:!0,default:!0}}),v(i),a(e,i)}),v(D),w(e=>c(y,e),[()=>o(`보고서 실행 이력`,`Report run history`)]),a(e,i)},$$slots:{default:!0}})}var Ue=s(`<span><strong> </strong><small class="svelte-1g7pjfz"> </small></span> <!>`,1),We=s(`<section class="master-pane svelte-1g7pjfz"><header class="svelte-1g7pjfz"><h2 class="svelte-1g7pjfz"> </h2> <p class="svelte-1g7pjfz"> </p></header> <nav class="svelte-1g7pjfz"></nav></section>`),Ge=s(`<article class="detail-pane svelte-1g7pjfz" aria-live="polite"><header class="svelte-1g7pjfz"><div class="svelte-1g7pjfz"><small class="svelte-1g7pjfz"> </small> <h2 class="svelte-1g7pjfz"> </h2></div> <!></header> <p class="svelte-1g7pjfz"> </p> <!></article>`);function Ke(e,r){let i=e=>{var r=We(),i=b(r),o=b(i),s=b(o,!0);v(o);var u=p(o,2),d=b(u,!0);v(u),v(i);var x=p(i,2);l(x,21,()=>S(_),e=>e.id,(e,r)=>{{let i=g(()=>S(y)===S(r).id?`secondary`:`ghost`),o=g(()=>S(y)===S(r).id?`true`:void 0);O(e,{class:`task-button`,get variant(){return S(i)},get"aria-current"(){return S(o)},onclick:()=>m(y,S(r).id,!0),children:(e,i)=>{var o=Ue(),s=C(o),l=b(s),u=b(l,!0);v(l);var d=p(l),f=b(d);v(d),v(s);var m=p(s,2);P(m,{get tone(){return S(r).tone},children:(e,i)=>{t();var o=n();w(()=>c(o,S(r).status)),a(e,o)},$$slots:{default:!0}}),w(()=>{c(u,S(r).title),c(f,`${S(r).id??``} · ${S(r).owner??``}`)}),a(e,o)},$$slots:{default:!0}})}}),v(x),v(r),w((e,t,n)=>{c(s,e),c(d,t),h(x,`aria-label`,n)},[()=>f(`검토 작업`,`Review tasks`),()=>f(`열린 작업 3개`,`3 open tasks`),()=>f(`검토 작업 목록`,`Review task list`)]),a(e,r)},o=e=>{P(e,{get tone(){return S(E).tone},children:(e,r)=>{t();var i=n();w(()=>c(i,S(E).status)),a(e,i)},$$slots:{default:!0}})},s=e=>{var r=Ge(),i=b(r),s=b(i),l=b(s),u=b(l,!0);v(l);var d=p(l,2),m=b(d,!0);v(d),v(s);var h=p(s,2);P(h,{get tone(){return S(E).tone},children:(e,r)=>{t();var i=n();w(()=>c(i,S(E).status)),a(e,i)},$$slots:{default:!0}}),v(i);var _=p(i,2),y=b(_,!0);v(_);var x=p(_,2);{let e=g(()=>f(`${S(E).title} 상세`,`${S(E).title} details`)),t=g(()=>[{term:f(`담당자`,`Owner`),value:S(E).owner},{term:f(`마지막 업데이트`,`Last updated`),value:f(`오늘 10:42`,`Today, 10:42`)},{term:f(`상태`,`Status`),value:o},{term:f(`검토 범위`,`Review scope`),value:`Wiki · Posts · Files`}]);Z(x,{get label(){return S(e)},columns:1,get items(){return S(t)}})}v(r),w(()=>{c(u,S(E).id),c(m,S(E).title),c(y,S(E).summary)}),a(e,r)},u=d(r,`locale`,3,`ko`);function f(e,t){return u()===`en`?t:e}let _=g(()=>[{id:`SR-1048`,title:f(`검색 색인 검증`,`Search index validation`),owner:`Alex`,status:`ready`,tone:`success`,summary:f(`Wiki, 게시물, 댓글 색인의 최신 상태를 검증합니다.`,`Validate current Wiki, post, and comment indexes.`)},{id:`SR-1047`,title:f(`권한 스냅샷 비교`,`Permission snapshot comparison`),owner:`Jamie`,status:`running`,tone:`info`,summary:f(`기관별 접근 권한 차이를 비교하고 누락을 찾습니다.`,`Compare organization access and find missing permissions.`)},{id:`SR-1046`,title:f(`첨부 파일 경로 점검`,`Attachment path audit`),owner:`Taylor`,status:`queued`,tone:`neutral`,summary:f(`문서와 첨부 파일의 연결 경로를 점검합니다.`,`Audit links between documents and attachments.`)}]),y=x(`SR-1048`),T=x(40),E=g(()=>S(_).find(e=>e.id===S(y))??S(_)[0]);{let t=g(()=>f(`작업 목록과 상세`,`Task list and details`));F(e,{padding:`none`,class:`split-block`,role:`region`,get"aria-label"(){return S(t)},children:(e,t)=>{{let t=g(()=>f(`검토 작업 목록`,`Review task list`)),n=g(()=>f(`선택한 작업 상세`,`Selected task details`));B(e,{class:`split-layout`,get primary(){return i},get secondary(){return s},get primaryLabel(){return S(t)},get secondaryLabel(){return S(n)},min:30,max:55,step:5,get size(){return S(T)},set size(e){m(T,e,!0)}})}},$$slots:{default:!0}})}}var qe=s(`<!> <!>`,1),Je=s(`<div class="su-grid su-gap-4"><div class="su-flex su-flex-wrap su-items-center su-justify-between su-gap-2"><span class="su-text-label"> </span> <!></div> <strong class="su-text-display su-tabular-nums"> </strong> <!> <small class="su-fg-secondary"> </small></div>`),Ye=s(`<section class="su-grid su-gap-6 su-w-full"><header class="su-flex su-flex-wrap su-items-center su-justify-between su-gap-4"><div class="su-grid su-gap-1"><h2 class="su-text-title-lg"> </h2> <p class="su-fg-secondary"> </p></div> <!></header> <!></section>`);function Xe(e,r){let i=E(),s=d(r,`locale`,3,`ko`);function u(e,t){return s()===`en`?t:e}let _=x(`week`),y=g(()=>S(_)===`week`?[{label:u(`완료한 작업`,`Completed tasks`),value:`128`,change:`+18%`,tone:`success`,bars:[36,48,44,62,58,76,88]},{label:u(`평균 처리 시간`,`Average resolution`),value:u(`4.2시간`,`4.2 hrs`),change:`-12%`,tone:`success`,bars:[82,72,68,65,58,48,42]},{label:u(`검토 대기`,`Waiting for review`),value:`16`,change:`+3`,tone:`warning`,bars:[28,34,32,46,52,48,60]}]:[{label:u(`완료한 작업`,`Completed tasks`),value:`486`,change:`+24%`,tone:`success`,bars:[42,52,48,68,72,82,94]},{label:u(`평균 처리 시간`,`Average resolution`),value:u(`4.8시간`,`4.8 hrs`),change:`-8%`,tone:`success`,bars:[88,78,74,68,62,55,48]},{label:u(`검토 대기`,`Waiting for review`),value:`21`,change:`+5`,tone:`warning`,bars:[32,38,46,42,58,64,72]}]);var T=Ye(),D=b(T),k=b(D),A=b(k);f(A,``,{},{margin:`0`});var j=b(A,!0);v(A);var M=p(A,2);f(M,``,{},{margin:`0`});var N=b(M,!0);v(M),v(k);var I=p(k,2);{let e=g(()=>u(`조회 기간`,`Reporting period`));U(I,{get label(){return S(e)},attached:!1,children:(e,r)=>{var i=qe(),o=C(i);{let e=g(()=>S(_)===`week`?`primary`:`secondary`),r=g(()=>S(_)===`week`);O(o,{size:`sm`,get variant(){return S(e)},get"aria-pressed"(){return S(r)},onclick:()=>m(_,`week`),children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>u(`이번 주`,`This week`)]),a(e,i)},$$slots:{default:!0}})}var s=p(o,2);{let e=g(()=>S(_)===`month`?`primary`:`secondary`),r=g(()=>S(_)===`month`);O(s,{size:`sm`,get variant(){return S(e)},get"aria-pressed"(){return S(r)},onclick:()=>m(_,`month`),children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>u(`이번 달`,`This month`)]),a(e,i)},$$slots:{default:!0}})}a(e,i)},$$slots:{default:!0}})}v(D);var L=p(D,2);X(L,{columns:3,minColumnWidth:`16rem`,children:(e,r)=>{var i=o(),s=C(i);l(s,17,()=>S(y),e=>e.label,(e,r)=>{F(e,{padding:`comfortable`,children:(e,i)=>{var o=Je(),s=b(o),l=b(s),d=b(l,!0);v(l);var f=p(l,2);P(f,{get tone(){return S(r).tone},children:(e,i)=>{t();var o=n();w(()=>c(o,S(r).change)),a(e,o)},$$slots:{default:!0}}),v(s);var m=p(s,2),h=b(m,!0);v(m);var _=p(m,2);{let e=g(()=>S(r).bars.map((e,t)=>({label:String(t+1),value:e}))),t=g(()=>`${S(r).label} — ${u(`최근 7일`,`Last 7 days`)}`);H(_,{get data(){return S(e)},get label(){return S(t)},height:64,max:100,tone:`primary`,showLabels:!1,showValues:!1})}var y=p(_,2),x=b(y,!0);v(y),v(o),w(e=>{c(d,S(r).label),c(h,S(r).value),c(x,e)},[()=>u(`이전 기간 대비`,`Compared with prior period`)]),a(e,o)},$$slots:{default:!0}})}),a(e,i)},$$slots:{default:!0}}),v(T),w((e,t)=>{h(T,`aria-labelledby`,`stats-title-${i}`),h(A,`id`,`stats-title-${i}`),c(j,e),c(N,t)},[()=>u(`업무 현황`,`Work overview`),()=>u(`팀의 핵심 지표를 한눈에 확인하세요.`,`Track the team’s key metrics at a glance.`)]),a(e,T)}var Ze=s(`<div class="message-row svelte-1n405qt"><!></div>`),Qe=s(`<!> <!>`,1),$e=s(`<header class="svelte-1n405qt"><h3 class="svelte-1n405qt"> </h3> <p class="svelte-1n405qt">Alex · Jamie</p></header> <!> <form class="svelte-1n405qt"><!> <!></form>`,1);function et(e,r){let i=d(r,`locale`,3,`ko`);function o(e,t){return i()===`en`?t:e}let s=g(()=>[{id:`sample-1`,author:`Alex`,text:o(`지난 요청 목록을 정리했어요.`,`I organized the previous requests.`)},{id:`sample-2`,author:`Jamie`,text:o(`좋아요. 오늘 처리할 항목을 골라 볼게요.`,`Great. I’ll pick the requests for today.`)},{id:`sample-3`,author:`Alex`,text:o(`검토할 보고서 세 건을 먼저 올렸어요.`,`I posted three reports for review.`)},{id:`sample-4`,author:`Jamie`,text:o(`두 건은 확인했고 마지막 한 건만 남았어요.`,`Two are checked. One is left to review.`)},{id:`sample-5`,author:`Alex`,text:o(`마지막 보고서에 요청 건수를 추가했어요.`,`I added the request totals to the last report.`)}]),f=x(``),_=x(y([]));function T(e){e.preventDefault();let t=S(f).trim();t&&(m(_,[...S(_),{id:`sent-${S(_).length+1}`,text:t}],!0),m(f,``))}F(e,{class:`team-conversation`,children:(e,r)=>{var i=$e(),d=C(i),y=b(d),x=b(y,!0);v(y),t(2),v(d);var E=p(d,2);{let e=g(()=>o(`검토 메시지`,`Review messages`)),r=g(()=>o(`최신 메시지로 이동`,`Jump to latest`));K(E,{get label(){return S(e)},get latestLabel(){return S(r)},maxBlockSize:`18rem`,children:(e,r)=>{var i=Qe(),u=C(i);l(u,17,()=>S(s),e=>e.id,(e,r)=>{var i=Ze(),o=b(i);G(o,{avatar:e=>{q(e,{get alt(){return S(r).author},size:`sm`})},header:e=>{t();var i=n();w(()=>c(i,S(r).author)),a(e,i)},children:(e,i)=>{t();var o=n();w(()=>c(o,S(r).text)),a(e,o)},$$slots:{avatar:!0,header:!0,default:!0}}),v(i),w(()=>h(i,`data-message-id`,S(r).id)),a(e,i)});var d=p(u,2);l(d,17,()=>S(_),e=>e.id,(e,r)=>{var i=Ze(),s=b(i);G(s,{align:`end`,header:e=>{t();var r=n();w(e=>c(r,e),[()=>o(`나`,`You`)]),a(e,r)},children:(e,i)=>{t();var o=n();w(()=>c(o,S(r).text)),a(e,o)},$$slots:{header:!0,default:!0}}),v(i),w(()=>h(i,`data-message-id`,S(r).id)),a(e,i)}),a(e,i)},$$slots:{default:!0}})}var D=p(E,2),k=b(D);{let e=g(()=>o(`메시지`,`Message`)),t=g(()=>o(`메시지 입력`,`Write a message`));M(k,{get"aria-label"(){return S(e)},get placeholder(){return S(t)},get value(){return S(f)},set value(e){m(f,e,!0)}})}var A=p(k,2);{let e=g(()=>!S(f).trim());O(A,{type:`submit`,get disabled(){return S(e)},children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>o(`보내기`,`Send`)]),a(e,i)},$$slots:{default:!0}})}v(D),w(e=>c(x,e),[()=>o(`보고서 검토 대화`,`Report review conversation`)]),u(`submit`,D,T),a(e,i)},$$slots:{default:!0}})}var $={"app-shell":{ko:`<script lang="ts">
  import { Badge, Button, Card, Icon, IconButton } from 'soya-ui';

  const uid = $props.id();
  const navigationId = \`app-shell-navigation-\${uid}\`;
  let navigationOpen = $state(false);
  let activePage = $state('overview');
  let projectCreated = $state(false);
  let navigation = $derived([
    { id: 'overview', label: '개요' },
    { id: 'projects', label: '프로젝트' },
    { id: 'activity', label: '활동' },
  ]);
  let activeLabel = $derived(
    navigation.find((item) => item.id === activePage)?.label ?? navigation[0].label,
  );
<\/script>

<section class="app-shell-block" aria-label={'프로젝트 관리 화면'}>
  <Card padding="compact" class="shell-header">
    <div class="brand">
      <Badge>S</Badge>
      <strong>Soya Workspace</strong>
    </div>
    <IconButton
      class="menu-button"
      size="sm"
      variant="secondary"
      label={navigationOpen ? '메뉴 닫기' : '메뉴 열기'}
      aria-expanded={navigationOpen}
      aria-controls={navigationId}
      onclick={() => (navigationOpen = !navigationOpen)}
    >
      <Icon name={navigationOpen ? 'close' : 'menu'} size="1rem" />
    </IconButton>
    <div class="header-actions">
      <Badge tone="success">{'동기화됨'}</Badge>
      <Button
        class="create-button"
        size="sm"
        disabled={projectCreated}
        onclick={() => (projectCreated = true)}
        aria-label={projectCreated ? '프로젝트 추가됨' : '새 프로젝트'}
      >
        <Icon name={projectCreated ? 'check' : 'plus'} size="1rem" />
        <span class="create-label">
          {projectCreated ? '프로젝트 추가됨' : '새 프로젝트'}
        </span>
      </Button>
    </div>
  </Card>

  <div class="shell-body">
    <Card
      id={navigationId}
      padding="compact"
      class={navigationOpen ? 'navigation-card open' : 'navigation-card'}
    >
      <nav class="su-grid su-gap-1" aria-label={'워크스페이스 메뉴'}>
        {#each navigation as item (item.id)}
          <Button
            class="navigation-action"
            variant={activePage === item.id ? 'secondary' : 'ghost'}
            aria-current={activePage === item.id ? 'page' : undefined}
            onclick={() => {
              activePage = item.id;
              navigationOpen = false;
            }}>{item.label}</Button
          >
        {/each}
      </nav>
    </Card>

    <section class="workspace-main">
      <div class="page-heading">
        <div>
          <p>{'워크스페이스'}</p>
          <h2>{activeLabel}</h2>
        </div>
      </div>
      <div class="summary-grid">
        <Card padding="compact" class="summary-card" role="group" aria-label={'진행 중'}>
          <span>{'진행 중'}</span><strong>{projectCreated ? 13 : 12}</strong><small
            >{projectCreated ? '+4' : '+3'}</small
          >
        </Card>
        <Card padding="compact" class="summary-card" role="group" aria-label={'검토 대기'}>
          <span>{'검토 대기'}</span><strong>5</strong><small>-1</small>
        </Card>
        <Card padding="compact" class="summary-card" role="group" aria-label={'이번 주 완료'}>
          <span>{'이번 주 완료'}</span><strong>28</strong><small>+8</small>
        </Card>
      </div>
      <Card padding="comfortable" class="activity" aria-labelledby={\`recent-activity-title-\${uid}\`}>
        <div class="activity-heading">
          <h3 id={\`recent-activity-title-\${uid}\`}>{'최근 활동'}</h3>
          <Badge>2</Badge>
        </div>
        <ul>
          <li>
            <Card padding="compact" class="activity-row">
              <Badge>MJ</Badge>
              <p>
                <strong>{'검색 색인 검토'}</strong>
                <small>{'Alex가 검토를 요청했습니다.'}</small>
              </p>
              <time>10:42</time>
            </Card>
          </li>
          <li>
            <Card padding="compact" class="activity-row">
              <Badge>SJ</Badge>
              <p>
                <strong>{'권한 정책 업데이트'}</strong>
                <small>{'Jamie가 새 버전을 게시했습니다.'}</small>
              </p>
              <time>09:18</time>
            </Card>
          </li>
        </ul>
      </Card>
    </section>
  </div>
</section>

<style>
  .app-shell-block {
    container-type: inline-size;
    inline-size: 100%;
    min-inline-size: 0;
  }
  .app-shell-block :global(.shell-header),
  .brand,
  .header-actions,
  .page-heading,
  .activity-heading {
    display: flex;
    align-items: center;
  }
  .brand {
    gap: var(--soya-space-3);
    min-inline-size: 0;
  }
  .brand strong {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .header-actions {
    flex: 0 0 auto;
    gap: var(--soya-space-3);
    margin-inline-start: auto;
  }
  .app-shell-block :global(.menu-button) {
    display: none;
  }
  .shell-body {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr);
    gap: var(--soya-space-4);
    margin-block-start: var(--soya-space-4);
  }
  .app-shell-block :global(.navigation-card) {
    align-self: start;
  }
  .app-shell-block :global(.navigation-action) {
    justify-content: flex-start;
    inline-size: 100%;
  }
  .workspace-main {
    min-inline-size: 0;
  }
  .page-heading {
    justify-content: space-between;
    gap: var(--soya-space-4);
  }
  .page-heading p,
  .page-heading h2,
  .app-shell-block :global(.activity h3),
  .app-shell-block :global(.activity p) {
    margin: 0;
  }
  .page-heading p {
    color: var(--soya-text-secondary);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .page-heading h2 {
    margin-block-start: var(--soya-space-1);
    font-size: clamp(1.5rem, 4vw, 2rem);
  }
  .summary-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--soya-space-4);
    margin-block: var(--soya-space-6);
  }
  .app-shell-block :global(.summary-card) {
    display: grid;
    gap: var(--soya-space-2);
  }
  .app-shell-block :global(.summary-card span),
  .app-shell-block :global(.summary-card small),
  .app-shell-block :global(.activity small),
  time {
    color: var(--soya-text-secondary);
  }
  .app-shell-block :global(.summary-card strong) {
    font-size: 1.75rem;
  }
  .app-shell-block :global(.summary-card small) {
    justify-self: start;
  }
  .activity-heading {
    justify-content: space-between;
  }
  ul {
    display: grid;
    gap: var(--soya-space-3);
    margin: var(--soya-space-4) 0 0;
    padding: 0;
    list-style: none;
  }
  .app-shell-block :global(.activity-row) {
    display: flex;
    align-items: center;
    gap: var(--soya-space-3);
  }
  .app-shell-block :global(.activity p) {
    display: grid;
    min-inline-size: 0;
    gap: 0.125rem;
  }
  .app-shell-block :global(.activity strong),
  .app-shell-block :global(.activity small) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  time {
    margin-inline-start: auto;
    font-size: 0.75rem;
  }
  @container (max-width: 42rem) {
    .app-shell-block :global(.shell-header) {
      flex-wrap: nowrap;
      gap: var(--soya-space-2);
    }
    .app-shell-block :global(.menu-button) {
      display: inline-flex;
      order: -1;
      flex: 0 0 auto;
    }
    .app-shell-block :global(.create-button) {
      inline-size: 2rem;
      min-inline-size: 2rem;
      block-size: 2rem;
      min-block-size: 2rem;
      padding: 0;
    }
    .create-label {
      display: none;
    }
    @media (any-pointer: coarse) {
      .app-shell-block :global(.create-button) {
        inline-size: 3rem;
        min-inline-size: 3rem;
        block-size: 3rem;
        min-block-size: 3rem;
      }
    }
    .header-actions :global(.soya-badge) {
      display: none;
    }
    .shell-body {
      grid-template-columns: 1fr;
    }
    .app-shell-block :global(.navigation-card) {
      display: none;
    }
    .app-shell-block :global(.navigation-card.open) {
      display: block;
    }
    .page-heading {
      align-items: flex-start;
      flex-direction: column;
    }
    .summary-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
`,en:`<script lang="ts">
  import { Badge, Button, Card, Icon, IconButton } from 'soya-ui';

  const uid = $props.id();
  const navigationId = \`app-shell-navigation-\${uid}\`;
  let navigationOpen = $state(false);
  let activePage = $state('overview');
  let projectCreated = $state(false);
  let navigation = $derived([
    { id: 'overview', label: 'Overview' },
    { id: 'projects', label: 'Projects' },
    { id: 'activity', label: 'Activity' },
  ]);
  let activeLabel = $derived(
    navigation.find((item) => item.id === activePage)?.label ?? navigation[0].label,
  );
<\/script>

<section class="app-shell-block" aria-label={'Project workspace'}>
  <Card padding="compact" class="shell-header">
    <div class="brand">
      <Badge>S</Badge>
      <strong>Soya Workspace</strong>
    </div>
    <IconButton
      class="menu-button"
      size="sm"
      variant="secondary"
      label={navigationOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={navigationOpen}
      aria-controls={navigationId}
      onclick={() => (navigationOpen = !navigationOpen)}
    >
      <Icon name={navigationOpen ? 'close' : 'menu'} size="1rem" />
    </IconButton>
    <div class="header-actions">
      <Badge tone="success">{'Synced'}</Badge>
      <Button
        class="create-button"
        size="sm"
        disabled={projectCreated}
        onclick={() => (projectCreated = true)}
        aria-label={projectCreated ? 'Project added' : 'New project'}
      >
        <Icon name={projectCreated ? 'check' : 'plus'} size="1rem" />
        <span class="create-label">
          {projectCreated ? 'Project added' : 'New project'}
        </span>
      </Button>
    </div>
  </Card>

  <div class="shell-body">
    <Card
      id={navigationId}
      padding="compact"
      class={navigationOpen ? 'navigation-card open' : 'navigation-card'}
    >
      <nav class="su-grid su-gap-1" aria-label={'Workspace menu'}>
        {#each navigation as item (item.id)}
          <Button
            class="navigation-action"
            variant={activePage === item.id ? 'secondary' : 'ghost'}
            aria-current={activePage === item.id ? 'page' : undefined}
            onclick={() => {
              activePage = item.id;
              navigationOpen = false;
            }}>{item.label}</Button
          >
        {/each}
      </nav>
    </Card>

    <section class="workspace-main">
      <div class="page-heading">
        <div>
          <p>{'Workspace'}</p>
          <h2>{activeLabel}</h2>
        </div>
      </div>
      <div class="summary-grid">
        <Card padding="compact" class="summary-card" role="group" aria-label={'In progress'}>
          <span>{'In progress'}</span><strong>{projectCreated ? 13 : 12}</strong><small
            >{projectCreated ? '+4' : '+3'}</small
          >
        </Card>
        <Card padding="compact" class="summary-card" role="group" aria-label={'Waiting for review'}>
          <span>{'Waiting for review'}</span><strong>5</strong><small>-1</small>
        </Card>
        <Card
          padding="compact"
          class="summary-card"
          role="group"
          aria-label={'Completed this week'}
        >
          <span>{'Completed this week'}</span><strong>28</strong><small>+8</small>
        </Card>
      </div>
      <Card padding="comfortable" class="activity" aria-labelledby={\`recent-activity-title-\${uid}\`}>
        <div class="activity-heading">
          <h3 id={\`recent-activity-title-\${uid}\`}>{'Recent activity'}</h3>
          <Badge>2</Badge>
        </div>
        <ul>
          <li>
            <Card padding="compact" class="activity-row">
              <Badge>MJ</Badge>
              <p>
                <strong>{'Search index review'}</strong>
                <small>{'Alex requested a review.'}</small>
              </p>
              <time>10:42</time>
            </Card>
          </li>
          <li>
            <Card padding="compact" class="activity-row">
              <Badge>SJ</Badge>
              <p>
                <strong>{'Permission policy update'}</strong>
                <small>{'Jamie published a new version.'}</small>
              </p>
              <time>09:18</time>
            </Card>
          </li>
        </ul>
      </Card>
    </section>
  </div>
</section>

<style>
  .app-shell-block {
    container-type: inline-size;
    inline-size: 100%;
    min-inline-size: 0;
  }
  .app-shell-block :global(.shell-header),
  .brand,
  .header-actions,
  .page-heading,
  .activity-heading {
    display: flex;
    align-items: center;
  }
  .brand {
    gap: var(--soya-space-3);
    min-inline-size: 0;
  }
  .brand strong {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .header-actions {
    flex: 0 0 auto;
    gap: var(--soya-space-3);
    margin-inline-start: auto;
  }
  .app-shell-block :global(.menu-button) {
    display: none;
  }
  .shell-body {
    display: grid;
    grid-template-columns: 12rem minmax(0, 1fr);
    gap: var(--soya-space-4);
    margin-block-start: var(--soya-space-4);
  }
  .app-shell-block :global(.navigation-card) {
    align-self: start;
  }
  .app-shell-block :global(.navigation-action) {
    justify-content: flex-start;
    inline-size: 100%;
  }
  .workspace-main {
    min-inline-size: 0;
  }
  .page-heading {
    justify-content: space-between;
    gap: var(--soya-space-4);
  }
  .page-heading p,
  .page-heading h2,
  .app-shell-block :global(.activity h3),
  .app-shell-block :global(.activity p) {
    margin: 0;
  }
  .page-heading p {
    color: var(--soya-text-secondary);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .page-heading h2 {
    margin-block-start: var(--soya-space-1);
    font-size: clamp(1.5rem, 4vw, 2rem);
  }
  .summary-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--soya-space-4);
    margin-block: var(--soya-space-6);
  }
  .app-shell-block :global(.summary-card) {
    display: grid;
    gap: var(--soya-space-2);
  }
  .app-shell-block :global(.summary-card span),
  .app-shell-block :global(.summary-card small),
  .app-shell-block :global(.activity small),
  time {
    color: var(--soya-text-secondary);
  }
  .app-shell-block :global(.summary-card strong) {
    font-size: 1.75rem;
  }
  .app-shell-block :global(.summary-card small) {
    justify-self: start;
  }
  .activity-heading {
    justify-content: space-between;
  }
  ul {
    display: grid;
    gap: var(--soya-space-3);
    margin: var(--soya-space-4) 0 0;
    padding: 0;
    list-style: none;
  }
  .app-shell-block :global(.activity-row) {
    display: flex;
    align-items: center;
    gap: var(--soya-space-3);
  }
  .app-shell-block :global(.activity p) {
    display: grid;
    min-inline-size: 0;
    gap: 0.125rem;
  }
  .app-shell-block :global(.activity strong),
  .app-shell-block :global(.activity small) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  time {
    margin-inline-start: auto;
    font-size: 0.75rem;
  }
  @container (max-width: 42rem) {
    .app-shell-block :global(.shell-header) {
      flex-wrap: nowrap;
      gap: var(--soya-space-2);
    }
    .app-shell-block :global(.menu-button) {
      display: inline-flex;
      order: -1;
      flex: 0 0 auto;
    }
    .app-shell-block :global(.create-button) {
      inline-size: 2rem;
      min-inline-size: 2rem;
      block-size: 2rem;
      min-block-size: 2rem;
      padding: 0;
    }
    .create-label {
      display: none;
    }
    @media (any-pointer: coarse) {
      .app-shell-block :global(.create-button) {
        inline-size: 3rem;
        min-inline-size: 3rem;
        block-size: 3rem;
        min-block-size: 3rem;
      }
    }
    .header-actions :global(.soya-badge) {
      display: none;
    }
    .shell-body {
      grid-template-columns: 1fr;
    }
    .app-shell-block :global(.navigation-card) {
      display: none;
    }
    .app-shell-block :global(.navigation-card.open) {
      display: block;
    }
    .page-heading {
      align-items: flex-start;
      flex-direction: column;
    }
    .summary-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
`},"filter-panel":{ko:`<script lang="ts">
  import {
    Badge,
    Button,
    ButtonGroup,
    Card,
    EmptyState,
    Field,
    Input,
    Select,
    Separator,
  } from 'soya-ui';

  let keyword = $state('');
  let status = $state('all');
  let owner = $state('all');
  let submitted = $state({ keyword: '', status: 'all', owner: 'all' });
  let tasks = $derived([
    {
      id: 'SR-1048',
      title: '검색 색인 검증',
      owner: 'alex',
      ownerLabel: 'Alex',
      status: 'ready',
      statusLabel: '준비됨',
      tone: 'success' as const,
    },
    {
      id: 'SR-1047',
      title: '권한 스냅샷 비교',
      owner: 'jamie',
      ownerLabel: 'Jamie',
      status: 'running',
      statusLabel: '실행 중',
      tone: 'info' as const,
    },
    {
      id: 'SR-1046',
      title: '첨부 파일 경로 점검',
      owner: 'alex',
      ownerLabel: 'Alex',
      status: 'done',
      statusLabel: '완료',
      tone: 'neutral' as const,
    },
  ]);
  let statusOptions = $derived([
    { value: 'all', label: '모든 상태' },
    { value: 'ready', label: '준비됨' },
    { value: 'running', label: '실행 중' },
    { value: 'done', label: '완료' },
  ]);
  let ownerOptions = $derived([
    { value: 'all', label: '모든 담당자' },
    { value: 'alex', label: 'Alex' },
    { value: 'jamie', label: 'Jamie' },
  ]);
  let filteredTasks = $derived(
    tasks.filter((task) => {
      const query = submitted.keyword.trim().toLocaleLowerCase();
      const textMatches =
        !query || \`\${task.title} \${task.ownerLabel}\`.toLocaleLowerCase().includes(query);
      return (
        textMatches &&
        (submitted.status === 'all' || task.status === submitted.status) &&
        (submitted.owner === 'all' || task.owner === submitted.owner)
      );
    }),
  );
  let activeCount = $derived(
    Number(Boolean(submitted.keyword)) +
      Number(submitted.status !== 'all') +
      Number(submitted.owner !== 'all'),
  );

  function applyFilters(event: SubmitEvent) {
    event.preventDefault();
    submitted = { keyword, status, owner };
  }

  function resetFilters() {
    keyword = '';
    status = 'all';
    owner = 'all';
    submitted = { keyword: '', status: 'all', owner: 'all' };
  }
  const uid = $props.id();
<\/script>

<Card
  padding="comfortable"
  class="filter-block"
  role="region"
  aria-labelledby={\`filter-title-\${uid}\`}
>
  <div class="section-heading">
    <div>
      <h2 id={\`filter-title-\${uid}\`}>{'작업 필터'}</h2>
      <p>{'필요한 작업만 빠르게 좁혀보세요.'}</p>
    </div>
    {#if activeCount}<Badge tone="info">{\`\${activeCount}개 적용\`}</Badge>{/if}
  </div>

  <form onsubmit={applyFilters}>
    <Field label={'검색어'}>
      {#snippet children({ id, describedBy, invalid })}
        <Input
          {id}
          aria-describedby={describedBy}
          {invalid}
          bind:value={keyword}
          placeholder={'작업명 또는 담당자 검색'}
        />
      {/snippet}
    </Field>
    <Field label={'상태'}>
      {#snippet children({ id, describedBy, invalid })}
        <Select
          {id}
          aria-describedby={describedBy}
          {invalid}
          bind:value={status}
          options={statusOptions}
        />
      {/snippet}
    </Field>
    <Field label={'담당자'}>
      {#snippet children({ id, describedBy, invalid })}
        <Select
          {id}
          aria-describedby={describedBy}
          {invalid}
          bind:value={owner}
          options={ownerOptions}
        />
      {/snippet}
    </Field>
    <ButtonGroup class="filter-actions" label={'필터 작업'} attached={false}>
      <Button type="button" variant="ghost" onclick={resetFilters}>{'초기화'}</Button>
      <Button type="submit">{'필터 적용'}</Button>
    </ButtonGroup>
  </form>
  <Separator class="results-separator" />
  <section class="results" aria-live="polite" aria-label={'필터 결과'}>
    <p>
      <strong>{\`\${filteredTasks.length}개 작업\`}</strong>
      {activeCount ? ' · 필터 적용됨' : ' · 전체 결과'}
    </p>
    {#if filteredTasks.length}
      <ul>
        {#each filteredTasks as task (task.id)}
          <li>
            <Card padding="compact" class="result-card">
              <div><strong>{task.title}</strong><small>{task.id} · {task.ownerLabel}</small></div>
              <Badge tone={task.tone}>{task.statusLabel}</Badge>
            </Card>
          </li>
        {/each}
      </ul>
    {:else}
      <EmptyState
        title={'조건에 맞는 작업이 없습니다.'}
        description={'검색어나 필터 조건을 변경해 보세요.'}
      />
    {/if}
  </section>
</Card>

<style>
  :global(.filter-block) {
    container-type: inline-size;
    inline-size: min(100%, 64rem);
  }
  .section-heading {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--soya-space-4);
    margin-block-end: var(--soya-space-6);
  }
  h2,
  p {
    margin: 0;
  }
  h2 {
    font-size: 1.25rem;
  }
  .section-heading p,
  .results > p,
  small {
    color: var(--soya-text-secondary);
  }
  .section-heading p {
    margin-block-start: var(--soya-space-1);
  }
  form {
    display: grid;
    grid-template-columns: minmax(14rem, 2fr) minmax(9rem, 1fr) minmax(9rem, 1fr) auto;
    align-items: end;
    gap: var(--soya-space-4);
  }
  :global(.filter-block .filter-actions) {
    align-self: end;
  }
  :global(.filter-block .results-separator) {
    margin-block-start: var(--soya-space-6);
  }
  .results {
    margin-block-start: var(--soya-space-4);
  }
  .results > p {
    font-size: 0.875rem;
  }
  ul {
    display: grid;
    gap: var(--soya-space-2);
    margin: var(--soya-space-3) 0 0;
    padding: 0;
    list-style: none;
  }
  :global(.filter-block .result-card) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--soya-space-3);
  }
  :global(.filter-block .result-card > div) {
    display: grid;
    min-inline-size: 0;
    gap: 0.125rem;
  }
  :global(.filter-block .result-card strong),
  :global(.filter-block .result-card small) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  @container (max-width: 52rem) {
    form {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    :global(.filter-block .filter-actions) {
      justify-content: end;
    }
  }
  @container (max-width: 36rem) {
    .section-heading {
      flex-direction: column;
    }
    form {
      grid-template-columns: 1fr;
    }
    :global(.filter-block .filter-actions) {
      justify-content: stretch;
    }
  }
</style>
`,en:`<script lang="ts">
  import {
    Badge,
    Button,
    ButtonGroup,
    Card,
    EmptyState,
    Field,
    Input,
    Select,
    Separator,
  } from 'soya-ui';

  let keyword = $state('');
  let status = $state('all');
  let owner = $state('all');
  let submitted = $state({ keyword: '', status: 'all', owner: 'all' });
  let tasks = $derived([
    {
      id: 'SR-1048',
      title: 'Search index validation',
      owner: 'alex',
      ownerLabel: 'Alex',
      status: 'ready',
      statusLabel: 'Ready',
      tone: 'success' as const,
    },
    {
      id: 'SR-1047',
      title: 'Permission snapshot comparison',
      owner: 'jamie',
      ownerLabel: 'Jamie',
      status: 'running',
      statusLabel: 'Running',
      tone: 'info' as const,
    },
    {
      id: 'SR-1046',
      title: 'Attachment path audit',
      owner: 'alex',
      ownerLabel: 'Alex',
      status: 'done',
      statusLabel: 'Done',
      tone: 'neutral' as const,
    },
  ]);
  let statusOptions = $derived([
    { value: 'all', label: 'All statuses' },
    { value: 'ready', label: 'Ready' },
    { value: 'running', label: 'Running' },
    { value: 'done', label: 'Done' },
  ]);
  let ownerOptions = $derived([
    { value: 'all', label: 'All owners' },
    { value: 'alex', label: 'Alex' },
    { value: 'jamie', label: 'Jamie' },
  ]);
  let filteredTasks = $derived(
    tasks.filter((task) => {
      const query = submitted.keyword.trim().toLocaleLowerCase();
      const textMatches =
        !query || \`\${task.title} \${task.ownerLabel}\`.toLocaleLowerCase().includes(query);
      return (
        textMatches &&
        (submitted.status === 'all' || task.status === submitted.status) &&
        (submitted.owner === 'all' || task.owner === submitted.owner)
      );
    }),
  );
  let activeCount = $derived(
    Number(Boolean(submitted.keyword)) +
      Number(submitted.status !== 'all') +
      Number(submitted.owner !== 'all'),
  );

  function applyFilters(event: SubmitEvent) {
    event.preventDefault();
    submitted = { keyword, status, owner };
  }

  function resetFilters() {
    keyword = '';
    status = 'all';
    owner = 'all';
    submitted = { keyword: '', status: 'all', owner: 'all' };
  }
  const uid = $props.id();
<\/script>

<Card
  padding="comfortable"
  class="filter-block"
  role="region"
  aria-labelledby={\`filter-title-\${uid}\`}
>
  <div class="section-heading">
    <div>
      <h2 id={\`filter-title-\${uid}\`}>{'Task filters'}</h2>
      <p>{'Narrow the task list to what matters.'}</p>
    </div>
    {#if activeCount}<Badge tone="info">{\`\${activeCount} active\`}</Badge>{/if}
  </div>

  <form onsubmit={applyFilters}>
    <Field label={'Search'}>
      {#snippet children({ id, describedBy, invalid })}
        <Input
          {id}
          aria-describedby={describedBy}
          {invalid}
          bind:value={keyword}
          placeholder={'Search task or owner'}
        />
      {/snippet}
    </Field>
    <Field label={'Status'}>
      {#snippet children({ id, describedBy, invalid })}
        <Select
          {id}
          aria-describedby={describedBy}
          {invalid}
          bind:value={status}
          options={statusOptions}
        />
      {/snippet}
    </Field>
    <Field label={'Owner'}>
      {#snippet children({ id, describedBy, invalid })}
        <Select
          {id}
          aria-describedby={describedBy}
          {invalid}
          bind:value={owner}
          options={ownerOptions}
        />
      {/snippet}
    </Field>
    <ButtonGroup class="filter-actions" label={'Filter actions'} attached={false}>
      <Button type="button" variant="ghost" onclick={resetFilters}>{'Reset'}</Button>
      <Button type="submit">{'Apply filters'}</Button>
    </ButtonGroup>
  </form>
  <Separator class="results-separator" />
  <section class="results" aria-live="polite" aria-label={'Filter results'}>
    <p>
      <strong>{\`\${filteredTasks.length} tasks\`}</strong>
      {activeCount ? ' · Filters applied' : ' · All results'}
    </p>
    {#if filteredTasks.length}
      <ul>
        {#each filteredTasks as task (task.id)}
          <li>
            <Card padding="compact" class="result-card">
              <div><strong>{task.title}</strong><small>{task.id} · {task.ownerLabel}</small></div>
              <Badge tone={task.tone}>{task.statusLabel}</Badge>
            </Card>
          </li>
        {/each}
      </ul>
    {:else}
      <EmptyState
        title={'No tasks match these filters.'}
        description={'Try changing the search or filter criteria.'}
      />
    {/if}
  </section>
</Card>

<style>
  :global(.filter-block) {
    container-type: inline-size;
    inline-size: min(100%, 64rem);
  }
  .section-heading {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--soya-space-4);
    margin-block-end: var(--soya-space-6);
  }
  h2,
  p {
    margin: 0;
  }
  h2 {
    font-size: 1.25rem;
  }
  .section-heading p,
  .results > p,
  small {
    color: var(--soya-text-secondary);
  }
  .section-heading p {
    margin-block-start: var(--soya-space-1);
  }
  form {
    display: grid;
    grid-template-columns: minmax(14rem, 2fr) minmax(9rem, 1fr) minmax(9rem, 1fr) auto;
    align-items: end;
    gap: var(--soya-space-4);
  }
  :global(.filter-block .filter-actions) {
    align-self: end;
  }
  :global(.filter-block .results-separator) {
    margin-block-start: var(--soya-space-6);
  }
  .results {
    margin-block-start: var(--soya-space-4);
  }
  .results > p {
    font-size: 0.875rem;
  }
  ul {
    display: grid;
    gap: var(--soya-space-2);
    margin: var(--soya-space-3) 0 0;
    padding: 0;
    list-style: none;
  }
  :global(.filter-block .result-card) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--soya-space-3);
  }
  :global(.filter-block .result-card > div) {
    display: grid;
    min-inline-size: 0;
    gap: 0.125rem;
  }
  :global(.filter-block .result-card strong),
  :global(.filter-block .result-card small) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  @container (max-width: 52rem) {
    form {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    :global(.filter-block .filter-actions) {
      justify-content: end;
    }
  }
  @container (max-width: 36rem) {
    .section-heading {
      flex-direction: column;
    }
    form {
      grid-template-columns: 1fr;
    }
    :global(.filter-block .filter-actions) {
      justify-content: stretch;
    }
  }
</style>
`},"page-header":{ko:`<script lang="ts">
  import { Badge, Breadcrumb, Button, ButtonGroup, Card, DescriptionList } from 'soya-ui';

  let saved = $state(false);
  let reviewRequested = $state(false);
  let breadcrumbItems = $derived([{ label: '프로젝트' }, { label: '검색 고도화', current: true }]);
  let details = $derived([
    { term: '담당자', value: 'Alex Morgan' },
    { term: '마감일', value: '2026. 10. 02.' },
    { term: '우선순위', value: '높음' },
  ]);
  const uid = $props.id();
<\/script>

<Card
  padding="comfortable"
  class="page-header-block"
  role="region"
  aria-labelledby={\`page-title-\${uid}\`}
>
  <Breadcrumb label={'현재 위치'} items={breadcrumbItems} separator="/" />
  <div class="header-row">
    <div class="title-group">
      <div class="su-flex su-flex-wrap su-items-center su-gap-3 eyebrow">
        <Badge tone={reviewRequested ? 'info' : 'success'}>
          {reviewRequested ? '검토 대기' : '진행 중'}
        </Badge>
        <span>FLOW-248</span>
      </div>
      <h2 id={\`page-title-\${uid}\`}>{'검색 결과 품질 개선'}</h2>
      <p class="su-max-w-prose">
        {'검색 평가 지표와 권한 필터 결과를 한 곳에서 검토합니다.'}
      </p>
    </div>
    <ButtonGroup class="header-actions" label={'페이지 작업'} attached={false}>
      <Button variant="secondary" onclick={() => (saved = !saved)}>
        {saved ? '저장됨' : '임시 저장'}
      </Button>
      <Button disabled={reviewRequested} onclick={() => (reviewRequested = true)}>
        {reviewRequested ? '검토 요청됨' : '검토 요청'}
      </Button>
    </ButtonGroup>
  </div>
  <DescriptionList class="page-details" label={'프로젝트 상세'} columns={2} items={details} />
  <span class="sr-status" aria-live="polite">
    {reviewRequested ? '검토를 요청했습니다.' : saved ? '초안이 저장되었습니다.' : ''}
  </span>
</Card>

<style>
  :global(.page-header-block) {
    container-type: inline-size;
    inline-size: 100%;
  }
  .header-row {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--soya-space-6);
    margin-block-start: var(--soya-space-6);
  }
  .title-group {
    min-inline-size: 0;
  }
  .eyebrow {
    color: var(--soya-text-secondary);
    font-size: 0.75rem;
    font-weight: 700;
  }
  h2 {
    margin: var(--soya-space-3) 0 var(--soya-space-2);
    font-size: clamp(1.75rem, 5vw, 2.75rem);
    line-height: 1.1;
    overflow-wrap: anywhere;
  }
  p {
    margin: 0;
    color: var(--soya-text-secondary);
    line-height: 1.6;
  }
  :global(.page-header-block .header-actions) {
    flex: 0 0 auto;
  }
  :global(.page-header-block .header-actions .soya-button) {
    white-space: normal;
  }
  :global(.page-header-block .page-details) {
    margin-block-start: var(--soya-space-6);
  }
  .sr-status {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
  @container (max-width: 42rem) {
    .header-row {
      align-items: flex-start;
      flex-direction: column;
    }
    :global(.page-header-block .header-actions) {
      inline-size: 100%;
    }
  }
</style>
`,en:`<script lang="ts">
  import { Badge, Breadcrumb, Button, ButtonGroup, Card, DescriptionList } from 'soya-ui';

  let saved = $state(false);
  let reviewRequested = $state(false);
  let breadcrumbItems = $derived([
    { label: 'Projects' },
    { label: 'Search quality', current: true },
  ]);
  let details = $derived([
    { term: 'Owner', value: 'Alex Morgan' },
    { term: 'Due date', value: '2026. 10. 02.' },
    { term: 'Priority', value: 'High' },
  ]);
  const uid = $props.id();
<\/script>

<Card
  padding="comfortable"
  class="page-header-block"
  role="region"
  aria-labelledby={\`page-title-\${uid}\`}
>
  <Breadcrumb label={'Breadcrumb'} items={breadcrumbItems} separator="/" />
  <div class="header-row">
    <div class="title-group">
      <div class="su-flex su-flex-wrap su-items-center su-gap-3 eyebrow">
        <Badge tone={reviewRequested ? 'info' : 'success'}>
          {reviewRequested ? 'Awaiting review' : 'In progress'}
        </Badge>
        <span>FLOW-248</span>
      </div>
      <h2 id={\`page-title-\${uid}\`}>{'Improve search result quality'}</h2>
      <p class="su-max-w-prose">
        {'Review search evaluation metrics and permission filtering in one place.'}
      </p>
    </div>
    <ButtonGroup class="header-actions" label={'Page actions'} attached={false}>
      <Button variant="secondary" onclick={() => (saved = !saved)}>
        {saved ? 'Saved' : 'Save draft'}
      </Button>
      <Button disabled={reviewRequested} onclick={() => (reviewRequested = true)}>
        {reviewRequested ? 'Review requested' : 'Request review'}
      </Button>
    </ButtonGroup>
  </div>
  <DescriptionList class="page-details" label={'Project details'} columns={2} items={details} />
  <span class="sr-status" aria-live="polite">
    {reviewRequested ? 'Review requested.' : saved ? 'Draft saved.' : ''}
  </span>
</Card>

<style>
  :global(.page-header-block) {
    container-type: inline-size;
    inline-size: 100%;
  }
  .header-row {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--soya-space-6);
    margin-block-start: var(--soya-space-6);
  }
  .title-group {
    min-inline-size: 0;
  }
  .eyebrow {
    color: var(--soya-text-secondary);
    font-size: 0.75rem;
    font-weight: 700;
  }
  h2 {
    margin: var(--soya-space-3) 0 var(--soya-space-2);
    font-size: clamp(1.75rem, 5vw, 2.75rem);
    line-height: 1.1;
    overflow-wrap: anywhere;
  }
  p {
    margin: 0;
    color: var(--soya-text-secondary);
    line-height: 1.6;
  }
  :global(.page-header-block .header-actions) {
    flex: 0 0 auto;
  }
  :global(.page-header-block .header-actions .soya-button) {
    white-space: normal;
  }
  :global(.page-header-block .page-details) {
    margin-block-start: var(--soya-space-6);
  }
  .sr-status {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
  }
  @container (max-width: 42rem) {
    .header-row {
      align-items: flex-start;
      flex-direction: column;
    }
    :global(.page-header-block .header-actions) {
      inline-size: 100%;
    }
  }
</style>
`},"period-report":{ko:`<script lang="ts">
  import { Badge, Card, DatePicker, LineChart } from 'soya-ui';
  import type { DatePickerValue } from 'soya-ui';

  const samples = [16, 22, 18, 27, 24, 33, 29, 36, 42, 37].map((value, index) => ({
    date: new Date(2026, 11, index + 1),
    value,
  }));
  let period = $state<DatePickerValue>({
    start: samples[0]!.date,
    end: samples[6]!.date,
  });
  let region = $derived('ko-KR');
  let dayFormat = $derived(new Intl.DateTimeFormat(region, { month: 'short', day: 'numeric' }));
  let chart = $derived.by(() => {
    const from = period && !(period instanceof Date) ? period.start : null;
    const to = period && !(period instanceof Date) ? period.end : null;
    return samples
      .filter(({ date }) => (!from || date >= from) && (!to || date <= to))
      .map(({ date, value }) => ({ label: dayFormat.format(date), value }));
  });
  let total = $derived(chart.reduce((sum, day) => sum + day.value, 0));

  function formatPeriod(value: DatePickerValue) {
    if (!value) return '';
    if (value instanceof Date) return dayFormat.format(value);
    if (value.start && value.end) return dayFormat.formatRange(value.start, value.end);
    return value.start ? dayFormat.format(value.start) : '';
  }
<\/script>

<Card class="period-report">
  <header>
    <div>
      <Badge tone="info">{'운영 보고서'}</Badge>
      <h3>{'일별 요청 처리량'}</h3>
    </div>
    <DatePicker
      mode="range"
      bind:value={period}
      locale={region}
      label={'보고 기간'}
      placeholder={'기간 선택'}
      formatValue={formatPeriod}
      previousMonthLabel={'이전 달'}
      nextMonthLabel={'다음 달'}
      min={samples[0]!.date}
      max={samples[samples.length - 1]!.date}
    />
  </header>
  <div class="summary" aria-live="polite">
    <strong>{total.toLocaleString(region)}</strong>
    <span>{'처리한 요청'}</span>
  </div>
  <LineChart
    data={chart}
    label={'선택 기간의 일별 요청 처리량'}
    height={174}
    emptyLabel={'선택 기간에 데이터가 없습니다.'}
  />
</Card>

<style>
  :global(.period-report) {
    inline-size: min(100%, 56rem);
    min-inline-size: 0;
  }
  header {
    display: flex;
    flex-wrap: wrap;
    align-items: start;
    justify-content: space-between;
    gap: var(--soya-space-4);
  }
  h3 {
    margin: var(--soya-space-2) 0 0;
  }
  .summary {
    display: flex;
    align-items: baseline;
    gap: var(--soya-space-2);
    margin-block: var(--soya-space-4) var(--soya-space-2);
    color: var(--soya-text-secondary);
  }
  .summary strong {
    color: var(--soya-foreground);
    font-size: 1.75rem;
    font-variant-numeric: tabular-nums;
  }
</style>
`,en:`<script lang="ts">
  import { Badge, Card, DatePicker, LineChart } from 'soya-ui';
  import type { DatePickerValue } from 'soya-ui';

  const samples = [16, 22, 18, 27, 24, 33, 29, 36, 42, 37].map((value, index) => ({
    date: new Date(2026, 11, index + 1),
    value,
  }));
  let period = $state<DatePickerValue>({
    start: samples[0]!.date,
    end: samples[6]!.date,
  });
  let region = $derived('en-US');
  let dayFormat = $derived(new Intl.DateTimeFormat(region, { month: 'short', day: 'numeric' }));
  let chart = $derived.by(() => {
    const from = period && !(period instanceof Date) ? period.start : null;
    const to = period && !(period instanceof Date) ? period.end : null;
    return samples
      .filter(({ date }) => (!from || date >= from) && (!to || date <= to))
      .map(({ date, value }) => ({ label: dayFormat.format(date), value }));
  });
  let total = $derived(chart.reduce((sum, day) => sum + day.value, 0));

  function formatPeriod(value: DatePickerValue) {
    if (!value) return '';
    if (value instanceof Date) return dayFormat.format(value);
    if (value.start && value.end) return dayFormat.formatRange(value.start, value.end);
    return value.start ? dayFormat.format(value.start) : '';
  }
<\/script>

<Card class="period-report">
  <header>
    <div>
      <Badge tone="info">{'Operations report'}</Badge>
      <h3>{'Requests handled per day'}</h3>
    </div>
    <DatePicker
      mode="range"
      bind:value={period}
      locale={region}
      label={'Reporting period'}
      placeholder={'Choose dates'}
      formatValue={formatPeriod}
      previousMonthLabel={'Previous month'}
      nextMonthLabel={'Next month'}
      min={samples[0]!.date}
      max={samples[samples.length - 1]!.date}
    />
  </header>
  <div class="summary" aria-live="polite">
    <strong>{total.toLocaleString(region)}</strong>
    <span>{'requests handled'}</span>
  </div>
  <LineChart
    data={chart}
    label={'Daily requests handled in the selected period'}
    height={174}
    emptyLabel={'No data for the selected period.'}
  />
</Card>

<style>
  :global(.period-report) {
    inline-size: min(100%, 56rem);
    min-inline-size: 0;
  }
  header {
    display: flex;
    flex-wrap: wrap;
    align-items: start;
    justify-content: space-between;
    gap: var(--soya-space-4);
  }
  h3 {
    margin: var(--soya-space-2) 0 0;
  }
  .summary {
    display: flex;
    align-items: baseline;
    gap: var(--soya-space-2);
    margin-block: var(--soya-space-4) var(--soya-space-2);
    color: var(--soya-text-secondary);
  }
  .summary strong {
    color: var(--soya-foreground);
    font-size: 1.75rem;
    font-variant-numeric: tabular-nums;
  }
</style>
`},"request-intake":{ko:`<script lang="ts">
  import { Alert, Button, Card, Questionnaire } from 'soya-ui';
  import type { QuestionnaireAnswers, QuestionnaireQuestion } from 'soya-ui';

  let submitted = $state<QuestionnaireAnswers | null>(null);
  let questions = $derived<QuestionnaireQuestion[]>([
    {
      id: 'kind',
      kind: 'single',
      required: true,
      label: '어떤 도움이 필요한가요?',
      options: [
        { value: 'access', label: '접근 권한' },
        { value: 'question', label: '기능 문의' },
      ],
    },
    {
      id: 'summary',
      kind: 'text',
      required: true,
      label: '요청 내용을 적어 주세요.',
      placeholder: '예: 검토 프로젝트에 참여하고 싶어요.',
    },
  ]);
  let labels = $derived({
    progress: '단계',
    back: '이전',
    next: '다음',
    submit: '요청 접수',
  });
<\/script>

<Card class="request-intake">
  <header>
    <h3>{'지원 요청'}</h3>
    <p>
      {'요청 유형과 설명을 입력하세요.'}
    </p>
  </header>
  {#if submitted}
    <div class="result" aria-live="polite">
      <Alert
        tone="success"
        title={'예제 요청이 접수되었습니다.'}
        description={\`요청 내용: \${submitted.summary}\`}
      />
      <Button variant="secondary" onclick={() => (submitted = null)}>{'새 요청 작성'}</Button>
    </div>
  {:else}
    <Questionnaire
      {questions}
      {labels}
      label={'지원 요청 양식'}
      onsubmit={(answers) => (submitted = answers)}
    />
  {/if}
</Card>

<style>
  :global(.request-intake) {
    inline-size: min(100%, 34rem);
  }
  header {
    margin-block-end: var(--soya-space-5);
  }
  h3,
  p {
    margin: 0;
  }
  p {
    margin-block-start: var(--soya-space-1);
    color: var(--soya-text-secondary);
  }
  .result {
    display: grid;
    gap: var(--soya-space-3);
    justify-items: start;
    overflow-wrap: anywhere;
  }
</style>
`,en:`<script lang="ts">
  import { Alert, Button, Card, Questionnaire } from 'soya-ui';
  import type { QuestionnaireAnswers, QuestionnaireQuestion } from 'soya-ui';

  let submitted = $state<QuestionnaireAnswers | null>(null);
  let questions = $derived<QuestionnaireQuestion[]>([
    {
      id: 'kind',
      kind: 'single',
      required: true,
      label: 'What do you need help with?',
      options: [
        { value: 'access', label: 'Access permissions' },
        { value: 'question', label: 'Product question' },
      ],
    },
    {
      id: 'summary',
      kind: 'text',
      required: true,
      label: 'Describe your request.',
      placeholder: 'Example: I need access to the review project.',
    },
  ]);
  let labels = $derived({
    progress: 'Step',
    back: 'Back',
    next: 'Next',
    submit: 'Submit request',
  });
<\/script>

<Card class="request-intake">
  <header>
    <h3>{'Support request'}</h3>
    <p>
      {'Choose a request type and provide a short description.'}
    </p>
  </header>
  {#if submitted}
    <div class="result" aria-live="polite">
      <Alert
        tone="success"
        title={'Sample request submitted.'}
        description={\`Request: \${submitted.summary}\`}
      />
      <Button variant="secondary" onclick={() => (submitted = null)}
        >{'Start another request'}</Button
      >
    </div>
  {:else}
    <Questionnaire
      {questions}
      {labels}
      label={'Support request form'}
      onsubmit={(answers) => (submitted = answers)}
    />
  {/if}
</Card>

<style>
  :global(.request-intake) {
    inline-size: min(100%, 34rem);
  }
  header {
    margin-block-end: var(--soya-space-5);
  }
  h3,
  p {
    margin: 0;
  }
  p {
    margin-block-start: var(--soya-space-1);
    color: var(--soya-text-secondary);
  }
  .result {
    display: grid;
    gap: var(--soya-space-3);
    justify-items: start;
    overflow-wrap: anywhere;
  }
</style>
`},"result-panel":{ko:`<script lang="ts">
  import {
    Badge,
    Button,
    ButtonGroup,
    Card,
    EmptyState,
    Separator,
    Skeleton,
    Spinner,
  } from 'soya-ui';

  type ResultState = 'loading' | 'empty' | 'error' | 'success';
  let state = $state<ResultState>('success');
  let stateOptions = $derived([
    { id: 'loading' as const, label: '로딩' },
    { id: 'empty' as const, label: '빈 결과' },
    { id: 'error' as const, label: '오류' },
    { id: 'success' as const, label: '성공' },
  ]);
  const uid = $props.id();
<\/script>

{#snippet emptyActions()}
  <Button variant="secondary" onclick={() => (state = 'success')}>
    {'전체 결과 보기'}
  </Button>
{/snippet}
{#snippet errorActions()}
  <Button onclick={() => (state = 'success')}>{'다시 시도'}</Button>
{/snippet}

<Card padding="none" class="result-block" role="region" aria-labelledby={\`result-title-\${uid}\`}>
  <header>
    <div>
      <h2 id={\`result-title-\${uid}\`}>{'동기화 결과'}</h2>
      <p>
        {'실행 결과의 주요 상태를 같은 영역에서 전환합니다.'}
      </p>
    </div>
    <ButtonGroup label={'결과 상태 선택'} attached={false}>
      {#each stateOptions as option (option.id)}
        <Button
          size="sm"
          variant={state === option.id ? 'primary' : 'secondary'}
          aria-pressed={state === option.id}
          onclick={() => (state = option.id)}>{option.label}</Button
        >
      {/each}
    </ButtonGroup>
  </header>
  <Separator />

  <div class="result-content" aria-live="polite" aria-busy={state === 'loading'}>
    {#if state === 'loading'}
      <div class="state-message compact">
        <Spinner label={'결과 불러오는 중'} />
        <div>
          <strong>{'결과를 불러오는 중입니다'}</strong>
          <span>
            {'권한과 최신 데이터를 확인하고 있습니다.'}
          </span>
        </div>
      </div>
      <Skeleton lines={4} label={'결과 자리 표시자'} />
    {:else if state === 'empty'}
      <EmptyState
        title={'조건에 맞는 결과가 없습니다'}
        description={'검색어나 필터 조건을 변경해 보세요.'}
        actions={emptyActions}
      />
    {:else if state === 'error'}
      <EmptyState
        title={'결과를 불러오지 못했습니다'}
        description={'잠시 후 다시 시도해 주세요.'}
        actions={errorActions}
      />
    {:else}
      <div class="success-heading">
        <div>
          <Badge tone="success">{'완료'}</Badge>
          <strong>{'3개 항목을 동기화했습니다'}</strong>
        </div>
        <span>2.4s</span>
      </div>
      <ul>
        <li>
          <Card padding="compact"
            ><span>Wiki</span><strong>128</strong><small>{'변경 없음'}</small></Card
          >
        </li>
        <li>
          <Card padding="compact"
            ><span>Posts</span><strong>42</strong><small>+6 {'업데이트'}</small></Card
          >
        </li>
        <li>
          <Card padding="compact"
            ><span>Comments</span><strong>316</strong><small>+18 {'업데이트'}</small></Card
          >
        </li>
      </ul>
    {/if}
  </div>
</Card>

<style>
  :global(.result-block) {
    container-type: inline-size;
    inline-size: min(100%, 64rem);
    overflow: hidden;
  }
  header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--soya-space-6);
    padding: var(--soya-space-6);
  }
  h2,
  p {
    margin: 0;
  }
  h2 {
    font-size: 1.25rem;
  }
  p,
  .state-message span,
  small,
  .success-heading > span {
    color: var(--soya-text-secondary);
  }
  p {
    margin-block-start: var(--soya-space-1);
  }
  .result-content {
    padding: clamp(1rem, 4vw, 2rem);
  }
  .state-message {
    display: flex;
    align-items: center;
    gap: var(--soya-space-4);
  }
  .state-message > div {
    display: grid;
    gap: var(--soya-space-1);
  }
  .state-message.compact {
    margin-block-end: var(--soya-space-6);
  }
  .success-heading,
  .success-heading > div {
    display: flex;
    align-items: center;
    gap: var(--soya-space-3);
  }
  .success-heading {
    justify-content: space-between;
  }
  ul {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--soya-space-3);
    margin: var(--soya-space-6) 0 0;
    padding: 0;
    list-style: none;
  }
  :global(.result-block .soya-card) {
    display: grid;
    gap: var(--soya-space-2);
  }
  :global(.result-block .soya-card strong) {
    font-size: 1.75rem;
  }
  @container (max-width: 42rem) {
    header {
      flex-direction: column;
    }
    ul {
      grid-template-columns: 1fr;
    }
  }
</style>
`,en:`<script lang="ts">
  import {
    Badge,
    Button,
    ButtonGroup,
    Card,
    EmptyState,
    Separator,
    Skeleton,
    Spinner,
  } from 'soya-ui';

  type ResultState = 'loading' | 'empty' | 'error' | 'success';
  let state = $state<ResultState>('success');
  let stateOptions = $derived([
    { id: 'loading' as const, label: 'Loading' },
    { id: 'empty' as const, label: 'Empty' },
    { id: 'error' as const, label: 'Error' },
    { id: 'success' as const, label: 'Success' },
  ]);
  const uid = $props.id();
<\/script>

{#snippet emptyActions()}
  <Button variant="secondary" onclick={() => (state = 'success')}>
    {'Show all results'}
  </Button>
{/snippet}
{#snippet errorActions()}
  <Button onclick={() => (state = 'success')}>{'Try again'}</Button>
{/snippet}

<Card padding="none" class="result-block" role="region" aria-labelledby={\`result-title-\${uid}\`}>
  <header>
    <div>
      <h2 id={\`result-title-\${uid}\`}>{'Sync results'}</h2>
      <p>
        {'Present each major result state in the same region.'}
      </p>
    </div>
    <ButtonGroup label={'Choose result state'} attached={false}>
      {#each stateOptions as option (option.id)}
        <Button
          size="sm"
          variant={state === option.id ? 'primary' : 'secondary'}
          aria-pressed={state === option.id}
          onclick={() => (state = option.id)}>{option.label}</Button
        >
      {/each}
    </ButtonGroup>
  </header>
  <Separator />

  <div class="result-content" aria-live="polite" aria-busy={state === 'loading'}>
    {#if state === 'loading'}
      <div class="state-message compact">
        <Spinner label={'Loading results'} />
        <div>
          <strong>{'Loading your results'}</strong>
          <span>
            {'Checking permissions and the latest data.'}
          </span>
        </div>
      </div>
      <Skeleton lines={4} label={'Result placeholders'} />
    {:else if state === 'empty'}
      <EmptyState
        title={'No matching results'}
        description={'Try changing your search or filter criteria.'}
        actions={emptyActions}
      />
    {:else if state === 'error'}
      <EmptyState
        title={'Results could not be loaded'}
        description={'Please try again in a moment.'}
        actions={errorActions}
      />
    {:else}
      <div class="success-heading">
        <div>
          <Badge tone="success">{'Complete'}</Badge>
          <strong>{'3 items synced'}</strong>
        </div>
        <span>2.4s</span>
      </div>
      <ul>
        <li>
          <Card padding="compact"
            ><span>Wiki</span><strong>128</strong><small>{'No changes'}</small></Card
          >
        </li>
        <li>
          <Card padding="compact"
            ><span>Posts</span><strong>42</strong><small>+6 {'updated'}</small></Card
          >
        </li>
        <li>
          <Card padding="compact"
            ><span>Comments</span><strong>316</strong><small>+18 {'updated'}</small></Card
          >
        </li>
      </ul>
    {/if}
  </div>
</Card>

<style>
  :global(.result-block) {
    container-type: inline-size;
    inline-size: min(100%, 64rem);
    overflow: hidden;
  }
  header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--soya-space-6);
    padding: var(--soya-space-6);
  }
  h2,
  p {
    margin: 0;
  }
  h2 {
    font-size: 1.25rem;
  }
  p,
  .state-message span,
  small,
  .success-heading > span {
    color: var(--soya-text-secondary);
  }
  p {
    margin-block-start: var(--soya-space-1);
  }
  .result-content {
    padding: clamp(1rem, 4vw, 2rem);
  }
  .state-message {
    display: flex;
    align-items: center;
    gap: var(--soya-space-4);
  }
  .state-message > div {
    display: grid;
    gap: var(--soya-space-1);
  }
  .state-message.compact {
    margin-block-end: var(--soya-space-6);
  }
  .success-heading,
  .success-heading > div {
    display: flex;
    align-items: center;
    gap: var(--soya-space-3);
  }
  .success-heading {
    justify-content: space-between;
  }
  ul {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--soya-space-3);
    margin: var(--soya-space-6) 0 0;
    padding: 0;
    list-style: none;
  }
  :global(.result-block .soya-card) {
    display: grid;
    gap: var(--soya-space-2);
  }
  :global(.result-block .soya-card strong) {
    font-size: 1.75rem;
  }
  @container (max-width: 42rem) {
    header {
      flex-direction: column;
    }
    ul {
      grid-template-columns: 1fr;
    }
  }
</style>
`},"run-history":{ko:`<script lang="ts">
  import { Badge, Button, Card, CodeBlock, Icon, Item, Trace } from 'soya-ui';

  let run = $state(184);
  let retried = $derived(run > 184);
  let statusLabels = $derived({
    success: '완료',
    queued: '대기 중',
    error: '오류',
  });
  let steps = $derived([
    {
      key: 'load',
      title: '대상 목록 읽기',
      status: 'success' as const,
      description: '검증 대상 42건을 읽었습니다.',
      details: { total: 42, elapsedMs: 118 },
    },
    {
      key: 'verify',
      title: '첨부 파일 검증',
      status: retried ? ('success' as const) : ('error' as const),
      description: retried
        ? '모든 첨부 파일을 확인했습니다.'
        : '첨부 파일 1건의 응답 시간이 초과됐습니다.',
      details: { checked: retried ? 42 : 41, timedOut: retried ? 0 : 1 },
    },
    {
      key: 'save',
      title: '검증 보고서 저장',
      status: retried ? ('success' as const) : ('queued' as const),
      description: retried
        ? '보고서를 저장했습니다.'
        : '첨부 파일 검증이 끝나면 보고서를 저장합니다.',
      details: { saved: retried },
    },
  ]);
<\/script>

<Card class="run-history">
  <header>
    <h3>{'보고서 실행 이력'}</h3>
    <div aria-live="polite">
      <Badge tone={retried ? 'success' : 'danger'}>
        {retried ? '완료' : '실패'}
      </Badge>
    </div>
  </header>
  <Item title={\`실행 #\${run}\`} description={'일별 첨부 파일 검증'} variant="outline">
    {#snippet media()}<Icon name="file" />{/snippet}
    {#snippet action()}
      <Button size="sm" variant="secondary" onclick={() => (run += 1)}>
        {'다시 실행'}
      </Button>
    {/snippet}
  </Item>
  <ol>
    {#each steps as step (step.key)}
      <li>
        <Trace title={step.title} status={step.status} statusLabel={statusLabels[step.status]}>
          {#snippet description()}{step.description}{/snippet}
          <CodeBlock
            code={JSON.stringify(step.details, null, 2)}
            language="json"
            label={'단계 결과'}
            copy={false}
          />
        </Trace>
      </li>
    {/each}
  </ol>
</Card>

<style>
  :global(.run-history) {
    inline-size: min(100%, 42rem);
    min-inline-size: 0;
  }
  header {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--soya-space-2);
    margin-block-end: var(--soya-space-3);
  }
  h3 {
    margin: 0;
  }
  ol {
    display: grid;
    gap: var(--soya-space-2);
    margin: var(--soya-space-4) 0 0;
    padding: 0;
    list-style: none;
  }
  li {
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Badge, Button, Card, CodeBlock, Icon, Item, Trace } from 'soya-ui';

  let run = $state(184);
  let retried = $derived(run > 184);
  let statusLabels = $derived({
    success: 'Completed',
    queued: 'Queued',
    error: 'Error',
  });
  let steps = $derived([
    {
      key: 'load',
      title: 'Load records',
      status: 'success' as const,
      description: 'Loaded 42 records for validation.',
      details: { total: 42, elapsedMs: 118 },
    },
    {
      key: 'verify',
      title: 'Validate attachments',
      status: retried ? ('success' as const) : ('error' as const),
      description: retried
        ? 'All attachments were validated.'
        : 'One attachment request timed out.',
      details: { checked: retried ? 42 : 41, timedOut: retried ? 0 : 1 },
    },
    {
      key: 'save',
      title: 'Save validation report',
      status: retried ? ('success' as const) : ('queued' as const),
      description: retried
        ? 'The report was saved.'
        : 'The report is saved after attachment validation.',
      details: { saved: retried },
    },
  ]);
<\/script>

<Card class="run-history">
  <header>
    <h3>{'Report run history'}</h3>
    <div aria-live="polite">
      <Badge tone={retried ? 'success' : 'danger'}>
        {retried ? 'Completed' : 'Failed'}
      </Badge>
    </div>
  </header>
  <Item title={\`Run #\${run}\`} description={'Daily attachment validation'} variant="outline">
    {#snippet media()}<Icon name="file" />{/snippet}
    {#snippet action()}
      <Button size="sm" variant="secondary" onclick={() => (run += 1)}>
        {'Run again'}
      </Button>
    {/snippet}
  </Item>
  <ol>
    {#each steps as step (step.key)}
      <li>
        <Trace title={step.title} status={step.status} statusLabel={statusLabels[step.status]}>
          {#snippet description()}{step.description}{/snippet}
          <CodeBlock
            code={JSON.stringify(step.details, null, 2)}
            language="json"
            label={'Step result'}
            copy={false}
          />
        </Trace>
      </li>
    {/each}
  </ol>
</Card>

<style>
  :global(.run-history) {
    inline-size: min(100%, 42rem);
    min-inline-size: 0;
  }
  header {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--soya-space-2);
    margin-block-end: var(--soya-space-3);
  }
  h3 {
    margin: 0;
  }
  ol {
    display: grid;
    gap: var(--soya-space-2);
    margin: var(--soya-space-4) 0 0;
    padding: 0;
    list-style: none;
  }
  li {
    min-inline-size: 0;
  }
</style>
`},"split-pane":{ko:`<script lang="ts">
  import { Badge, Button, Card, DescriptionList, Resizable } from 'soya-ui';

  let records = $derived([
    {
      id: 'SR-1048',
      title: '검색 색인 검증',
      owner: 'Alex',
      status: 'ready',
      tone: 'success' as const,
      summary: 'Wiki, 게시물, 댓글 색인의 최신 상태를 검증합니다.',
    },
    {
      id: 'SR-1047',
      title: '권한 스냅샷 비교',
      owner: 'Jamie',
      status: 'running',
      tone: 'info' as const,
      summary: '기관별 접근 권한 차이를 비교하고 누락을 찾습니다.',
    },
    {
      id: 'SR-1046',
      title: '첨부 파일 경로 점검',
      owner: 'Taylor',
      status: 'queued',
      tone: 'neutral' as const,
      summary: '문서와 첨부 파일의 연결 경로를 점검합니다.',
    },
  ]);
  let selectedId = $state('SR-1048');
  let splitSize = $state(40);
  let selected = $derived(records.find((record) => record.id === selectedId) ?? records[0]);
<\/script>

{#snippet primary()}
  <section class="master-pane">
    <header>
      <h2>{'검토 작업'}</h2>
      <p>{'열린 작업 3개'}</p>
    </header>
    <nav aria-label={'검토 작업 목록'}>
      {#each records as record (record.id)}
        <Button
          class="task-button"
          variant={selectedId === record.id ? 'secondary' : 'ghost'}
          aria-current={selectedId === record.id ? 'true' : undefined}
          onclick={() => (selectedId = record.id)}
        >
          <span><strong>{record.title}</strong><small>{record.id} · {record.owner}</small></span>
          <Badge tone={record.tone}>{record.status}</Badge>
        </Button>
      {/each}
    </nav>
  </section>
{/snippet}

{#snippet selectedStatus()}<Badge tone={selected.tone}>{selected.status}</Badge>{/snippet}

{#snippet secondary()}
  <article class="detail-pane" aria-live="polite">
    <header>
      <div>
        <small>{selected.id}</small>
        <h2>{selected.title}</h2>
      </div>
      <Badge tone={selected.tone}>{selected.status}</Badge>
    </header>
    <p>{selected.summary}</p>
    <DescriptionList
      label={\`\${selected.title} 상세\`}
      columns={1}
      items={[
        { term: '담당자', value: selected.owner },
        { term: '마지막 업데이트', value: '오늘 10:42' },
        { term: '상태', value: selectedStatus },
        { term: '검토 범위', value: 'Wiki · Posts · Files' },
      ]}
    />
  </article>
{/snippet}

<Card padding="none" class="split-block" role="region" aria-label={'작업 목록과 상세'}>
  <Resizable
    class="split-layout"
    bind:size={splitSize}
    {primary}
    {secondary}
    primaryLabel={'검토 작업 목록'}
    secondaryLabel={'선택한 작업 상세'}
    min={30}
    max={55}
    step={5}
  />
</Card>

<style>
  :global(.split-block) {
    inline-size: min(100%, 64rem);
    overflow: hidden;
  }
  .master-pane,
  .detail-pane {
    min-inline-size: 0;
  }
  .master-pane > header,
  .detail-pane {
    padding: var(--soya-space-6);
  }
  h2,
  p {
    margin: 0;
  }
  h2 {
    font-size: 1.125rem;
  }
  header p,
  header small,
  nav small,
  .detail-pane > p {
    color: var(--soya-text-secondary);
  }
  nav {
    display: grid;
    gap: var(--soya-space-1);
    padding: 0 var(--soya-space-3) var(--soya-space-3);
  }
  :global(.split-block .task-button) {
    block-size: auto;
    justify-content: space-between;
    gap: var(--soya-space-3);
    min-inline-size: 0;
    padding: var(--soya-space-3);
    text-align: start;
    white-space: normal;
  }
  :global(.split-block .task-button > .soya-button__content) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    inline-size: 100%;
    gap: var(--soya-space-3);
  }
  :global(.split-block .task-button > .soya-button__content > span:first-child) {
    display: grid;
    min-inline-size: 0;
    gap: var(--soya-space-1);
  }
  :global(.split-block .task-button strong),
  :global(.split-block .task-button small) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .detail-pane {
    display: grid;
    align-content: start;
    gap: var(--soya-space-6);
  }
  .detail-pane header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--soya-space-4);
  }
  .detail-pane header > div {
    min-inline-size: 0;
  }
  .detail-pane h2 {
    margin-block-start: var(--soya-space-1);
    overflow-wrap: anywhere;
  }
  .detail-pane > p {
    line-height: 1.6;
  }
  @media (max-width: 40rem) {
    .master-pane > header,
    .detail-pane {
      padding: var(--soya-space-4);
    }
  }
</style>
`,en:`<script lang="ts">
  import { Badge, Button, Card, DescriptionList, Resizable } from 'soya-ui';

  let records = $derived([
    {
      id: 'SR-1048',
      title: 'Search index validation',
      owner: 'Alex',
      status: 'ready',
      tone: 'success' as const,
      summary: 'Validate current Wiki, post, and comment indexes.',
    },
    {
      id: 'SR-1047',
      title: 'Permission snapshot comparison',
      owner: 'Jamie',
      status: 'running',
      tone: 'info' as const,
      summary: 'Compare organization access and find missing permissions.',
    },
    {
      id: 'SR-1046',
      title: 'Attachment path audit',
      owner: 'Taylor',
      status: 'queued',
      tone: 'neutral' as const,
      summary: 'Audit links between documents and attachments.',
    },
  ]);
  let selectedId = $state('SR-1048');
  let splitSize = $state(40);
  let selected = $derived(records.find((record) => record.id === selectedId) ?? records[0]);
<\/script>

{#snippet primary()}
  <section class="master-pane">
    <header>
      <h2>{'Review tasks'}</h2>
      <p>{'3 open tasks'}</p>
    </header>
    <nav aria-label={'Review task list'}>
      {#each records as record (record.id)}
        <Button
          class="task-button"
          variant={selectedId === record.id ? 'secondary' : 'ghost'}
          aria-current={selectedId === record.id ? 'true' : undefined}
          onclick={() => (selectedId = record.id)}
        >
          <span><strong>{record.title}</strong><small>{record.id} · {record.owner}</small></span>
          <Badge tone={record.tone}>{record.status}</Badge>
        </Button>
      {/each}
    </nav>
  </section>
{/snippet}

{#snippet selectedStatus()}<Badge tone={selected.tone}>{selected.status}</Badge>{/snippet}

{#snippet secondary()}
  <article class="detail-pane" aria-live="polite">
    <header>
      <div>
        <small>{selected.id}</small>
        <h2>{selected.title}</h2>
      </div>
      <Badge tone={selected.tone}>{selected.status}</Badge>
    </header>
    <p>{selected.summary}</p>
    <DescriptionList
      label={\`\${selected.title} details\`}
      columns={1}
      items={[
        { term: 'Owner', value: selected.owner },
        { term: 'Last updated', value: 'Today, 10:42' },
        { term: 'Status', value: selectedStatus },
        { term: 'Review scope', value: 'Wiki · Posts · Files' },
      ]}
    />
  </article>
{/snippet}

<Card padding="none" class="split-block" role="region" aria-label={'Task list and details'}>
  <Resizable
    class="split-layout"
    bind:size={splitSize}
    {primary}
    {secondary}
    primaryLabel={'Review task list'}
    secondaryLabel={'Selected task details'}
    min={30}
    max={55}
    step={5}
  />
</Card>

<style>
  :global(.split-block) {
    inline-size: min(100%, 64rem);
    overflow: hidden;
  }
  .master-pane,
  .detail-pane {
    min-inline-size: 0;
  }
  .master-pane > header,
  .detail-pane {
    padding: var(--soya-space-6);
  }
  h2,
  p {
    margin: 0;
  }
  h2 {
    font-size: 1.125rem;
  }
  header p,
  header small,
  nav small,
  .detail-pane > p {
    color: var(--soya-text-secondary);
  }
  nav {
    display: grid;
    gap: var(--soya-space-1);
    padding: 0 var(--soya-space-3) var(--soya-space-3);
  }
  :global(.split-block .task-button) {
    block-size: auto;
    justify-content: space-between;
    gap: var(--soya-space-3);
    min-inline-size: 0;
    padding: var(--soya-space-3);
    text-align: start;
    white-space: normal;
  }
  :global(.split-block .task-button > .soya-button__content) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    inline-size: 100%;
    gap: var(--soya-space-3);
  }
  :global(.split-block .task-button > .soya-button__content > span:first-child) {
    display: grid;
    min-inline-size: 0;
    gap: var(--soya-space-1);
  }
  :global(.split-block .task-button strong),
  :global(.split-block .task-button small) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .detail-pane {
    display: grid;
    align-content: start;
    gap: var(--soya-space-6);
  }
  .detail-pane header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--soya-space-4);
  }
  .detail-pane header > div {
    min-inline-size: 0;
  }
  .detail-pane h2 {
    margin-block-start: var(--soya-space-1);
    overflow-wrap: anywhere;
  }
  .detail-pane > p {
    line-height: 1.6;
  }
  @media (max-width: 40rem) {
    .master-pane > header,
    .detail-pane {
      padding: var(--soya-space-4);
    }
  }
</style>
`},"stat-card":{ko:`<script lang="ts">
  import { Badge, BarChart, Button, ButtonGroup, Card, Masonry } from 'soya-ui';

  type Period = 'week' | 'month';

  let period = $state<Period>('week');
  let metrics = $derived(
    period === 'week'
      ? [
          {
            label: '완료한 작업',
            value: '128',
            change: '+18%',
            tone: 'success' as const,
            bars: [36, 48, 44, 62, 58, 76, 88],
          },
          {
            label: '평균 처리 시간',
            value: '4.2시간',
            change: '-12%',
            tone: 'success' as const,
            bars: [82, 72, 68, 65, 58, 48, 42],
          },
          {
            label: '검토 대기',
            value: '16',
            change: '+3',
            tone: 'warning' as const,
            bars: [28, 34, 32, 46, 52, 48, 60],
          },
        ]
      : [
          {
            label: '완료한 작업',
            value: '486',
            change: '+24%',
            tone: 'success' as const,
            bars: [42, 52, 48, 68, 72, 82, 94],
          },
          {
            label: '평균 처리 시간',
            value: '4.8시간',
            change: '-8%',
            tone: 'success' as const,
            bars: [88, 78, 74, 68, 62, 55, 48],
          },
          {
            label: '검토 대기',
            value: '21',
            change: '+5',
            tone: 'warning' as const,
            bars: [32, 38, 46, 42, 58, 64, 72],
          },
        ],
  );
  const uid = $props.id();
<\/script>

<section class="su-grid su-gap-6 su-w-full" aria-labelledby={\`stats-title-\${uid}\`}>
  <header class="su-flex su-flex-wrap su-items-center su-justify-between su-gap-4">
    <div class="su-grid su-gap-1">
      <h2 id={\`stats-title-\${uid}\`} class="su-text-title-lg" style:margin="0">
        {'업무 현황'}
      </h2>
      <p class="su-fg-secondary" style:margin="0">
        {'팀의 핵심 지표를 한눈에 확인하세요.'}
      </p>
    </div>
    <ButtonGroup label={'조회 기간'} attached={false}>
      <Button
        size="sm"
        variant={period === 'week' ? 'primary' : 'secondary'}
        aria-pressed={period === 'week'}
        onclick={() => (period = 'week')}>{'이번 주'}</Button
      >
      <Button
        size="sm"
        variant={period === 'month' ? 'primary' : 'secondary'}
        aria-pressed={period === 'month'}
        onclick={() => (period = 'month')}>{'이번 달'}</Button
      >
    </ButtonGroup>
  </header>

  <Masonry columns={3} minColumnWidth="16rem">
    {#each metrics as metric (metric.label)}
      <Card padding="comfortable">
        <div class="su-grid su-gap-4">
          <div class="su-flex su-flex-wrap su-items-center su-justify-between su-gap-2">
            <span class="su-text-label">{metric.label}</span>
            <Badge tone={metric.tone}>{metric.change}</Badge>
          </div>
          <strong class="su-text-display su-tabular-nums">{metric.value}</strong>
          <BarChart
            data={metric.bars.map((value, index) => ({ label: String(index + 1), value }))}
            label={\`\${metric.label} — \${'최근 7일'}\`}
            height={64}
            max={100}
            tone="primary"
            showLabels={false}
            showValues={false}
          />
          <small class="su-fg-secondary">{'이전 기간 대비'}</small>
        </div>
      </Card>
    {/each}
  </Masonry>
</section>
`,en:`<script lang="ts">
  import { Badge, BarChart, Button, ButtonGroup, Card, Masonry } from 'soya-ui';

  type Period = 'week' | 'month';

  let period = $state<Period>('week');
  let metrics = $derived(
    period === 'week'
      ? [
          {
            label: 'Completed tasks',
            value: '128',
            change: '+18%',
            tone: 'success' as const,
            bars: [36, 48, 44, 62, 58, 76, 88],
          },
          {
            label: 'Average resolution',
            value: '4.2 hrs',
            change: '-12%',
            tone: 'success' as const,
            bars: [82, 72, 68, 65, 58, 48, 42],
          },
          {
            label: 'Waiting for review',
            value: '16',
            change: '+3',
            tone: 'warning' as const,
            bars: [28, 34, 32, 46, 52, 48, 60],
          },
        ]
      : [
          {
            label: 'Completed tasks',
            value: '486',
            change: '+24%',
            tone: 'success' as const,
            bars: [42, 52, 48, 68, 72, 82, 94],
          },
          {
            label: 'Average resolution',
            value: '4.8 hrs',
            change: '-8%',
            tone: 'success' as const,
            bars: [88, 78, 74, 68, 62, 55, 48],
          },
          {
            label: 'Waiting for review',
            value: '21',
            change: '+5',
            tone: 'warning' as const,
            bars: [32, 38, 46, 42, 58, 64, 72],
          },
        ],
  );
  const uid = $props.id();
<\/script>

<section class="su-grid su-gap-6 su-w-full" aria-labelledby={\`stats-title-\${uid}\`}>
  <header class="su-flex su-flex-wrap su-items-center su-justify-between su-gap-4">
    <div class="su-grid su-gap-1">
      <h2 id={\`stats-title-\${uid}\`} class="su-text-title-lg" style:margin="0">
        {'Work overview'}
      </h2>
      <p class="su-fg-secondary" style:margin="0">
        {'Track the team’s key metrics at a glance.'}
      </p>
    </div>
    <ButtonGroup label={'Reporting period'} attached={false}>
      <Button
        size="sm"
        variant={period === 'week' ? 'primary' : 'secondary'}
        aria-pressed={period === 'week'}
        onclick={() => (period = 'week')}>{'This week'}</Button
      >
      <Button
        size="sm"
        variant={period === 'month' ? 'primary' : 'secondary'}
        aria-pressed={period === 'month'}
        onclick={() => (period = 'month')}>{'This month'}</Button
      >
    </ButtonGroup>
  </header>

  <Masonry columns={3} minColumnWidth="16rem">
    {#each metrics as metric (metric.label)}
      <Card padding="comfortable">
        <div class="su-grid su-gap-4">
          <div class="su-flex su-flex-wrap su-items-center su-justify-between su-gap-2">
            <span class="su-text-label">{metric.label}</span>
            <Badge tone={metric.tone}>{metric.change}</Badge>
          </div>
          <strong class="su-text-display su-tabular-nums">{metric.value}</strong>
          <BarChart
            data={metric.bars.map((value, index) => ({ label: String(index + 1), value }))}
            label={\`\${metric.label} — \${'Last 7 days'}\`}
            height={64}
            max={100}
            tone="primary"
            showLabels={false}
            showValues={false}
          />
          <small class="su-fg-secondary">{'Compared with prior period'}</small>
        </div>
      </Card>
    {/each}
  </Masonry>
</section>
`},"team-conversation":{ko:`<script lang="ts">
  import { Avatar, Button, Card, Input, Message, MessageScroller } from 'soya-ui';

  let sample = $derived([
    {
      id: 'sample-1',
      author: 'Alex',
      text: '지난 요청 목록을 정리했어요.',
    },
    {
      id: 'sample-2',
      author: 'Jamie',
      text: '좋아요. 오늘 처리할 항목을 골라 볼게요.',
    },
    {
      id: 'sample-3',
      author: 'Alex',
      text: '검토할 보고서 세 건을 먼저 올렸어요.',
    },
    {
      id: 'sample-4',
      author: 'Jamie',
      text: '두 건은 확인했고 마지막 한 건만 남았어요.',
    },
    {
      id: 'sample-5',
      author: 'Alex',
      text: '마지막 보고서에 요청 건수를 추가했어요.',
    },
  ]);
  let draft = $state('');
  let sent = $state<{ id: string; text: string }[]>([]);

  function send(event: SubmitEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    sent = [...sent, { id: \`sent-\${sent.length + 1}\`, text }];
    draft = '';
  }
<\/script>

<Card class="team-conversation">
  <header>
    <h3>{'보고서 검토 대화'}</h3>
    <p>Alex · Jamie</p>
  </header>
  <MessageScroller label={'검토 메시지'} latestLabel={'최신 메시지로 이동'} maxBlockSize="18rem">
    {#each sample as message (message.id)}
      <div class="message-row" data-message-id={message.id}>
        <Message>
          {#snippet avatar()}<Avatar alt={message.author} size="sm" />{/snippet}
          {#snippet header()}{message.author}{/snippet}
          {message.text}
        </Message>
      </div>
    {/each}
    {#each sent as message (message.id)}
      <div class="message-row" data-message-id={message.id}>
        <Message align="end">
          {#snippet header()}{'나'}{/snippet}
          {message.text}
        </Message>
      </div>
    {/each}
  </MessageScroller>
  <form onsubmit={send}>
    <Input bind:value={draft} aria-label={'메시지'} placeholder={'메시지 입력'} />
    <Button type="submit" disabled={!draft.trim()}>{'보내기'}</Button>
  </form>
</Card>

<style>
  :global(.team-conversation) {
    inline-size: min(100%, 41rem);
    min-inline-size: 0;
  }
  h3,
  p {
    margin: 0;
  }
  header p {
    margin-block: var(--soya-space-1) var(--soya-space-3);
    color: var(--soya-text-secondary);
  }
  .message-row {
    padding: var(--soya-space-2) var(--soya-space-3);
  }
  form {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--soya-space-2);
    margin-block-start: var(--soya-space-3);
  }
</style>
`,en:`<script lang="ts">
  import { Avatar, Button, Card, Input, Message, MessageScroller } from 'soya-ui';

  let sample = $derived([
    {
      id: 'sample-1',
      author: 'Alex',
      text: 'I organized the previous requests.',
    },
    {
      id: 'sample-2',
      author: 'Jamie',
      text: 'Great. I’ll pick the requests for today.',
    },
    {
      id: 'sample-3',
      author: 'Alex',
      text: 'I posted three reports for review.',
    },
    {
      id: 'sample-4',
      author: 'Jamie',
      text: 'Two are checked. One is left to review.',
    },
    {
      id: 'sample-5',
      author: 'Alex',
      text: 'I added the request totals to the last report.',
    },
  ]);
  let draft = $state('');
  let sent = $state<{ id: string; text: string }[]>([]);

  function send(event: SubmitEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    sent = [...sent, { id: \`sent-\${sent.length + 1}\`, text }];
    draft = '';
  }
<\/script>

<Card class="team-conversation">
  <header>
    <h3>{'Report review conversation'}</h3>
    <p>Alex · Jamie</p>
  </header>
  <MessageScroller label={'Review messages'} latestLabel={'Jump to latest'} maxBlockSize="18rem">
    {#each sample as message (message.id)}
      <div class="message-row" data-message-id={message.id}>
        <Message>
          {#snippet avatar()}<Avatar alt={message.author} size="sm" />{/snippet}
          {#snippet header()}{message.author}{/snippet}
          {message.text}
        </Message>
      </div>
    {/each}
    {#each sent as message (message.id)}
      <div class="message-row" data-message-id={message.id}>
        <Message align="end">
          {#snippet header()}{'You'}{/snippet}
          {message.text}
        </Message>
      </div>
    {/each}
  </MessageScroller>
  <form onsubmit={send}>
    <Input bind:value={draft} aria-label={'Message'} placeholder={'Write a message'} />
    <Button type="submit" disabled={!draft.trim()}>{'Send'}</Button>
  </form>
</Card>

<style>
  :global(.team-conversation) {
    inline-size: min(100%, 41rem);
    min-inline-size: 0;
  }
  h3,
  p {
    margin: 0;
  }
  header p {
    margin-block: var(--soya-space-1) var(--soya-space-3);
    color: var(--soya-text-secondary);
  }
  .message-row {
    padding: var(--soya-space-2) var(--soya-space-3);
  }
  form {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--soya-space-2);
    margin-block-start: var(--soya-space-3);
  }
</style>
`}},tt={"app-shell":{component:ve,source:$[`app-shell`],filename:`AppShellBlock.svelte`},"filter-panel":{component:we,source:$[`filter-panel`],filename:`FilterPanelBlock.svelte`},"page-header":{component:De,source:$[`page-header`],filename:`PageHeaderBlock.svelte`},"result-panel":{component:ze,source:$[`result-panel`],filename:`ResultPanelBlock.svelte`},"split-pane":{component:Ke,source:$[`split-pane`],filename:`SplitPaneBlock.svelte`},"stat-card":{component:Xe,source:$[`stat-card`],filename:`StatCardBlock.svelte`},"period-report":{component:ke,source:$[`period-report`],filename:`PeriodReportBlock.svelte`},"request-intake":{component:Me,source:$[`request-intake`],filename:`RequestIntakeBlock.svelte`},"run-history":{component:He,source:$[`run-history`],filename:`RunHistoryBlock.svelte`},"team-conversation":{component:et,source:$[`team-conversation`],filename:`TeamConversationBlock.svelte`}},nt=s(`<header class="block-heading svelte-u3uco8"><div><h2 class="svelte-u3uco8"><a class="svelte-u3uco8"> </a></h2> <p class="svelte-u3uco8"> </p></div> <a class="block-link svelte-u3uco8"> <!></a></header>`),rt=s(`<div class="preview-tools svelte-u3uco8"><div role="group" class="svelte-u3uco8"></div> <!></div> <div class="preview-stage svelte-u3uco8"><div class="preview-canvas svelte-u3uco8"><!></div></div>`,1),it=s(`<div class="block-code svelte-u3uco8"><!></div>`),at=s(`<article class="block-showcase svelte-u3uco8"><!> <div class="block-frame svelte-u3uco8"><div class="block-tools svelte-u3uco8"><span class="filename svelte-u3uco8"> </span> <!></div>  <!></div></article>`);function ot(s,u){T(u,!0);let y=d(u,`showHeading`,3,!0),E=j(),k=g(()=>se.find(e=>e.slug===u.slug)),M=g(()=>tt[u.slug]),N=g(()=>S(M).component),P=g(()=>S(M).source[E.locale]),F=x(`preview`),I=x(`100%`),L=x(0),R=[{width:`100%`,ko:`전체`,en:`Full`},{width:`768px`,ko:`태블릿`,en:`Tablet`},{width:`390px`,ko:`모바일`,en:`Mobile`}];var z=at(),B=b(z),V=e=>{var t=nt(),n=b(t),r=b(n),i=b(r),o=b(i,!0);v(i),v(r);var s=p(r,2),l=b(s,!0);v(s),v(n);var d=p(n,2),f=b(d),m=p(f);A(m,{name:`arrow-right`}),v(d),v(t),w((e,t,n)=>{h(i,`href`,e),c(o,S(k).title[E.locale]),c(l,S(k).description[E.locale]),h(d,`href`,t),c(f,`${n??``} `)},[()=>D(`/blocks/[slug]`,{slug:u.slug}),()=>D(`/blocks/[slug]`,{slug:u.slug}),()=>E.t(`블록 보기`,`View block`)]),a(e,t)};_(B,e=>{y()&&e(V)});var H=p(B,2);{let r=r=>{var s=rt(),d=C(s),_=b(d);l(_,21,()=>R,e=>e.width,(e,r)=>{{let i=g(()=>S(I)===S(r).width?`secondary`:`ghost`),o=g(()=>S(I)===S(r).width);O(e,{size:`sm`,get variant(){return S(i)},get"aria-pressed"(){return S(o)},onclick:()=>m(I,S(r).width,!0),children:(e,i)=>{t();var o=n();w(e=>c(o,e),[()=>E.t(S(r).ko,S(r).en)]),a(e,o)},$$slots:{default:!0}})}}),v(_);var y=p(_,2);O(y,{size:`sm`,variant:`ghost`,onclick:()=>m(L,S(L)+1),children:(e,r)=>{t();var i=n();w(e=>c(i,e),[()=>E.t(`초기화`,`Reset`)]),a(e,i)},$$slots:{default:!0}}),v(d);var x=p(d,2),T=b(x);let D;var k=b(T);e(k,()=>`${u.slug}-${S(L)}`,e=>{var t=o(),n=C(t);i(n,()=>S(N),(e,t)=>{t(e,{get locale(){return E.locale}})}),a(e,t)}),v(T),v(x),w(e=>{h(_,`aria-label`,e),D=f(T,``,D,{"--preview-width":S(I)})},[()=>E.t(`미리보기 너비`,`Preview width`)]),a(r,s)},s=e=>{var t=it(),n=b(t);ae(n,{get code(){return S(P)},language:`svelte`,get label(){return S(M).filename},copy:!1}),v(t),a(e,t)};var U=b(H),W=b(U),G=b(W,!0);v(W);var K=p(W,2);{let e=g(()=>E.t(`코드 복사`,`Copy code`)),t=g(()=>E.t(`복사됨`,`Copied`)),n=g(()=>E.t(`복사 실패`,`Copy failed`));re(K,{size:`sm`,get value(){return S(P)},get label(){return S(e)},get copiedLabel(){return S(t)},get errorLabel(){return S(n)}})}v(U);var q=p(U,2);{let e=g(()=>E.t(`블록 보기 방식`,`Block view`)),t=g(()=>[{value:`preview`,label:E.t(`미리보기`,`Preview`),content:r},{value:`code`,label:E.t(`코드`,`Code`),content:s}]);Q(q,{get label(){return S(e)},get items(){return S(t)},get value(){return S(F)},set value(e){m(F,e,!0)}})}v(H),w(()=>c(G,S(M).filename))}v(z),w(()=>h(z,`aria-label`,S(k).title[E.locale])),a(s,z),r()}export{ot as t};