const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["/soya-ui-docs/_app/immutable/chunks/CfZntF_6.js","/soya-ui-docs/_app/immutable/chunks/CTqRXdr_.js"])))=>i.map(i=>d[i]);
import{A as e,At as t,B as n,Ct as r,D as i,E as a,F as o,H as s,I as c,L as l,Mt as u,N as d,O as f,Ot as p,Pt as m,Q as h,R as g,S as _,T as v,U as y,V as b,W as x,X as S,Y as C,a as w,at as T,b as ee,ct as E,dt as D,f as O,g as k,h as te,ht as A,it as j,j as M,jt as N,lt as P,m as F,n as ne,nt as re,o as I,ot as L,p as ie,pt as R,q as z,r as ae,rt as oe,s as se,st as B,tt as V,u as ce,v as le,w as ue,wt as H,x as de,y as fe,yt as pe,z as U}from"../chunks/CTqRXdr_.js";import{l as me}from"../chunks/BoEf4Avg.js";import{t as he}from"../chunks/HclGiUj8.js";import"../chunks/xihTtKlq.js";import{t as W}from"../chunks/j8ZEo2IL.js";import{t as ge}from"../chunks/zYzAorIn.js";import{a as _e,i as ve,n as ye}from"../chunks/CHnjBaeI.js";import{t as be}from"../chunks/u7CY4XgT.js";import{n as xe,r as Se,t as Ce}from"../chunks/C7tEwG6V.js";import{n as we,r as Te,t as Ee}from"../chunks/DM0Twh2Y.js";import{t as De}from"../chunks/DuOyDjO1.js";import{n as G,t as Oe}from"../chunks/BvJtTOvc.js";import{t as ke}from"../chunks/C7ezcy1d.js";import{t as Ae}from"../chunks/qi-l1Ec-.js";import{_ as je,a as Me,c as Ne,d as Pe,f as Fe,g as Ie,h as K,i as Le,l as Re,m as ze,n as Be,o as Ve,p as He,r as Ue,s as We,t as Ge,u as Ke}from"../chunks/JjRXFv46.js";import{t as qe}from"../chunks/Dgs_nDF_.js";import{t as Je}from"../chunks/sgMwsiGm.js";import{t as Ye}from"../chunks/CUoOBF39.js";import{a as Xe,c as Ze,d as Qe,f as $e,g as et,h as tt,i as nt,l as rt,m as it,n as at,o as ot,p as st,r as ct,s as lt,t as ut,u as dt}from"../chunks/C5CsvXpr.js";import{A as ft,B as q,D as pt,K as J,L as mt,M as ht,N as gt,O as _t,P as vt,R as yt,S as bt,Y as xt,a as St,b as Ct,g as wt,h as Tt,m as Et,n as Y,p as Dt,q as Ot,r as kt,s as At,t as X,z as jt}from"../chunks/BBRxmqr4.js";import{r as Mt}from"../chunks/BMtCK2dA.js";import{r as Nt,t as Pt}from"../chunks/BH8_zXPE.js";import{A as Ft,B as It,D as Lt,F as Rt,L as zt,M as Bt,N as Vt,P as Ht,R as Ut,_ as Wt,a as Gt,c as Kt,d as qt,f as Jt,g as Yt,h as Xt,i as Zt,j as Qt,k as $t,l as en,m as tn,n as nn,o as rn,p as an,r as on,s as sn,t as cn,u as ln,v as un,x as dn,y as fn,z as pn}from"../chunks/BVHJoCQG.js";import{a as mn,c as hn,d as gn,f as _n,i as vn,l as yn,n as Z,o as bn,r as xn,s as Sn,t as Cn,u as wn}from"../chunks/Jzv5J5sI.js";import{n as Tn,t as En}from"../chunks/ComOb3J4.js";import{n as Dn,r as On,t as kn}from"../chunks/Desbtc8m.js";import{t as An}from"../chunks/Cc33pXLe.js";import{c as jn,l as Mn,n as Nn,s as Pn}from"../chunks/D41EpgkP.js";import{t as Fn}from"../chunks/8BeA5cuX.js";import{n as Q}from"../chunks/D5vz85xZ.js";import{n as In}from"../chunks/CflJCYej.js";import{t as Ln}from"../chunks/OcwN-xgc.js";import{t as Rn}from"../chunks/BrwzbEBQ.js";import{t as zn}from"../chunks/8hoqMF8e.js";import{n as Bn,t as Vn}from"../chunks/7EalXGRo.js";import{t as Hn}from"../chunks/DvaNpYyA.js";import{t as Un}from"../chunks/CioT91aL.js";var Wn={maxVisible:3,defaultDuration:5e3,tone:`info`,overflow:`queue`,showProgress:!0,autoDismiss:!0,dismissible:!0};function Gn(e={}){let t=Kn(e.maxVisible),n=qn(e.defaultDuration),r=e.overflow===`dismiss-oldest`?e.overflow:Wn.overflow,i=e.showProgress??Wn.showProgress,a=e.autoDismiss??Wn.autoDismiss,o=e.dismissible??Wn.dismissible,s=R(P([])),c=[],l=0,u=!1;function d(e){if(!(u||!e.autoDismiss||e.duration===0||e.pauseDepth>0)){if(e.remaining<=0){m(e.id);return}e.startedAt=Date.now(),e.timer=setTimeout(()=>m(e.id),e.remaining)}}function f(){for(;z(s).length<t&&c.length;){let e=c.shift();z(s).push(e),d(e)}}function p(e){if(u)return``;let f=qn(e.duration,n),p={...e,id:`soya-toast-${Date.now()}-${++l}`,tone:e.tone??Wn.tone,duration:f,showProgress:e.showProgress??i,autoDismiss:e.autoDismiss??a,dismissible:e.dismissible??o,paused:!1,remaining:f,startedAt:Date.now(),pauseDepth:0};if(z(s).length<t)z(s).push(p),d(p);else if(r===`dismiss-oldest`){let e=z(s).shift();e?.timer&&clearTimeout(e.timer),z(s).push(p),d(p)}else c.push(p);return p.id}function m(e){if(u)return;let t=z(s).findIndex(t=>t.id===e);if(t>=0){let[e]=z(s).splice(t,1);e.timer&&clearTimeout(e.timer),f();return}let n=c.findIndex(t=>t.id===e);n>=0&&c.splice(n,1)}function h(e){if(u)return;let t=z(s).find(t=>t.id===e);t&&t.autoDismiss&&t.duration!==0&&(t.pauseDepth+=1,t.paused=!0,t.pauseDepth===1&&t.timer&&(clearTimeout(t.timer),t.timer=void 0,t.remaining=Math.max(0,t.remaining-(Date.now()-t.startedAt))))}function g(e){if(u)return;let t=z(s).find(t=>t.id===e);t&&t.pauseDepth!==0&&(--t.pauseDepth,t.pauseDepth===0&&(t.paused=!1,d(t)))}function _(){if(!u){for(let e of z(s))e.timer&&clearTimeout(e.timer);D(s,[],!0),c.length=0}}function v(){u||=(_(),!0)}return{get items(){return z(s)},push:p,dismiss:m,pause:h,resume:g,clear:_,destroy:v}}function Kn(e){return Number.isFinite(e)&&Number(e)>0?Math.max(1,Math.floor(Number(e))):Wn.maxVisible}function qn(e,t=Wn.defaultDuration){return Number.isFinite(e)&&Number(e)>=0?Number(e):t}var[Jn,Yn]=pe(),Xn=Jn,Zn={maxVisible:3,defaultDuration:5e3,overflow:`queue`,showProgress:!0,autoDismiss:!0,dismissible:!0};function Qn(e,t){H(t,!0);let n=w(t,`maxVisible`,19,()=>Zn.maxVisible),a=w(t,`defaultDuration`,19,()=>Zn.defaultDuration),s=w(t,`overflow`,19,()=>Zn.overflow),l=w(t,`showProgress`,19,()=>Zn.showProgress),d=w(t,`autoDismiss`,19,()=>Zn.autoDismiss),f=w(t,`dismissible`,19,()=>Zn.dismissible);function p(){return t.state??Gn({maxVisible:n(),defaultDuration:a(),overflow:s(),showProgress:l(),autoDismiss:d(),dismissible:f()})}function m(){return!t.state}let h=p(),g=m();Yn(h),ne(()=>{g&&h.destroy()});var _=c(),v=B(_);i(v,()=>t.children??u),o(e,_),r()}var $n={label:`알림`,closeLabel:e=>`${e} 알림 닫기`,position:`bottom-end`},er=l(`<p class="svelte-1y19lkx"> </p>`),tr=l(`<button type="button" data-variant="ghost" class="svelte-1y19lkx"><!></button>`),nr=l(`<span class="soya-toast__progress svelte-1y19lkx" data-toast-progress="" aria-hidden="true"></span>`),rr=l(`<article class="soya-toast svelte-1y19lkx"><div class="svelte-1y19lkx"><strong class="svelte-1y19lkx"> </strong><!></div> <!> <!></article>`),ir=l(`<section></section>`);function ar(e,t){H(t,!0);let n=w(t,`label`,19,()=>$n.label),i=w(t,`closeLabel`,19,()=>$n.closeLabel),a=w(t,`position`,19,()=>$n.position),c=Xn();var l=ir();f(l,21,()=>c.items,e=>e.id,(e,t)=>{var n=rr();let r;var a=L(n),l=L(a),u=L(l,!0);N(l);var f=E(l),p=e=>{var n=er(),r=L(n,!0);N(n),V(()=>d(r,z(t).description)),o(e,n)};M(f,e=>{z(t).description&&e(p)}),N(a);var m=E(a,2),h=e=>{var n=tr(),r=L(n);et(r,{}),N(n),V(e=>k(n,`aria-label`,e),[()=>i()(z(t).title)]),s(`click`,n,()=>c.dismiss(z(t).id)),o(e,n)};M(m,e=>{z(t).dismissible&&e(h)});var g=E(m,2),_=e=>{var t=nr();o(e,t)};M(g,e=>{z(t).showProgress&&z(t).autoDismiss&&z(t).duration>0&&e(_)}),N(n),V(()=>{k(n,`data-tone`,z(t).tone),k(n,`data-paused`,z(t).paused||void 0),k(n,`role`,z(t).tone===`danger`?`alert`:`status`),r=ee(n,``,r,{"--soya-toast-duration":`${z(t).duration}ms`}),d(u,z(t).title)}),y(`pointerenter`,n,()=>c.pause(z(t).id)),y(`pointerleave`,n,()=>c.resume(z(t).id)),s(`focusin`,n,()=>c.pause(z(t).id)),s(`focusout`,n,()=>c.resume(z(t).id)),o(e,n)}),N(l),V(()=>{de(l,1,_([`soya-toaster`,t.class]),`svelte-1y19lkx`),k(l,`aria-label`,n()),k(l,`data-position`,a())}),o(e,l),r()}b([`focusin`,`focusout`,`click`]);var or=ft({component:`accordion`,parts:[`root`,`trigger`,`content`,`item`,`header`]}),sr=new jt(`Accordion.Root`),cr=new jt(`Accordion.Item`),lr=class{opts;rovingFocusGroup;attachment;constructor(e){this.opts=e,this.rovingFocusGroup=new kt({rootNode:this.opts.ref,candidateAttr:or.trigger,loop:this.opts.loop,orientation:this.opts.orientation}),this.attachment=vt(this.opts.ref)}#e=A(()=>({id:this.opts.id.current,"data-orientation":this.opts.orientation.current,"data-disabled":pt(this.opts.disabled.current),[or.root]:``,...this.attachment}));get props(){return z(this.#e)}set props(e){D(this.#e,e)}},ur=class extends lr{opts;isMulti=!1;constructor(e){super(e),this.opts=e,this.includesItem=this.includesItem.bind(this),this.toggleItem=this.toggleItem.bind(this)}includesItem(e){return this.opts.value.current===e}toggleItem(e){this.opts.value.current=this.includesItem(e)?``:e}},dr=class extends lr{#e;isMulti=!0;constructor(e){super(e),this.#e=e.value,this.includesItem=this.includesItem.bind(this),this.toggleItem=this.toggleItem.bind(this)}includesItem(e){return this.#e.current.includes(e)}toggleItem(e){this.#e.current=this.includesItem(e)?this.#e.current.filter(t=>t!==e):[...this.#e.current,e]}},fr=class{static create(e){let{type:t,...n}=e,r=t===`single`?new ur(n):new dr(n);return sr.set(r)}},pr=class e{static create(t){return cr.set(new e({...t,rootState:sr.get()}))}opts;root;#e=A(()=>this.root.includesItem(this.opts.value.current));get isActive(){return z(this.#e)}set isActive(e){D(this.#e,e)}#t=A(()=>this.opts.disabled.current||this.root.opts.disabled.current);get isDisabled(){return z(this.#t)}set isDisabled(e){D(this.#t,e)}attachment;#n=R(null);get contentNode(){return z(this.#n)}set contentNode(e){D(this.#n,e,!0)}contentPresence;constructor(e){this.opts=e,this.root=e.rootState,this.updateValue=this.updateValue.bind(this),this.attachment=vt(this.opts.ref),this.contentPresence=new Vt({ref:J(()=>this.contentNode),open:J(()=>this.isActive)})}updateValue(){this.root.toggleItem(this.opts.value.current)}#r=A(()=>({id:this.opts.id.current,"data-state":ht(this.isActive),"data-disabled":pt(this.isDisabled),"data-orientation":this.root.opts.orientation.current,[or.item]:``,...this.attachment}));get props(){return z(this.#r)}set props(e){D(this.#r,e)}},mr=class e{opts;itemState;#e;#t=A(()=>this.opts.disabled.current||this.itemState.opts.disabled.current||this.#e.opts.disabled.current);attachment;constructor(e,t){this.opts=e,this.itemState=t,this.#e=t.root,this.onclick=this.onclick.bind(this),this.onkeydown=this.onkeydown.bind(this),this.attachment=vt(this.opts.ref)}static create(t){return new e(t,cr.get())}onclick(e){if(z(this.#t)||e.button!==0){e.preventDefault();return}this.itemState.updateValue()}onkeydown(e){if(!z(this.#t)){if(e.key===` `||e.key===`Enter`){e.preventDefault(),this.itemState.updateValue();return}this.#e.rovingFocusGroup.handleKeydown(this.opts.ref.current,e)}}#n=A(()=>({id:this.opts.id.current,disabled:z(this.#t),"aria-expanded":_t(this.itemState.isActive),"aria-disabled":_t(z(this.#t)),"data-disabled":pt(z(this.#t)),"data-state":ht(this.itemState.isActive),"data-orientation":this.#e.opts.orientation.current,[or.trigger]:``,tabindex:this.opts.tabindex.current,onclick:this.onclick,onkeydown:this.onkeydown,...this.attachment}));get props(){return z(this.#n)}set props(e){D(this.#n,e)}},hr=class e{opts;item;attachment;#e=void 0;#t=!1;#n=R(P({width:0,height:0}));#r=!1;#i=null;#a=A(()=>this.opts.hiddenUntilFound.current?this.item.isActive:this.opts.forceMount.current||this.item.isActive);get open(){return z(this.#a)}set open(e){D(this.#a,e)}constructor(e,t){this.opts=e,this.item=t,this.#t=this.item.isActive,this.attachment=vt(this.opts.ref,e=>this.item.contentNode=e),re(()=>{let e=requestAnimationFrame(()=>{this.#t=!1});return()=>cancelAnimationFrame(e)}),mt.pre([()=>this.opts.ref.current,()=>this.opts.hiddenUntilFound.current],([e,t])=>{if(!e||!t)return;let n=x(e,`beforematch`,()=>{this.item.isActive||(this.#i!==null&&cancelAnimationFrame(this.#i),this.#i=requestAnimationFrame(()=>{this.#i=null,!this.#r&&this.item.updateValue()}))});return()=>{this.#i!==null&&(cancelAnimationFrame(this.#i),this.#i=null),n()}}),mt([()=>this.open,()=>this.opts.ref.current],this.#o),It(()=>{this.#r=!0,this.#i!==null&&(cancelAnimationFrame(this.#i),this.#i=null)})}static create(t){return new e(t,cr.get())}#o=([e,t])=>{t&&Ut(()=>{if(this.#r)return;let e=this.opts.ref.current;if(!e)return;this.#e??={transitionDuration:e.style.transitionDuration,animationName:e.style.animationName},e.style.transitionDuration=`0s`,e.style.animationName=`none`;let t=e.getBoundingClientRect();D(this.#n,{width:t.width,height:t.height},!0),!this.#t&&this.#e&&(e.style.transitionDuration=this.#e.transitionDuration,e.style.animationName=this.#e.animationName)})};get shouldRender(){return this.item.contentPresence.shouldRender}#s=A(()=>({open:this.item.isActive}));get snippetProps(){return z(this.#s)}set snippetProps(e){D(this.#s,e)}#c=A(()=>({id:this.opts.id.current,"data-state":ht(this.item.isActive),...gt(this.item.contentPresence.transitionStatus),"data-disabled":pt(this.item.isDisabled),"data-orientation":this.item.root.opts.orientation.current,[or.content]:``,style:{"--bits-accordion-content-height":`${z(this.#n).height}px`,"--bits-accordion-content-width":`${z(this.#n).width}px`},hidden:this.opts.hiddenUntilFound.current&&!this.item.isActive?`until-found`:void 0,...this.opts.hiddenUntilFound.current&&!this.shouldRender?{}:{hidden:this.opts.hiddenUntilFound.current?!this.shouldRender:this.opts.forceMount.current?void 0:!this.shouldRender},...this.attachment}));get props(){return z(this.#c)}set props(e){D(this.#c,e)}},gr=class e{opts;item;attachment;constructor(e,t){this.opts=e,this.item=t,this.attachment=vt(this.opts.ref)}static create(t){return new e(t,cr.get())}#e=A(()=>({id:this.opts.id.current,role:`heading`,"aria-level":this.opts.level.current,"data-heading-level":this.opts.level.current,"data-state":ht(this.item.isActive),"data-orientation":this.item.root.opts.orientation.current,[or.header]:``,...this.attachment}));get props(){return z(this.#e)}set props(e){D(this.#e,e)}},_r=new Set([`$$slots`,`$$events`,`$$legacy`,`disabled`,`children`,`child`,`type`,`value`,`ref`,`id`,`onValueChange`,`loop`,`orientation`]),vr=l(`<div><!></div>`);function yr(e,t){let n=U();H(t,!0);let a=w(t,`disabled`,3,!1),s=w(t,`value`,15),l=w(t,`ref`,15,null),d=w(t,`id`,19,()=>X(n)),f=w(t,`onValueChange`,3,Y),p=w(t,`loop`,3,!0),m=w(t,`orientation`,3,`vertical`),h=I(t,_r);function g(){s()===void 0&&s(t.type===`single`?``:[])}g(),mt.pre(()=>s(),()=>{g()});let _=fr.create({type:t.type,value:J(()=>s(),e=>{s(e),f()(e)}),id:J(()=>d()),disabled:J(()=>a()),loop:J(()=>p()),orientation:J(()=>m()),ref:J(()=>l(),e=>l(e))}),v=A(()=>q(h,_.props));var y=c(),b=B(y),x=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(v)})),o(e,n)},S=e=>{var n=vr();F(n,()=>({...z(v)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(b,e=>{t.child?e(x):e(S,-1)}),o(e,y),r()}var br=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`disabled`,`value`,`children`,`child`,`ref`]),xr=l(`<div><!></div>`);function Sr(e,t){let n=U();H(t,!0);let a=X(n),s=w(t,`id`,3,a),l=w(t,`disabled`,3,!1),d=w(t,`value`,3,a),f=w(t,`ref`,15,null),p=I(t,br),m=pr.create({value:J(()=>d()),disabled:J(()=>l()),id:J(()=>s()),ref:J(()=>f(),e=>f(e))}),h=A(()=>q(p,m.props));var g=c(),_=B(g),v=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(h)})),o(e,n)},y=e=>{var n=xr();F(n,()=>({...z(h)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(_,e=>{t.child?e(v):e(y,-1)}),o(e,g),r()}var Cr=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`level`,`children`,`child`,`ref`]),wr=l(`<div><!></div>`);function Tr(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`level`,3,2),l=w(t,`ref`,15,null),d=I(t,Cr),f=gr.create({id:J(()=>a()),level:J(()=>s()),ref:J(()=>l(),e=>l(e))}),p=A(()=>q(d,f.props));var m=c(),h=B(m),g=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(p)})),o(e,n)},_=e=>{var n=wr();F(n,()=>({...z(p)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(h,e=>{t.child?e(g):e(_,-1)}),o(e,m),r()}var Er=new Set([`$$slots`,`$$events`,`$$legacy`,`disabled`,`ref`,`id`,`tabindex`,`children`,`child`]),Dr=l(`<button><!></button>`);function Or(e,t){let n=U();H(t,!0);let a=w(t,`disabled`,3,!1),s=w(t,`ref`,15,null),l=w(t,`id`,19,()=>X(n)),d=w(t,`tabindex`,3,0),f=I(t,Er),p=mr.create({disabled:J(()=>a()),id:J(()=>l()),tabindex:J(()=>d()??0),ref:J(()=>s(),e=>s(e))}),m=A(()=>q(f,p.props));var h=c(),g=B(h),_=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(m)})),o(e,n)},v=e=>{var n=Dr();F(n,()=>({type:`button`,...z(m)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(g,e=>{t.child?e(_):e(v,-1)}),o(e,h),r()}var kr=new Set([`$$slots`,`$$events`,`$$legacy`,`child`,`ref`,`id`,`forceMount`,`children`,`hiddenUntilFound`]),Ar=l(`<div><!></div>`);function jr(e,t){let n=U();H(t,!0);let a=w(t,`ref`,15,null),s=w(t,`id`,19,()=>X(n)),l=w(t,`forceMount`,3,!1),d=w(t,`hiddenUntilFound`,3,!1),f=I(t,kr),p=hr.create({forceMount:J(()=>l()),id:J(()=>s()),ref:J(()=>a(),e=>a(e)),hiddenUntilFound:J(()=>d())}),m=A(()=>q(f,p.props));var h=c(),g=B(h),_=e=>{var n=c(),r=B(n);{let e=A(()=>({props:z(m),...p.snippetProps}));i(r,()=>t.child,()=>z(e))}o(e,n)},v=e=>{var n=Ar();F(n,()=>({...z(m)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(g,e=>{t.child?e(_):e(v,-1)}),o(e,h),r()}function Mr(e,t){H(t,!0);let n=w(t,`open`,15,!1),a=w(t,`onOpenChange`,3,Y),s=w(t,`onOpenChangeComplete`,3,Y);it.create({variant:J(()=>`alert-dialog`),open:J(()=>n(),e=>{n(e),a()(e)}),onOpenChangeComplete:J(()=>s())});var l=c(),d=B(l);i(d,()=>t.children??u),o(e,l),r()}var Nr=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`child`,`id`,`ref`]),Pr=l(`<button><!></button>`);function Fr(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=I(t,Nr),d=$e.create({id:J(()=>a()),ref:J(()=>s(),e=>s(e))}),f=A(()=>q(l,d.props));var p=c(),m=B(p),h=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(f)})),o(e,n)},g=e=>{var n=Pr();F(n,()=>({...z(f)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(m,e=>{t.child?e(h):e(g,-1)}),o(e,p),r()}var Ir=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`children`,`child`,`disabled`]),Lr=l(`<button><!></button>`);function Rr(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`disabled`,3,!1),d=I(t,Ir),f=Qe.create({id:J(()=>a()),ref:J(()=>s(),e=>s(e)),disabled:J(()=>!!l())}),p=A(()=>q(d,f.props));var m=c(),h=B(m),g=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(p)})),o(e,n)},_=e=>{var n=Lr();F(n,()=>({...z(p)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(h,e=>{t.child?e(g):e(_,-1)}),o(e,m),r()}var zr=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`children`,`child`,`ref`,`forceMount`,`interactOutsideBehavior`,`onCloseAutoFocus`,`onEscapeKeydown`,`onOpenAutoFocus`,`onInteractOutside`,`preventScroll`,`trapFocus`,`restoreScrollDelay`]),Br=l(`<!> <!>`,1),Vr=l(`<!> <div><!></div>`,1);function Hr(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`forceMount`,3,!1),d=w(t,`interactOutsideBehavior`,3,`ignore`),f=w(t,`onCloseAutoFocus`,3,Y),p=w(t,`onEscapeKeydown`,3,Y),m=w(t,`onOpenAutoFocus`,3,Y),h=w(t,`onInteractOutside`,3,Y),g=w(t,`preventScroll`,3,!0),_=w(t,`trapFocus`,3,!0),v=w(t,`restoreScrollDelay`,3,null),y=I(t,zr),b=st.create({id:J(()=>a()),ref:J(()=>s(),e=>s(e))}),x=A(()=>q(y,b.props));var S=c(),C=B(S),T=e=>{ln(e,{get ref(){return b.opts.ref},loop:!0,get trapFocus(){return _()},get enabled(){return b.root.opts.open.current},get onCloseAutoFocus(){return f()},onOpenAutoFocus:e=>{m()(e),!e.defaultPrevented&&(e.preventDefault(),pn(0,()=>b.opts.ref.current?.focus()))},focusScope:(e,n)=>{let r=()=>(n?.()).props;qt(e,se(()=>z(x),{get enabled(){return b.root.opts.open.current},get ref(){return b.opts.ref},onEscapeKeydown:e=>{p()(e),!e.defaultPrevented&&b.root.handleClose()},children:(e,n)=>{Jt(e,se(()=>z(x),{get ref(){return b.opts.ref},get enabled(){return b.root.opts.open.current},get interactOutsideBehavior(){return d()},onInteractOutside:e=>{h()(e),!e.defaultPrevented&&b.root.handleClose()},children:(e,n)=>{en(e,se(()=>z(x),{get ref(){return b.opts.ref},get enabled(){return b.root.opts.open.current},children:(e,n)=>{var a=c(),s=B(a),l=e=>{var n=Br(),a=B(n),s=e=>{sn(e,{get preventScroll(){return g()},get restoreScrollDelay(){return v()}})};M(a,e=>{b.root.opts.open.current&&e(s)});var c=E(a,2);{let e=A(()=>({props:q(z(x),r()),...b.snippetProps}));i(c,()=>t.child,()=>z(e))}o(e,n)},d=e=>{var n=Vr(),a=B(n);sn(a,{get preventScroll(){return g()}});var s=E(a,2);F(s,e=>({...e}),[()=>q(z(x),r())]);var c=L(s);i(c,()=>t.children??u),N(s),o(e,n)};M(s,e=>{t.child?e(l):e(d,-1)}),o(e,a)},$$slots:{default:!0}}))},$$slots:{default:!0}}))},$$slots:{default:!0}}))},$$slots:{focusScope:!0}})};M(C,e=>{(b.shouldRender||l())&&e(T)}),o(e,S),r()}var Ur=ft({component:`collapsible`,parts:[`root`,`content`,`trigger`]}),Wr=new jt(`Collapsible.Root`),Gr=class e{static create(t){return Wr.set(new e(t))}opts;attachment;#e=R(null);get contentNode(){return z(this.#e)}set contentNode(e){D(this.#e,e,!0)}contentPresence;#t=R(void 0);get contentId(){return z(this.#t)}set contentId(e){D(this.#t,e,!0)}constructor(e){this.opts=e,this.toggleOpen=this.toggleOpen.bind(this),this.attachment=vt(this.opts.ref),this.contentPresence=new Vt({ref:J(()=>this.contentNode),open:this.opts.open,onComplete:()=>{this.opts.onOpenChangeComplete.current(this.opts.open.current)}})}toggleOpen(){this.opts.open.current=!this.opts.open.current}#n=A(()=>({id:this.opts.id.current,"data-state":ht(this.opts.open.current),"data-disabled":pt(this.opts.disabled.current),[Ur.root]:``,...this.attachment}));get props(){return z(this.#n)}set props(e){D(this.#n,e)}},Kr=class e{static create(t){return new e(t,Wr.get())}opts;root;attachment;#e=A(()=>this.opts.hiddenUntilFound.current?this.root.opts.open.current:this.opts.forceMount.current||this.root.opts.open.current);get present(){return z(this.#e)}set present(e){D(this.#e,e)}#t;#n=R(!1);#r=R(0);#i=R(0);constructor(e,t){this.opts=e,this.root=t,D(this.#n,t.opts.open.current,!0),this.root.contentId=this.opts.id.current,this.attachment=vt(this.opts.ref,e=>this.root.contentNode=e),mt.pre(()=>this.opts.id.current,e=>{this.root.contentId=e}),oe(()=>{let e=requestAnimationFrame(()=>{D(this.#n,!1)});return()=>{cancelAnimationFrame(e)}}),mt.pre([()=>this.opts.ref.current,()=>this.opts.hiddenUntilFound.current],([e,t])=>!e||!t?void 0:x(e,`beforematch`,()=>{this.root.opts.open.current||requestAnimationFrame(()=>{this.root.opts.open.current=!0})})),mt([()=>this.opts.ref.current,()=>this.present],([e])=>{e&&Ut(()=>{if(!this.opts.ref.current)return;this.#t=this.#t||{transitionDuration:e.style.transitionDuration,animationName:e.style.animationName},e.style.transitionDuration=`0s`,e.style.animationName=`none`;let t=e.getBoundingClientRect();if(D(this.#i,t.height,!0),D(this.#r,t.width,!0),!z(this.#n)){let{animationName:t,transitionDuration:n}=this.#t;e.style.transitionDuration=n,e.style.animationName=t}})})}get shouldRender(){return this.root.contentPresence.shouldRender}#a=A(()=>({open:this.root.opts.open.current}));get snippetProps(){return z(this.#a)}set snippetProps(e){D(this.#a,e)}#o=A(()=>({id:this.opts.id.current,style:{"--bits-collapsible-content-height":z(this.#i)?`${z(this.#i)}px`:void 0,"--bits-collapsible-content-width":z(this.#r)?`${z(this.#r)}px`:void 0},hidden:this.opts.hiddenUntilFound.current&&!this.root.opts.open.current?`until-found`:void 0,"data-state":ht(this.root.opts.open.current),...gt(this.root.contentPresence.transitionStatus),"data-disabled":pt(this.root.opts.disabled.current),[Ur.content]:``,...this.opts.hiddenUntilFound.current&&!this.shouldRender?{}:{hidden:this.opts.hiddenUntilFound.current?!this.shouldRender:this.opts.forceMount.current?void 0:!this.shouldRender},...this.attachment}));get props(){return z(this.#o)}set props(e){D(this.#o,e)}},qr=class e{static create(t){return new e(t,Wr.get())}opts;root;attachment;#e=A(()=>this.opts.disabled.current||this.root.opts.disabled.current);constructor(e,t){this.opts=e,this.root=t,this.attachment=vt(this.opts.ref),this.onclick=this.onclick.bind(this),this.onkeydown=this.onkeydown.bind(this)}onclick(e){if(!z(this.#e)){if(e.button!==0)return e.preventDefault();this.root.toggleOpen()}}onkeydown(e){z(this.#e)||(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),this.root.toggleOpen())}#t=A(()=>({id:this.opts.id.current,type:`button`,disabled:z(this.#e),"aria-controls":this.root.contentId,"aria-expanded":_t(this.root.opts.open.current),"data-state":ht(this.root.opts.open.current),"data-disabled":pt(z(this.#e)),[Ur.trigger]:``,onclick:this.onclick,onkeydown:this.onkeydown,...this.attachment}));get props(){return z(this.#t)}set props(e){D(this.#t,e)}},Jr=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`child`,`id`,`ref`,`open`,`disabled`,`onOpenChange`,`onOpenChangeComplete`]),Yr=l(`<div><!></div>`);function Xr(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`open`,15,!1),d=w(t,`disabled`,3,!1),f=w(t,`onOpenChange`,3,Y),p=w(t,`onOpenChangeComplete`,3,Y),m=I(t,Jr),h=Gr.create({open:J(()=>l(),e=>{l(e),f()(e)}),disabled:J(()=>d()),id:J(()=>a()),ref:J(()=>s(),e=>s(e)),onOpenChangeComplete:J(()=>p())}),g=A(()=>q(m,h.props));var _=c(),v=B(_),y=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(g)})),o(e,n)},b=e=>{var n=Yr();F(n,()=>({...z(g)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(v,e=>{t.child?e(y):e(b,-1)}),o(e,_),r()}var Zr=new Set([`$$slots`,`$$events`,`$$legacy`,`child`,`ref`,`forceMount`,`hiddenUntilFound`,`children`,`id`]),Qr=l(`<div><!></div>`);function $r(e,t){let n=U();H(t,!0);let a=w(t,`ref`,15,null),s=w(t,`forceMount`,3,!1),l=w(t,`hiddenUntilFound`,3,!1),d=w(t,`id`,19,()=>X(n)),f=I(t,Zr),p=Kr.create({id:J(()=>d()),forceMount:J(()=>s()),hiddenUntilFound:J(()=>l()),ref:J(()=>a(),e=>a(e))}),m=A(()=>q(f,p.props));var h=c(),g=B(h),_=e=>{var n=c(),r=B(n);{let e=A(()=>({...p.snippetProps,props:z(m)}));i(r,()=>t.child,()=>z(e))}o(e,n)},v=e=>{var n=Qr();F(n,()=>({...z(m)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(g,e=>{t.child?e(_):e(v,-1)}),o(e,h),r()}var ei=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`child`,`ref`,`id`,`disabled`]),ti=l(`<button><!></button>`);function ni(e,t){let n=U();H(t,!0);let a=w(t,`ref`,15,null),s=w(t,`id`,19,()=>X(n)),l=w(t,`disabled`,3,!1),d=I(t,ei),f=qr.create({id:J(()=>s()),ref:J(()=>a(),e=>a(e)),disabled:J(()=>l())}),p=A(()=>q(d,f.props));var m=c(),h=B(m),g=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(p)})),o(e,n)},_=e=>{var n=ti();F(n,()=>({...z(p)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(h,e=>{t.child?e(g):e(_,-1)}),o(e,m),r()}var ri=l(`<!> <!>`,1);function ii(e,t){H(t,!0);let n=w(t,`value`,15),a=w(t,`onValueChange`,3,Y),s=w(t,`name`,3,``),l=w(t,`disabled`,3,!1),d=w(t,`open`,15,!1),p=w(t,`onOpenChange`,3,Y),m=w(t,`onOpenChangeComplete`,3,Y),h=w(t,`loop`,3,!1),g=w(t,`scrollAlignment`,3,`nearest`),_=w(t,`required`,3,!1),v=w(t,`items`,19,()=>[]),y=w(t,`allowDeselect`,3,!0),b=w(t,`inputValue`,7,``);n()===void 0&&n(t.type===`single`?``:[]),mt.pre(()=>n(),()=>{n()===void 0&&n(t.type===`single`?``:[])});let x=gn.create({type:t.type,value:J(()=>n(),e=>{n(e),a()(e)}),disabled:J(()=>l()),required:J(()=>_()),open:J(()=>d(),e=>{d(e),p()(e)}),loop:J(()=>h()),scrollAlignment:J(()=>g()),name:J(()=>s()),isCombobox:!0,items:J(()=>v()),allowDeselect:J(()=>y()),inputValue:J(()=>b(),e=>b(e)),onOpenChangeComplete:J(()=>m())});var S=ri(),C=B(S);Zt(C,{children:(e,n)=>{var r=c(),a=B(r);i(a,()=>t.children??u),o(e,r)},$$slots:{default:!0}});var T=E(C,2),ee=e=>{var t=c(),n=B(t),r=e=>{var t=c(),n=B(t);f(n,16,()=>x.opts.value.current,e=>e,(e,t)=>{hn(e,{get value(){return t}})}),o(e,t)};M(n,e=>{x.opts.value.current.length&&e(r)}),o(e,t)},D=A(()=>Array.isArray(x.opts.value.current)),O=e=>{hn(e,{get value(){return x.opts.value.current},set value(e){x.opts.value.current=e}})};M(T,e=>{z(D)?e(ee):e(O,-1)}),o(e,S),r()}var ai=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`children`,`child`,`width`,`height`]),oi=g(`<svg viewBox="0 0 30 10" preserveAspectRatio="none" data-arrow=""><polygon points="0,0 30,0 15,10" fill="currentColor"></polygon></svg>`),si=l(`<span><!></span>`);function ci(e,t){H(t,!0);let n=w(t,`id`,19,Kt),a=w(t,`width`,3,10),s=w(t,`height`,3,5),l=I(t,ai),d=A(()=>q(l,{id:n()}));var f=c(),p=B(f),m=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(d)})),o(e,n)},h=e=>{var n=si();F(n,()=>({...z(d)}));var r=L(n),l=e=>{var n=c(),r=B(n);i(r,()=>t.children??u),o(e,n)},f=e=>{var t=oi();V(()=>{k(t,`width`,a()),k(t,`height`,s())}),o(e,t)};M(r,e=>{t.children?e(l):e(f,-1)}),N(n),o(e,n)};M(p,e=>{t.child?e(m):e(h,-1)}),o(e,f),r()}var li=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`]);function ui(e,t){H(t,!0);let n=w(t,`id`,19,Kt),i=w(t,`ref`,15,null),a=I(t,li),o=Gt.create({id:J(()=>n()),ref:J(()=>i(),e=>i(e))}),s=A(()=>q(a,o.props));ci(e,se(()=>z(s))),r()}var di=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`child`,`defaultValue`,`clearOnDeselect`]),fi=l(`<input/>`);function pi(e,t){H(t,!0);let n=w(t,`id`,19,Kt),s=w(t,`ref`,15,null),l=w(t,`clearOnDeselect`,3,!1),u=I(t,di),d=wn.create({id:J(()=>n()),ref:J(()=>s(),e=>s(e)),clearOnDeselect:J(()=>l())});t.defaultValue&&(d.root.opts.inputValue.current=t.defaultValue);let f=A(()=>q(u,d.props,{value:d.root.opts.inputValue.current}));var p=c(),m=B(p);a(m,()=>on,(e,r)=>{r(e,{get id(){return n()},get ref(){return d.opts.ref},children:(e,n)=>{var r=c(),a=B(r),s=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(f)})),o(e,n)},l=e=>{var t=fi();F(t,()=>({...z(f)}),void 0,void 0,void 0,void 0,!0),o(e,t)};M(a,e=>{t.child?e(s):e(l,-1)}),o(e,r)},$$slots:{default:!0}})}),o(e,p),r()}var mi=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`child`,`children`,`type`]),hi=l(`<button><!></button>`);function gi(e,t){H(t,!0);let n=w(t,`id`,19,Kt),a=w(t,`ref`,15,null),s=w(t,`type`,3,`button`),l=I(t,mi),d=yn.create({id:J(()=>n()),ref:J(()=>a(),e=>a(e))}),f=A(()=>q(l,d.props,{type:s()}));var p=c(),m=B(p),h=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(f)})),o(e,n)},g=e=>{var n=hi();F(n,()=>({...z(f)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(m,e=>{t.child?e(h):e(g,-1)}),o(e,p),r()}function _i(e,t){let n=e.nextElementSibling;for(;n;){if(n.matches(t))return n;n=n.nextElementSibling}}function vi(e,t){let n=e.previousElementSibling;for(;n;){if(n.matches(t))return n;n=n.previousElementSibling}}function yi(e){if(typeof CSS<`u`&&typeof CSS.escape==`function`)return CSS.escape(e);let t=e.length,n=-1,r,i=``,a=e.charCodeAt(0);if(t===1&&a===45)return`\\`+e;for(;++n<t;){if(r=e.charCodeAt(n),r===0){i+=`�`;continue}if(r>=1&&r<=31||r===127||n===0&&r>=48&&r<=57||n===1&&r>=48&&r<=57&&a===45){i+=`\\`+r.toString(16)+` `;continue}if(r>=128||r===45||r===95||r>=48&&r<=57||r>=65&&r<=90||r>=97&&r<=122){i+=e.charAt(n);continue}i+=`\\`+e.charAt(n)}return i}var bi=`data-value`,xi=ft({component:`command`,parts:[`root`,`list`,`input`,`separator`,`loading`,`empty`,`group`,`group-items`,`group-heading`,`item`,`viewport`,`input-label`]}),Si=xi.selector(`group`),Ci=xi.selector(`group-items`),wi=xi.selector(`group-heading`),Ti=xi.selector(`item`),Ei=`${xi.selector(`item`)}:not([aria-disabled="true"])`,Di=new jt(`Command.Root`),Oi=new jt(`Command.List`),ki=new jt(`Command.Group`),Ai={search:``,value:``,filtered:{count:0,items:new Map,groups:new Set}},ji=class e{static create(t){return Di.set(new e(t))}opts;attachment;#e=!1;#t=!0;sortAfterTick=!1;sortAndFilterAfterTick=!1;allItems=new Set;allGroups=new Map;allIds=new Map;#n=R(0);get key(){return z(this.#n)}set key(e){D(this.#n,e,!0)}#r=R(null);get viewportNode(){return z(this.#r)}set viewportNode(e){D(this.#r,e,!0)}#i=R(null);get inputNode(){return z(this.#i)}set inputNode(e){D(this.#i,e,!0)}#a=R(null);get labelNode(){return z(this.#a)}set labelNode(e){D(this.#a,e,!0)}#o=R(Ai);get commandState(){return z(this.#o)}set commandState(e){D(this.#o,e)}#s=R(P(Ai));get _commandState(){return z(this.#s)}set _commandState(e){D(this.#s,e,!0)}#c(){return p(this._commandState)}#l(){this.#e||(this.#e=!0,Ut(()=>{this.#e=!1;let e=this.#c();Object.is(this.commandState,e)||(this.commandState=e,this.opts.onStateChange?.current?.(e))}))}setState(e,t,n){Object.is(this._commandState[e],t)||(this._commandState[e]=t,e===`search`?(this.#m(),this.#d()):e===`value`&&(n||this.#g()),this.#l())}constructor(e){this.opts=e,this.attachment=vt(this.opts.ref);let t={...this._commandState,value:this.opts.value.current??``};this._commandState=t,this.commandState=t,this.onkeydown=this.onkeydown.bind(this)}#u(e,t){let n=this.opts.filter.current??ja;return e?n(e,this._commandState.search,t):0}#d(){if(!this._commandState.search||this.opts.shouldFilter.current===!1){!this._commandState.value||!this.#t?this.#f():this.#t&&this._commandState.value&&this.#p();return}let e=this._commandState.filtered.items,t=[];for(let n of this._commandState.filtered.groups){let r=this.allGroups.get(n),i=0;if(!r){t.push([n,i]);continue}for(let t of r){let n=e.get(t);i=Math.max(n??0,i)}t.push([n,i])}let n=this.viewportNode,r=this.getValidItems().sort((t,n)=>{let r=t.getAttribute(`data-value`),i=n.getAttribute(`data-value`),a=e.get(r)??0;return(e.get(i)??0)-a});for(let e of r){let t=e.closest(Ci);if(t){let n=e.parentElement===t?e:e.closest(`${Ci} > *`);n&&t.appendChild(n)}else{let t=e.parentElement===n?e:e.closest(`${Ci} > *`);t&&n?.appendChild(t)}}let i=t.sort((e,t)=>t[1]-e[1]);for(let e of i){let t=n?.querySelector(`${Si}[${bi}="${yi(e[0])}"]`);t?.parentElement?.appendChild(t)}this.#f()}setValue(e,t){e!==this.opts.value.current&&e===``&&Ut(()=>{this.key++}),this.setState(`value`,e,t),this.opts.value.current=e}#f(){Ut(()=>{let e=this.getValidItems().find(e=>e.getAttribute(`aria-disabled`)!==`true`)?.getAttribute(bi),t=this.#t&&this.opts.disableInitialScroll.current;this.setValue(e??``,t),this.#t=!1})}#p(){Ut(()=>{this.opts.disableInitialScroll.current||this.#g(),this.#t=!1})}#m(){if(!this._commandState.search||this.opts.shouldFilter.current===!1){this._commandState.filtered.count=this.allItems.size;return}this._commandState.filtered.groups=new Set;let e=0;for(let t of this.allItems){let n=this.allIds.get(t)?.value??``,r=this.allIds.get(t)?.keywords??[],i=this.#u(n,r);this._commandState.filtered.items.set(t,i),i>0&&e++}for(let[e,t]of this.allGroups)for(let n of t){let t=this._commandState.filtered.items.get(n);if(t&&t>0){this._commandState.filtered.groups.add(e);break}}this._commandState.filtered.count=e}getValidItems(){let e=this.opts.ref.current;return e?Array.from(e.querySelectorAll(Ei)).filter(e=>!!e):[]}getVisibleItems(){let e=this.opts.ref.current;return e?Array.from(e.querySelectorAll(Ti)).filter(e=>!!e):[]}get itemsGrid(){if(!this.isGrid)return[];let e=this.opts.columns.current??1,t=this.getVisibleItems(),n=[[]],r=t[0]?.getAttribute(`data-group`),i=0,a=0;for(let o=0;o<t.length;o++){let s=t[o],c=s?.getAttribute(`data-group`);r===c?(i++,i>e&&(a++,i=1,n.push([])),n[a]?.push({index:o,firstRowOfGroup:n[a]?.[0]?.firstRowOfGroup??o===0,ref:s})):(r=c,i=1,a++,n.push([{index:o,firstRowOfGroup:!0,ref:s}]))}return n}#h(){let e=this.opts.ref.current;if(!e)return;let t=e.querySelector(`${Ei}[data-selected]`);if(t)return t}#g(){Ut(()=>{let e=this.#h();if(!e)return;let t=e.parentElement?.parentElement;if(t){if(this.isGrid){let t=this.#_(e);if(e.scrollIntoView({block:`nearest`}),t){(e?.closest(Si)?.querySelector(wi))?.scrollIntoView({block:`nearest`});return}}else{let n=Ft(t);if(n&&n.dataset?.value===e.dataset?.value){(e?.closest(Si)?.querySelector(wi))?.scrollIntoView({block:`nearest`});return}}e.scrollIntoView({block:`nearest`})}})}#_(e){let t=this.itemsGrid;if(t.length===0)return!1;for(let n=0;n<t.length;n++){let r=t[n];if(r!==void 0)for(let t=0;t<r.length;t++){let n=r[t];if(n!==void 0&&n.ref===e)return n.firstRowOfGroup}}return!1}updateSelectedToIndex(e){let t=this.getValidItems()[e];t&&this.setValue(t.getAttribute(bi)??``)}updateSelectedByItem(e){let t=this.#h(),n=this.getValidItems(),r=n.findIndex(e=>e===t),i=n[r+e];this.opts.loop.current&&(i=r+e<0?n[n.length-1]:r+e===n.length?n[0]:n[r+e]),i&&this.setValue(i.getAttribute(bi)??``)}updateSelectedByGroup(e){let t=this.#h()?.closest(Si),n;for(;t&&!n;)t=e>0?_i(t,Si):vi(t,Si),n=t?.querySelector(Ei);n?this.setValue(n.getAttribute(bi)??``):this.updateSelectedByItem(e)}registerValue(e,t){return e&&e===this.allIds.get(e)?.value||this.allIds.set(e,{value:e,keywords:t}),this._commandState.filtered.items.set(e,this.#u(e,t)),this.sortAfterTick||(this.sortAfterTick=!0,Ut(()=>{this.#d(),this.sortAfterTick=!1})),()=>{this.allIds.delete(e)}}registerItem(e,t){return this.allItems.add(e),t&&(this.allGroups.has(t)?this.allGroups.get(t).add(e):this.allGroups.set(t,new Set([e]))),this.sortAndFilterAfterTick||(this.sortAndFilterAfterTick=!0,Ut(()=>{this.#m(),this.#d(),this.sortAndFilterAfterTick=!1})),this.#l(),()=>{let t=this.#h();this.allItems.delete(e),this.commandState.filtered.items.delete(e),this.#m(),t?.getAttribute(`id`)===e&&this.#f(),this.#l()}}registerGroup(e){return this.allGroups.has(e)||this.allGroups.set(e,new Set),()=>{this.allIds.delete(e),this.allGroups.delete(e)}}get isGrid(){return this.opts.columns.current!==null}#v(){return this.updateSelectedToIndex(this.getValidItems().length-1)}#y(e){e.preventDefault(),e.metaKey?this.#v():e.altKey?this.updateSelectedByGroup(1):this.updateSelectedByItem(1)}#b(e){this.opts.columns.current!==null&&(e.preventDefault(),e.metaKey?this.updateSelectedByGroup(1):this.updateSelectedByItem(this.#S(e)))}#x(e,t){if(t.length===0)return null;for(let n=0;n<t.length;n++){let r=t[n];if(r!==void 0)for(let t=0;t<r.length;t++){let i=r[t];if(i!==void 0&&i.ref===e)return{columnIndex:t,rowIndex:n}}}return null}#S(e){let t=this.itemsGrid,n=this.#h();if(!n)return 0;let r=this.#x(n,t);if(!r)return 0;let i=null,a=+!!e.altKey;if(e.altKey&&r.rowIndex===t.length-2&&!this.opts.loop.current)i=this.#C({start:t.length-1,end:t.length,expectedColumnIndex:r.columnIndex,grid:t});else if(r.rowIndex===t.length-1){if(!this.opts.loop.current)return 0;i=this.#C({start:0+a,end:r.rowIndex,expectedColumnIndex:r.columnIndex,grid:t})}else i=this.#C({start:r.rowIndex+1+a,end:t.length,expectedColumnIndex:r.columnIndex,grid:t}),i===null&&this.opts.loop.current&&(i=this.#C({start:0,end:r.rowIndex,expectedColumnIndex:r.columnIndex,grid:t}));return this.#w(n,i)}#C({start:e,end:t,grid:n,expectedColumnIndex:r}){let i=null;for(let a=e;a<t;a++){let e=n[a];if(i=e[r]?.ref??null,i!==null&&Mi(i)){i=null;continue}if(i===null)for(let t=e.length-1;t>=0;t--){let t=e[e.length-1];if(!(t===void 0||Mi(t.ref))){i=t.ref;break}}break}return i}#w(e,t){if(t===null)return 0;let n=this.getValidItems(),r=n.findIndex(t=>t===e);return n.findIndex(e=>e===t)-r}#T(e){this.opts.columns.current!==null&&(e.preventDefault(),e.metaKey?this.updateSelectedByGroup(-1):this.updateSelectedByItem(this.#E(e)))}#E(e){let t=this.itemsGrid,n=this.#h();if(n===void 0)return 0;let r=this.#x(n,t);if(r===null)return 0;let i=null,a=+!!e.altKey;if(e.altKey&&r.rowIndex===1&&this.opts.loop.current===!1)i=this.#D({start:0,end:0,expectedColumnIndex:r.columnIndex,grid:t});else if(r.rowIndex===0){if(this.opts.loop.current===!1)return 0;i=this.#D({start:t.length-1-a,end:r.rowIndex+1,expectedColumnIndex:r.columnIndex,grid:t})}else i=this.#D({start:r.rowIndex-1-a,end:0,expectedColumnIndex:r.columnIndex,grid:t}),i===null&&this.opts.loop.current&&(i=this.#D({start:t.length-1,end:r.rowIndex+1,expectedColumnIndex:r.columnIndex,grid:t}));return this.#w(n,i)}#D({start:e,end:t,grid:n,expectedColumnIndex:r}){let i=null;for(let a=e;a>=t;a--){let e=n[a];if(e!==void 0){if(i=e[r]?.ref??null,i!==null&&Mi(i)){i=null;continue}if(i===null)for(let t=e.length-1;t>=0;t--){let t=e[e.length-1];if(!(t===void 0||Mi(t.ref))){i=t.ref;break}}break}}return i}#O(e){e.preventDefault(),e.metaKey?this.updateSelectedToIndex(0):e.altKey?this.updateSelectedByGroup(-1):this.updateSelectedByItem(-1)}onkeydown(e){let t=this.opts.vimBindings.current&&e.ctrlKey;switch(e.key){case`n`:case`j`:t&&(this.isGrid?this.#b(e):this.#y(e));break;case`l`:t&&this.isGrid&&this.#y(e);break;case Dt:this.isGrid?this.#b(e):this.#y(e);break;case Tt:if(!this.isGrid)break;this.#y(e);break;case`p`:case`k`:t&&(this.isGrid?this.#T(e):this.#O(e));break;case`h`:t&&this.isGrid&&this.#O(e);break;case wt:this.isGrid?this.#T(e):this.#O(e);break;case Et:if(!this.isGrid)break;this.#O(e);break;case bt:e.preventDefault(),this.updateSelectedToIndex(0);break;case`End`:e.preventDefault(),this.#v();break;case Ct:if(!e.isComposing&&e.keyCode!==229){e.preventDefault();let t=this.#h();t&&t?.click()}}}#k=A(()=>({id:this.opts.id.current,role:`application`,[xi.root]:``,tabindex:-1,onkeydown:this.onkeydown,...this.attachment}));get props(){return z(this.#k)}set props(e){D(this.#k,e)}};function Mi(e){return e.getAttribute(`aria-disabled`)===`true`}var Ni=class e{static create(t){return new e(t,Di.get())}opts;root;attachment;#e=A(()=>this.root._commandState.filtered.count===0&&this.#t===!1||this.opts.forceMount.current);get shouldRender(){return z(this.#e)}set shouldRender(e){D(this.#e,e)}#t=!0;constructor(e,t){this.opts=e,this.root=t,this.attachment=vt(this.opts.ref),oe(()=>{this.#t=!1})}#n=A(()=>({id:this.opts.id.current,role:`presentation`,[xi.empty]:``,...this.attachment}));get props(){return z(this.#n)}set props(e){D(this.#n,e)}},Pi=class e{static create(t){return ki.set(new e(t,Di.get()))}opts;root;attachment;#e=A(()=>this.opts.forceMount.current||this.root.opts.shouldFilter.current===!1||!this.root.commandState.search?!0:this.root._commandState.filtered.groups.has(this.trueValue));get shouldRender(){return z(this.#e)}set shouldRender(e){D(this.#e,e)}#t=R(null);get headingNode(){return z(this.#t)}set headingNode(e){D(this.#t,e,!0)}#n=R(``);get trueValue(){return z(this.#n)}set trueValue(e){D(this.#n,e,!0)}constructor(e,t){this.opts=e,this.root=t,this.attachment=vt(this.opts.ref),this.trueValue=e.value.current??e.id.current,mt(()=>this.trueValue,()=>this.root.registerGroup(this.trueValue)),re(()=>this.opts.value.current?(this.trueValue=this.opts.value.current,this.root.registerValue(this.opts.value.current)):this.headingNode&&this.headingNode.textContent?(this.trueValue=this.headingNode.textContent.trim().toLowerCase(),this.root.registerValue(this.trueValue)):(this.trueValue=`-----${this.opts.id.current}`,this.root.registerValue(this.trueValue)))}#r=A(()=>({id:this.opts.id.current,role:`presentation`,hidden:!this.shouldRender||void 0,"data-value":this.trueValue,[xi.group]:``,...this.attachment}));get props(){return z(this.#r)}set props(e){D(this.#r,e)}},Fi=class e{static create(t){return new e(t,ki.get())}opts;group;attachment;constructor(e,t){this.opts=e,this.group=t,this.attachment=vt(this.opts.ref,e=>this.group.headingNode=e)}#e=A(()=>({id:this.opts.id.current,[xi[`group-heading`]]:``,...this.attachment}));get props(){return z(this.#e)}set props(e){D(this.#e,e)}},Ii=class e{static create(t){return new e(t,ki.get())}opts;group;attachment;constructor(e,t){this.opts=e,this.group=t,this.attachment=vt(this.opts.ref)}#e=A(()=>({id:this.opts.id.current,role:`group`,[xi[`group-items`]]:``,"aria-labelledby":this.group.headingNode?.id??void 0,...this.attachment}));get props(){return z(this.#e)}set props(e){D(this.#e,e)}},Li=class e{static create(t){return new e(t,Di.get())}opts;root;attachment;#e=A(()=>{let e=this.root.viewportNode?.querySelector(`${Ti}[${bi}="${yi(this.root.opts.value.current)}"]`);if(e!=null)return e.getAttribute(`id`)??void 0});constructor(e,t){this.opts=e,this.root=t,this.attachment=vt(this.opts.ref,e=>this.root.inputNode=e),mt(()=>this.opts.ref.current,()=>{let e=this.opts.ref.current;e&&this.opts.autofocus.current&&pn(10,()=>e.focus())}),mt(()=>this.opts.value.current,()=>{this.root.commandState.search!==this.opts.value.current&&this.root.setState(`search`,this.opts.value.current)})}#t=A(()=>({id:this.opts.id.current,type:`text`,[xi.input]:``,autocomplete:`off`,autocorrect:`off`,spellcheck:!1,"aria-autocomplete":`list`,role:`combobox`,"aria-expanded":_t(!0),"aria-controls":this.root.viewportNode?.id??void 0,"aria-labelledby":this.root.labelNode?.id??void 0,"aria-activedescendant":z(this.#e),...this.attachment}));get props(){return z(this.#t)}set props(e){D(this.#t,e)}},Ri=class e{static create(t){let n=ki.getOr(null);return new e({...t,group:n},Di.get())}opts;root;attachment;#e=null;#t=A(()=>this.opts.forceMount.current||this.#e?.opts.forceMount.current===!0);#n=A(()=>{if(this.opts.ref.current,z(this.#t)||this.root.opts.shouldFilter.current===!1||!this.root.commandState.search)return!0;let e=this.root.commandState.filtered.items.get(this.trueValue);return e!==void 0&&e>0});get shouldRender(){return z(this.#n)}set shouldRender(e){D(this.#n,e)}#r=A(()=>this.root.opts.value.current===this.trueValue&&this.trueValue!==``);get isSelected(){return z(this.#r)}set isSelected(e){D(this.#r,e)}#i=R(``);get trueValue(){return z(this.#i)}set trueValue(e){D(this.#i,e,!0)}constructor(e,t){this.opts=e,this.root=t,this.#e=ki.getOr(null),this.trueValue=e.value.current,this.attachment=vt(this.opts.ref),mt([()=>this.trueValue,()=>this.#e?.trueValue,()=>this.opts.forceMount.current],()=>{if(!this.opts.forceMount.current&&this.trueValue)return this.root.registerItem(this.trueValue,this.#e?.trueValue)}),mt([()=>this.opts.value.current,()=>this.opts.ref.current],()=>{this.opts.value.current?this.trueValue=this.opts.value.current:this.opts.ref.current?.textContent&&(this.trueValue=this.opts.ref.current.textContent.trim()),this.trueValue&&(this.root.registerValue(this.trueValue,e.keywords.current.map(e=>e.trim())),this.opts.ref.current?.setAttribute(bi,this.trueValue))}),this.onclick=this.onclick.bind(this),this.onpointermove=this.onpointermove.bind(this)}#a(){this.opts.disabled.current||(this.#o(),this.opts.onSelect?.current())}#o(){this.opts.disabled.current||this.root.setValue(this.trueValue,!0)}onpointermove(e){this.opts.disabled.current||this.root.opts.disablePointerSelection.current||this.#o()}onclick(e){this.opts.disabled.current||this.#a()}#s=A(()=>({id:this.opts.id.current,"aria-disabled":_t(this.opts.disabled.current),"aria-selected":_t(this.isSelected),"data-disabled":pt(this.opts.disabled.current),"data-selected":pt(this.isSelected),"data-value":this.trueValue,"data-group":this.#e?.trueValue,[xi.item]:``,role:`option`,onpointermove:this.onpointermove,onclick:this.onclick,...this.attachment}));get props(){return z(this.#s)}set props(e){D(this.#s,e)}},zi=class e{static create(t){return Oi.set(new e(t,Di.get()))}opts;root;attachment;constructor(e,t){this.opts=e,this.root=t,this.attachment=vt(this.opts.ref)}#e=A(()=>({id:this.opts.id.current,role:`listbox`,"aria-label":this.opts.ariaLabel.current,[xi.list]:``,...this.attachment}));get props(){return z(this.#e)}set props(e){D(this.#e,e)}},Bi=class e{static create(t){return new e(t,Di.get())}opts;root;attachment;constructor(e,t){this.opts=e,this.root=t,this.attachment=vt(this.opts.ref,e=>this.root.labelNode=e)}#e=A(()=>({id:this.opts.id.current,[xi[`input-label`]]:``,for:this.opts.for?.current,style:Nt,...this.attachment}));get props(){return z(this.#e)}set props(e){D(this.#e,e)}},Vi=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`children`]),Hi=l(`<label><!></label>`);function Ui(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),c=I(t,Vi),l=Bi.create({id:J(()=>a()),ref:J(()=>s(),e=>s(e))}),d=A(()=>q(c,l.props));var f=Hi();F(f,()=>({...z(d)}));var p=L(f);i(p,()=>t.children??u),N(f),o(e,f),r()}var Wi=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`value`,`onValueChange`,`onStateChange`,`loop`,`shouldFilter`,`filter`,`label`,`vimBindings`,`disablePointerSelection`,`disableInitialScroll`,`columns`,`children`,`child`]),Gi=l(`<!> <!>`,1),Ki=l(`<div><!> <!></div>`);function qi(e,a){let s=U();H(a,!0);let l=e=>{Ui(e,{children:(e,r)=>{t();var i=n();V(()=>d(i,b())),o(e,i)},$$slots:{default:!0}})},f=w(a,`id`,19,()=>X(s)),p=w(a,`ref`,15,null),m=w(a,`value`,15,``),h=w(a,`onValueChange`,3,Y),g=w(a,`onStateChange`,3,Y),_=w(a,`loop`,3,!1),v=w(a,`shouldFilter`,3,!0),y=w(a,`filter`,3,ja),b=w(a,`label`,3,``),x=w(a,`vimBindings`,3,!0),S=w(a,`disablePointerSelection`,3,!1),C=w(a,`disableInitialScroll`,3,!1),T=w(a,`columns`,3,null),ee=I(a,Wi),D=ji.create({id:J(()=>f()),ref:J(()=>p(),e=>p(e)),filter:J(()=>y()),shouldFilter:J(()=>v()),loop:J(()=>_()),value:J(()=>m(),e=>{m()!==e&&(m(e),h()(e))}),vimBindings:J(()=>x()),disablePointerSelection:J(()=>S()),disableInitialScroll:J(()=>C()),onStateChange:J(()=>g()),columns:J(()=>T())}),O=e=>D.updateSelectedToIndex(e),k=e=>D.updateSelectedByGroup(e),te=e=>D.updateSelectedByItem(e),j=()=>D.getValidItems(),P=A(()=>q(ee,D.props));var ne={updateSelectedToIndex:O,updateSelectedByGroup:k,updateSelectedByItem:te,getValidItems:j},re=c(),ie=B(re),R=e=>{var t=Gi(),n=B(t);l(n);var r=E(n,2);i(r,()=>a.child,()=>({props:z(P)})),o(e,t)},ae=e=>{var t=Ki();F(t,()=>({...z(P)}));var n=L(t);l(n);var r=E(n,2);i(r,()=>a.children??u),N(t),o(e,t)};return M(ie,e=>{a.child?e(R):e(ae,-1)}),o(e,re),r(ne)}var Ji=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`children`,`child`,`forceMount`]),Yi=l(`<div><!></div>`);function Xi(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`forceMount`,3,!1),d=I(t,Ji),f=Ni.create({id:J(()=>a()),ref:J(()=>s(),e=>s(e)),forceMount:J(()=>l())}),p=A(()=>q(f.props,d));var m=c(),h=B(m),g=e=>{var n=c(),r=B(n),a=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(p)})),o(e,n)},s=e=>{var n=Yi();F(n,()=>({...z(p)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(r,e=>{t.child?e(a):e(s,-1)}),o(e,n)};M(h,e=>{f.shouldRender&&e(g)}),o(e,m),r()}var Zi=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`value`,`forceMount`,`children`,`child`]),Qi=l(`<div><!></div>`);function $i(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`value`,3,``),d=w(t,`forceMount`,3,!1),f=I(t,Zi),p=Pi.create({id:J(()=>a()),ref:J(()=>s(),e=>s(e)),forceMount:J(()=>d()),value:J(()=>l())}),m=A(()=>q(f,p.props));var h=c(),g=B(h),_=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(m)})),o(e,n)},v=e=>{var n=Qi();F(n,()=>({...z(m)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(g,e=>{t.child?e(_):e(v,-1)}),o(e,h),r()}var ea=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`children`,`child`]),ta=l(`<div><!></div>`);function na(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=I(t,ea),d=Fi.create({id:J(()=>a()),ref:J(()=>s(),e=>s(e))}),f=A(()=>q(l,d.props));var p=c(),m=B(p),h=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(f)})),o(e,n)},g=e=>{var n=ta();F(n,()=>({...z(f)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(m,e=>{t.child?e(h):e(g,-1)}),o(e,p),r()}var ra=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`children`,`child`]),ia=l(`<div><!></div>`),aa=l(`<div style="display: contents;"><!></div>`);function oa(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=I(t,ra),d=Ii.create({id:J(()=>a()),ref:J(()=>s(),e=>s(e))}),f=A(()=>q(l,d.props));var p=aa(),m=L(p),h=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(f)})),o(e,n)},g=e=>{var n=ia();F(n,()=>({...z(f)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(m,e=>{t.child?e(h):e(g,-1)}),N(p),o(e,p),r()}var sa=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`autofocus`,`id`,`ref`,`child`]),ca=l(`<input/>`);function la(e,t){let n=U();H(t,!0);let a=w(t,`value`,15,``),s=w(t,`autofocus`,3,!1),l=w(t,`id`,19,()=>X(n)),u=w(t,`ref`,15,null),d=I(t,sa),f=Li.create({id:J(()=>l()),ref:J(()=>u(),e=>u(e)),value:J(()=>a(),e=>{a(e)}),autofocus:J(()=>s()??!1)}),p=A(()=>q(d,f.props));var m=c(),h=B(m),g=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(p)})),o(e,n)},_=e=>{var t=ca();F(t,()=>({...z(p)}),void 0,void 0,void 0,void 0,!0),O(t,a),o(e,t)};M(h,e=>{t.child?e(g):e(_,-1)}),o(e,m),r()}var ua=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`value`,`disabled`,`children`,`child`,`onSelect`,`forceMount`,`keywords`]),da=l(`<div><!></div>`),fa=l(`<div style="display: contents;" data-item-wrapper=""><!></div>`);function pa(t,n){let a=U();H(n,!0);let s=w(n,`id`,19,()=>X(a)),l=w(n,`ref`,15,null),d=w(n,`value`,3,``),f=w(n,`disabled`,3,!1),p=w(n,`onSelect`,3,Y),m=w(n,`forceMount`,3,!1),h=w(n,`keywords`,19,()=>[]),g=I(n,ua),_=Ri.create({id:J(()=>s()),ref:J(()=>l(),e=>l(e)),value:J(()=>d()),disabled:J(()=>f()),onSelect:J(()=>p()),forceMount:J(()=>m()),keywords:J(()=>h())}),v=A(()=>q(g,_.props));var y=c(),b=B(y);e(b,()=>_.root.key,e=>{var t=fa(),r=L(t),a=e=>{var t=c(),r=B(t),a=e=>{var t=c(),r=B(t);i(r,()=>n.child,()=>({props:z(v)})),o(e,t)},s=e=>{var t=da();F(t,()=>({...z(v)}));var r=L(t);i(r,()=>n.children??u),N(t),o(e,t)};M(r,e=>{n.child?e(a):e(s,-1)}),o(e,t)};M(r,e=>{_.shouldRender&&e(a)}),N(t),V(()=>k(t,`data-value`,_.trueValue)),o(e,t)}),o(t,y),r()}var ma=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`child`,`children`,`aria-label`]),ha=l(`<div><!></div>`);function ga(t,n){let a=U();H(n,!0);let s=w(n,`id`,19,()=>X(a)),l=w(n,`ref`,15,null),d=I(n,ma),f=zi.create({id:J(()=>s()),ref:J(()=>l(),e=>l(e)),ariaLabel:J(()=>n[`aria-label`]??`Suggestions...`)}),p=A(()=>q(d,f.props));var m=c(),h=B(m);e(h,()=>f.root._commandState.search===``,e=>{var t=c(),r=B(t),a=e=>{var t=c(),r=B(t);i(r,()=>n.child,()=>({props:z(p)})),o(e,t)},s=e=>{var t=ha();F(t,()=>({...z(p)}));var r=L(t);i(r,()=>n.children??u),N(t),o(e,t)};M(r,e=>{n.child?e(a):e(s,-1)}),o(e,t)}),o(t,m),r()}var _a=1,va=.9,ya=.8,ba=.17,xa=.1,Sa=.999,Ca=.9999,wa=.99,Ta=/[\\/_+.#"@[({&]/,Ea=/[\\/_+.#"@[({&]/g,Da=/[\s-]/,Oa=/[\s-]/g;function ka(e,t,n,r,i,a,o){if(a===t.length)return i===e.length?_a:wa;let s=`${i},${a}`;if(o[s]!==void 0)return o[s];let c=r.charAt(a),l=n.indexOf(c,i),u=0,d,f,p,m;for(;l>=0;)d=ka(e,t,n,r,l+1,a+1,o),d>u&&(l===i?d*=_a:Ta.test(e.charAt(l-1))?(d*=ya,p=e.slice(i,l-1).match(Ea),p&&i>0&&(d*=Sa**p.length)):Da.test(e.charAt(l-1))?(d*=va,m=e.slice(i,l-1).match(Oa),m&&i>0&&(d*=Sa**m.length)):(d*=ba,i>0&&(d*=Sa**(l-i))),e.charAt(l)!==t.charAt(a)&&(d*=Ca)),(d<xa&&n.charAt(l-1)===r.charAt(a+1)||r.charAt(a+1)===r.charAt(a)&&n.charAt(l-1)!==r.charAt(a))&&(f=ka(e,t,n,r,l+1,a+2,o),f*xa>d&&(d=f*xa)),d>u&&(u=d),l=n.indexOf(c,l+1);return o[s]=u,u}function Aa(e){return e.toLowerCase().replace(Oa,` `)}function ja(e,t,n){return e=n&&n.length>0?`${`${e} ${n?.join(` `)}`}`:e,ka(e,t,Aa(e),Aa(t),0,0,{})}function Ma(e,t){H(t,!0);let n=w(t,`open`,15,!1),a=w(t,`dir`,3,`ltr`),s=w(t,`onOpenChange`,3,Y),l=w(t,`onOpenChangeComplete`,3,Y),d=fn.create({variant:J(()=>`context-menu`),dir:J(()=>a()),onClose:()=>{n(!1),s()?.(!1)}});un.create({open:J(()=>n(),e=>{n(e),s()(e)}),onOpenChangeComplete:J(()=>l())},d),Zt(e,{children:(e,n)=>{var r=c(),a=B(r);i(a,()=>t.children??u),o(e,r)},$$slots:{default:!0}}),r()}var Na=new Set([`$$slots`,`$$events`,`$$legacy`,`child`,`children`,`ref`,`id`,`disabled`,`onSelect`,`closeOnSelect`]),Pa=l(`<div><!></div>`);function Fa(e,t){let n=U();H(t,!0);let a=w(t,`ref`,15,null),s=w(t,`id`,19,()=>X(n)),l=w(t,`disabled`,3,!1),d=w(t,`onSelect`,3,Y),f=w(t,`closeOnSelect`,3,!0),p=I(t,Na),m=Wt.create({id:J(()=>s()),disabled:J(()=>l()),onSelect:J(()=>d()),ref:J(()=>a(),e=>a(e)),closeOnSelect:J(()=>f())}),h=A(()=>q(p,m.props));var g=c(),_=B(g),v=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(h)})),o(e,n)},y=e=>{var n=Pa();F(n,()=>({...z(h)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(_,e=>{t.child?e(v):e(y,-1)}),o(e,g),r()}var Ia=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`child`,`children`,`ref`,`loop`,`onInteractOutside`,`onCloseAutoFocus`,`onOpenAutoFocus`,`preventScroll`,`side`,`sideOffset`,`align`,`onEscapeKeydown`,`forceMount`,`trapFocus`,`style`]),La=l(`<div><div><!></div></div>`);function Ra(e,t){H(t,!0);let n=w(t,`id`,19,Kt),a=w(t,`ref`,15,null),s=w(t,`loop`,3,!0),l=w(t,`onInteractOutside`,3,Y),d=w(t,`onCloseAutoFocus`,3,Y),f=w(t,`onOpenAutoFocus`,3,Y),p=w(t,`preventScroll`,3,!0),m=w(t,`side`,3,`right`),h=w(t,`sideOffset`,3,2),g=w(t,`align`,3,`start`),_=w(t,`onEscapeKeydown`,3,Y),v=w(t,`forceMount`,3,!1),y=w(t,`trapFocus`,3,!1),b=I(t,Ia),x=Yt.create({id:J(()=>n()),loop:J(()=>s()),ref:J(()=>a(),e=>a(e)),onCloseAutoFocus:J(()=>d())}),S=A(()=>q(b,x.props,{side:m(),sideOffset:h(),align:g(),onOpenAutoFocus:f(),isValidEvent:ee,trapFocus:y(),loop:s(),id:n(),ref:x.opts.ref,preventScroll:p(),onInteractOutside:C,onEscapeKeydown:T,shouldRender:x.shouldRender}));function C(e){if(l()(e),!e.defaultPrevented){if(e.target&&e.target instanceof Element){let t=`[${x.parentMenu.root.getBitsAttr(`sub-content`)}]`;if(e.target.closest(t))return}x.parentMenu.onClose()}}function T(e){_()(e),!e.defaultPrevented&&x.parentMenu.onClose()}function ee(e){if(`button`in e&&e.button===2){let t=e.target;return t?t.closest(`[${an}]`)!==x.parentMenu.triggerNode:!1}return!1}var E=c(),D=B(E),O=e=>{cn(e,se(()=>z(S),()=>x.popperProps,{get enabled(){return x.parentMenu.opts.open.current},popper:(e,n)=>{let r=()=>(n?.()).props,a=()=>(n?.()).wrapperProps,s=A(()=>q(r(),{style:rn(`context-menu`)},{style:t.style}));var l=c(),d=B(l),f=e=>{var n=c(),r=B(n);{let e=A(()=>({props:z(s),wrapperProps:a(),...x.snippetProps}));i(r,()=>t.child,()=>z(e))}o(e,n)},p=e=>{var n=La();F(n,()=>({...a()}));var r=L(n);F(r,()=>({...z(s)}));var c=L(r);i(c,()=>t.children??u),N(r),N(n),o(e,n)};M(d,e=>{t.child?e(f):e(p,-1)}),o(e,l)},$$slots:{popper:!0}}))},k=e=>{nn(e,se(()=>z(S),()=>x.popperProps,{get open(){return x.parentMenu.opts.open.current},popper:(e,n)=>{let r=()=>(n?.()).props,a=()=>(n?.()).wrapperProps,s=A(()=>q(r(),{style:rn(`context-menu`)},{style:t.style}));var l=c(),d=B(l),f=e=>{var n=c(),r=B(n);{let e=A(()=>({props:z(s),wrapperProps:a(),...x.snippetProps}));i(r,()=>t.child,()=>z(e))}o(e,n)},p=e=>{var n=La();F(n,()=>({...a()}));var r=L(n);F(r,()=>({...z(s)}));var c=L(r);i(c,()=>t.children??u),N(r),N(n),o(e,n)};M(d,e=>{t.child?e(f):e(p,-1)}),o(e,l)},$$slots:{popper:!0}}))};M(D,e=>{v()?e(O):v()||e(k,1)}),o(e,E),r()}var za=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`child`,`children`,`disabled`]),Ba=l(`<div><!></div>`);function Va(e,t){H(t,!0);let n=w(t,`id`,19,Kt),s=w(t,`ref`,15,null),l=w(t,`disabled`,3,!1),d=I(t,za),f=tn.create({id:J(()=>n()),disabled:J(()=>l()),ref:J(()=>s(),e=>s(e))}),p=A(()=>q(d,f.props,{style:{pointerEvents:`auto`}},{style:t.style,tabindex:t.tabindex}));var m=c(),h=B(m);a(h,()=>on,(e,r)=>{r(e,{get id(){return n()},get virtualEl(){return f.virtualElement},get ref(){return f.opts.ref},children:(e,n)=>{var r=c(),a=B(r),s=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(p)})),o(e,n)},l=e=>{var n=Ba();F(n,()=>({...z(p)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(a,e=>{t.child?e(s):e(l,-1)}),o(e,r)},$$slots:{default:!0}})}),o(e,m),r()}function Ha(e,t){H(t,!0);let n=w(t,`open`,15,!1),a=w(t,`dir`,3,`ltr`),s=w(t,`onOpenChange`,3,Y),l=w(t,`onOpenChangeComplete`,3,Y),d=w(t,`_internal_variant`,3,`dropdown-menu`),f=w(t,`_internal_should_skip_exit_animation`,3,void 0),p=fn.create({variant:J(()=>d()),dir:J(()=>a()),onClose:()=>{n(!1),s()(!1)},shouldSkipExitAnimation:()=>f()?.()??!1});un.create({open:J(()=>n(),e=>{n(e),s()(e)}),onOpenChangeComplete:J(()=>l())},p),Zt(e,{children:(e,n)=>{var r=c(),a=B(r);i(a,()=>t.children??u),o(e,r)},$$slots:{default:!0}}),r()}var Ua=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`child`,`children`,`ref`,`loop`,`onInteractOutside`,`onEscapeKeydown`,`onCloseAutoFocus`,`forceMount`,`trapFocus`,`style`]),Wa=l(`<div><div><!></div></div>`);function Ga(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`loop`,3,!0),d=w(t,`onInteractOutside`,3,Y),f=w(t,`onEscapeKeydown`,3,Y),p=w(t,`onCloseAutoFocus`,3,Y),m=w(t,`forceMount`,3,!1),h=w(t,`trapFocus`,3,!1),g=I(t,Ua),_=Yt.create({id:J(()=>a()),loop:J(()=>l()),ref:J(()=>s(),e=>s(e)),onCloseAutoFocus:J(()=>p())}),v=A(()=>q(g,_.props));function y(e){if(_.handleInteractOutside(e),!e.defaultPrevented&&(d()(e),!e.defaultPrevented)){if(e.target&&e.target instanceof Element){let t=`[${_.parentMenu.root.getBitsAttr(`sub-content`)}]`;if(e.target.closest(t))return}_.parentMenu.onClose()}}function b(e){f()(e),!e.defaultPrevented&&_.parentMenu.onClose()}var x=c(),S=B(x),C=e=>{cn(e,se(()=>z(v),()=>_.popperProps,{get ref(){return _.opts.ref},get enabled(){return _.parentMenu.opts.open.current},onInteractOutside:y,onEscapeKeydown:b,get trapFocus(){return h()},get loop(){return l()},forceMount:!0,get id(){return a()},get shouldRender(){return _.shouldRender},popper:(e,n)=>{let r=()=>(n?.()).props,a=()=>(n?.()).wrapperProps,s=A(()=>q(r(),{style:rn(`dropdown-menu`)},{style:t.style}));var l=c(),d=B(l),f=e=>{var n=c(),r=B(n);{let e=A(()=>({props:z(s),wrapperProps:a(),..._.snippetProps}));i(r,()=>t.child,()=>z(e))}o(e,n)},p=e=>{var n=Wa();F(n,()=>({...a()}));var r=L(n);F(r,()=>({...z(s)}));var c=L(r);i(c,()=>t.children??u),N(r),N(n),o(e,n)};M(d,e=>{t.child?e(f):e(p,-1)}),o(e,l)},$$slots:{popper:!0}}))},T=e=>{nn(e,se(()=>z(v),()=>_.popperProps,{get ref(){return _.opts.ref},get open(){return _.parentMenu.opts.open.current},onInteractOutside:y,onEscapeKeydown:b,get trapFocus(){return h()},get loop(){return l()},forceMount:!1,get id(){return a()},get shouldRender(){return _.shouldRender},popper:(e,n)=>{let r=()=>(n?.()).props,a=()=>(n?.()).wrapperProps,s=A(()=>q(r(),{style:rn(`dropdown-menu`)},{style:t.style}));var l=c(),d=B(l),f=e=>{var n=c(),r=B(n);{let e=A(()=>({props:z(s),wrapperProps:a(),..._.snippetProps}));i(r,()=>t.child,()=>z(e))}o(e,n)},p=e=>{var n=Wa();F(n,()=>({...a()}));var r=L(n);F(r,()=>({...z(s)}));var c=L(r);i(c,()=>t.children??u),N(r),N(n),o(e,n)};M(d,e=>{t.child?e(f):e(p,-1)}),o(e,l)},$$slots:{popper:!0}}))};M(S,e=>{m()?e(C):m()||e(T,1)}),o(e,x),r()}var Ka=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`child`,`children`,`disabled`,`type`]),qa=l(`<button><!></button>`);function Ja(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`disabled`,3,!1),d=w(t,`type`,3,`button`),f=I(t,Ka),p=Xt.create({id:J(()=>a()),disabled:J(()=>l()??!1),ref:J(()=>s(),e=>s(e))}),m=A(()=>q(f,p.props,{type:d()}));on(e,{get id(){return a()},get ref(){return p.opts.ref},children:(e,n)=>{var r=c(),a=B(r),s=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(m)})),o(e,n)},l=e=>{var n=qa();F(n,()=>({...z(m)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(a,e=>{t.child?e(s):e(l,-1)}),o(e,r)},$$slots:{default:!0}}),r()}var Ya=ft({component:`menubar`,parts:[`root`,`trigger`,`content`]}),Xa=new jt(`Menubar.Root`),Za=new jt(`Menubar.Menu`),Qa=class e{static create(t){return Xa.set(new e(t))}opts;rovingFocusGroup;attachment;#e=R(!1);get wasOpenedByKeyboard(){return z(this.#e)}set wasOpenedByKeyboard(e){D(this.#e,e,!0)}#t=R(P([]));get triggerIds(){return z(this.#t)}set triggerIds(e){D(this.#t,e,!0)}#n=R(null);get skipExitAnimationForMenuValue(){return z(this.#n)}set skipExitAnimationForMenuValue(e){D(this.#n,e,!0)}valueToChangeHandler=new Map;constructor(e){this.opts=e,this.attachment=vt(this.opts.ref),this.rovingFocusGroup=new kt({rootNode:this.opts.ref,candidateAttr:Ya.trigger,loop:this.opts.loop,orientation:J(()=>`horizontal`)})}registerTrigger=e=>(this.triggerIds.push(e),()=>{this.triggerIds=this.triggerIds.filter(t=>t!==e)});registerMenu=(e,t)=>(this.valueToChangeHandler.set(e,t),()=>{this.valueToChangeHandler.delete(e)});updateValue=e=>{let t=this.opts.value.current,n=!!(t&&e&&t!==e);n&&(this.skipExitAnimationForMenuValue=t);let r=this.valueToChangeHandler.get(t)?.current,i=this.valueToChangeHandler.get(e)?.current;this.opts.value.current=e,r&&t!==e&&r(!1),i&&i(!0),n&&Ut(()=>{this.skipExitAnimationForMenuValue=null})};getTriggers=()=>{let e=this.opts.ref.current;return e?Array.from(e.querySelectorAll(Ya.selector(`trigger`))):[]};onMenuOpen=(e,t)=>{this.updateValue(e),this.rovingFocusGroup.setCurrentTabStopId(t)};onMenuClose=()=>{this.updateValue(``)};onMenuToggle=e=>{this.updateValue(this.opts.value.current?``:e)};#r=A(()=>({id:this.opts.id.current,role:`menubar`,[Ya.root]:``,...this.attachment}));get props(){return z(this.#r)}set props(e){D(this.#r,e)}},$a=class e{static create(t){return Za.set(new e(t,Xa.get()))}opts;root;#e=A(()=>this.root.opts.value.current===this.opts.value.current);get open(){return z(this.#e)}set open(e){D(this.#e,e)}wasOpenedByKeyboard=!1;#t=R(null);get triggerNode(){return z(this.#t)}set triggerNode(e){D(this.#t,e,!0)}#n=A(()=>this.triggerNode?.id);get triggerId(){return z(this.#n)}set triggerId(e){D(this.#n,e)}#r=A(()=>this.contentNode?.id);get contentId(){return z(this.#r)}set contentId(e){D(this.#r,e)}#i=R(null);get contentNode(){return z(this.#i)}set contentNode(e){D(this.#i,e,!0)}constructor(e,t){this.opts=e,this.root=t,mt(()=>this.open,()=>{this.open||(this.wasOpenedByKeyboard=!1)}),ae(()=>this.root.registerMenu(this.opts.value.current,e.onOpenChange))}getTriggerNode(){return this.triggerNode}toggleMenu(){this.root.onMenuToggle(this.opts.value.current)}openMenu(){this.root.onMenuOpen(this.opts.value.current,this.triggerNode?.id??``)}},eo=class e{static create(t){return new e(t,Za.get())}opts;menu;root;attachment;#e=R(!1);get isFocused(){return z(this.#e)}set isFocused(e){D(this.#e,e,!0)}#t=R(0);constructor(e,t){this.opts=e,this.menu=t,this.root=t.root,this.attachment=vt(this.opts.ref,e=>this.menu.triggerNode=e),ae(()=>this.root.registerTrigger(e.id.current)),re(()=>{this.root.triggerIds.length&&D(this.#t,this.root.rovingFocusGroup.getTabIndex(this.menu.getTriggerNode()),!0)})}onpointerdown=e=>{!this.opts.disabled.current&&e.button===0&&e.ctrlKey===!1&&(this.menu.open||e.preventDefault(),this.menu.toggleMenu())};onpointerenter=()=>{this.root.opts.value.current&&!this.menu.open&&(this.menu.openMenu(),this.menu.getTriggerNode()?.focus())};onkeydown=e=>{this.opts.disabled.current||e.key!==`Tab`&&((e.key===`Enter`||e.key===` `)&&this.root.onMenuToggle(this.menu.opts.value.current),e.key===`ArrowDown`&&this.menu.openMenu(),(e.key===`Enter`||e.key===` `||e.key===`ArrowDown`)&&(this.menu.wasOpenedByKeyboard=!0,e.preventDefault()),this.root.rovingFocusGroup.handleKeydown(this.menu.getTriggerNode(),e))};onfocus=()=>{this.isFocused=!0};onblur=()=>{this.isFocused=!1};#n=A(()=>({type:`button`,role:`menuitem`,id:this.opts.id.current,"aria-haspopup":`menu`,"aria-expanded":_t(this.menu.open),"aria-controls":this.menu.open?this.menu.contentId:void 0,"data-highlighted":this.isFocused?``:void 0,"data-state":ht(this.menu.open),"data-disabled":pt(this.opts.disabled.current),"data-menu-value":this.menu.opts.value.current,disabled:this.opts.disabled.current?!0:void 0,tabindex:z(this.#t),[Ya.trigger]:``,onpointerdown:this.onpointerdown,onpointerenter:this.onpointerenter,onkeydown:this.onkeydown,onfocus:this.onfocus,onblur:this.onblur,...this.attachment}));get props(){return z(this.#n)}set props(e){D(this.#n,e)}},to=class e{static create(t){return new e(t,Za.get())}opts;menu;root;attachment;constructor(e,t){this.opts=e,this.menu=t,this.root=t.root,this.attachment=vt(this.opts.ref,e=>this.menu.contentNode=e)}onCloseAutoFocus=e=>{this.opts.onCloseAutoFocus.current?.(e),e.defaultPrevented};onFocusOutside=e=>{let t=e.target;this.root.getTriggers().some(e=>e.contains(t))&&e.preventDefault(),this.opts.onFocusOutside.current(e)};onInteractOutside=e=>{this.opts.onInteractOutside.current(e)};onOpenAutoFocus=e=>{this.opts.onOpenAutoFocus.current(e),!e.defaultPrevented&&Ut(()=>this.opts.ref.current?.focus())};onkeydown=e=>{if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;let t=e.target,n=t.hasAttribute(`data-menu-sub-trigger`),r=t.closest(`[data-menu-content]`)!==e.currentTarget,i=(this.root.opts.dir.current===`rtl`?Tt:Et)===e.key;if(!i&&n||r&&i)return;let a=this.root.getTriggers().filter(e=>!e.disabled).map(e=>({value:e.getAttribute(`data-menu-value`),triggerId:e.id??``}));i&&a.reverse();let o=a.map(({value:e})=>e),s=this.root.opts.value.current;if(!s)return;let c=o.indexOf(s);if(c===-1)return;a=this.root.opts.loop.current?Lt(a,c+1):a.slice(c+1);let[l]=a;l&&(this.menu.root.onMenuOpen(l.value,l.triggerId),e.preventDefault())};#e=A(()=>({id:this.opts.id.current,"aria-labelledby":this.menu.triggerId,style:rn(`menubar`),onkeydown:this.onkeydown,"data-menu-content":``,[Ya.content]:``,...this.attachment}));get props(){return z(this.#e)}set props(e){D(this.#e,e)}popperProps={onCloseAutoFocus:this.onCloseAutoFocus,onFocusOutside:this.onFocusOutside,onInteractOutside:this.onInteractOutside,onOpenAutoFocus:this.onOpenAutoFocus}},no=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`children`,`child`,`ref`,`value`,`dir`,`loop`,`onValueChange`]),ro=l(`<div><!></div>`);function io(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`value`,15,``),d=w(t,`dir`,3,`ltr`),f=w(t,`loop`,3,!0),p=w(t,`onValueChange`,3,Y),m=I(t,no),h=Qa.create({id:J(()=>a()),value:J(()=>l(),e=>{l(e),p()?.(e)}),dir:J(()=>d()),loop:J(()=>f()),ref:J(()=>s(),e=>s(e))}),g=A(()=>q(m,h.props));var _=c(),v=B(_),y=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(g)})),o(e,n)},b=e=>{var n=ro();F(n,()=>({...z(g)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(v,e=>{t.child?e(y):e(b,-1)}),o(e,_),r()}var ao=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`onOpenChange`]);function oo(e,t){let n=U();H(t,!0);let i=w(t,`value`,19,()=>X(n)),a=w(t,`onOpenChange`,3,Y),o=I(t,ao),s=$a.create({value:J(()=>i()),onOpenChange:J(()=>a())});Ha(e,se({get open(){return s.open},onOpenChange:e=>{e||s.root.onMenuClose()},get dir(){return s.root.opts.dir.current},_internal_variant:`menubar`},()=>o,{_internal_should_skip_exit_animation:()=>s.root.skipExitAnimationForMenuValue===s.opts.value.current})),r()}var so=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`child`,`children`,`ref`,`loop`,`onInteractOutside`,`onEscapeKeydown`,`onCloseAutoFocus`,`forceMount`,`style`]),co=l(`<div><div><!></div></div>`);function lo(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`loop`,3,!0),d=w(t,`onInteractOutside`,3,Y),f=w(t,`onEscapeKeydown`,3,Y),p=w(t,`onCloseAutoFocus`,3,Y),m=w(t,`forceMount`,3,!1),h=I(t,so),g=Yt.create({id:J(()=>a()),loop:J(()=>l()),ref:J(()=>s(),e=>s(e)),onCloseAutoFocus:J(()=>p())}),_=A(()=>q(h,g.props,{style:{outline:`none`}}));function v(e){if(d()(e),!e.defaultPrevented){if(e.target&&e.target instanceof Element){let t=`[${g.parentMenu.root.getBitsAttr(`sub-content`)}]`;if(e.target.closest(t))return}g.parentMenu.onClose()}}function y(e){f()(e),!e.defaultPrevented&&g.parentMenu.onClose()}var b=c(),x=B(b),S=e=>{cn(e,se(()=>z(_),()=>g.popperProps,{get ref(){return g.opts.ref},get enabled(){return g.parentMenu.opts.open.current},onInteractOutside:v,onEscapeKeydown:y,trapFocus:!0,get loop(){return l()},forceMount:!0,get id(){return a()},get shouldRender(){return g.shouldRender},popper:(e,n)=>{let r=()=>(n?.()).props,a=()=>(n?.()).wrapperProps,s=A(()=>q(r(),{style:{outline:`none`,...rn(`menu`)}},{style:t.style}));var l=c(),d=B(l),f=e=>{var n=c(),r=B(n);{let e=A(()=>({props:z(s),wrapperProps:a(),...g.snippetProps}));i(r,()=>t.child,()=>z(e))}o(e,n)},p=e=>{var n=co();F(n,()=>({...a()}));var r=L(n);F(r,()=>({...z(s)}));var c=L(r);i(c,()=>t.children??u),N(r),N(n),o(e,n)};M(d,e=>{t.child?e(f):e(p,-1)}),o(e,l)},$$slots:{popper:!0}}))},C=e=>{nn(e,se(()=>z(_),()=>g.popperProps,{get ref(){return g.opts.ref},get open(){return g.parentMenu.opts.open.current},onInteractOutside:v,onEscapeKeydown:y,trapFocus:!0,get loop(){return l()},forceMount:!1,get id(){return a()},get shouldRender(){return g.shouldRender},popper:(e,n)=>{let r=()=>(n?.()).props,a=()=>(n?.()).wrapperProps,s=A(()=>q(r(),{style:{outline:`none`,...rn(`menu`)}},{style:t.style}));var l=c(),d=B(l),f=e=>{var n=c(),r=B(n);{let e=A(()=>({props:z(s),wrapperProps:a(),...g.snippetProps}));i(r,()=>t.child,()=>z(e))}o(e,n)},p=e=>{var n=co();F(n,()=>({...a()}));var r=L(n);F(r,()=>({...z(s)}));var c=L(r);i(c,()=>t.children??u),N(r),N(n),o(e,n)};M(d,e=>{t.child?e(f):e(p,-1)}),o(e,l)},$$slots:{popper:!0}}))};M(x,e=>{m()?e(S):m()||e(C,1)}),o(e,b),r()}var uo=new Set([`$$slots`,`$$events`,`$$legacy`,`ref`,`interactOutsideBehavior`,`id`,`onInteractOutside`,`onFocusOutside`,`onCloseAutoFocus`,`onOpenAutoFocus`]);function fo(e,t){let n=U();H(t,!0);let i=w(t,`ref`,15,null),a=w(t,`interactOutsideBehavior`,3,`close`),o=w(t,`id`,19,()=>X(n)),s=w(t,`onInteractOutside`,3,Y),c=w(t,`onFocusOutside`,3,Y),l=w(t,`onCloseAutoFocus`,3,Y),u=w(t,`onOpenAutoFocus`,3,Y),d=I(t,uo),f=to.create({id:J(()=>o()),interactOutsideBehavior:J(()=>a()),ref:J(()=>i(),e=>i(e)),onInteractOutside:J(()=>s()),onFocusOutside:J(()=>c()),onCloseAutoFocus:J(()=>l()),onOpenAutoFocus:J(()=>u())}),p=A(()=>q(d,f.props));lo(e,se(()=>z(p),()=>f.popperProps,{preventScroll:!1,get ref(){return i()},set ref(e){i(e)}})),r()}var po=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`disabled`,`children`,`child`,`ref`]),mo=l(`<button><!></button>`);function ho(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`disabled`,3,!1),l=w(t,`ref`,15,null),d=I(t,po),f=eo.create({id:J(()=>a()),disabled:J(()=>s()??!1),ref:J(()=>l(),e=>l(e))}),p=Xt.create(f.opts),m=vt(e=>p.parentMenu.triggerNode=e),h=A(()=>q(d,f.props,{...m}));on(e,{get id(){return a()},get ref(){return f.opts.ref},children:(e,n)=>{var r=c(),a=B(r),s=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(h)})),o(e,n)},l=e=>{var n=mo();F(n,()=>({...z(h)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(a,e=>{t.child?e(s):e(l,-1)}),o(e,r)},$$slots:{default:!0}}),r()}var go=[`INPUT`,`TEXTAREA`];function _o(e,t,n,r){if(!t||r.enableIgnoredElement&&go.includes(t.nodeName))return null;let{arrowKeyOptions:i=`both`,candidateSelector:a,itemsArray:o=[],loop:s=!0,dir:c=`ltr`,preventScroll:l=!0,focus:u=!1}=r,[d,f,p,m,h,g]=[e.key===`ArrowRight`,e.key===`ArrowLeft`,e.key===`ArrowUp`,e.key===`ArrowDown`,e.key===`Home`,e.key===`End`],_=p||m,v=d||f;if(!h&&!g&&(!_&&!v||i===`vertical`&&v||i===`horizontal`&&_))return null;let y=n?Array.from(n.querySelectorAll(a)):o;if(!y.length)return null;l&&e.preventDefault();let b=null;return v||_?b=vo(y,t,{goForward:_?m:c===`ltr`?d:f,loop:s}):h?b=y.at(0)||null:g&&(b=y.at(-1)||null),u&&b?.focus(),b}function vo(e,t,{goForward:n,loop:r},i=e.length){if(--i===0)return null;let a=e.indexOf(t),o=n?a+1:a-1;if(!r&&(o<0||o>=e.length))return null;let s=e[(o+e.length)%e.length];return s?s.hasAttribute(`disabled`)&&s.getAttribute(`disabled`)!==`false`?vo(e,s,{goForward:n,loop:r},i):s:null}var yo=ft({component:`navigation-menu`,parts:[`root`,`sub`,`item`,`list`,`trigger`,`content`,`link`,`viewport`,`menu`,`indicator`]}),bo=new jt(`NavigationMenu.Root`),xo=new jt(`NavigationMenu.Item`),So=new jt(`NavigationMenu.List`),Co=new jt(`NavigationMenu.Content`),wo=new jt(`NavigationMenu.Sub`),To=class e{static create(t){return bo.set(new e(t))}opts;indicatorTrackRef=Ot(null);viewportRef=Ot(null);viewportContent=new xt;onTriggerEnter;onTriggerLeave=Y;onContentEnter=Y;onContentLeave=Y;onItemSelect;onItemDismiss;activeItem=null;prevActiveItem=null;constructor(e){this.opts=e,this.onTriggerEnter=e.onTriggerEnter,this.onTriggerLeave=e.onTriggerLeave??Y,this.onContentEnter=e.onContentEnter??Y,this.onContentLeave=e.onContentLeave??Y,this.onItemDismiss=e.onItemDismiss,this.onItemSelect=e.onItemSelect}setActiveItem=e=>{this.prevActiveItem=this.activeItem,this.activeItem=e}},Eo=class e{static create(t){return new e(t)}opts;attachment;provider;previousValue=Ot(``);isDelaySkipped;#e=A(()=>this.opts?.value?.current!==``||this.isDelaySkipped.current?150:this.opts.delayDuration.current);constructor(e){this.opts=e,this.attachment=vt(this.opts.ref),this.isDelaySkipped=dn(!1,{afterMs:this.opts.skipDelayDuration.current,getWindow:()=>zt(e.ref.current)}),this.provider=To.create({value:this.opts.value,previousValue:this.previousValue,dir:this.opts.dir,orientation:this.opts.orientation,rootNavigationMenuRef:this.opts.ref,isRootMenu:!0,onTriggerEnter:(e,t)=>{this.#n(e,t)},onTriggerLeave:this.#r,onContentEnter:this.#i,onContentLeave:this.#a,onItemSelect:this.#o,onItemDismiss:this.#s})}#t=yt((e,t)=>{typeof e==`string`&&this.setValue(e,t)},()=>z(this.#e));#n=(e,t)=>{this.#t(e,t)};#r=()=>{this.isDelaySkipped.current=!1,this.#t(``,null)};#i=()=>{this.#t(void 0,null)};#a=()=>{this.provider.activeItem&&this.provider.activeItem.opts.openOnHover.current===!1||this.#t(``,null)};#o=(e,t)=>{this.setValue(e,t)};#s=()=>{this.setValue(``,null)};setValue=(e,t)=>{this.previousValue.current=this.opts.value.current,this.opts.value.current=e,this.provider.setActiveItem(t),e===``&&(this.previousValue.current=``)};#c=A(()=>({id:this.opts.id.current,"data-orientation":this.opts.orientation.current,dir:this.opts.dir.current,[yo.root]:``,[yo.menu]:``,...this.attachment}));get props(){return z(this.#c)}set props(e){D(this.#c,e)}},Do=class e{static create(t){return So.set(new e(t,bo.get()))}wrapperId=Ot(Kt());wrapperRef=Ot(null);opts;context;attachment;wrapperAttachment=vt(this.wrapperRef,e=>this.context.indicatorTrackRef.current=e);#e=R([]);get listTriggers(){return z(this.#e)}set listTriggers(e){D(this.#e,e)}rovingFocusGroup;#t=R(!1);get wrapperMounted(){return z(this.#t)}set wrapperMounted(e){D(this.#t,e,!0)}constructor(e,t){this.opts=e,this.context=t,this.attachment=vt(this.opts.ref),this.rovingFocusGroup=new kt({rootNode:e.ref,candidateSelector:`${yo.selector(`trigger`)}:not([data-disabled]), ${yo.selector(`link`)}:not([data-disabled])`,loop:J(()=>!1),orientation:this.context.opts.orientation})}registerTrigger(e){return e&&this.listTriggers.push(e),()=>{this.listTriggers=this.listTriggers.filter(t=>t.id!==e.id)}}#n=A(()=>({id:this.wrapperId.current,...this.wrapperAttachment}));get wrapperProps(){return z(this.#n)}set wrapperProps(e){D(this.#n,e)}#r=A(()=>({id:this.opts.id.current,"data-orientation":this.context.opts.orientation.current,[yo.list]:``,...this.attachment}));get props(){return z(this.#r)}set props(e){D(this.#r,e)}},Oo=class e{static create(t){return xo.set(new e(t,So.get()))}opts;attachment;listContext;#e=R(null);get contentNode(){return z(this.#e)}set contentNode(e){D(this.#e,e,!0)}#t=R(null);get triggerNode(){return z(this.#t)}set triggerNode(e){D(this.#t,e,!0)}#n=R(null);get focusProxyNode(){return z(this.#n)}set focusProxyNode(e){D(this.#n,e,!0)}restoreContentTabOrder=Y;wasEscapeClose=!1;#r=A(()=>this.contentNode?.id);get contentId(){return z(this.#r)}set contentId(e){D(this.#r,e)}#i=A(()=>this.triggerNode?.id);get triggerId(){return z(this.#i)}set triggerId(e){D(this.#i,e)}contentChildren=Ot(void 0);contentChild=Ot(void 0);contentProps=Ot({});domContext;constructor(e,t){this.opts=e,this.listContext=t,this.domContext=new Rt(e.ref),this.attachment=vt(this.opts.ref)}#a=(e=`start`)=>{if(!this.contentNode)return;this.restoreContentTabOrder();let t=$t(this.contentNode);t.length&&Fo(e===`start`?t:t.reverse(),()=>this.domContext.getActiveElement())};#o=()=>{if(!this.contentNode)return;let e=$t(this.contentNode);e.length&&(this.restoreContentTabOrder=Io(e))};onEntryKeydown=this.#a;onFocusProxyEnter=this.#a;onRootContentClose=this.#o;onContentFocusOutside=this.#o;#s=A(()=>({id:this.opts.id.current,[yo.item]:``,...this.attachment}));get props(){return z(this.#s)}set props(e){D(this.#s,e)}},ko=class e{static create(t){return new e(t,{provider:bo.get(),item:xo.get(),list:So.get(),sub:wo.getOr(null)})}opts;attachment;focusProxyId=Ot(Kt());focusProxyRef=Ot(null);focusProxyAttachment=vt(this.focusProxyRef,e=>this.itemContext.focusProxyNode=e);context;itemContext;listContext;hasPointerMoveOpened=Ot(!1);wasClickClose=!1;#e=R(!1);get focusProxyMounted(){return z(this.#e)}set focusProxyMounted(e){D(this.#e,e,!0)}#t=A(()=>this.itemContext.opts.value.current===this.context.opts.value.current);get open(){return z(this.#t)}set open(e){D(this.#t,e)}constructor(e,t){this.opts=e,this.attachment=vt(this.opts.ref,e=>this.itemContext.triggerNode=e),this.hasPointerMoveOpened=dn(!1,{afterMs:300,getWindow:()=>zt(e.ref.current)}),this.context=t.provider,this.itemContext=t.item,this.listContext=t.list,mt(()=>this.opts.ref.current,()=>{let e=this.opts.ref.current;if(e)return this.listContext.registerTrigger(e)})}onpointerenter=e=>{this.wasClickClose=!1,this.itemContext.wasEscapeClose=!1};onpointermove=Lo(()=>{this.opts.disabled.current||this.wasClickClose||this.itemContext.wasEscapeClose||this.hasPointerMoveOpened.current||!this.itemContext.opts.openOnHover.current||(this.context.onTriggerEnter(this.itemContext.opts.value.current,this.itemContext),this.hasPointerMoveOpened.current=!0)});onpointerleave=Lo(()=>{!this.opts.disabled.current&&this.itemContext.opts.openOnHover.current&&(this.context.onTriggerLeave(),this.hasPointerMoveOpened.current=!1)});onclick=()=>{if(this.hasPointerMoveOpened.current)return;let e=this.open&&(!this.itemContext.opts.openOnHover.current||this.context.opts.isRootMenu);e?this.context.onItemSelect(``,null):this.open||this.context.onItemSelect(this.itemContext.opts.value.current,this.itemContext),this.wasClickClose=e};onkeydown=e=>{let t=this.context.opts.dir.current===`rtl`?Et:Tt,n={horizontal:Dt,vertical:t}[this.context.opts.orientation.current];if(this.open&&e.key===n){this.itemContext.onEntryKeydown(),e.preventDefault();return}this.itemContext.listContext.rovingFocusGroup.handleKeydown(this.opts.ref.current,e)};focusProxyOnFocus=e=>{let t=this.itemContext.contentNode,n=e.relatedTarget,r=this.opts.ref.current&&n===this.opts.ref.current,i=t?.contains(n);(r||!i)&&this.itemContext.onFocusProxyEnter(r?`start`:`end`)};#n=A(()=>({id:this.opts.id.current,disabled:this.opts.disabled.current,"data-disabled":pt(!!this.opts.disabled.current),"data-state":ht(this.open),"data-value":this.itemContext.opts.value.current,"aria-expanded":_t(this.open),"aria-controls":this.itemContext.contentId,[yo.trigger]:``,onpointermove:this.onpointermove,onpointerleave:this.onpointerleave,onpointerenter:this.onpointerenter,onclick:this.onclick,onkeydown:this.onkeydown,...this.attachment}));get props(){return z(this.#n)}set props(e){D(this.#n,e)}#r=A(()=>({id:this.focusProxyId.current,tabindex:0,onfocus:this.focusProxyOnFocus,...this.focusProxyAttachment}));get focusProxyProps(){return z(this.#r)}set focusProxyProps(e){D(this.#r,e)}},Ao=new Qt(`bitsLinkSelect`,{bubbles:!0,cancelable:!0}),jo=new Qt(`bitsRootContentDismiss`,{cancelable:!0,bubbles:!0}),Mo=class e{static create(t){return new e(t,{provider:bo.get(),item:xo.get()})}opts;context;attachment;#e=R(!1);get isFocused(){return z(this.#e)}set isFocused(e){D(this.#e,e,!0)}constructor(e,t){this.opts=e,this.context=t,this.attachment=vt(this.opts.ref)}onclick=e=>{let t=e.currentTarget;Ao.listen(t,e=>this.opts.onSelect.current(e),{once:!0}),!Ao.dispatch(t).defaultPrevented&&!e.metaKey&&jo.dispatch(t)};onkeydown=e=>{this.context.item.contentNode||this.context.item.listContext.rovingFocusGroup.handleKeydown(this.opts.ref.current,e)};onfocus=e=>{this.isFocused=!0};onblur=e=>{this.isFocused=!1};#t=()=>{let e=this.context.provider.opts.value.current,t=this.context.item.opts.value.current===e,n=this.context.item.listContext.context.activeItem;(!n||n.opts.openOnHover.current)&&e&&!t&&this.context.provider.onItemDismiss()};onpointerenter=()=>{this.#t()};onpointermove=Lo(()=>{this.#t()});#n=A(()=>({id:this.opts.id.current,"data-active":this.opts.active.current?``:void 0,"aria-current":this.opts.active.current?`page`:void 0,"data-focused":this.isFocused?``:void 0,onclick:this.onclick,onkeydown:this.onkeydown,onfocus:this.onfocus,onblur:this.onblur,onpointerenter:this.onpointerenter,onpointermove:this.onpointermove,[yo.link]:``,...this.attachment}));get props(){return z(this.#n)}set props(e){D(this.#n,e)}},No=class e{static create(t){return Co.set(new e(t,{provider:bo.get(),item:xo.get(),list:So.get()}))}opts;context;itemContext;listContext;attachment;#e=R(!1);get mounted(){return z(this.#e)}set mounted(e){D(this.#e,e,!0)}#t=A(()=>this.itemContext.opts.value.current===this.context.opts.value.current);get open(){return z(this.#t)}set open(e){D(this.#t,e)}#n=A(()=>this.itemContext.opts.value.current);get value(){return z(this.#n)}set value(e){D(this.#n,e)}#r=A(()=>this.context.viewportRef.current&&!this.context.opts.value.current&&this.context.opts.previousValue.current?this.context.opts.previousValue.current===this.itemContext.opts.value.current:!1);get isLastActiveValue(){return z(this.#r)}set isLastActiveValue(e){D(this.#r,e)}constructor(e,t){this.opts=e,this.context=t.provider,this.itemContext=t.item,this.listContext=t.list,this.attachment=vt(this.opts.ref,e=>this.itemContext.contentNode=e)}onpointerenter=e=>{this.context.onContentEnter()};onpointerleave=Lo(()=>{this.itemContext.opts.openOnHover.current&&this.context.onContentLeave()});#i=A(()=>({id:this.opts.id.current,onpointerenter:this.onpointerenter,onpointerleave:this.onpointerleave,...this.attachment}));get props(){return z(this.#i)}set props(e){D(this.#i,e)}},Po=class e{static create(t,n){return new e(t,n??xo.get())}opts;itemContext;context;listContext;attachment;#e=R(null);get prevMotionAttribute(){return z(this.#e)}set prevMotionAttribute(e){D(this.#e,e,!0)}#t=A(()=>{let e=this.listContext.listTriggers.map(e=>e.getAttribute(`data-value`)).filter(Boolean);this.context.opts.dir.current===`rtl`&&e.reverse();let t=e.indexOf(this.context.opts.value.current),n=e.indexOf(this.context.opts.previousValue.current),r=this.itemContext.opts.value.current===this.context.opts.value.current,i=n===e.indexOf(this.itemContext.opts.value.current);if(!this.context.opts.value.current&&!this.context.opts.previousValue.current)return S(()=>this.prevMotionAttribute=null),null;if(!r&&!i)return S(()=>this.prevMotionAttribute);let a=(()=>{if(t!==n){if(r&&n!==-1)return t>n?`from-end`:`from-start`;if(i&&t!==-1)return t>n?`to-start`:`to-end`}return null})();return S(()=>this.prevMotionAttribute=a),a});get motionAttribute(){return z(this.#t)}set motionAttribute(e){D(this.#t,e)}domContext;constructor(e,t){this.opts=e,this.attachment=vt(this.opts.ref),this.itemContext=t,this.listContext=t.listContext,this.context=t.listContext.context,this.domContext=new Rt(e.ref),mt([()=>this.itemContext.opts.value.current,()=>this.itemContext.triggerNode,()=>this.opts.ref.current],()=>{let e=this.opts.ref.current;if(!(e&&this.context.opts.isRootMenu))return;let t=jo.listen(e,()=>{this.context.onItemDismiss(),this.itemContext.onRootContentClose(),e.contains(this.domContext.getActiveElement())&&this.itemContext.triggerNode?.focus()});return()=>{t()}})}onFocusOutside=e=>{this.itemContext.onContentFocusOutside();let t=e.target;if(this.context.opts.rootNavigationMenuRef.current?.contains(t)){e.preventDefault();return}this.context.onItemDismiss()};onInteractOutside=e=>{let t=e.target,n=this.listContext.listTriggers.some(e=>e.contains(t)),r=this.context.opts.isRootMenu&&this.context.viewportRef.current?.contains(t);if(!this.context.opts.isRootMenu&&!n){this.context.onItemDismiss();return}if(n||r){e.preventDefault();return}this.itemContext.opts.openOnHover.current||this.context.onItemSelect(``,null)};onkeydown=e=>{let t=e.target;if(!St(t)||t.closest(yo.selector(`menu`))!==this.context.opts.rootNavigationMenuRef.current)return;let n=e.altKey||e.ctrlKey||e.metaKey,r=e.key===`Tab`&&!n,i=$t(e.currentTarget);if(r){let t=this.domContext.getActiveElement(),n=i.findIndex(e=>e===t);if(Fo(e.shiftKey?i.slice(0,n).reverse():i.slice(n+1,i.length),()=>this.domContext.getActiveElement())){e.preventDefault();return}Ro(this.itemContext.focusProxyNode);return}let a=this.domContext.getActiveElement();if(this.itemContext.contentNode){let e=this.itemContext.contentNode.querySelector(`[data-focused]`);e&&(a=e)}a!==this.itemContext.triggerNode&&_o(e,a,void 0,{itemsArray:i,candidateSelector:yo.selector(`link`),loop:!1,enableIgnoredElement:!0})?.focus()};onEscapeKeydown=e=>{this.context.onItemDismiss(),this.itemContext.triggerNode?.focus(),this.itemContext.wasEscapeClose=!0};#n=A(()=>({id:this.opts.id.current,"aria-labelledby":this.itemContext.triggerId,"data-motion":this.motionAttribute??void 0,"data-orientation":this.context.opts.orientation.current,"data-state":ht(this.context.opts.value.current===this.itemContext.opts.value.current),onkeydown:this.onkeydown,[yo.content]:``,...this.attachment}));get props(){return z(this.#n)}set props(e){D(this.#n,e)}};function Fo(e,t){let n=t();return e.some(e=>e===n||(e.focus(),t()!==n))}function Io(e){return e.forEach(e=>{e.dataset.tabindex=e.getAttribute(`tabindex`)||``,e.setAttribute(`tabindex`,`-1`)}),()=>{e.forEach(e=>{let t=e.dataset.tabindex;e.setAttribute(`tabindex`,t)})}}function Lo(e){return t=>t.pointerType===`mouse`?e(t):void 0}function Ro(e,t){if(!e)return;let n=e.getAttribute(`aria-hidden`);e.removeAttribute(`aria-hidden`),e.focus(t),pn(0,()=>{n===null?e.setAttribute(`aria-hidden`,``):e.setAttribute(`aria-hidden`,n)})}var zo=new Set([`$$slots`,`$$events`,`$$legacy`,`child`,`children`,`id`,`ref`,`value`,`onValueChange`,`delayDuration`,`skipDelayDuration`,`dir`,`orientation`]),Bo=l(`<nav><!></nav>`);function Vo(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`value`,15,``),d=w(t,`onValueChange`,3,Y),f=w(t,`delayDuration`,3,200),p=w(t,`skipDelayDuration`,3,300),m=w(t,`dir`,3,`ltr`),h=w(t,`orientation`,3,`horizontal`),g=I(t,zo),_=Eo.create({id:J(()=>a()),value:J(()=>l(),e=>{l(e),d()(e)}),delayDuration:J(()=>f()),skipDelayDuration:J(()=>p()),dir:J(()=>m()),orientation:J(()=>h()),ref:J(()=>s(),e=>s(e))}),v=A(()=>q({"aria-label":`main`},g,_.props));var y=c(),b=B(y),x=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(v)})),o(e,n)},S=e=>{var n=Bo();F(n,()=>({...z(v)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(b,e=>{t.child?e(x):e(S,-1)}),o(e,y),r()}var Ho=new Set([`$$slots`,`$$events`,`$$legacy`,`ref`,`id`,`child`,`children`,`onInteractOutside`,`onFocusOutside`,`onEscapeKeydown`,`escapeKeydownBehavior`,`interactOutsideBehavior`,`itemState`,`onRefChange`]),Uo=l(`<div><!></div>`);function Wo(e,t){let n=U();H(t,!0);let a=w(t,`ref`,15,null),s=w(t,`id`,19,()=>X(n)),l=w(t,`onInteractOutside`,3,Y),d=w(t,`onFocusOutside`,3,Y),f=w(t,`onEscapeKeydown`,3,Y),p=w(t,`escapeKeydownBehavior`,3,`close`),m=w(t,`interactOutsideBehavior`,3,`close`),h=I(t,Ho),g=Po.create({id:J(()=>s()),ref:J(()=>a(),e=>{a(e),S(()=>t.onRefChange?.(e))})},t.itemState);t.itemState&&xo.set(t.itemState);let _=A(()=>q(h,g.props));Jt(e,{get id(){return s()},get ref(){return g.opts.ref},enabled:!0,onInteractOutside:e=>{l()(e),!e.defaultPrevented&&g.onInteractOutside(e)},onFocusOutside:e=>{d()(e),!e.defaultPrevented&&g.onFocusOutside(e)},get interactOutsideBehavior(){return m()},children:(e,n)=>{let r=()=>(n?.()).props;qt(e,{enabled:!0,get ref(){return g.opts.ref},onEscapeKeydown:e=>{f()(e),!e.defaultPrevented&&g.onEscapeKeydown(e)},get escapeKeydownBehavior(){return p()},children:(e,n)=>{let a=A(()=>q(z(_),r()));var s=c(),l=B(s),d=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(a)})),o(e,n)},f=e=>{var n=Uo();F(n,()=>({...z(a)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(l,e=>{t.child?e(d):e(f,-1)}),o(e,s)},$$slots:{default:!0}})},$$slots:{default:!0}}),r()}var Go=class{opts;present;#e;#t=R(!1);#n=!1;#r=R(void 0);#i=null;constructor(e){this.opts=e,this.present=this.opts.open,D(this.#t,e.open.current,!0),this.#e=new Ht({ref:this.opts.ref,afterTick:this.opts.open}),It(()=>this.#o()),mt(()=>this.present.current,e=>{if(!this.#n){this.#n=!0;return}this.#o(),e&&D(this.#t,!0),D(this.#r,e?`starting`:`ending`,!0),e&&(this.#i=window.requestAnimationFrame(()=>{this.#i=null,this.present.current&&D(this.#r,void 0)})),this.#e.run(()=>{e===this.present.current&&(e||D(this.#t,!1),D(this.#r,void 0))})})}#a=A(()=>z(this.#t));get isPresent(){return z(this.#a)}set isPresent(e){D(this.#a,e)}get transitionStatus(){return z(this.#r)}#o(){this.#i!==null&&(window.cancelAnimationFrame(this.#i),this.#i=null)}};function Ko(e,t){H(t,!0);let n=new Go({open:J(()=>t.open),ref:t.ref});var a=c(),s=B(a),l=e=>{var r=c(),a=B(r);i(a,()=>t.presence??u,()=>({present:n.isPresent,transitionStatus:n.transitionStatus})),o(e,r)};M(s,e=>{(t.forceMount||t.open||n.isPresent)&&e(l)}),o(e,a),r()}var qo=new Set([`$$slots`,`$$events`,`$$legacy`,`ref`,`id`,`children`,`child`,`forceMount`]),Jo=l(`<!> <!>`,1);function Yo(e,t){let n=U();H(t,!0);let i=w(t,`ref`,15,null),a=w(t,`id`,19,()=>X(n)),s=w(t,`forceMount`,3,!1),c=I(t,qo),l=No.create({id:J(()=>a()),ref:J(()=>i(),e=>i(e))}),u=A(()=>q(c,l.props));{let n=A(()=>l.context.viewportRef.current||void 0),r=A(()=>!l.context.viewportRef.current);Bt(e,{get to(){return z(n)},get disabled(){return z(r)},children:(e,n)=>{{let n=(e,n)=>{let r=()=>(n?.()).transitionStatus;var i=Jo(),a=B(i);{let e=A(()=>q(z(u),gt(r())));Wo(a,se(()=>z(e),{get children(){return t.children},get child(){return t.child}}))}var s=E(a,2);bn(s,{get mounted(){return l.mounted},set mounted(e){l.mounted=e}}),o(e,i)},r=A(()=>s()||l.open||l.isLastActiveValue);Ko(e,{get open(){return z(r)},get ref(){return l.opts.ref},presence:n,$$slots:{presence:!0}})}},$$slots:{default:!0}})}r()}var Xo=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`value`,`ref`,`child`,`children`,`openOnHover`]),Zo=l(`<li><!></li>`);function Qo(e,t){let n=U();H(t,!0);let a=X(n),s=w(t,`id`,3,a),l=w(t,`value`,3,a),d=w(t,`ref`,15,null),f=w(t,`openOnHover`,3,!0),p=I(t,Xo),m=Oo.create({id:J(()=>s()),ref:J(()=>d(),e=>d(e)),value:J(()=>l()),openOnHover:J(()=>f())}),h=A(()=>q(p,m.props));var g=c(),_=B(g),v=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(h)})),o(e,n)},y=e=>{var n=Zo();F(n,()=>({...z(h)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(_,e=>{t.child?e(v):e(y,-1)}),o(e,g),r()}var $o=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`ref`,`child`,`children`,`active`,`onSelect`,`tabindex`]),es=l(`<a><!></a>`);function ts(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`active`,3,!1),d=w(t,`onSelect`,3,Y),f=w(t,`tabindex`,3,0),p=I(t,$o),m=Mo.create({id:J(()=>a()),ref:J(()=>s(),e=>s(e)),active:J(()=>l()),onSelect:J(()=>d())}),h=A(()=>q(p,m.props,{tabindex:f()}));var g=c(),_=B(g),v=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(h)})),o(e,n)},y=e=>{var n=es();F(n,()=>({...z(h)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(_,e=>{t.child?e(v):e(y,-1)}),o(e,g),r()}var ns=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`children`,`child`,`ref`]),rs=l(`<!> <!>`,1),is=l(`<div><ul><!></ul></div> <!>`,1);function as(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=I(t,ns),d=Do.create({id:J(()=>a()),ref:J(()=>s(),e=>s(e))}),f=A(()=>q(l,d.props)),p=A(()=>q(d.wrapperProps));var m=c(),h=B(m),g=e=>{var n=rs(),r=B(n);i(r,()=>t.child,()=>({props:z(f),wrapperProps:z(p)}));var a=E(r,2);bn(a,{get mounted(){return d.wrapperMounted},set mounted(e){d.wrapperMounted=e}}),o(e,n)},_=e=>{var n=is(),r=B(n);F(r,()=>({...z(p)}));var a=L(r);F(a,()=>({...z(f)}));var s=L(a);i(s,()=>t.children??u),N(a),N(r);var c=E(r,2);bn(c,{get mounted(){return d.wrapperMounted},set mounted(e){d.wrapperMounted=e}}),o(e,n)};M(h,e=>{t.child?e(g):e(_,-1)}),o(e,m),r()}var os=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`child`]),ss=l(`<span><!></span>`);function cs(e,t){H(t,!0);let n=I(t,os),a={position:`absolute`,border:0,width:`1px`,display:`inline-block`,height:`1px`,padding:0,margin:`-1px`,overflow:`hidden`,clip:`rect(0 0 0 0)`,whiteSpace:`nowrap`,wordWrap:`normal`},s=A(()=>q(n,{style:a}));var l=c(),d=B(l),f=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(s)})),o(e,n)},p=e=>{var n=ss();F(n,()=>({...z(s)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(d,e=>{t.child?e(f):e(p,-1)}),o(e,l),r()}var ls=new Set([`$$slots`,`$$events`,`$$legacy`,`id`,`disabled`,`children`,`child`,`ref`,`tabindex`]),us=l(`<button><!></button>`),ds=l(`<span></span>`),fs=l(`<!> <!> <!>`,1),ps=l(`<!> <!>`,1);function ms(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`disabled`,3,!1),l=w(t,`ref`,15,null),d=w(t,`tabindex`,3,0),f=I(t,ls),p=ko.create({id:J(()=>a()),disabled:J(()=>s()??!1),ref:J(()=>l(),e=>l(e))}),m=A(()=>q(f,p.props,{tabindex:d()}));var h=ps(),g=B(h),_=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(m)})),o(e,n)},v=e=>{var n=us();F(n,()=>({...z(m)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(g,e=>{t.child?e(_):e(v,-1)});var y=E(g,2),b=e=>{var t=fs(),n=B(t);cs(n,se(()=>p.focusProxyProps));var r=E(n,2);bn(r,{get mounted(){return p.focusProxyMounted},set mounted(e){p.focusProxyMounted=e}});var i=E(r,2),a=e=>{var t=ds();V(()=>k(t,`aria-owns`,p.itemContext.contentId??void 0)),o(e,t)};M(i,e=>{p.context.viewportRef.current&&e(a)}),o(e,t)};M(y,e=>{p.open&&e(b)}),o(e,h),r()}var hs=class{#e;#t;#n=null;constructor(e,t){this.#t=e,this.#e=t,this.stop=this.stop.bind(this),this.start=this.start.bind(this),It(this.stop)}#r(){this.#n!==null&&(window.clearTimeout(this.#n),this.#n=null)}stop(){this.#r()}start(...e){this.#r(),this.#n=window.setTimeout(()=>{this.#n=null,this.#t(...e)},this.#e)}},gs=ft({component:`tooltip`,parts:[`content`,`trigger`]}),_s=new jt(`Tooltip.Provider`),vs=new jt(`Tooltip.Root`),ys=class{#e=R(P(new Map));get triggers(){return z(this.#e)}set triggers(e){D(this.#e,e,!0)}#t=R(null);get activeTriggerId(){return z(this.#t)}set activeTriggerId(e){D(this.#t,e,!0)}#n=A(()=>{let e=this.activeTriggerId;return e===null?null:this.triggers.get(e)?.node??null});get activeTriggerNode(){return z(this.#n)}set activeTriggerNode(e){D(this.#n,e)}#r=A(()=>{let e=this.activeTriggerId;return e===null?null:this.triggers.get(e)?.payload??null});get activePayload(){return z(this.#r)}set activePayload(e){D(this.#r,e)}register=e=>{let t=new Map(this.triggers);t.set(e.id,e),this.triggers=t,this.#i()};update=e=>{let t=new Map(this.triggers);t.set(e.id,e),this.triggers=t,this.#i()};unregister=e=>{if(!this.triggers.has(e))return;let t=new Map(this.triggers);t.delete(e),this.triggers=t,this.activeTriggerId===e&&(this.activeTriggerId=null)};setActiveTrigger=e=>{if(e===null){this.activeTriggerId=null;return}if(!this.triggers.has(e)){this.activeTriggerId=null;return}this.activeTriggerId=e};get=e=>this.triggers.get(e);has=e=>this.triggers.has(e);getFirstTriggerId=()=>{let e=this.triggers.entries().next();return e.done?null:e.value[0]};#i=()=>{let e=this.activeTriggerId;e!==null&&(this.triggers.has(e)||(this.activeTriggerId=null))}},bs=class e{static create(t){return _s.set(new e(t))}opts;#e=R(!0);get isOpenDelayed(){return z(this.#e)}set isOpenDelayed(e){D(this.#e,e,!0)}isPointerInTransit=Ot(!1);#t;#n=R(null);constructor(e){this.opts=e,this.#t=new hs(()=>{this.isOpenDelayed=!0},this.opts.skipDelayDuration.current),_n(()=>x(window,`scroll`,e=>{let t=z(this.#n);if(!t)return;let n=t.triggerNode;if(!n)return;let r=e.target;(r instanceof Element||r instanceof Document)&&r.contains(n)&&t.handleClose()}))}#r=()=>{if(this.opts.skipDelayDuration.current===0){this.isOpenDelayed=!0;return}this.#t.start()};#i=()=>{this.#t.stop()};onOpen=e=>{z(this.#n)&&z(this.#n)!==e&&z(this.#n).handleClose(),this.#i(),this.isOpenDelayed=!1,D(this.#n,e,!0)};onClose=e=>{z(this.#n)===e&&(D(this.#n,null),this.#r())};isTooltipOpen=e=>z(this.#n)===e},xs=class e{static create(t){return vs.set(new e(t,_s.get()))}opts;provider;#e=A(()=>this.opts.delayDuration.current??this.provider.opts.delayDuration.current);get delayDuration(){return z(this.#e)}set delayDuration(e){D(this.#e,e)}#t=A(()=>this.opts.disableHoverableContent.current??this.provider.opts.disableHoverableContent.current);get disableHoverableContent(){return z(this.#t)}set disableHoverableContent(e){D(this.#t,e)}#n=A(()=>this.opts.disableCloseOnTriggerClick.current??this.provider.opts.disableCloseOnTriggerClick.current);get disableCloseOnTriggerClick(){return z(this.#n)}set disableCloseOnTriggerClick(e){D(this.#n,e)}#r=A(()=>this.opts.disabled.current??this.provider.opts.disabled.current);get disabled(){return z(this.#r)}set disabled(e){D(this.#r,e)}#i=A(()=>this.opts.ignoreNonKeyboardFocus.current??this.provider.opts.ignoreNonKeyboardFocus.current);get ignoreNonKeyboardFocus(){return z(this.#i)}set ignoreNonKeyboardFocus(e){D(this.#i,e)}registry;tether;#a=R(null);get contentNode(){return z(this.#a)}set contentNode(e){D(this.#a,e,!0)}contentPresence;#o=R(!1);#s;#c=A(()=>this.opts.open.current?z(this.#o)?`delayed-open`:`instant-open`:`closed`);get stateAttr(){return z(this.#c)}set stateAttr(e){D(this.#c,e)}constructor(e,t){this.opts=e,this.provider=t,this.tether=e.tether.current?.state??null,this.registry=this.tether?.registry??new ys,this.#s=new hs(()=>{D(this.#o,!0),this.opts.open.current=!0},this.delayDuration??0),this.tether&&(this.tether.root=this,_n(()=>()=>{this.tether?.root===this&&(this.tether.root=null)})),this.contentPresence=new Vt({open:this.opts.open,ref:J(()=>this.contentNode),onComplete:()=>{this.opts.onOpenChangeComplete.current(this.opts.open.current)}}),mt(()=>this.delayDuration,()=>{this.delayDuration!==void 0&&(this.#s=new hs(()=>{D(this.#o,!0),this.opts.open.current=!0},this.delayDuration))}),mt(()=>this.opts.open.current,e=>{e?(this.ensureActiveTrigger(),this.provider.onOpen(this)):this.provider.onClose(this)},{lazy:!0}),mt(()=>this.opts.triggerId.current,e=>{e!==this.registry.activeTriggerId&&this.registry.setActiveTrigger(e)}),mt(()=>this.registry.activeTriggerId,e=>{this.opts.triggerId.current!==e&&(this.opts.triggerId.current=e)})}handleOpen=()=>{this.#s.stop(),D(this.#o,!1),this.ensureActiveTrigger(),this.opts.open.current=!0};handleClose=()=>{this.#s.stop(),this.opts.open.current=!1};cancelPendingOpen=()=>{this.#s.stop()};#l=()=>{this.#s.stop();let e=!this.provider.isOpenDelayed,t=this.delayDuration??0;e||t===0?(D(this.#o,!1),this.opts.open.current=!0):this.#s.start()};onTriggerEnter=e=>{this.setActiveTrigger(e),this.#l()};onTriggerLeave=()=>{this.disableHoverableContent?this.handleClose():this.#s.stop()};ensureActiveTrigger=()=>{if(this.registry.activeTriggerId!==null&&this.registry.has(this.registry.activeTriggerId))return;if(this.opts.triggerId.current!==null&&this.registry.has(this.opts.triggerId.current)){this.registry.setActiveTrigger(this.opts.triggerId.current);return}let e=this.registry.getFirstTriggerId();this.registry.setActiveTrigger(e)};setActiveTrigger=e=>{this.registry.setActiveTrigger(e)};registerTrigger=e=>{this.registry.register(e),e.disabled&&this.registry.activeTriggerId===e.id&&this.opts.open.current&&this.handleClose()};updateTrigger=e=>{this.registry.update(e),e.disabled&&this.registry.activeTriggerId===e.id&&this.opts.open.current&&this.handleClose()};unregisterTrigger=e=>{let t=this.registry.activeTriggerId===e;this.registry.unregister(e),t&&this.opts.open.current&&this.handleClose()};isActiveTrigger=e=>this.registry.activeTriggerId===e;get triggerNode(){return this.registry.activeTriggerNode}get activePayload(){return this.registry.activePayload}get activeTriggerId(){return this.registry.activeTriggerId}},Ss=class e{static create(t){return t.tether.current?new e(t,null,t.tether.current.state):new e(t,vs.get(),null)}opts;root;tether;attachment;#e=Ot(!1);#t=R(!1);domContext;#n=null;#r=!1;#i=null;constructor(e,t,n){this.opts=e,this.root=t,this.tether=n,this.domContext=new Rt(e.ref),this.attachment=vt(this.opts.ref,e=>this.#s(e)),mt(()=>this.opts.id.current,()=>{this.#s(this.opts.ref.current)}),mt(()=>this.opts.payload.current,()=>{this.#s(this.opts.ref.current)}),mt(()=>this.opts.disabled.current,()=>{this.#s(this.opts.ref.current)}),_n(()=>(this.#r=!0,this.#s(this.opts.ref.current),()=>{let e=this.#a(),t=this.#i;t&&(this.tether?this.tether.registry.unregister(t):e?.unregisterTrigger(t)),this.#i=null,this.#r=!1}))}#a=()=>this.tether?.root??this.root;#o=()=>{let e=this.#a();return this.opts.disabled.current||!!e?.disabled};#s=e=>{if(!this.#r)return;let t=this.opts.id.current,n=this.opts.payload.current,r=this.opts.disabled.current;if(this.#i&&this.#i!==t){let e=this.#a();this.tether?this.tether.registry.unregister(this.#i):e?.unregisterTrigger(this.#i)}let i={id:t,node:e,payload:n,disabled:r},a=this.#a();this.tether?(this.tether.registry.has(t)?this.tether.registry.update(i):this.tether.registry.register(i),r&&this.tether.registry.activeTriggerId===t&&a?.opts.open.current&&a.handleClose()):a?.registry.has(t)?a.updateTrigger(i):a?.registerTrigger(i),this.#i=t};#c=()=>{this.#n!==null&&(clearTimeout(this.#n),this.#n=null)};handlePointerUp=()=>{this.#e.current=!1};#l=()=>{this.#o()||(this.#e.current=!1)};#u=()=>{if(this.#o())return;let e=this.#a();e&&!e.disableCloseOnTriggerClick&&(e.opts.open.current?e.handleClose():e.cancelPendingOpen()),this.#e.current=!0,this.domContext.getDocument().addEventListener(`pointerup`,()=>{this.handlePointerUp()},{once:!0})};#d=e=>{let t=this.#a();if(t){if(this.#o()){t.opts.open.current&&t.handleClose();return}if(e.pointerType!==`touch`){if(t.provider.isPointerInTransit.current){this.#c(),this.#n=window.setTimeout(()=>{t.provider.isPointerInTransit.current&&(t.provider.isPointerInTransit.current=!1,t.onTriggerEnter(this.opts.id.current),D(this.#t,!0))},250);return}t.onTriggerEnter(this.opts.id.current),D(this.#t,!0)}}};#f=e=>{let t=this.#a();if(t){if(this.#o()){t.opts.open.current&&t.handleClose();return}e.pointerType!==`touch`&&(z(this.#t)||(this.#c(),t.provider.isPointerInTransit.current=!1,t.onTriggerEnter(this.opts.id.current),D(this.#t,!0)))}};#p=e=>{let t=this.#a();if(!t||this.#o())return;if(this.#c(),!t.isActiveTrigger(this.opts.id.current)){D(this.#t,!1);return}let n=e.relatedTarget;if(St(n)){for(let e of t.registry.triggers.values())if(e.node===n){if(t.provider.opts.skipDelayDuration.current>0){D(this.#t,!1);return}t.handleClose(),D(this.#t,!1);return}}t.onTriggerLeave(),D(this.#t,!1)};#m=e=>{let t=this.#a();if(t&&!this.#e.current){if(this.#o()){t.opts.open.current&&t.handleClose();return}(!t.ignoreNonKeyboardFocus||At(e.currentTarget))&&(t.setActiveTrigger(this.opts.id.current),t.handleOpen())}};#h=()=>{let e=this.#a();e&&!this.#o()&&e.handleClose()};#g=()=>{let e=this.#a();!e||e.disableCloseOnTriggerClick||this.#o()||e.handleClose()};#_=A(()=>{let e=this.#a(),t=!!(e?.opts.open.current&&e.isActiveTrigger(this.opts.id.current)),n=this.#o();return{id:this.opts.id.current,"aria-describedby":t?e?.contentNode?.id:void 0,"data-state":t?e?.stateAttr:`closed`,"data-disabled":pt(n),"data-delay-duration":`${e?.delayDuration??0}`,[gs.trigger]:``,tabindex:n?void 0:this.opts.tabindex.current,disabled:this.opts.disabled.current,onpointerup:this.#l,onpointerdown:this.#u,onpointerenter:this.#d,onpointermove:this.#f,onpointerleave:this.#p,onfocus:this.#m,onblur:this.#h,onclick:this.#g,...this.attachment}});get props(){return z(this.#_)}set props(e){D(this.#_,e)}},Cs=class e{static create(t){return new e(t,vs.get())}opts;root;attachment;constructor(e,t){this.opts=e,this.root=t,this.attachment=vt(this.opts.ref,e=>this.root.contentNode=e),new Tn({triggerNode:()=>this.root.triggerNode,contentNode:()=>this.root.contentNode,enabled:()=>this.root.opts.open.current&&!this.root.disableHoverableContent,transitIntentTimeout:180,ignoredTargets:()=>{if(this.root.provider.opts.skipDelayDuration.current===0)return[];let e=[],t=this.root.triggerNode;for(let n of this.root.registry.triggers.values())n.node&&n.node!==t&&e.push(n.node);return e},onPointerExit:()=>{this.root.provider.isTooltipOpen(this.root)&&this.root.handleClose()}})}onInteractOutside=e=>{if(St(e.target)&&this.root.triggerNode?.contains(e.target)&&this.root.disableCloseOnTriggerClick){e.preventDefault();return}this.opts.onInteractOutside.current(e),!e.defaultPrevented&&this.root.handleClose()};onEscapeKeydown=e=>{this.opts.onEscapeKeydown.current?.(e),!e.defaultPrevented&&this.root.handleClose()};onOpenAutoFocus=e=>{e.preventDefault()};onCloseAutoFocus=e=>{e.preventDefault()};get shouldRender(){return this.root.contentPresence.shouldRender}#e=A(()=>({open:this.root.opts.open.current}));get snippetProps(){return z(this.#e)}set snippetProps(e){D(this.#e,e)}#t=A(()=>({id:this.opts.id.current,"data-state":this.root.stateAttr,"data-disabled":pt(this.root.disabled),...gt(this.root.contentPresence.transitionStatus),style:{outline:`none`},[gs.content]:``,...this.attachment}));get props(){return z(this.#t)}set props(e){D(this.#t,e)}popperProps={onInteractOutside:this.onInteractOutside,onEscapeKeydown:this.onEscapeKeydown,onOpenAutoFocus:this.onOpenAutoFocus,onCloseAutoFocus:this.onCloseAutoFocus}};function ws(e,t){H(t,!0);let n=w(t,`open`,15,!1),a=w(t,`triggerId`,15,null),s=w(t,`onOpenChange`,3,Y),l=w(t,`onOpenChangeComplete`,3,Y),d=xs.create({open:J(()=>n(),e=>{n(e),s()(e)}),triggerId:J(()=>a(),e=>{a(e)}),delayDuration:J(()=>t.delayDuration),disableCloseOnTriggerClick:J(()=>t.disableCloseOnTriggerClick),disableHoverableContent:J(()=>t.disableHoverableContent),ignoreNonKeyboardFocus:J(()=>t.ignoreNonKeyboardFocus),disabled:J(()=>t.disabled),onOpenChangeComplete:J(()=>l()),tether:J(()=>t.tether)});Zt(e,{tooltip:!0,children:(e,n)=>{var r=c(),a=B(r);i(a,()=>t.children??u,()=>({open:d.opts.open.current,triggerId:d.activeTriggerId,payload:d.activePayload})),o(e,r)},$$slots:{default:!0}}),r()}var Ts=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`child`,`id`,`ref`,`side`,`sideOffset`,`align`,`avoidCollisions`,`arrowPadding`,`sticky`,`strategy`,`hideWhenDetached`,`customAnchor`,`collisionPadding`,`onInteractOutside`,`onEscapeKeydown`,`forceMount`,`style`]),Es=l(`<div><div><!></div></div>`);function Ds(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`ref`,15,null),l=w(t,`side`,3,`top`),d=w(t,`sideOffset`,3,0),f=w(t,`align`,3,`center`),p=w(t,`avoidCollisions`,3,!0),m=w(t,`arrowPadding`,3,0),h=w(t,`sticky`,3,`partial`),g=w(t,`hideWhenDetached`,3,!1),_=w(t,`collisionPadding`,3,0),v=w(t,`onInteractOutside`,3,Y),y=w(t,`onEscapeKeydown`,3,Y),b=w(t,`forceMount`,3,!1),x=I(t,Ts),S=Cs.create({id:J(()=>a()),ref:J(()=>s(),e=>s(e)),onInteractOutside:J(()=>v()),onEscapeKeydown:J(()=>y())}),C=A(()=>({side:l(),sideOffset:d(),align:f(),avoidCollisions:p(),arrowPadding:m(),sticky:h(),hideWhenDetached:g(),collisionPadding:_(),strategy:t.strategy,customAnchor:t.customAnchor??S.root.triggerNode})),T=A(()=>q(x,z(C),S.props));var ee=c(),E=B(ee),D=e=>{{let n=(e,n)=>{let r=()=>(n?.()).props,a=()=>(n?.()).wrapperProps,s=A(()=>q(a(),{style:{pointerEvents:S.root.disableHoverableContent?`none`:void 0}})),l=A(()=>q(r(),{style:rn(`tooltip`)},{style:t.style}));var d=c(),f=B(d),p=e=>{var n=c(),r=B(n);{let e=A(()=>({props:z(l),wrapperProps:z(s),...S.snippetProps}));i(r,()=>t.child,()=>z(e))}o(e,n)},m=e=>{var n=Es();F(n,()=>({...z(s)}));var r=L(n);F(r,()=>({...z(l)}));var a=L(r);i(a,()=>t.children??u),N(r),N(n),o(e,n)};M(f,e=>{t.child?e(p):e(m,-1)}),o(e,d)},r=A(()=>S.root.disableHoverableContent?`none`:`auto`);cn(e,se(()=>z(T),()=>S.popperProps,{get enabled(){return S.root.opts.open.current},get id(){return a()},trapFocus:!1,loop:!1,preventScroll:!1,forceMount:!0,get ref(){return S.opts.ref},tooltip:!0,get shouldRender(){return S.shouldRender},get contentPointerEvents(){return z(r)},popper:n,$$slots:{popper:!0}}))}},O=e=>{{let n=(e,n)=>{let r=()=>(n?.()).props,a=()=>(n?.()).wrapperProps,s=A(()=>q(a(),{style:{pointerEvents:S.root.disableHoverableContent?`none`:void 0}})),l=A(()=>q(r(),{style:rn(`tooltip`)},{style:t.style}));var d=c(),f=B(d),p=e=>{var n=c(),r=B(n);{let e=A(()=>({props:z(l),wrapperProps:z(s),...S.snippetProps}));i(r,()=>t.child,()=>z(e))}o(e,n)},m=e=>{var n=Es();F(n,()=>({...z(s)}));var r=L(n);F(r,()=>({...z(l)}));var a=L(r);i(a,()=>t.children??u),N(r),N(n),o(e,n)};M(f,e=>{t.child?e(p):e(m,-1)}),o(e,d)},r=A(()=>S.root.disableHoverableContent?`none`:`auto`);nn(e,se(()=>z(T),()=>S.popperProps,{get open(){return S.root.opts.open.current},get id(){return a()},trapFocus:!1,loop:!1,preventScroll:!1,forceMount:!1,get ref(){return S.opts.ref},tooltip:!0,get shouldRender(){return S.shouldRender},get contentPointerEvents(){return z(r)},popper:n,$$slots:{popper:!0}}))}};M(E,e=>{b()?e(D):b()||e(O,1)}),o(e,ee),r()}var Os=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`child`,`id`,`disabled`,`payload`,`tether`,`type`,`tabindex`,`ref`]),ks=l(`<button><!></button>`);function As(e,t){let n=U();H(t,!0);let a=w(t,`id`,19,()=>X(n)),s=w(t,`disabled`,3,!1),l=w(t,`type`,3,`button`),d=w(t,`tabindex`,3,0),f=w(t,`ref`,15,null),p=I(t,Os),m=Ss.create({id:J(()=>a()),disabled:J(()=>s()??!1),tabindex:J(()=>d()??0),payload:J(()=>t.payload),tether:J(()=>t.tether),ref:J(()=>f(),e=>f(e))}),h=A(()=>q(p,m.props,{type:l()}));var g=c(),_=B(g),v=e=>{var n=c(),r=B(n);i(r,()=>t.child,()=>({props:z(h)})),o(e,n)},y=e=>{var n=ks();F(n,()=>({...z(h)}));var r=L(n);i(r,()=>t.children??u),N(n),o(e,n)};M(_,e=>{t.child?e(v):e(y,-1)}),o(e,g),r()}var js=new Set([`$$slots`,`$$events`,`$$legacy`,`ref`]);function Ms(e,t){H(t,!0);let n=w(t,`ref`,15,null),i=I(t,js);ui(e,se(()=>i,{get ref(){return n()},set ref(e){n(e)}})),r()}function Ns(e,t){H(t,!0);let n=w(t,`delayDuration`,3,700),a=w(t,`disableCloseOnTriggerClick`,3,!1),s=w(t,`disableHoverableContent`,3,!1),l=w(t,`disabled`,3,!1),d=w(t,`ignoreNonKeyboardFocus`,3,!1),f=w(t,`skipDelayDuration`,3,300);bs.create({delayDuration:J(()=>n()),disableCloseOnTriggerClick:J(()=>a()),disableHoverableContent:J(()=>s()),disabled:J(()=>l()),ignoreNonKeyboardFocus:J(()=>d()),skipDelayDuration:J(()=>f())});var p=c(),m=B(p);i(m,()=>t.children??u),o(e,p),r()}var Ps={page:1,pageSize:20,siblingCount:1,label:`페이지 이동`,previousLabel:`이전`,nextLabel:`다음`},Fs=l(`<span aria-hidden="true">…</span>`),Is=l(`<button type="button" class="svelte-6keguh">1</button><!>`,1),Ls=l(`<button type="button" class="svelte-6keguh"> </button>`),Rs=l(`<!><button type="button" class="svelte-6keguh"> </button>`,1),zs=l(`<nav><button type="button" class="svelte-6keguh"> </button><!><!><!><button type="button" class="svelte-6keguh"> </button></nav>`);function Bs(e,t){H(t,!0);let n=w(t,`page`,31,()=>P(Ps.page)),i=w(t,`pageSize`,19,()=>Ps.pageSize),a=w(t,`siblingCount`,19,()=>Ps.siblingCount),c=w(t,`label`,19,()=>Ps.label),l=w(t,`previousLabel`,19,()=>Ps.previousLabel),u=w(t,`nextLabel`,19,()=>Ps.nextLabel),p=A(()=>Number.isFinite(i())&&i()>0?Math.floor(i()):Ps.pageSize),m=A(()=>Math.max(1,Math.ceil(Math.max(0,Number.isFinite(t.count)?t.count:0)/z(p)))),h=A(()=>Math.max(1,Math.min(z(m),Number.isFinite(n())?Math.floor(n()):1))),g=A(()=>Math.max(0,Number.isFinite(a())?Math.floor(a()):Ps.siblingCount)),v=A(()=>{let e=Math.max(1,z(h)-z(g)),t=Math.min(z(m),z(h)+z(g));return Array.from({length:t-e+1},(t,n)=>e+n)});function y(e){n(Math.max(1,Math.min(z(m),e))),t.onpagechange?.(n())}var b=zs(),x=L(b),S=L(x,!0);N(x);var C=E(x),T=e=>{var t=Is(),n=B(t),r=E(n),i=e=>{var t=Fs();o(e,t)};M(r,e=>{z(v)[0]>2&&e(i)}),s(`click`,n,()=>y(1)),o(e,t)};M(C,e=>{z(v)[0]>1&&e(T)});var ee=E(C);f(ee,16,()=>z(v),e=>e,(e,t)=>{var n=Ls(),r=L(n,!0);N(n),V(()=>{k(n,`aria-current`,t===z(h)?`page`:void 0),d(r,t)}),s(`click`,n,()=>y(t)),o(e,n)});var D=E(ee),O=e=>{var t=Rs(),n=B(t),r=e=>{var t=Fs();o(e,t)},i=A(()=>(z(v).at(-1)??0)<z(m)-1);M(n,e=>{z(i)&&e(r)});var a=E(n),c=L(a,!0);N(a),V(()=>d(c,z(m))),s(`click`,a,()=>y(z(m))),o(e,t)},te=A(()=>z(v).at(-1)!==z(m));M(D,e=>{z(te)&&e(O)});var j=E(D),F=L(j,!0);N(j),N(b),V(()=>{de(b,1,_([`soya-pagination`,t.class]),`svelte-6keguh`),k(b,`aria-label`,c()),x.disabled=z(h)<=1,d(S,l()),j.disabled=z(h)>=z(m),d(F,u())}),s(`click`,x,()=>y(z(h)-1)),s(`click`,j,()=>y(z(h)+1)),o(e,b),r()}b([`click`]);var Vs={delayDuration:500,disabled:!1,side:`top`,align:`center`,sideOffset:2,collisionPadding:8},Hs=l(` <!>`,1),Us=l(`<!> <!>`,1);function Ws(e,n){H(n,!0);let s=w(n,`delayDuration`,19,()=>Vs.delayDuration),l=w(n,`disabled`,19,()=>Vs.disabled),u=w(n,`side`,19,()=>Vs.side),f=w(n,`align`,19,()=>Vs.align),p=w(n,`sideOffset`,19,()=>Vs.sideOffset),m=w(n,`collisionPadding`,19,()=>Vs.collisionPadding),h=Mt(),g=e=>e;var _=c(),v=B(_);a(v,()=>Ns,(e,r)=>{r(e,{children:(e,r)=>{var _=c(),v=B(_);a(v,()=>ws,(e,r)=>{r(e,{get delayDuration(){return s()},get disabled(){return l()},children:(e,r)=>{var s=Us(),l=B(s);{let e=(e,t)=>{let r=()=>(t?.()).props;var a=c(),s=B(a);{let e=A(()=>g(r()));i(s,()=>n.children,()=>z(e))}o(e,a)};a(l,()=>As,(t,n)=>{n(t,{child:e,$$slots:{child:!0}})})}var _=E(l,2),v=e=>{var r=c(),i=B(r);a(i,()=>Bt,(e,r)=>{r(e,{get to(){return h.portal},children:(e,r)=>{var i=c(),s=B(i);{let e=A(()=>[`soya-tooltip`,n.class]);a(s,()=>Ds,(r,i)=>{i(r,{role:`tooltip`,get class(){return z(e)},get side(){return u()},get align(){return f()},get sideOffset(){return p()},get collisionPadding(){return m()},children:(e,r)=>{t();var i=Hs(),s=B(i,!0),c=E(s);a(c,()=>Ms,(e,t)=>{t(e,{class:`soya-tooltip__arrow`})}),V(()=>d(s,n.content)),o(e,i)},$$slots:{default:!0}})})}o(e,i)},$$slots:{default:!0}})}),o(e,r)};M(_,e=>{h.portal&&e(v)}),o(e,s)},$$slots:{default:!0}})}),o(e,_)},$$slots:{default:!0}})}),o(e,_),r()}var Gs={label:`메뉴`,side:`bottom`,align:`center`,sideOffset:4},Ks=l(`<small> </small>`),qs=l(`<span> <!></span>`),Js=l(`<!><!>`,1);function Ys(e,t){H(t,!0);let n=w(t,`label`,19,()=>Gs.label),s=w(t,`side`,19,()=>Gs.side),l=w(t,`align`,19,()=>Gs.align),u=w(t,`sideOffset`,19,()=>Gs.sideOffset),p=Mt(),m=e=>e;var h=c(),g=B(h);a(g,()=>Ha,(e,r)=>{r(e,{children:(e,r)=>{var h=Js(),g=B(h);{let e=(e,n)=>{let r=()=>(n?.()).props;var a=c(),s=B(a);{let e=A(()=>m(r()));i(s,()=>t.trigger,()=>z(e))}o(e,a)};a(g,()=>Ja,(t,r)=>{r(t,{get"aria-label"(){return n()},child:e,$$slots:{child:!0}})})}var _=E(g),v=e=>{var n=c(),r=B(n);a(r,()=>Bt,(e,n)=>{n(e,{get to(){return p.portal},children:(e,n)=>{var r=c(),i=B(r);{let e=A(()=>[`soya-menu`,t.class]);a(i,()=>Ga,(n,r)=>{r(n,{get class(){return z(e)},get side(){return s()},get align(){return l()},get sideOffset(){return u()},children:(e,n)=>{var r=c(),i=B(r);f(i,17,()=>t.items,e=>e.value,(e,n)=>{var r=c(),i=B(r);a(i,()=>Fa,(e,r)=>{r(e,{class:`soya-menu__item`,get"data-danger"(){return z(n).danger},get disabled(){return z(n).disabled},onSelect:()=>t.onselect?.(z(n)),children:(e,t)=>{var r=qs(),i=L(r,!0),a=E(i),s=e=>{var t=Ks(),r=L(t,!0);N(t),V(()=>d(r,z(n).description)),o(e,t)};M(a,e=>{z(n).description&&e(s)}),N(r),V(()=>d(i,z(n).label)),o(e,r)},$$slots:{default:!0}})}),o(e,r)}),o(e,r)},$$slots:{default:!0}})})}o(e,r)},$$slots:{default:!0}})}),o(e,n)};M(_,e=>{p.portal&&e(v)}),o(e,h)},$$slots:{default:!0}})}),o(e,h),r()}var Xs={query:``,value:``,label:`명령 검색`,placeholder:`명령을 검색하세요`,emptyLabel:`일치하는 명령이 없습니다.`,shouldFilter:!0,loop:!0,disabled:!1};function Zs(e){let t=new Map;t.set(void 0,[]);for(let n of e){let e=n.group;t.has(e)||t.set(e,[]),t.get(e)?.push(n)}return[...t].filter(([,e])=>e.length>0).map(([e,t])=>({label:e,options:t}))}async function Qs(e,t){t(!0);try{return await e?.()!==!1}finally{t(!1)}}var $s=l(`<small> </small>`),ec=l(`<span> </span> <!>`,1),tc=l(`<!> <!>`,1);function nc(e,i){H(i,!0);let s=w(i,`query`,31,()=>P(Xs.query)),l=w(i,`value`,31,()=>P(Xs.value)),u=w(i,`label`,19,()=>Xs.label),p=w(i,`placeholder`,19,()=>Xs.placeholder),m=w(i,`emptyLabel`,19,()=>Xs.emptyLabel),h=w(i,`shouldFilter`,19,()=>Xs.shouldFilter),g=w(i,`loop`,19,()=>Xs.loop),_=w(i,`disabled`,19,()=>Xs.disabled),v=A(()=>Zs(i.options));function y(e){s(e.currentTarget.value),i.onquerychange?.(s())}function b(e){_()||e.disabled||i.onselect?.(e)}var x=c(),S=B(x);{let e=A(()=>[`soya-command`,i.class]);a(S,()=>qi,(r,x)=>{x(r,{get class(){return z(e)},get label(){return u()},get shouldFilter(){return h()},get loop(){return g()},get onValueChange(){return i.onvaluechange},get value(){return l()},set value(e){l(e)},children:(e,r)=>{var i=tc(),l=B(i);a(l,()=>la,(e,t)=>{t(e,{class:`soya-command__input`,get value(){return s()},get placeholder(){return p()},get disabled(){return _()},oninput:y})});var u=E(l,2);a(u,()=>ga,(e,r)=>{r(e,{class:`soya-command__list`,children:(e,r)=>{var i=tc(),s=B(i);a(s,()=>Xi,(e,r)=>{r(e,{class:`soya-command__empty`,children:(e,r)=>{t();var i=n();V(()=>d(i,m())),o(e,i)},$$slots:{default:!0}})});var l=E(s,2);f(l,17,()=>z(v),e=>e.label??`__ungrouped`,(e,r)=>{var i=c(),s=B(i);a(s,()=>$i,(e,i)=>{i(e,{class:`soya-command__group`,get value(){return z(r).label},children:(e,i)=>{var s=tc(),l=B(s),u=e=>{var i=c(),s=B(i);a(s,()=>na,(e,i)=>{i(e,{class:`soya-command__heading`,children:(e,i)=>{t();var a=n();V(()=>d(a,z(r).label)),o(e,a)},$$slots:{default:!0}})}),o(e,i)};M(l,e=>{z(r).label&&e(u)});var p=E(l,2);a(p,()=>oa,(e,t)=>{t(e,{children:(e,t)=>{var n=c(),i=B(n);f(i,17,()=>z(r).options,e=>e.value,(e,t)=>{var n=c(),r=B(n);{let e=A(()=>[z(t).label,...z(t).keywords??[]]),n=A(()=>_()||z(t).disabled);a(r,()=>pa,(r,i)=>{i(r,{class:`soya-command__item`,get value(){return z(t).value},get keywords(){return z(e)},get disabled(){return z(n)},onSelect:()=>b(z(t)),children:(e,n)=>{var r=ec(),i=B(r),a=L(i,!0);N(i);var s=E(i,2),c=e=>{var n=$s(),r=L(n,!0);N(n),V(()=>d(r,z(t).description)),o(e,n)};M(s,e=>{z(t).description&&e(c)}),V(()=>d(a,z(t).label)),o(e,r)},$$slots:{default:!0}})})}o(e,n)}),o(e,n)},$$slots:{default:!0}})}),o(e,s)},$$slots:{default:!0}})}),o(e,i)}),o(e,i)},$$slots:{default:!0}})}),o(e,i)},$$slots:{default:!0}})})}o(e,x),r()}var rc={value:``,open:!1,placeholder:`선택하세요`,searchPlaceholder:`검색하세요`,emptyLabel:`일치하는 옵션이 없습니다.`,triggerLabel:`옵션 열기`,disabled:!1,required:!1,invalid:!1},ic=l(`<p class="soya-combobox__empty"> </p>`),ac=l(`<small> </small>`),oc=l(`<span> <!></span> <span class="soya-combobox__indicator" aria-hidden="true"><!></span>`,1),sc=l(`<div><!> <!></div> <!>`,1);function cc(e,t){H(t,!0);let n=w(t,`value`,31,()=>P(rc.value)),i=w(t,`open`,31,()=>P(rc.open)),s=w(t,`placeholder`,19,()=>rc.placeholder),l=w(t,`searchPlaceholder`,19,()=>rc.searchPlaceholder),u=w(t,`emptyLabel`,19,()=>rc.emptyLabel),p=w(t,`triggerLabel`,19,()=>rc.triggerLabel),m=w(t,`disabled`,19,()=>rc.disabled),h=w(t,`required`,19,()=>rc.required),g=w(t,`invalid`,19,()=>rc.invalid),v=Mt(),y=R(``),b=R(null),x=!1,S=A(()=>t.options.find(e=>e.value===n())),C=A(()=>{let e=z(y).trim().toLocaleLowerCase();return e?t.options.filter(t=>[t.label,t.value,t.description].filter(Boolean).some(t=>t?.toLocaleLowerCase().includes(e))):t.options});function T(e){D(y,e.currentTarget.value,!0),!x&&!i()&&!m()&&(i(!0),t.onopenchange?.(!0))}function ee(e){i(e),e||D(y,``),t.onopenchange?.(e)}re(()=>{let e=z(S)?.label??``,t=z(b);t&&t.value!==e&&(x=!0,t.value=e,t.dispatchEvent(new Event(`input`,{bubbles:!0})),x=!1)});var O=c(),te=B(O);{let e=A(()=>z(S)?.label??``);a(te,()=>ii,(r,y)=>{y(r,{type:`single`,get items(){return t.options},get inputValue(){return z(e)},get disabled(){return m()},get required(){return h()},get name(){return t.name},get onValueChange(){return t.onvaluechange},onOpenChange:ee,get value(){return n()},set value(e){n(e)},get open(){return i()},set open(e){i(e)},children:(e,r)=>{var h=sc(),y=B(h),x=L(y);{let e=A(()=>i()?l():s()),n=A(()=>g()||void 0);a(x,()=>pi,(r,i)=>{i(r,{get id(){return t.id},class:`soya-combobox__input`,clearOnDeselect:!0,get placeholder(){return z(e)},get"aria-label"(){return t[`aria-label`]},get"aria-labelledby"(){return t[`aria-labelledby`]},get"aria-describedby"(){return t[`aria-describedby`]},get"aria-invalid"(){return z(n)},oninput:T,get ref(){return z(b)},set ref(e){D(b,e,!0)}})})}var S=E(x,2);a(S,()=>gi,(e,t)=>{t(e,{class:`soya-combobox__trigger`,type:`button`,get"aria-label"(){return p()},children:(e,t)=>{xn(e,{class:`soya-combobox__chevron`})},$$slots:{default:!0}})}),N(y);var w=E(y,2),ee=e=>{var t=c(),r=B(t);a(r,()=>Bt,(e,t)=>{t(e,{get to(){return v.portal},children:(e,t)=>{var r=c(),i=B(r);a(i,()=>Sn,(e,t)=>{t(e,{class:`soya-combobox__content`,sideOffset:4,collisionPadding:16,children:(e,t)=>{var r=c(),i=B(r);a(i,()=>vn,(e,t)=>{t(e,{children:(e,t)=>{var r=c(),i=B(r),s=e=>{var t=ic(),n=L(t,!0);N(t),V(()=>d(n,u())),o(e,t)},l=e=>{var t=c(),r=B(t);f(r,17,()=>z(C),e=>e.value,(e,t)=>{var r=c(),i=B(r);a(i,()=>mn,(e,r)=>{r(e,{class:`soya-combobox__item`,get value(){return z(t).value},get label(){return z(t).label},get disabled(){return z(t).disabled},children:(e,r)=>{var i=oc(),a=B(i),s=L(a),c=E(s),l=e=>{var n=ac(),r=L(n,!0);N(n),V(()=>d(r,z(t).description)),o(e,n)};M(c,e=>{z(t).description&&e(l)}),N(a);var u=E(a,2),f=L(u),p=e=>{ve(e,{name:`check`,size:`1rem`})};M(f,e=>{n()===z(t).value&&e(p)}),N(u),V(()=>d(s,`${z(t).label??``} `)),o(e,i)},$$slots:{default:!0}})}),o(e,r)}),o(e,t)};M(i,e=>{z(C).length===0?e(s):e(l,-1)}),o(e,r)},$$slots:{default:!0}})}),o(e,r)},$$slots:{default:!0}})}),o(e,r)},$$slots:{default:!0}})}),o(e,t)};M(w,e=>{v.portal&&e(ee)}),V(()=>{de(y,1,_([`soya-combobox`,t.class]),`svelte-13n2mq8`),k(y,`data-size`,t.size),k(y,`data-disabled`,m()||void 0)}),o(e,h)},$$slots:{default:!0}})})}o(e,O),r()}var lc={open:!1,cancelLabel:`취소`,actionLabel:`확인`,pendingLabel:`처리 중`,errorLabel:`작업을 완료하지 못했습니다. 다시 시도하세요.`,actionTone:`primary`},uc=l(`<div class="soya-alert-dialog__body"><!></div>`),dc=l(`<p class="soya-alert-dialog__error" role="alert"> </p>`),fc=l(`<!> <!> <!> <!> <footer><!> <!></footer>`,1),pc=l(`<!> <!>`,1);function mc(e,s){H(s,!0);let l=w(s,`open`,31,()=>P(lc.open)),u=w(s,`cancelLabel`,19,()=>lc.cancelLabel),f=w(s,`actionLabel`,19,()=>lc.actionLabel),p=w(s,`pendingLabel`,19,()=>lc.pendingLabel),m=w(s,`errorLabel`,19,()=>lc.errorLabel),h=w(s,`actionTone`,19,()=>lc.actionTone),g=Mt(),_=e=>e,v=R(!1),y=R(!1);function b(){z(v)||s.oncancel?.()}async function x(){if(!z(v)){D(y,!1);try{await Qs(s.onconfirm,e=>D(v,e,!0))&&l(!1)}catch{D(y,!0)}}}var S=c(),C=B(S);a(C,()=>Mr,(e,r)=>{r(e,{get onOpenChange(){return s.onopenchange},get open(){return l()},set open(e){l(e)},children:(e,r)=>{var l=pc(),S=B(l),C=e=>{var t=c(),n=B(t);{let e=(e,t)=>{let n=()=>(t?.()).props;var r=c(),a=B(r);{let e=A(()=>_(n()));i(a,()=>s.trigger,()=>z(e))}o(e,r)};a(n,()=>Ze,(t,n)=>{n(t,{child:e,$$slots:{child:!0}})})}o(e,t)};M(S,e=>{s.trigger&&e(C)});var w=E(S,2),T=e=>{var r=c(),l=B(r);a(l,()=>Bt,(e,r)=>{r(e,{get to(){return g.portal},children:(e,r)=>{var l=pc(),g=B(l);a(g,()=>rt,(e,t)=>{t(e,{class:`soya-alert-dialog__overlay`})});var _=E(g,2);{let e=A(()=>[`soya-alert-dialog`,s.class]);a(_,()=>Hr,(r,l)=>{l(r,{get class(){return z(e)},children:(e,r)=>{var l=fc(),g=B(l);a(g,()=>dt,(e,r)=>{r(e,{class:`soya-alert-dialog__title`,children:(e,r)=>{t();var i=n();V(()=>d(i,s.title)),o(e,i)},$$slots:{default:!0}})});var _=E(g,2),S=e=>{var r=c(),i=B(r);a(i,()=>lt,(e,r)=>{r(e,{class:`soya-alert-dialog__description`,children:(e,r)=>{t();var i=n();V(()=>d(i,s.description)),o(e,i)},$$slots:{default:!0}})}),o(e,r)};M(_,e=>{s.description&&e(S)});var C=E(_,2),w=e=>{var t=uc(),n=L(t);i(n,()=>s.children),N(t),o(e,t)};M(C,e=>{s.children&&e(w)});var T=E(C,2),ee=e=>{var t=dc(),n=L(t,!0);N(t),V(()=>d(n,m())),o(e,t)};M(T,e=>{z(y)&&e(ee)});var D=E(T,2),O=L(D);a(O,()=>Rr,(e,r)=>{r(e,{class:`soya-alert-dialog__button`,type:`button`,"data-variant":`secondary`,get disabled(){return z(v)},onclick:b,children:(e,r)=>{t();var i=n();V(()=>d(i,u())),o(e,i)},$$slots:{default:!0}})});var k=E(O,2);{let e=A(()=>z(v)||void 0);a(k,()=>Fr,(r,i)=>{i(r,{class:`soya-alert-dialog__button`,type:`button`,get"data-tone"(){return h()},get disabled(){return z(v)},get"aria-busy"(){return z(e)},onclick:x,children:(e,r)=>{t();var i=n();V(()=>d(i,z(v)?p():f())),o(e,i)},$$slots:{default:!0}})})}N(D),o(e,l)},$$slots:{default:!0}})})}o(e,l)},$$slots:{default:!0}})}),o(e,r)};M(w,e=>{g.portal&&e(T)}),o(e,l)},$$slots:{default:!0}})}),o(e,S),r()}var hc={type:`single`,value:``,disabled:!1,orientation:`vertical`,loop:!0,headingLevel:3},gc=l(`<span> </span><!>`,1),_c=l(`<div class="soya-accordion__body"><!></div>`),vc=l(`<!> <!>`,1);function yc(e,t){H(t,!0);let n=e=>{var n=c(),r=B(n);f(r,17,()=>t.items,e=>e.value,(e,t)=>{var n=c(),r=B(n);a(r,()=>Sr,(e,n)=>{n(e,{class:`soya-accordion__item`,get value(){return z(t).value},get disabled(){return z(t).disabled},children:(e,n)=>{var r=vc(),s=B(r);a(s,()=>Tr,(e,n)=>{n(e,{class:`soya-accordion__header`,get level(){return h()},children:(e,n)=>{var r=c(),i=B(r);a(i,()=>Or,(e,n)=>{n(e,{class:`soya-accordion__trigger`,children:(e,n)=>{var r=gc(),i=B(r),a=L(i,!0);N(i);var s=E(i);xn(s,{class:`soya-accordion__icon`}),V(()=>d(a,z(t).title)),o(e,r)},$$slots:{default:!0}})}),o(e,r)},$$slots:{default:!0}})});var l=E(s,2);a(l,()=>jr,(e,n)=>{n(e,{class:`soya-accordion__content`,children:(e,n)=>{var r=_c(),a=L(r);i(a,()=>z(t).content),N(r),o(e,r)},$$slots:{default:!0}})}),o(e,r)},$$slots:{default:!0}})}),o(e,n)}),o(e,n)},s=w(t,`type`,19,()=>hc.type),l=w(t,`value`,31,()=>P(hc.value)),u=w(t,`disabled`,19,()=>hc.disabled),p=w(t,`orientation`,19,()=>hc.orientation),m=w(t,`loop`,19,()=>hc.loop),h=w(t,`headingLevel`,19,()=>hc.headingLevel),g=A(()=>typeof l()==`string`?l():``),_=A(()=>Array.isArray(l())?l():[]);function v(e){l(e),t.onvaluechange?.(e)}function y(e){l(e),t.onvaluechange?.(e)}var b=c(),x=B(b),S=e=>{var r=c(),i=B(r);{let e=A(()=>[`soya-accordion`,t.class]);a(i,()=>yr,(t,r)=>{r(t,{get class(){return z(e)},type:`multiple`,get value(){return z(_)},get disabled(){return u()},get orientation(){return p()},get loop(){return m()},onValueChange:y,children:(e,t)=>{n(e)},$$slots:{default:!0}})})}o(e,r)},C=e=>{var r=c(),i=B(r);{let e=A(()=>[`soya-accordion`,t.class]);a(i,()=>yr,(t,r)=>{r(t,{get class(){return z(e)},type:`single`,get value(){return z(g)},get disabled(){return u()},get orientation(){return p()},get loop(){return m()},onValueChange:v,children:(e,t)=>{n(e)},$$slots:{default:!0}})})}o(e,r)};M(x,e=>{s()===`multiple`?e(S):e(C,-1)}),o(e,b),r()}var bc={open:!1,disabled:!1},xc=l(`<div class="soya-collapsible__body"><!></div>`),Sc=l(`<!> <!>`,1);function Cc(e,t){H(t,!0);let n=w(t,`open`,31,()=>P(bc.open)),s=w(t,`disabled`,19,()=>bc.disabled),l=e=>e;var u=c(),d=B(u);{let e=A(()=>[`soya-collapsible`,t.class]);a(d,()=>Xr,(r,u)=>{u(r,{get class(){return z(e)},get disabled(){return s()},get onOpenChange(){return t.onopenchange},get open(){return n()},set open(e){n(e)},children:(e,n)=>{var r=Sc(),s=B(r);{let e=(e,n)=>{let r=()=>(n?.()).props;var a=c(),s=B(a);{let e=A(()=>l(r()));i(s,()=>t.trigger,()=>z(e))}o(e,a)};a(s,()=>ni,(t,n)=>{n(t,{child:e,$$slots:{child:!0}})})}var u=E(s,2),d=e=>{var n=c(),r=B(n);a(r,()=>$r,(e,n)=>{n(e,{class:`soya-collapsible__content`,children:(e,n)=>{var r=xc(),a=L(r);i(a,()=>t.children),N(r),o(e,r)},$$slots:{default:!0}})}),o(e,n)};M(u,e=>{t.children&&e(d)}),o(e,r)},$$slots:{default:!0}})})}o(e,u),r()}var wc={open:!1,side:`right`,closeLabel:`닫기`},Tc=l(`<footer><!></footer>`),Ec=l(`<header><div><!> <!></div> <!></header> <div class="soya-sheet__body"><!></div> <!>`,1),Dc=l(`<!> <!>`,1);function Oc(e,s){H(s,!0);let l=w(s,`open`,31,()=>P(wc.open)),f=w(s,`side`,19,()=>wc.side),p=w(s,`closeLabel`,19,()=>wc.closeLabel),m=Mt(),h=e=>e;var g=c(),_=B(g);a(_,()=>ot,(e,r)=>{r(e,{get onOpenChange(){return s.onopenchange},get open(){return l()},set open(e){l(e)},children:(e,r)=>{var l=Dc(),g=B(l),_=e=>{var t=c(),n=B(t);{let e=(e,t)=>{let n=()=>(t?.()).props;var r=c(),a=B(r);{let e=A(()=>h(n()));i(a,()=>s.trigger,()=>z(e))}o(e,r)};a(n,()=>Ze,(t,n)=>{n(t,{child:e,$$slots:{child:!0}})})}o(e,t)};M(g,e=>{s.trigger&&e(_)});var v=E(g,2),y=e=>{var r=c(),l=B(r);a(l,()=>Bt,(e,r)=>{r(e,{get to(){return m.portal},children:(e,r)=>{var l=Dc(),m=B(l);a(m,()=>rt,(e,t)=>{t(e,{class:`soya-sheet__overlay`})});var h=E(m,2);{let e=A(()=>[`soya-sheet`,s.class]);a(h,()=>nt,(r,l)=>{l(r,{get class(){return z(e)},get"data-side"(){return f()},children:(e,r)=>{var l=Ec(),f=B(l),m=L(f),h=L(m);a(h,()=>dt,(e,r)=>{r(e,{class:`soya-sheet__title`,children:(e,r)=>{t();var i=n();V(()=>d(i,s.title)),o(e,i)},$$slots:{default:!0}})});var g=E(h,2),_=e=>{var r=c(),i=B(r);a(i,()=>lt,(e,r)=>{r(e,{class:`soya-sheet__description`,children:(e,r)=>{t();var i=n();V(()=>d(i,s.description)),o(e,i)},$$slots:{default:!0}})}),o(e,r)};M(g,e=>{s.description&&e(_)}),N(m);var v=E(m,2);a(v,()=>Xe,(e,t)=>{t(e,{class:`soya-sheet__close`,type:`button`,get"aria-label"(){return p()},"data-variant":`ghost`,children:(e,t)=>{et(e,{})},$$slots:{default:!0}})}),N(f);var y=E(f,2),b=L(y);i(b,()=>s.children??u),N(y);var x=E(y,2),S=e=>{var t=Tc(),n=L(t);i(n,()=>s.footer),N(t),o(e,t)};M(x,e=>{s.footer&&e(S)}),o(e,l)},$$slots:{default:!0}})})}o(e,l)},$$slots:{default:!0}})}),o(e,r)};M(v,e=>{m.portal&&e(y)}),o(e,l)},$$slots:{default:!0}})}),o(e,g),r()}function kc(e,t,n){if(n)return e;let r=t.trim();return!r||e.includes(r)?e:[...e,r]}var Ac={values:[],placeholder:`값을 입력하고 Enter를 누르세요`,disabled:!1,readonly:!1,removeLabel:e=>`${e} 삭제`},jc=l(`<button type="button" data-variant="secondary" class="svelte-1x3mlt1"><!></button>`),Mc=l(`<span class="soya-tag-input__tag svelte-1x3mlt1"><span class="svelte-1x3mlt1"> </span> <!></span>`),Nc=l(`<input type="hidden" class="svelte-1x3mlt1"/>`),Pc=l(`<div><label class="svelte-1x3mlt1"> </label> <div class="soya-tag-input__control svelte-1x3mlt1"><!> <input class="svelte-1x3mlt1"/></div> <!></div>`);function Fc(e,t){let n=U();H(t,!0);let i=`soya-tag-input-${n}`,a=w(t,`id`,3,i),l=w(t,`values`,31,()=>P([...Ac.values])),u=w(t,`placeholder`,19,()=>Ac.placeholder),p=w(t,`disabled`,19,()=>Ac.disabled),m=w(t,`readonly`,19,()=>Ac.readonly),h=w(t,`removeLabel`,19,()=>Ac.removeLabel),g=R(``),v=R(!1);function b(){let e=kc(l(),z(g),z(v));e!==l()&&(l(e),D(g,``),t.onvalueschange?.(l()))}function x(e){p()||m()||z(v)||(l(l().filter(t=>t!==e)),t.onvalueschange?.(l()))}function S(e){let t=z(v)||e.isComposing||e.keyCode===229;if(e.key===`Enter`){e.preventDefault(),!t&&!p()&&!m()&&b();return}e.key===`Backspace`&&!t&&!z(g)&&!p()&&!m()&&l().length>0&&(e.preventDefault(),x(l().at(-1)??``))}var C=Pc(),T=L(C),ee=L(T,!0);N(T);var O=E(T,2),A=L(O);f(A,16,l,e=>e,(e,t)=>{var n=Mc(),r=L(n),i=L(r,!0);N(r);var a=E(r,2),c=e=>{var n=jc(),r=L(n);et(r,{}),N(n),V(e=>{k(n,`aria-label`,e),n.disabled=p()},[()=>h()(t)]),s(`click`,n,()=>x(t)),o(e,n)};M(a,e=>{m()||e(c)}),N(n),V(()=>d(i,t)),o(e,n)});var j=E(A,2);te(j),N(O);var F=E(O,2),ne=e=>{var n=c(),r=B(n);f(r,16,l,e=>e,(e,n)=>{var r=Nc();te(r),V(()=>{k(r,`name`,t.name),le(r,n),r.disabled=p()}),o(e,r)}),o(e,n)};M(F,e=>{t.name&&e(ne)}),N(C),V(()=>{de(C,1,_([`soya-tag-input`,t.class]),`svelte-1x3mlt1`),k(C,`data-disabled`,p()||void 0),k(T,`for`,a()),d(ee,t.label),k(j,`id`,a()),le(j,z(g)),k(j,`placeholder`,u()),j.disabled=p(),j.readOnly=m(),k(j,`aria-readonly`,m()||void 0)}),s(`input`,j,e=>D(g,e.currentTarget.value,!0)),s(`keydown`,j,S),y(`compositionstart`,j,()=>D(v,!0)),y(`compositionend`,j,e=>{D(v,!1),D(g,e.currentTarget.value,!0)}),o(e,C),r()}b([`click`,`input`,`keydown`]);function Ic(e){return Number.isFinite(e)&&e>0?Math.max(1,Math.floor(e)):20}function Lc(e,t){return t.getFilterValue?t.getFilterValue(e):e[t.key]}function Rc(e,t){return t.getSortValue?t.getSortValue(e):e[t.key]}function zc(e,t){return Object.is(e,t)?0:e==null?1:t==null?-1:typeof e==`number`&&typeof t==`number`?e-t:e instanceof Date&&t instanceof Date?e.getTime()-t.getTime():String(e).localeCompare(String(t),void 0,{numeric:!0,sensitivity:`base`})}function Bc(e){let t=Ic(e.pageSize),n=e.query.trim().toLocaleLowerCase(),r=e.rows.map((t,n)=>({id:e.rowKey(t,n),row:t,sourceIndex:n})),i=e.columns.filter(e=>e.searchable!==!1),a=n?r.filter(({row:t})=>e.filter?e.filter(t,e.query.trim()):i.some(e=>String(Lc(t,e)??``).toLocaleLowerCase().includes(n))):r,o=e.sort?e.columns.find(t=>t.key===e.sort?.key):void 0,s=o?e.sort:void 0,c=o&&s?[...a].sort((t,n)=>{let r=e.compare?e.compare(Rc(t.row,o),Rc(n.row,o),o):zc(Rc(t.row,o),Rc(n.row,o));return r===0?t.sourceIndex-n.sourceIndex:r*(s.direction===`asc`?1:-1)}):a,l=Math.max(1,Math.ceil(c.length/t)),u=Number.isFinite(e.page)?Math.floor(e.page):1,d=Math.max(1,Math.min(l,u)),f=(d-1)*t;return{rows:c.slice(f,f+t),allRows:c,filteredCount:c.length,totalPages:l,page:d,pageSize:t,sort:s}}var Vc={rowKey:(e,t)=>String(e.id??t),query:``,page:1,pageSize:20,selected:[],selectable:!1,density:`comfortable`,searchLabel:`표 검색`,searchPlaceholder:`검색어를 입력하세요`,columnsLabel:`표시 열`,pageSizeLabel:`페이지당 행 수`,pageSizeOptions:[10,20,50],paginationLabel:`표 페이지 이동`,selectColumnLabel:`선택`,rowSelectLabel:(e,t)=>`${t+1}행 선택`,emptyLabel:`표시할 데이터가 없습니다.`,noColumnsLabel:`표시할 열을 선택하세요.`,previousPageLabel:`이전`,nextPageLabel:`다음`},Hc=l(`<span> </span> <!>`,1),Uc=l(`<fieldset class="soya-data-table__columns svelte-ncxl2x"><legend class="su-sr-only"> </legend> <!></fieldset>`),Wc=l(`<div class="soya-data-table__no-columns svelte-ncxl2x" role="status"> </div>`),Gc=l(`<div><div class="soya-data-table__toolbar svelte-ncxl2x"><label class="soya-data-table__search svelte-ncxl2x"><span> </span> <!></label> <!></div> <!> <div class="soya-data-table__footer svelte-ncxl2x"><div class="soya-data-table__page-size svelte-ncxl2x"><span> </span> <!></div> <!></div></div>`);function Kc(e,i){let a=U();H(i,!0);let s=(e,t=u)=>{W(e,se(t,{variant:`secondary`,class:`soya-data-table__columns-trigger`,children:(e,t)=>{var n=Hc(),r=B(n),i=L(r,!0);N(r);var a=E(r,2);xn(a,{class:`soya-data-table__columns-chevron`}),V(()=>d(i,T())),o(e,n)},$$slots:{default:!0}}))},c=e=>{var r=Uc(),a=L(r),s=L(a,!0);N(a);var c=E(a,2);f(c,17,()=>i.columns.filter(e=>e.hideable!==!1),e=>e.key,(e,r)=>{{let i=A(()=>z(ue).some(e=>e.key===z(r).key));Oe(e,{get checked(){return z(i)},onchange:e=>Ce(z(r).key,e.currentTarget.checked),children:(e,i)=>{t();var a=n();V(()=>d(a,z(r).label)),o(e,a)},$$slots:{default:!0}})}}),N(r),V(()=>d(s,T())),o(e,r)},l=w(i,`rowKey`,19,()=>Vc.rowKey),p=w(i,`density`,19,()=>Vc.density),m=w(i,`query`,31,()=>P(Vc.query)),h=w(i,`sort`,15),g=w(i,`page`,31,()=>P(Vc.page)),v=w(i,`pageSize`,31,()=>P(Vc.pageSize)),y=w(i,`selected`,31,()=>P([...Vc.selected])),b=w(i,`visibleColumns`,15),x=w(i,`selectable`,19,()=>Vc.selectable),S=w(i,`searchLabel`,19,()=>Vc.searchLabel),C=w(i,`searchPlaceholder`,19,()=>Vc.searchPlaceholder),T=w(i,`columnsLabel`,19,()=>Vc.columnsLabel),ee=w(i,`pageSizeLabel`,19,()=>Vc.pageSizeLabel),O=w(i,`pageSizeOptions`,19,()=>Vc.pageSizeOptions),te=w(i,`paginationLabel`,19,()=>Vc.paginationLabel),j=w(i,`selectColumnLabel`,19,()=>Vc.selectColumnLabel),F=w(i,`rowSelectLabel`,19,()=>Vc.rowSelectLabel),ne=w(i,`emptyLabel`,19,()=>Vc.emptyLabel),I=w(i,`noColumnsLabel`,19,()=>Vc.noColumnsLabel),ie=w(i,`previousPageLabel`,19,()=>Vc.previousPageLabel),ae=w(i,`nextPageLabel`,19,()=>Vc.nextPageLabel),oe=R(!1),ce=A(()=>i.columns.map(e=>e.key)),le=A(()=>b()?.filter((e,t)=>z(ce).includes(e)&&b()?.indexOf(e)===t)),ue=A(()=>i.columns.filter(e=>e.hideable===!1||z(le)===void 0||z(le).includes(e.key))),fe=A(()=>Bc({rows:i.rows,columns:i.columns,query:m(),sort:h(),page:g(),pageSize:v(),rowKey:l(),filter:i.filter,compare:i.compare})),pe=A(()=>i.rows.map((e,t)=>l()(e,t))),me=A(()=>[...new Set(O().filter(e=>Number.isFinite(e)&&e>0).map(Math.floor))]),he=A(()=>z(me).map(e=>({value:String(e),label:String(e)}))),ge=`soya-data-table-page-size-${a}`;re(()=>{g()!==z(fe).page&&(g(z(fe).page),i.onpagechange?.(g())),v()!==z(fe).pageSize&&(v(z(fe).pageSize),i.onpagesizechange?.(v())),h()&&!z(fe).sort&&(h(void 0),i.onsort?.(void 0));let e=y().filter(e=>z(pe).includes(e));e.length!==y().length&&(y(e),i.onselect?.(y())),b()!==void 0&&z(le)!==void 0&&(b().length!==z(le).length||b().some((e,t)=>e!==z(le)?.[t]))&&(b(z(le)),i.onvisiblecolumnschange?.(b()))});function _e(e){m(e),i.onquerychange?.(m()),g()!==1&&(g(1),i.onpagechange?.(g()))}function ve(e){h(e),i.onsort?.(h())}function ye(e){g(e),i.onpagechange?.(g())}function xe(e){v(e),i.onpagesizechange?.(v()),g()!==1&&(g(1),i.onpagechange?.(g()))}function Se(e){y(e),i.onselect?.(y())}function Ce(e,t){let n=z(le)??z(ce);b(t?[...n,e]:n.filter(t=>t!==e)),b(z(ce).filter(e=>b()?.includes(e))),i.onvisiblecolumnschange?.(b())}var we=Gc(),Te=L(we),Ee=L(Te),De=L(Ee),G=L(De,!0);N(De);var ke=E(De,2);be(ke,{type:`search`,get value(){return m()},get placeholder(){return C()},oninput:e=>_e(e.currentTarget.value)}),N(Ee);var Ae=E(Ee,2),je=e=>{En(e,{get trigger(){return s},align:`end`,class:`soya-data-table__columns-popover`,get open(){return z(oe)},set open(e){D(oe,e,!0)},children:(e,t)=>{c(e)},$$slots:{default:!0}})},Me=A(()=>i.columns.some(e=>e.hideable!==!1));M(Ae,e=>{z(Me)&&e(je)}),N(Te);var Ne=E(Te,2),Pe=e=>{{let t=A(()=>z(fe).rows.map(e=>e.row));An(e,{get rows(){return z(t)},get columns(){return z(ue)},rowKey:(e,t)=>z(fe).rows[t]?.id??`missing-${t}`,get caption(){return i.caption},get density(){return p()},get selectable(){return x()},get selected(){return y()},get sort(){return z(fe).sort},onsort:ve,onselect:Se,get selectColumnLabel(){return j()},get rowSelectLabel(){return F()},get emptyLabel(){return ne()},get empty(){return i.empty}})}},Fe=e=>{var t=Wc(),n=L(t,!0);N(t),V(()=>d(n,I())),o(e,t)};M(Ne,e=>{z(ue).length>0?e(Pe):e(Fe,-1)});var Ie=E(Ne,2),K=L(Ie),Le=L(K),Re=L(Le,!0);N(Le);var ze=E(Le,2);{let e=A(()=>String(z(fe).pageSize));Z(ze,{get"aria-labelledby"(){return ge},get value(){return z(e)},get options(){return z(he)},size:`sm`,onvaluechange:e=>xe(Number(e))})}N(K),Bs(E(K,2),{get page(){return z(fe).page},get count(){return z(fe).filteredCount},get pageSize(){return z(fe).pageSize},get label(){return te()},get previousLabel(){return ie()},get nextLabel(){return ae()},onpagechange:ye}),N(Ie),N(we),V(()=>{de(we,1,_([`soya-data-table`,i.class]),`svelte-ncxl2x`),d(G,S()),k(Le,`id`,ge),d(Re,ee())}),o(e,we),r()}var qc={disabled:!1},Jc=l(`<span class="soya-input-group__adornment svelte-5lvsq4"><!></span>`),Yc=l(`<div><!> <div class="soya-input-group__control svelte-5lvsq4"><!></div> <!></div>`);function Xc(e,t){H(t,!0);let n=w(t,`disabled`,19,()=>qc.disabled);var a=Yc(),s=L(a),c=e=>{var n=Jc(),r=L(n);i(r,()=>t.prefix),N(n),o(e,n)};M(s,e=>{t.prefix&&e(c)});var l=E(s,2),u=L(l);i(u,()=>t.children),N(l);var d=E(l,2),f=e=>{var n=Jc(),r=L(n);i(r,()=>t.suffix),N(n),o(e,n)};M(d,e=>{t.suffix&&e(f)}),N(a),V(()=>{de(a,1,_([`soya-input-group`,t.class]),`svelte-5lvsq4`),k(a,`data-disabled`,n()||void 0)}),o(e,a),r()}var Zc={open:!1,fallbackLabel:`메뉴 열기`,disabled:!1},Qc=l(`<button> </button>`),$c=l(`<div class="soya-context-menu__target svelte-m58agt"><!></div> <!>`,1),el=l(`<small> </small>`),tl=l(`<span class="soya-context-menu__shortcut"> </span>`),nl=l(`<span class="soya-context-menu__copy"><span> </span> <!></span> <!>`,1),rl=l(`<!> <!>`,1);function il(e,t){H(t,!0);let n=w(t,`open`,31,()=>P(Zc.open)),s=w(t,`fallbackLabel`,19,()=>Zc.fallbackLabel),l=w(t,`disabled`,19,()=>Zc.disabled),u=Mt(),p=R(null),m=R(null);function h(e){if(l()||!z(p))return;D(m,e.currentTarget,!0);let t=z(m).getBoundingClientRect();z(p).dispatchEvent(new MouseEvent(`contextmenu`,{bubbles:!0,cancelable:!0,button:2,clientX:t.left,clientY:t.bottom}))}function g(e){t.onselect?.(e)}function _(e){let t=z(m)??z(p)?.querySelector(`[data-soya-context-fallback]`)??null;t&&(e.preventDefault(),t.focus())}let v=A(()=>({type:`button`,disabled:l(),"aria-label":s(),"aria-haspopup":`menu`,"aria-expanded":n(),"data-soya-context-fallback":``,onclick:h}));var y=c(),b=B(y);a(b,()=>Ma,(e,r)=>{r(e,{get onOpenChange(){return t.onopenchange},get open(){return n()},set open(e){n(e)},children:(e,n)=>{var r=rl(),h=B(r);a(h,()=>Va,(e,n)=>{n(e,{class:`soya-context-menu__trigger`,get disabled(){return l()},get ref(){return z(p)},set ref(e){D(p,e,!0)},children:(e,n)=>{var r=$c(),a=B(r),l=L(a);i(l,()=>t.children),N(a);var u=E(a,2),f=e=>{var n=c(),r=B(n);i(r,()=>t.fallbackTrigger,()=>z(v)),o(e,n)},p=e=>{var t=Qc();F(t,()=>({...z(v),class:`soya-context-menu__fallback`}),void 0,void 0,void 0,`svelte-m58agt`);var n=L(t,!0);N(t),ce(t,e=>D(m,e),()=>z(m)),V(()=>d(n,s())),o(e,t)};M(u,e=>{t.fallbackTrigger?e(f):e(p,-1)}),o(e,r)},$$slots:{default:!0}})});var y=E(h,2),b=e=>{var n=c(),r=B(n);a(r,()=>Bt,(e,n)=>{n(e,{get to(){return u.portal},children:(e,n)=>{var r=c(),i=B(r);{let e=A(()=>[`soya-context-menu`,t.class]);a(i,()=>Ra,(n,r)=>{r(n,{get class(){return z(e)},sideOffset:4,loop:!0,onCloseAutoFocus:_,children:(e,n)=>{var r=c(),i=B(r);f(i,17,()=>t.items,e=>e.value,(e,t)=>{var n=c(),r=B(n);a(r,()=>Fa,(e,n)=>{n(e,{class:`soya-context-menu__item`,get disabled(){return z(t).disabled},get"data-danger"(){return z(t).danger},get textValue(){return z(t).label},onSelect:()=>g(z(t)),children:(e,n)=>{var r=nl(),i=B(r),a=L(i),s=L(a,!0);N(a);var c=E(a,2),l=e=>{var n=el(),r=L(n,!0);N(n),V(()=>d(r,z(t).description)),o(e,n)};M(c,e=>{z(t).description&&e(l)}),N(i);var u=E(i,2),f=e=>{var n=tl(),r=L(n,!0);N(n),V(()=>d(r,z(t).shortcut)),o(e,n)};M(u,e=>{z(t).shortcut&&e(f)}),V(()=>d(s,z(t).label)),o(e,r)},$$slots:{default:!0}})}),o(e,n)}),o(e,r)},$$slots:{default:!0}})})}o(e,r)},$$slots:{default:!0}})}),o(e,n)};M(y,e=>{u.portal&&e(b)}),o(e,r)},$$slots:{default:!0}})}),o(e,y),r()}var al=l(`<kbd><!></kbd>`);function ol(e,t){var n=al(),r=L(n);i(r,()=>t.children),N(n),V(()=>de(n,1,_([`soya-kbd`,t.class]),`svelte-18sbeui`)),o(e,n)}var sl={collapsed:!1,open:!1,side:`left`,collapseLabel:`사이드바 축소`,expandLabel:`사이드바 확장`,mobileTriggerLabel:`모바일 메뉴 열기`,mobileCloseLabel:`닫기`},cl=l(`<button> </button>`),ll=l(`<div class="soya-sidebar__content svelte-1eiq69l"><!></div>`),ul=l(`<footer class="soya-sidebar__footer svelte-1eiq69l"><!></footer>`),dl=l(`<div class="soya-sidebar__mobile-content"><!></div>`),fl=l(`<div class="soya-sidebar__mobile-footer"><!></div>`),pl=l(`<nav class="soya-sidebar__mobile-navigation"><!></nav> <!> <!>`,1),ml=l(`<aside><header class="soya-sidebar__header svelte-1eiq69l"><strong class="svelte-1eiq69l"> </strong> <button type="button" class="soya-sidebar__collapse svelte-1eiq69l"><!></button></header> <nav class="soya-sidebar__navigation svelte-1eiq69l"><!></nav> <!> <!></aside> <div class="soya-sidebar__mobile svelte-1eiq69l"><!></div>`,1);function hl(e,t){H(t,!0);let n=(e,t=u)=>{var n=cl();F(n,()=>({...t(),class:`soya-sidebar__mobile-trigger`}),void 0,void 0,void 0,`svelte-1eiq69l`);var r=L(n,!0);N(n),ce(n,e=>y=e,()=>y),V(()=>d(r,m())),o(e,n)},a=w(t,`collapsed`,31,()=>P(sl.collapsed)),c=w(t,`open`,31,()=>P(sl.open)),l=w(t,`side`,19,()=>sl.side),f=w(t,`collapseLabel`,19,()=>sl.collapseLabel),p=w(t,`expandLabel`,19,()=>sl.expandLabel),m=w(t,`mobileTriggerLabel`,19,()=>sl.mobileTriggerLabel),h=w(t,`mobileCloseLabel`,19,()=>sl.mobileCloseLabel),g,v,y,b=R(!1);function x(){a(!a()),t.oncollapsedchange?.(a())}function S(e){c(e),t.onopenchange?.(e)}async function T(e){let t=g?.contains(document.activeElement),n=c();D(b,e,!0),!e&&c()&&S(!1),await C(),e&&t&&y?.focus(),!e&&n&&v?.focus()}ae(()=>{if(!window.matchMedia)return;let e=window.matchMedia(`(max-width: 48rem)`);T(e.matches);let t=e=>void T(e.matches);return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)});var ee=ml(),O=B(ee),te=L(O),j=L(te),ne=L(j,!0);N(j);var re=E(j,2),I=L(re);{let e=A(()=>a()?`right`:`left`);xn(I,{get direction(){return z(e)}})}N(re),ce(re,e=>v=e,()=>v),N(te);var ie=E(te,2),oe=L(ie);i(oe,()=>t.navigation,()=>({collapsed:a(),mobile:!1})),N(ie);var se=E(ie,2),le=e=>{var n=ll(),r=L(n);i(r,()=>t.children,()=>({collapsed:a(),mobile:!1})),N(n),o(e,n)};M(se,e=>{t.children&&e(le)});var ue=E(se,2),fe=e=>{var n=ul(),r=L(n);i(r,()=>t.footer,()=>({collapsed:a(),mobile:!1})),N(n),o(e,n)};M(ue,e=>{t.footer&&e(fe)}),N(O),ce(O,e=>g=e,()=>g);var pe=E(O,2),U=L(pe);{let e=A(()=>z(b)&&c());Oc(U,{get open(){return z(e)},get title(){return t.title},get description(){return t.description},get side(){return l()},get trigger(){return n},get closeLabel(){return h()},onopenchange:S,class:`soya-sidebar__sheet`,children:(e,n)=>{var r=pl(),a=B(r),s=L(a);i(s,()=>t.navigation,()=>({collapsed:!1,mobile:!0})),N(a);var c=E(a,2),l=e=>{var n=dl(),r=L(n);i(r,()=>t.children,()=>({collapsed:!1,mobile:!0})),N(n),o(e,n)};M(c,e=>{t.children&&e(l)});var u=E(c,2),d=e=>{var n=fl(),r=L(n);i(r,()=>t.footer,()=>({collapsed:!1,mobile:!0})),N(n),o(e,n)};M(u,e=>{t.footer&&e(d)}),V(()=>k(a,`aria-label`,t.title)),o(e,r)},$$slots:{default:!0}})}N(pe),V(()=>{de(O,1,_([`soya-sidebar`,t.class]),`svelte-1eiq69l`),k(O,`aria-label`,t.title),k(O,`data-collapsed`,a()),k(O,`data-side`,l()),d(ne,t.title),k(re,`aria-label`,a()?p():f()),k(re,`aria-expanded`,!a()),k(ie,`aria-label`,t.title)}),s(`click`,re,x),o(e,ee),r()}b([`click`]);var gl={size:192,showLegend:!0,emptyLabel:`데이터가 없습니다.`},_l=new Set([`$$slots`,`$$events`,`$$legacy`,`data`,`label`,`description`,`size`,`showLegend`,`formatValue`,`emptyLabel`,`class`]),vl=g(`<circle class="soya-donut-chart__segment svelte-6oy48d" cx="50" cy="50" r="40" pathLength="100" role="presentation"></circle>`),yl=l(`<button type="button" class="soya-donut-chart__target svelte-6oy48d"></button>`),bl=l(`<li><button type="button" class="soya-donut-chart__legend-button svelte-6oy48d"><span class="soya-donut-chart__swatch svelte-6oy48d"></span> <span class="svelte-6oy48d"> </span> <strong class="svelte-6oy48d"> </strong></button></li>`),xl=l(`<ul class="soya-donut-chart__legend svelte-6oy48d"></ul>`),Sl=l(`<li> </li>`),Cl=l(`<ul class="soya-chart-data svelte-6oy48d"></ul>`),wl=l(`<div class="soya-donut-chart__plot svelte-6oy48d"><svg viewBox="0 0 100 100" role="img" class="svelte-6oy48d"><title> </title><circle class="soya-donut-chart__track svelte-6oy48d" cx="50" cy="50" r="40"></circle><!></svg> <!> <!></div> <!>`,1),Tl=l(`<p class="soya-chart-empty svelte-6oy48d" role="status"> </p>`),El=l(`<figure><!></figure>`);function Dl(e,t){H(t,!0);let n=w(t,`size`,19,()=>gl.size),i=w(t,`showLegend`,19,()=>gl.showLegend),a=w(t,`emptyLabel`,19,()=>gl.emptyLabel),l=I(t,_l),u=A(()=>He(t.data).filter(e=>e.value>=0)),p,m=R(null),h=R(null),g=A(()=>z(m)??z(h)),_=A(()=>z(u).reduce((e,t)=>e+t.value,0)),v=A(()=>t.description?`${t.label}. ${t.description}`:t.label),b=A(()=>Pe(n(),gl.size)),x=A(()=>t.formatValue??Fe),S=A(()=>{let e=0;return z(u).map((t,n)=>{let r=z(_)>0?t.value/z(_)*100:0,i=(e+r/2)/100*Math.PI*2-Math.PI/2,a={...t,percentage:r,offset:e,palette:n%5,x:50+Math.cos(i)*40,y:50+Math.sin(i)*40};return e+=r,a})}),C=A(()=>z(g)===null?void 0:z(S)[z(g)]);var T=El();y(`click`,j,e=>{e.target instanceof Node&&!p?.contains(e.target)&&(D(m,null),D(h,null))}),y(`keydown`,j,e=>{e.key===`Escape`&&(D(m,null),D(h,null))}),F(T,()=>({...l,class:[`soya-donut-chart`,t.class],"data-state":z(_)>0?`ready`:`empty`,[ie]:{"--soya-chart-size":z(b)}}),void 0,void 0,void 0,`svelte-6oy48d`);var O=L(T),te=e=>{var t=wl(),n=B(t),r=L(n),a=L(r),l=L(a,!0);N(a);var p=E(a,2);f(p,18,()=>z(S),e=>e,(e,t,n)=>{var r=c(),i=B(r),a=e=>{var r=vl();V(()=>{k(r,`data-palette`,t.palette),k(r,`stroke-dasharray`,`${t.percentage} ${100-t.percentage}`),k(r,`stroke-dashoffset`,-t.offset),k(r,`data-active`,z(g)===z(n))}),y(`pointerenter`,r,()=>D(m,z(n),!0)),y(`pointerleave`,r,()=>D(m,null)),s(`pointerup`,r,()=>D(h,z(n),!0)),o(e,r)};M(i,e=>{t.percentage>0&&e(a)}),o(e,r)}),N(r);var _=E(r,2),b=e=>{var t=c(),n=B(t);f(n,18,()=>z(S),e=>e,(e,t,n)=>{var r=c(),i=B(r),a=e=>{var r=yl();let i;V(e=>{k(r,`aria-label`,e),k(r,`aria-pressed`,z(h)===z(n)),i=ee(r,``,i,{left:`${t.x}%`,top:`${t.y}%`})},[()=>`${t.label}: ${z(x)(t.value)}`]),y(`pointerenter`,r,()=>D(m,z(n),!0)),y(`pointerleave`,r,()=>D(m,null)),y(`focus`,r,()=>D(m,z(n),!0)),y(`blur`,r,()=>D(m,null)),s(`click`,r,()=>D(h,z(n),!0)),o(e,r)};M(i,e=>{t.percentage>0&&e(a)}),o(e,r)}),o(e,t)};M(_,e=>{i()||e(b)});var w=E(_,2),T=e=>{{let t=A(()=>z(x)(z(C).value));Ke(e,{get label(){return z(C).label},get value(){return z(t)},get x(){return z(C).x},get y(){return z(C).y}})}};M(w,e=>{z(C)&&e(T)}),N(n);var O=E(n,2),te=e=>{var t=xl();f(t,22,()=>z(S),e=>e,(e,t,n)=>{var r=bl(),i=L(r),a=L(i),c=E(a,2),l=L(c,!0);N(c);var u=E(c,2),f=L(u,!0);N(u),N(i),N(r),V((e,r)=>{k(i,`aria-label`,e),k(i,`aria-pressed`,z(h)===z(n)),k(a,`data-palette`,t.palette),d(l,t.label),d(f,r)},[()=>`${t.label}: ${z(x)(t.value)}`,()=>z(x)(t.value)]),y(`pointerenter`,i,()=>D(m,z(n),!0)),y(`pointerleave`,i,()=>D(m,null)),y(`focus`,i,()=>D(m,z(n),!0)),y(`blur`,i,()=>D(m,null)),s(`click`,i,()=>D(h,z(n),!0)),o(e,r)}),N(t),o(e,t)},j=e=>{var t=Cl();f(t,20,()=>z(u),e=>e,(e,t)=>{var n=Sl(),r=L(n);N(n),V(e=>d(r,`${t.label??``}: ${e??``}`),[()=>z(x)(t.value)]),o(e,n)}),N(t),o(e,t)};M(O,e=>{i()?e(te):e(j,-1)}),V(()=>{k(r,`aria-label`,z(v)),d(l,z(v))}),o(e,t)},P=e=>{var t=Tl(),n=L(t,!0);N(t),V(()=>d(n,a())),o(e,t)};M(O,e=>{z(_)>0?e(te):e(P,-1)}),N(T),ce(T,e=>p=e,()=>p),o(e,T),r()}b([`pointerup`,`click`]);var Ol={ratio:16/9};function kl(e){return Number.isFinite(e)&&e>0?e:Ol.ratio}var Al=new Set([`$$slots`,`$$events`,`$$legacy`,`ratio`,`children`,`class`]),jl=l(`<div><!></div>`);function Ml(e,t){H(t,!0);let n=w(t,`ratio`,19,()=>Ol.ratio),a=I(t,Al),s=A(()=>kl(n()));var c=jl();F(c,()=>({...a,class:[`soya-aspect-ratio`,t.class],"data-ratio":z(s),[ie]:{"--soya-aspect-ratio":z(s)}}),void 0,void 0,void 0,`svelte-d0hdu6`);var l=L(c);i(l,()=>t.children??u),N(c),o(e,c),r()}var Nl={status:`ready`,progress:0,disabled:!1,statusLabel:e=>({ready:`업로드 준비`,uploading:`업로드 중`,success:`업로드 완료`,error:`업로드 실패`})[e],retryLabel:`다시 시도`,removeLabel:`첨부 삭제`},Pl=new Set([`$$slots`,`$$events`,`$$legacy`,`name`,`description`,`status`,`progress`,`preview`,`actions`,`disabled`,`statusLabel`,`retryLabel`,`removeLabel`,`onretry`,`onremove`,`class`]),Fl=l(`<span class="svelte-qml2f2"> </span>`),Il=l(`<progress max="100" class="svelte-qml2f2"></progress>`),Ll=l(`<!> <!>`,1),Rl=l(`<div class="soya-attachment__actions svelte-qml2f2"><!></div>`),zl=l(`<div><div class="soya-attachment__preview svelte-qml2f2"><!></div> <div class="soya-attachment__content svelte-qml2f2"><strong class="svelte-qml2f2"> </strong> <!> <span class="soya-attachment__status svelte-qml2f2" aria-live="polite"> </span> <!></div> <!></div>`);function Bl(e,a){H(a,!0);let s=w(a,`status`,19,()=>Nl.status),l=w(a,`progress`,19,()=>Nl.progress),u=w(a,`disabled`,19,()=>Nl.disabled),f=w(a,`statusLabel`,19,()=>Nl.statusLabel),p=w(a,`retryLabel`,19,()=>Nl.retryLabel),m=w(a,`removeLabel`,19,()=>Nl.removeLabel),h=I(a,Pl),g=A(()=>Math.min(100,Math.max(0,Number.isFinite(l())?l():0)));var _=zl();F(_,()=>({...h,class:[`soya-attachment`,a.class],"data-status":s(),"data-disabled":u()||void 0,role:`group`,"aria-label":a.name}),void 0,void 0,void 0,`svelte-qml2f2`);var v=L(_),y=L(v),b=e=>{var t=c(),n=B(t);i(n,()=>a.preview),o(e,t)},x=e=>{ve(e,{name:`file`,size:`1.5rem`})};M(y,e=>{a.preview?e(b):e(x,-1)}),N(v);var S=E(v,2),C=L(S),T=L(C,!0);N(C);var ee=E(C,2),D=e=>{var t=Fl(),n=L(t,!0);N(t),V(()=>d(n,a.description)),o(e,t)};M(ee,e=>{a.description&&e(D)});var O=E(ee,2),te=L(O);N(O);var j=E(O,2),P=e=>{var t=Il();V(e=>{le(t,z(g)),k(t,`aria-label`,e)},[()=>f()(s())]),o(e,t)};M(j,e=>{s()===`uploading`&&e(P)}),N(S);var ne=E(S,2),re=e=>{var r=Rl(),l=L(r),f=e=>{var t=c(),n=B(t);i(n,()=>a.actions,()=>({status:s(),disabled:u()})),o(e,t)},h=e=>{var r=Ll(),i=B(r),c=e=>{W(e,{size:`sm`,variant:`secondary`,get disabled(){return u()},get onclick(){return a.onretry},children:(e,r)=>{t();var i=n();V(()=>d(i,p())),o(e,i)},$$slots:{default:!0}})};M(i,e=>{s()===`error`&&a.onretry&&e(c)});var l=E(i,2),f=e=>{W(e,{class:`soya-attachment__remove`,size:`sm`,variant:`ghost`,get disabled(){return u()},get"aria-label"(){return m()},"data-icon-only":`true`,get onclick(){return a.onremove},children:(e,t)=>{et(e,{})},$$slots:{default:!0}})};M(l,e=>{a.onremove&&e(f)}),o(e,r)};M(l,e=>{a.actions?e(f):e(h,-1)}),N(r),o(e,r)};M(ne,e=>{(a.actions||a.onretry||a.onremove)&&e(re)}),N(_),V((e,t)=>{k(v,`aria-hidden`,a.preview?void 0:`true`),d(T,a.name),d(te,`${e??``}${t??``}`)},[()=>f()(s()),()=>s()===`uploading`?` ${Math.round(z(g))}%`:``]),o(e,_),r()}var Vl={side:`incoming`,tone:`neutral`},Hl=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`side`,`tone`,`label`,`footer`,`class`]),Ul=l(`<div class="soya-bubble__footer svelte-zpbluj"><!></div>`),Wl=l(`<div><div class="soya-bubble__content svelte-zpbluj"><!></div> <!></div>`);function Gl(e,t){H(t,!0);let n=w(t,`side`,19,()=>Vl.side),a=w(t,`tone`,19,()=>Vl.tone),s=I(t,Hl);var c=Wl();F(c,()=>({...s,class:[`soya-bubble`,t.class],"data-side":n(),"data-tone":a(),role:t.label?`group`:void 0,"aria-label":t.label}),void 0,void 0,void 0,`svelte-zpbluj`);var l=L(c),u=L(l);i(u,()=>t.children),N(l);var d=E(l,2),f=e=>{var n=Ul(),r=L(n);i(r,()=>t.footer),N(n),o(e,n)};M(d,e=>{t.footer&&e(f)}),N(c),o(e,c),r()}var Kl={index:0,orientation:`horizontal`,loop:!1,previousLabel:`이전 슬라이드`,nextLabel:`다음 슬라이드`,slideLabel:(e,t)=>`${t}개 중 ${e+1}번째`},ql=l(`<article class="soya-carousel__slide svelte-1x00vt3" role="group" aria-roledescription="slide"><!></article>`),Jl=l(`<section aria-roledescription="carousel"><div class="soya-carousel__viewport svelte-1x00vt3" role="group" tabindex="0"></div> <div class="soya-carousel__controls svelte-1x00vt3"><!> <span class="soya-carousel__position svelte-1x00vt3" aria-live="polite"> </span> <!></div></section>`);function Yl(e,t){H(t,!0);let n=w(t,`index`,31,()=>P(Kl.index)),a=w(t,`orientation`,19,()=>Kl.orientation),c=w(t,`loop`,19,()=>Kl.loop),l=w(t,`previousLabel`,19,()=>Kl.previousLabel),u=w(t,`nextLabel`,19,()=>Kl.nextLabel),p=w(t,`slideLabel`,19,()=>Kl.slideLabel),m,h=A(()=>t.items.length),g=A(()=>z(h)===0?0:Math.min(Math.max(0,n()),z(h)-1)),v=A(()=>c()?z(h)>1:z(g)>0),b=A(()=>c()?z(h)>1:z(g)<z(h)-1),x=null,S,C;function T(e){return`${a()}:${z(h)}:${e}`}function ee(){x=null,S&&clearTimeout(S),S=void 0}function D(e=500){S&&clearTimeout(S),S=setTimeout(ee,e)}function O(e){if(z(h)===0)return 0;let t=z(g)+e;return c()?(t+z(h))%z(h):Math.min(Math.max(0,t),z(h)-1)}function te(e,t=`smooth`){if(z(h)===0)return;let n=Math.min(Math.max(0,e),z(h)-1),r=m?.querySelector(`[data-carousel-index="${n}"]`);if(!r||typeof m.scrollTo!=`function`)return;let i=m.getBoundingClientRect(),o=r.getBoundingClientRect();x=n,C=T(n),D(),m.scrollTo({behavior:t,left:a()===`horizontal`?m.scrollLeft+o.left-i.left:m.scrollLeft,top:a()===`vertical`?m.scrollTop+o.top-i.top:m.scrollTop})}function j(e,r=`smooth`){if(z(h)===0)return;let i=Math.min(Math.max(0,e),z(h)-1);i!==n()&&(n(i),t.onindexchange?.(i)),te(i,r)}function M(e){let t=a()===`horizontal`?`ArrowLeft`:`ArrowUp`,n=a()===`horizontal`?`ArrowRight`:`ArrowDown`;e.key===t&&z(v)?(e.preventDefault(),j(O(-1))):e.key===n&&z(b)?(e.preventDefault(),j(O(1))):e.key===`Home`?(e.preventDefault(),j(0)):e.key===`End`&&(e.preventDefault(),j(z(h)-1))}function F(){if(!m||z(h)===0)return;let e=Array.from(m.querySelectorAll(`[data-carousel-index]`)),r=m.getBoundingClientRect(),i=a()===`horizontal`?r.left:r.top,o=e.reduce((e,t,n)=>{let r=t.getBoundingClientRect(),o=Math.abs((a()===`horizontal`?r.left:r.top)-i);return o<e.distance?{index:n,distance:o}:e},{index:z(g),distance:1/0});if(x!==null){o.index===x?ee():D(150);return}o.index!==n()&&(C=T(o.index),n(o.index),t.onindexchange?.(o.index))}re(()=>{if(!m||z(h)===0)return;let e=z(g);T(e)!==C&&te(e)}),ne(ee);var I=Jl(),ie=L(I);f(ie,23,()=>t.items,e=>e.id,(e,t,n)=>{var r=ql(),a=L(r);i(a,()=>z(t).content),N(r),V(e=>{k(r,`aria-label`,e),k(r,`aria-current`,z(n)===z(g)?`true`:void 0),k(r,`data-carousel-index`,z(n))},[()=>z(t).label??p()(z(n),z(h))]),o(e,r)}),N(ie),ce(ie,e=>m=e,()=>m);var R=E(ie,2),ae=L(R);{let e=A(()=>!z(v));ge(ae,{get label(){return l()},variant:`secondary`,size:`sm`,get disabled(){return z(e)},onclick:()=>j(O(-1)),children:(e,t)=>{{let t=A(()=>a()===`horizontal`?`arrow-left`:`arrow-up`);ve(e,{get name(){return z(t)},size:`1rem`})}},$$slots:{default:!0}})}var oe=E(ae,2),se=L(oe,!0);N(oe);var B=E(oe,2);{let e=A(()=>!z(b));ge(B,{get label(){return u()},variant:`secondary`,size:`sm`,get disabled(){return z(e)},onclick:()=>j(O(1)),children:(e,t)=>{{let t=A(()=>a()===`horizontal`?`arrow-right`:`arrow-down`);ve(e,{get name(){return z(t)},size:`1rem`})}},$$slots:{default:!0}})}N(R),N(I),V(()=>{de(I,1,_([`soya-carousel`,t.class]),`svelte-1x00vt3`),k(I,`aria-label`,t.label),k(I,`data-orientation`,a()),d(se,z(h)===0?`0 / 0`:`${z(g)+1} / ${z(h)}`)}),y(`scroll`,ie,F),y(`scrollend`,ie,ee),s(`keydown`,ie,M),o(e,I),r()}b([`keydown`]);var Xl={open:!1,side:`bottom`,align:`center`,openDelay:300,closeDelay:120},Zl=l(`<div role="group" data-state="open"><!></div>`),Ql=l(`<span class="soya-hover-card-root svelte-153iec5"><span class="soya-hover-card__trigger svelte-153iec5"><!></span> <!></span>`);function $l(e,t){let n=U();H(t,!0);let a=`soya-hover-card-${n}`,c=w(t,`open`,31,()=>P(Xl.open)),l=w(t,`side`,19,()=>Xl.side),d=w(t,`align`,19,()=>Xl.align),f=w(t,`openDelay`,19,()=>Xl.openDelay),p=w(t,`closeDelay`,19,()=>Xl.closeDelay),m,h,g,v;function b(){m&&clearTimeout(m),h&&clearTimeout(h),m=void 0,h=void 0}function x(e){b(),c()!==e&&(c(e),t.onopenchange?.(e))}function S(e=!1){h&&clearTimeout(h),!c()&&(e||f()<=0?x(!0):m=setTimeout(()=>x(!0),f()))}function C(){m&&clearTimeout(m),c()&&(p()<=0?x(!1):h=setTimeout(()=>x(!1),p()))}function T(e){(e.pointerType===`touch`||e.pointerType===`pen`)&&(x(!c()),g=void 0)}function ee(e){g=e.pointerType===`touch`||e.pointerType===`pen`?e.pointerType:void 0}function D(e){e.currentTarget instanceof HTMLElement&&(v=e.currentTarget),g||S(!0)}function O(e){e.key===`Escape`&&c()&&(e.preventDefault(),v?.focus(),x(!1))}function te(e){let t=0,n=()=>{let t=document.documentElement.clientWidth||window.innerWidth;e.style.setProperty(`--soya-hover-card-available-width`,`${Math.max(0,t-32)}px`),e.style.setProperty(`--soya-hover-card-collision-x`,`0px`);let n=e.getBoundingClientRect(),r=n.left<16?16-n.left:n.right>t-16?t-16-n.right:0;e.style.setProperty(`--soya-hover-card-collision-x`,`${r}px`)},r=()=>{window.cancelAnimationFrame(t),t=window.requestAnimationFrame(n)};n(),window.addEventListener(`resize`,r),window.addEventListener(`scroll`,r,{passive:!0});let i=typeof ResizeObserver>`u`?void 0:new ResizeObserver(n);return i?.observe(e),()=>{window.cancelAnimationFrame(t),window.removeEventListener(`resize`,r),window.removeEventListener(`scroll`,r),i?.disconnect()}}let j=A(()=>({"aria-expanded":c(),"aria-controls":c()?a:void 0,onmouseenter:()=>S(),onmouseleave:()=>C(),onfocusin:D,onfocusout:()=>C(),onpointerdown:ee,onpointerup:T,onkeydown:O}));ne(b);var F=Ql(),re=L(F),I=L(re);i(I,()=>t.trigger,()=>z(j)),N(re);var ie=E(re,2),R=e=>{var n=Zl(),r=L(n);i(r,()=>t.children??u),N(n),ue(n,()=>te),V(()=>{k(n,`id`,a),de(n,1,_([`soya-hover-card`,t.class]),`svelte-153iec5`),k(n,`data-side`,l()),k(n,`data-align`,d())}),y(`mouseenter`,n,()=>S(!0)),y(`mouseleave`,n,C),s(`focusin`,n,()=>S(!0)),s(`focusout`,n,C),s(`keydown`,n,O),o(e,n)};M(ie,e=>{c()&&e(R)}),N(F),o(e,F),r()}b([`focusin`,`focusout`,`keydown`]);var eu={value:``,length:6,inputmode:`numeric`,pattern:`[0-9]`,disabled:!1,readonly:!1,invalid:!1,mask:!1,completeLabel:`입력이 완료되었습니다.`},tu=l(`<input class="soya-input-otp__cell svelte-1tlmxpq" maxlength="1"/>`),nu=l(`<input type="hidden"/>`),ru=l(`<div role="group"><!> <!> <span class="soya-input-otp__status svelte-1tlmxpq" aria-live="polite"> </span></div>`);function iu(e,t){let n=U();H(t,!0);let i=`soya-input-otp-${n}`,a=w(t,`id`,3,i),c=w(t,`value`,31,()=>P(eu.value)),l=w(t,`length`,19,()=>eu.length),u=w(t,`inputmode`,19,()=>eu.inputmode),p=w(t,`pattern`,19,()=>eu.pattern),m=w(t,`disabled`,19,()=>eu.disabled),h=w(t,`readonly`,19,()=>eu.readonly),g=w(t,`invalid`,19,()=>eu.invalid),v=w(t,`mask`,19,()=>eu.mask),b=w(t,`completeLabel`,19,()=>eu.completeLabel),x,S=A(()=>Number.isFinite(l())?Math.max(1,Math.trunc(l())):6),C=A(()=>{try{return RegExp(`^(?:${p()})$`,`u`)}catch{return/[0-9]/u}}),T=A(()=>ee(c()));function ee(e){return Array.from(e).filter(e=>z(C).test(e)).slice(0,z(S)).join(``)}function D(e){x?.querySelector(`[data-index="${e}"]`)?.focus()}function O(e,n){let r=ee(e);r!==c()&&(c(r),t.onvaluechange?.(r),r.length===z(S)&&t.oncomplete?.(r)),n!==void 0&&queueMicrotask(()=>D(n))}function j(e,t){if(m()||h())return;let n=Math.min(e,z(T).length),r=Array.from(z(T).padEnd(z(S),` `)),i=Array.from(t).filter(e=>z(C).test(e));if(i.length===0){r[n]=` `,O(r.join(``).trimEnd());return}i.slice(0,z(S)-n).forEach((e,t)=>{r[n+t]=e});let a=Math.min(n+i.length,z(S)-1);O(r.join(``).trimEnd(),a)}function F(e,t){if(e.key===`ArrowLeft`)e.preventDefault(),D(Math.max(0,t-1));else if(e.key===`ArrowRight`)e.preventDefault(),D(Math.min(z(S)-1,t+1));else if(e.key===`Home`)e.preventDefault(),D(0);else if(e.key===`End`)e.preventDefault(),D(z(S)-1);else if(e.key===`Backspace`){if(e.preventDefault(),m()||h())return;let n=Array.from(z(T)),r=n[t]?t:Math.max(0,t-1);n.splice(r,1),O(n.join(``),r)}else if(e.key===`Delete`){if(e.preventDefault(),m()||h())return;let n=Array.from(z(T));n.splice(t,1),O(n.join(``),t)}}function ne(e,t){e.preventDefault(),!(m()||h())&&j(t,e.clipboardData?.getData(`text`)??``)}var re=ru(),I=L(re);f(I,19,()=>Array(z(S)),(e,t)=>`${a()}-${t}`,(e,n,r)=>{var i=tu();te(i),V(e=>{k(i,`id`,`${a()}-${z(r)}`),k(i,`data-index`,z(r)),k(i,`type`,v()?`password`:`text`),k(i,`inputmode`,u()),k(i,`autocomplete`,z(r)===0?`one-time-code`:`off`),le(i,e),k(i,`aria-label`,`${t.label} ${z(r)+1}/${z(S)}`),k(i,`aria-invalid`,g()||void 0),i.disabled=m(),i.readOnly=h()},[()=>Array.from(z(T))[z(r)]??``]),y(`focus`,i,e=>e.currentTarget.select()),s(`input`,i,e=>j(z(r),e.currentTarget.value)),s(`keydown`,i,e=>F(e,z(r))),y(`paste`,i,e=>ne(e,z(r))),o(e,i)});var ie=E(I,2),R=e=>{var n=nu();te(n),V(()=>{k(n,`name`,t.name),le(n,z(T)),n.disabled=m()}),o(e,n)};M(ie,e=>{t.name&&e(R)});var ae=E(ie,2),oe=L(ae,!0);N(ae),N(re),ce(re,e=>x=e,()=>x),V(()=>{de(re,1,_([`soya-input-otp`,t.class]),`svelte-1tlmxpq`),k(re,`aria-label`,t.label),k(re,`data-disabled`,m()||void 0),d(oe,z(T).length===z(S)?b():``)}),o(e,re),r()}b([`input`,`keydown`]);var au={required:!1,disabled:!1},ou=new Set([`$$slots`,`$$events`,`$$legacy`,`children`,`required`,`disabled`,`class`]),su=l(`<span class="soya-label__required svelte-1f5craf" aria-hidden="true">*</span>`),cu=l(`<label><span><!></span> <!></label>`);function lu(e,t){H(t,!0);let n=w(t,`required`,19,()=>au.required),a=w(t,`disabled`,19,()=>au.disabled),s=I(t,ou);var c=cu();F(c,()=>({...s,class:[`soya-label`,t.class],"data-required":n(),"data-disabled":a()}),void 0,void 0,void 0,`svelte-1f5craf`);var l=L(c),u=L(l);i(u,()=>t.children),N(l);var d=E(l,2),f=e=>{var t=su();o(e,t)};M(d,e=>{n()&&e(f)}),N(c),o(e,c),r()}var uu={tone:`neutral`,pulse:!1},du=new Set([`$$slots`,`$$events`,`$$legacy`,`label`,`description`,`tone`,`pulse`,`class`]),fu=l(`<span class="svelte-1c8avh3"> </span>`),pu=l(`<span><span class="soya-marker__dot svelte-1c8avh3" aria-hidden="true"></span> <span class="soya-marker__copy svelte-1c8avh3"><strong class="svelte-1c8avh3"> </strong> <!></span></span>`);function mu(e,t){H(t,!0);let n=w(t,`tone`,19,()=>uu.tone),i=w(t,`pulse`,19,()=>uu.pulse),a=I(t,du);var s=pu();F(s,()=>({...a,class:[`soya-marker`,t.class],"data-tone":n(),"data-pulse":i()||void 0}),void 0,void 0,void 0,`svelte-1c8avh3`);var c=E(L(s),2),l=L(c),u=L(l,!0);N(l);var f=E(l,2),p=e=>{var n=fu(),r=L(n,!0);N(n),V(()=>d(r,t.description)),o(e,n)};M(f,e=>{t.description&&e(p)}),N(c),N(s),V(()=>d(u,t.label)),o(e,s),r()}var hu={value:``,label:`명령 메뉴`,loop:!0},gu=l(`<small> </small>`),_u=l(`<span class="soya-menubar__shortcut" aria-hidden="true"> </span>`),vu=l(`<span class="soya-menubar__copy"><span> </span> <!></span> <!>`,1),yu=l(`<!> <!>`,1);function bu(e,i){H(i,!0);let s=w(i,`value`,31,()=>P(hu.value)),l=w(i,`label`,19,()=>hu.label),u=w(i,`loop`,19,()=>hu.loop),p=Mt();var m=c(),h=B(m);{let e=A(()=>[`soya-menubar`,i.class]);a(h,()=>io,(r,m)=>{m(r,{get onValueChange(){return i.onvaluechange},get loop(){return u()},get"aria-label"(){return l()},get class(){return z(e)},get value(){return s()},set value(e){s(e)},children:(e,r)=>{var s=c(),l=B(s);f(l,17,()=>i.menus,e=>e.value,(e,r)=>{var s=c(),l=B(s);a(l,()=>oo,(e,s)=>{s(e,{get value(){return z(r).value},children:(e,s)=>{var l=yu(),u=B(l);a(u,()=>ho,(e,i)=>{i(e,{class:`soya-menubar__trigger`,get disabled(){return z(r).disabled},children:(e,i)=>{t();var a=n();V(()=>d(a,z(r).label)),o(e,a)},$$slots:{default:!0}})});var m=E(u,2),h=e=>{var t=c(),n=B(t);a(n,()=>Bt,(e,t)=>{t(e,{get to(){return p.portal},children:(e,t)=>{var n=c(),s=B(n);a(s,()=>fo,(e,t)=>{t(e,{class:`soya-menubar__content`,sideOffset:4,align:`start`,loop:!0,children:(e,t)=>{var n=c(),s=B(n);f(s,17,()=>z(r).items,e=>e.value,(e,t)=>{var n=c(),s=B(n);a(s,()=>Fa,(e,n)=>{n(e,{class:`soya-menubar__item`,get disabled(){return z(t).disabled},get"data-danger"(){return z(t).danger},get textValue(){return z(t).label},onSelect:()=>i.onselect?.(z(t),z(r)),children:(e,n)=>{var r=vu(),i=B(r),a=L(i),s=L(a,!0);N(a);var c=E(a,2),l=e=>{var n=gu(),r=L(n,!0);N(n),V(()=>d(r,z(t).description)),o(e,n)};M(c,e=>{z(t).description&&e(l)}),N(i);var u=E(i,2),f=e=>{var n=_u(),r=L(n,!0);N(n),V(()=>d(r,z(t).shortcut)),o(e,n)};M(u,e=>{z(t).shortcut&&e(f)}),V(()=>d(s,z(t).label)),o(e,r)},$$slots:{default:!0}})}),o(e,n)}),o(e,n)},$$slots:{default:!0}})}),o(e,n)},$$slots:{default:!0}})}),o(e,t)};M(m,e=>{p.portal&&e(h)}),o(e,l)},$$slots:{default:!0}})}),o(e,s)}),o(e,s)},$$slots:{default:!0}})})}o(e,m),r()}var xu={value:``,invalid:!1},Su=new Set([`$$slots`,`$$events`,`$$legacy`,`value`,`options`,`placeholder`,`size`,`invalid`,`class`,`onvaluechange`]),Cu=l(`<option disabled=""> </option>`),wu=l(`<option> </option>`),Tu=l(`<span><select><!><!></select> <!></span>`);function Eu(e,t){H(t,!0);let n=w(t,`value`,31,()=>P(xu.value)),i=w(t,`invalid`,19,()=>xu.invalid),a=I(t,Su);function s(e){n(e.currentTarget.value),t.onvaluechange?.(n())}var c=Tu(),l=L(c);F(l,()=>({...a,"aria-invalid":i()||void 0,"data-size":t.size,onchange:s}),void 0,void 0,void 0,`svelte-1a1whms`);var u=L(l),p=e=>{var n=Cu(),r=L(n,!0);N(n),n.value=n.__value=``,V(()=>d(r,t.placeholder)),o(e,n)};M(u,e=>{t.placeholder!==void 0&&e(p)});var m=E(u);f(m,17,()=>t.options,e=>e.value,(e,t)=>{var n=wu(),r=L(n,!0);N(n);var i={};V(()=>{n.disabled=z(t).disabled,d(r,z(t).label),i!==(i=z(t).value)&&(n.value=(n.__value=z(t).value)??``)}),o(e,n)}),N(l);var h=E(l,2);xn(h,{class:`soya-native-select__chevron`}),N(c),V(()=>{de(c,1,_([`soya-native-select`,t.class]),`svelte-1a1whms`),k(c,`data-size`,t.size)}),fe(l,n),o(e,c),r()}var Du={value:``,label:`주요 탐색`,delayDuration:120},Ou=l(`<span> </span> <!>`,1),ku=l(`<small> </small>`),Au=l(`<li><!></li>`),ju=l(`<ul class="soya-navigation-menu__panel"></ul>`),Mu=l(`<!> <!>`,1);function Nu(e,i){H(i,!0);let s=w(i,`value`,31,()=>P(Du.value)),l=w(i,`label`,19,()=>Du.label),u=w(i,`delayDuration`,19,()=>Du.delayDuration);function p(e,t){if(t.disabled){e.preventDefault();return}i.onselect?.(t)}var m=c(),h=B(m);{let e=A(()=>[`soya-navigation-menu`,i.class]);a(h,()=>Vo,(r,m)=>{m(r,{get onValueChange(){return i.onvaluechange},get delayDuration(){return u()},get"aria-label"(){return l()},get class(){return z(e)},get value(){return s()},set value(e){s(e)},children:(e,r)=>{var s=c(),l=B(s);a(l,()=>as,(e,r)=>{r(e,{class:`soya-navigation-menu__list`,children:(e,r)=>{var s=c(),l=B(s);f(l,17,()=>i.items,e=>e.value,(e,r)=>{var i=c(),s=B(i);{let e=A(()=>!z(r).disabled);a(s,()=>Qo,(i,s)=>{s(i,{get value(){return z(r).value},get openOnHover(){return z(e)},children:(e,i)=>{var s=c(),l=B(s),u=e=>{var t=Mu(),n=B(t);a(n,()=>ms,(e,t)=>{t(e,{class:`soya-navigation-menu__trigger`,get disabled(){return z(r).disabled},children:(e,t)=>{var n=Ou(),i=B(n),a=L(i,!0);N(i);var s=E(i,2);xn(s,{class:`soya-navigation-menu__chevron`}),V(()=>d(a,z(r).label)),o(e,n)},$$slots:{default:!0}})});var i=E(n,2);a(i,()=>Yo,(e,t)=>{t(e,{class:`soya-navigation-menu__content`,children:(e,t)=>{var n=ju();f(n,21,()=>z(r).children,e=>e.value,(e,t)=>{var n=Au(),r=L(n);{let e=A(()=>z(t).disabled?void 0:z(t).href),n=A(()=>z(t).disabled||void 0),i=A(()=>z(t).disabled?``:void 0),s=A(()=>z(t).disabled?`link`:void 0),c=A(()=>z(t).disabled?-1:0);a(r,()=>ts,(r,a)=>{a(r,{class:`soya-navigation-menu__link soya-navigation-menu__link--panel`,get href(){return z(e)},get active(){return z(t).active},get"aria-disabled"(){return z(n)},get"data-disabled"(){return z(i)},get role(){return z(s)},get tabindex(){return z(c)},onSelect:e=>p(e,z(t)),children:(e,n)=>{var r=Ou(),i=B(r),a=L(i,!0);N(i);var s=E(i,2),c=e=>{var n=ku(),r=L(n,!0);N(n),V(()=>d(r,z(t).description)),o(e,n)};M(s,e=>{z(t).description&&e(c)}),V(()=>d(a,z(t).label)),o(e,r)},$$slots:{default:!0}})})}N(n),o(e,n)}),N(n),o(e,n)},$$slots:{default:!0}})}),o(e,t)},m=e=>{var i=c(),s=B(i);{let e=A(()=>z(r).disabled?void 0:z(r).href),i=A(()=>z(r).disabled||void 0),c=A(()=>z(r).disabled?``:void 0),l=A(()=>z(r).disabled?`link`:void 0),u=A(()=>z(r).disabled?-1:0);a(s,()=>ts,(a,s)=>{s(a,{class:`soya-navigation-menu__link`,get href(){return z(e)},get active(){return z(r).active},get"aria-disabled"(){return z(i)},get"data-disabled"(){return z(c)},get role(){return z(l)},get tabindex(){return z(u)},onSelect:e=>p(e,z(r)),children:(e,i)=>{t();var a=n();V(()=>d(a,z(r).label)),o(e,a)},$$slots:{default:!0}})})}o(e,i)};M(l,e=>{z(r).children?.length?e(u):e(m,-1)}),o(e,s)},$$slots:{default:!0}})})}o(e,i)}),o(e,s)},$$slots:{default:!0}})}),o(e,s)},$$slots:{default:!0}})})}o(e,m),r()}var Pu={pressed:!1,variant:`ghost`,type:`button`},Fu=new Set([`$$slots`,`$$events`,`$$legacy`,`pressed`,`variant`,`size`,`children`,`type`,`disabled`,`class`,`onclick`,`onpressedchange`]),Iu=l(`<button><!></button>`);function Lu(e,t){H(t,!0);let n=w(t,`pressed`,31,()=>P(Pu.pressed)),a=w(t,`variant`,19,()=>Pu.variant),s=w(t,`type`,19,()=>Pu.type),c=w(t,`disabled`,3,!1),l=I(t,Fu);function u(e){t.onclick?.(e),!(e.defaultPrevented||c())&&(n(!n()),t.onpressedchange?.(n()))}var d=Iu();F(d,()=>({...l,type:s(),class:[`soya-toggle`,t.class],"data-variant":a(),"data-size":t.size,"data-state":n()?`on`:`off`,"aria-pressed":n(),disabled:c(),onclick:u}),void 0,void 0,void 0,`svelte-fkpe69`);var f=L(d);i(f,()=>t.children),N(d),o(e,d),r()}function Ru(e,t,n,r){return t===n||e[t]!==!1||e[n]!==!1?!1:r===`swap`||!e.slice(Math.min(t,n),Math.max(t,n)+1).some(Boolean)}function zu(e,t,n,r){let i=t+n;if(r===`swap`)for(;e[i]===!0;)i+=n;return Ru(e,t,i,r)?i:-1}function Bu(e,t,n,r,i){if(!Ru(t,n,r,i))return null;let a=[...e];return i===`swap`?[a[n],a[r]]=[a[r],a[n]]:(a.splice(n,1),a.splice(r,0,e[n])),a}var Vu=new Set([`$$slots`,`$$events`,`$$legacy`,`items`,`getKey`,`getLabel`,`isFixed`,`children`,`label`,`strategy`,`disabled`,`labels`,`onreorder`,`class`]),Hu=l(`<span class="soya-sortable-list__grip svelte-z1z4ip" aria-hidden="true"><!></span>`),Uu=l(`<span class="soya-sortable-list__fixed svelte-z1z4ip"> </span>`),Wu=l(`<li class="soya-sortable-list__item svelte-z1z4ip"><!> <div class="soya-sortable-list__content svelte-z1z4ip"><!></div> <!></li>`),Gu=l(`<span class="soya-sortable-list__sr svelte-z1z4ip"> </span> <ol></ol> <span class="soya-sortable-list__sr svelte-z1z4ip" role="status" aria-live="polite" aria-atomic="true"> </span>`,1);function Ku(e,t){let n=U();H(t,!0);let a=w(t,`items`,15),c=w(t,`strategy`,19,()=>jn.strategy),l=w(t,`disabled`,19,()=>jn.disabled),p=I(t,Vu),m=`${n}-instructions`,h=R(void 0),g=R(``),_=R(null),v=R(null),b=A(()=>a().map(e=>t.isFixed?.(e)??!1)),x=A(()=>({...Mn,...t.labels})),S;function ee(e,t){return zu(z(b),e,t,c())}async function O(e,n,r){if(l())return;let i=Bu(a(),z(b),e,n,c());if(!i)return;let o=a()[e],s=t.getKey(o);a(i),D(g,z(x).moved(t.getLabel(o),n+1,i.length),!0),t.onreorder?.(i,{key:s,from:e,to:n,source:r,strategy:c()}),await C();let u=a().findIndex(e=>t.getKey(e)===s);z(h)?.children.item(u)?.querySelector(`[data-soya-sortable-trigger]`)?.focus()}function te(e,t){return!e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.key!==`ArrowUp`&&e.key!==`ArrowDown`?!1:(e.preventDefault(),O(t,ee(t,e.key===`ArrowUp`?-1:1),`keyboard`),!0)}function j(e,t){if(l()||S||!e.isPrimary||e.button!==0)return;let n=e.currentTarget;n.setPointerCapture(e.pointerId),S={id:e.pointerId,key:t,x:e.clientX,y:e.clientY,handle:n}}function P(e,t){if(!z(h))return-1;let n=z(h).ownerDocument.elementFromPoint(e,t);return!n||!z(h).contains(n)?-1:Array.from(z(h).children).findIndex(e=>e.contains(n))}function ne(e){let n=S;if(!n||e.pointerId!==n.id||l())return;if(z(_)===null){if(Math.hypot(e.clientX-n.x,e.clientY-n.y)<6)return;D(_,n.key,!0)}e.preventDefault();let r=a().findIndex(e=>t.getKey(e)===n.key),i=P(e.clientX,e.clientY);D(v,Ru(z(b),r,i,c())?i:null,!0)}function re(){let e=S;S=void 0,D(_,null),D(v,null),e?.handle.hasPointerCapture(e.id)&&e.handle.releasePointerCapture(e.id)}function ie(e){if(S&&e.pointerId===S.id){if(z(_)!==null){let n=S.key,r=a().findIndex(e=>t.getKey(e)===n),i=P(e.clientX,e.clientY);re(),O(r,i,`pointer`)}else re()}}function ae(e){e.pointerId===S?.id&&re()}function oe(e){return()=>{S?.handle===e&&re()}}var le=Gu();y(`keydown`,T,e=>{e.key===`Escape`&&S&&(e.preventDefault(),re())});var de=B(le),fe=L(de,!0);N(de);var pe=E(de,2);F(pe,()=>({...p,class:[`soya-sortable-list`,t.class],role:`list`,"aria-label":t.label}),void 0,void 0,void 0,`svelte-z1z4ip`),f(pe,23,a,e=>t.getKey(e),(e,n,r)=>{let a=A(()=>t.getKey(z(n))),c=A(()=>t.getLabel(z(n))),f=A(()=>ee(z(r),-1)),p=A(()=>ee(z(r),1));var h=Wu(),g=L(h),S=e=>{var t=Hu(),n=L(t);ve(n,{name:`grip-vertical`,size:`1.25rem`}),N(t),ue(t,()=>oe),s(`pointerdown`,t,e=>j(e,z(a))),s(`pointermove`,t,ne),s(`pointerup`,t,ie),y(`pointercancel`,t,ae),y(`lostpointercapture`,t,ae),o(e,t)};M(g,e=>{!l()&&(z(f)!==-1||z(p)!==-1)&&e(S)});var C=E(g,2),w=L(C);i(w,()=>t.children,()=>z(n),()=>({index:z(r),fixed:z(b)[z(r)]})),N(C);var T=E(C,2),D=e=>{var t=Uu(),n=L(t,!0);N(t),V(()=>d(n,z(x).fixed)),o(e,t)},P=e=>{{let t=(e,t=u)=>{{let n=A(()=>z(x).menu(z(c)));ge(e,se(t,{get label(){return z(n)},variant:`ghost`,"data-soya-sortable-trigger":!0,"aria-keyshortcuts":`Alt+ArrowUp Alt+ArrowDown`,get"aria-describedby"(){return m},onkeydown:e=>{te(e,z(r))||t().onkeydown?.(e)},children:(e,t)=>{ve(e,{name:`kebab-menu`,size:`1.25rem`})},$$slots:{default:!0}}))}},n=A(()=>z(x).menu(z(c))),i=A(()=>[{value:`up`,label:z(x).up,disabled:z(f)===-1},{value:`down`,label:z(x).down,disabled:z(p)===-1}]);Ys(e,{get label(){return z(n)},align:`end`,get items(){return z(i)},onselect:({value:e})=>void O(z(r),z(e===`up`?f:p),`menu`),trigger:t,$$slots:{trigger:!0}})}};M(T,e=>{z(b)[z(r)]?e(D):!l()&&(z(f)!==-1||z(p)!==-1)&&e(P,1)}),N(h),V(()=>{k(h,`data-fixed`,z(b)[z(r)]||void 0),k(h,`data-dragging`,z(_)===z(a)||void 0),k(h,`data-drop-target`,z(v)===z(r)||void 0)}),o(e,h)}),N(pe),ce(pe,e=>D(h,e),()=>z(h));var me=E(pe,2),he=L(me,!0);N(me),V(()=>{k(de,`id`,m),d(fe,z(x).instructions),d(he,z(g))}),o(e,le),r()}b([`pointerdown`,`pointermove`,`pointerup`]);var qu=m({entries:()=>Yu,load:()=>Ju}),Ju=({params:e})=>(Rn.some(t=>t.slug===e.slug)&&Bn(308,`${me}/blocks/${e.slug}/`),Pn.some(t=>t.slug===e.slug)||Vn(404,`Component not found.`),{slug:e.slug});function Yu(){return[...Pn,...Rn].map(({slug:e})=>({slug:e}))}var Xu=l(`<div class="icon-tile svelte-m90821"><!> <code class="svelte-m90821"> </code></div>`),Zu=l(`<div class="icon-gallery svelte-m90821"></div>`);function Qu(e,t){let n=w(t,`locale`,3,`ko`);var r=Zu();f(r,20,()=>_e,e=>e,(e,t)=>{var n=Xu(),r=L(n);ve(r,{get name(){return t},size:`1.5rem`});var i=E(r,2),a=L(i,!0);N(i),N(n),V(()=>d(a,t)),o(e,n)}),N(r),V(()=>k(r,`aria-label`,n()===`en`?`Available icons`:`사용 가능한 아이콘`)),o(e,r)}var $={accordion:{ko:`<script lang="ts">
  import { Accordion, CodeBlock } from 'soya-ui';

  let value = $state('scope');
  let stateJson = $derived(JSON.stringify({ value }, null, 2));
<\/script>

{#snippet scope()}
  <p>
    {'검색 결과, 권한 판정, 색인 시각을 한 실행 단위에서 비교합니다.'}
  </p>
{/snippet}
{#snippet retention()}
  <p>
    {'예제 결과는 로컬 세션 동안만 유지되며 외부 서비스로 전송되지 않습니다.'}
  </p>
{/snippet}
{#snippet unavailable()}
  <p>{'비활성 항목의 내용입니다.'}</p>
{/snippet}

<div class="example-stack accordion-example">
  <Accordion
    bind:value
    headingLevel={3}
    items={[
      {
        value: 'scope',
        title: '어떤 결과를 비교하나요?',
        content: scope,
      },
      {
        value: 'retention',
        title: '기관별 권한 스냅샷과 검색 결과를 얼마나 오래 보관하나요?',
        content: retention,
      },
      {
        value: 'unavailable',
        title: '운영 데이터 연결',
        content: unavailable,
        disabled: true,
      },
    ]}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .accordion-example {
    inline-size: min(100%, 38rem);
    min-inline-size: 0;
  }
  .accordion-example p {
    margin: 0;
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Accordion, CodeBlock } from 'soya-ui';

  let value = $state('scope');
  let stateJson = $derived(JSON.stringify({ value }, null, 2));
<\/script>

{#snippet scope()}
  <p>
    {'Compare search results, permission decisions, and indexing time in one run.'}
  </p>
{/snippet}
{#snippet retention()}
  <p>
    {'Sample results remain only for the local session and are not sent to external services.'}
  </p>
{/snippet}
{#snippet unavailable()}
  <p>{'This content belongs to a disabled item.'}</p>
{/snippet}

<div class="example-stack accordion-example">
  <Accordion
    bind:value
    headingLevel={3}
    items={[
      {
        value: 'scope',
        title: 'Which results are compared?',
        content: scope,
      },
      {
        value: 'retention',
        title: 'How long are organization permission snapshots and search results retained?',
        content: retention,
      },
      {
        value: 'unavailable',
        title: 'Production data connection',
        content: unavailable,
        disabled: true,
      },
    ]}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .accordion-example {
    inline-size: min(100%, 38rem);
    min-inline-size: 0;
  }
  .accordion-example p {
    margin: 0;
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"alert-dialog":{ko:`<script lang="ts">
  import { AlertDialog, Button, CodeBlock } from 'soya-ui';

  let open = $state(false);
  let status = $state<'idle' | 'deleted'>('idle');
  let stateJson = $derived(JSON.stringify({ open, status }, null, 2));

  async function confirmDelete() {
    await new Promise((resolve) => setTimeout(resolve, 700));
    status = 'deleted';
  }
<\/script>

<div class="example-stack">
  <AlertDialog
    bind:open
    title={'선택한 예제 실행을 삭제할까요?'}
    description={'검색 품질 검증 결과와 연결된 임시 비교 기록도 함께 제거됩니다. 이 문서 예시는 실제 데이터를 변경하지 않습니다.'}
    cancelLabel={'계속 보관'}
    actionLabel={'예제 실행 삭제'}
    pendingLabel={'삭제하는 중...'}
    errorLabel={'삭제하지 못했습니다. 다시 시도하세요.'}
    actionTone="danger"
    onconfirm={confirmDelete}
  >
    {#snippet trigger(props)}
      <Button {...props} variant="danger">{'삭제 확인 열기'}</Button>
    {/snippet}
    <p class="dialog-note">{'삭제 대상'}: run-1048</p>
  </AlertDialog>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .dialog-note {
    margin: 0;
    padding: var(--soya-space-3);
    border-radius: var(--soya-radius-md);
    background: var(--soya-danger-surface);
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { AlertDialog, Button, CodeBlock } from 'soya-ui';

  let open = $state(false);
  let status = $state<'idle' | 'deleted'>('idle');
  let stateJson = $derived(JSON.stringify({ open, status }, null, 2));

  async function confirmDelete() {
    await new Promise((resolve) => setTimeout(resolve, 700));
    status = 'deleted';
  }
<\/script>

<div class="example-stack">
  <AlertDialog
    bind:open
    title={'Delete the selected sample run?'}
    description={'Temporary comparison records linked to the validation result will also be removed. This documentation example does not change real data.'}
    cancelLabel={'Keep it'}
    actionLabel={'Delete sample run'}
    pendingLabel={'Deleting...'}
    errorLabel={'Unable to delete. Try again.'}
    actionTone="danger"
    onconfirm={confirmDelete}
  >
    {#snippet trigger(props)}
      <Button {...props} variant="danger">{'Open delete confirmation'}</Button>
    {/snippet}
    <p class="dialog-note">{'Delete target'}: run-1048</p>
  </AlertDialog>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .dialog-note {
    margin: 0;
    padding: var(--soya-space-3);
    border-radius: var(--soya-radius-md);
    background: var(--soya-danger-surface);
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},alert:{ko:`<script lang="ts">
  import { Alert, CodeBlock } from 'soya-ui';
  import type { StatusTone } from 'soya-ui';
  let tone = $state<StatusTone>('info');
  let stateJson = $derived(JSON.stringify({ tone }, null, 2));
<\/script>

<div class="example-stack">
  <Alert
    title={'동기화 상태'}
    description={'예제 데이터만 사용하며 운영 시스템에는 연결하지 않습니다.'}
    {tone}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Alert, CodeBlock } from 'soya-ui';
  import type { StatusTone } from 'soya-ui';
  let tone = $state<StatusTone>('info');
  let stateJson = $derived(JSON.stringify({ tone }, null, 2));
<\/script>

<div class="example-stack">
  <Alert
    title={'Synchronization status'}
    description={'This example uses sample data and does not connect to production systems.'}
    {tone}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"aspect-ratio":{ko:`<script lang="ts">
  import { AspectRatio, CodeBlock } from 'soya-ui';
  let ratioKey = $state('wide');
  let ratio = $derived(ratioKey === 'square' ? 1 : ratioKey === 'portrait' ? 3 / 4 : 16 / 9);
  let stateJson = $derived(JSON.stringify({ ratio }, null, 2));
<\/script>

<AspectRatio class="aspect-ratio-example" {ratio}>
  <div class="aspect-ratio-example__content" role="img" aria-label={'산 풍경'}>
    <span>{'미디어 미리보기'}</span>
  </div>
</AspectRatio>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  :global(.aspect-ratio-example) {
    inline-size: min(100%, 32rem);
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-surface);
    background: var(--soya-surface-hover);
  }
  .aspect-ratio-example__content {
    display: grid;
    place-items: center;
    background: linear-gradient(145deg, var(--soya-primary), var(--soya-surface-raised));
    color: var(--soya-primary-foreground);
    font-weight: 600;
  }
</style>
`,en:`<script lang="ts">
  import { AspectRatio, CodeBlock } from 'soya-ui';
  let ratioKey = $state('wide');
  let ratio = $derived(ratioKey === 'square' ? 1 : ratioKey === 'portrait' ? 3 / 4 : 16 / 9);
  let stateJson = $derived(JSON.stringify({ ratio }, null, 2));
<\/script>

<AspectRatio class="aspect-ratio-example" {ratio}>
  <div class="aspect-ratio-example__content" role="img" aria-label={'Mountain landscape'}>
    <span>{'Media preview'}</span>
  </div>
</AspectRatio>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  :global(.aspect-ratio-example) {
    inline-size: min(100%, 32rem);
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-surface);
    background: var(--soya-surface-hover);
  }
  .aspect-ratio-example__content {
    display: grid;
    place-items: center;
    background: linear-gradient(145deg, var(--soya-primary), var(--soya-surface-raised));
    color: var(--soya-primary-foreground);
    font-weight: 600;
  }
</style>
`},attachment:{ko:`<script lang="ts">
  import { Attachment, CodeBlock } from 'soya-ui';
  type AttachmentStatus = 'ready' | 'uploading' | 'success' | 'error';
  let status = $state<AttachmentStatus>('uploading');
  let removed = $state(false);
  let stateJson = $derived(JSON.stringify({ status, progress: 62, removed }, null, 2));
<\/script>

{#snippet preview()}<span class="file-preview">PDF</span>{/snippet}

<div class="example-stack">
  {#if removed}
    <p>{'첨부가 목록에서 제거되었습니다.'}</p>
  {:else}
    <Attachment
      name={'검색-품질-보고서.pdf'}
      description={'PDF · 2.4 MB'}
      {status}
      progress={62}
      {preview}
      statusLabel={(value) =>
        ({
          ready: '업로드 준비',
          uploading: '업로드 중',
          success: '업로드 완료',
          error: '업로드 실패',
        })[value]}
      retryLabel={'다시 시도'}
      removeLabel={'첨부 삭제'}
      onretry={() => (status = 'uploading')}
      onremove={() => (removed = true)}
    />
  {/if}
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .file-preview {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
    background: var(--soya-danger-surface);
    color: var(--soya-danger);
    font: 700 0.75rem/1 var(--soya-font-sans);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Attachment, CodeBlock } from 'soya-ui';
  type AttachmentStatus = 'ready' | 'uploading' | 'success' | 'error';
  let status = $state<AttachmentStatus>('uploading');
  let removed = $state(false);
  let stateJson = $derived(JSON.stringify({ status, progress: 62, removed }, null, 2));
<\/script>

{#snippet preview()}<span class="file-preview">PDF</span>{/snippet}

<div class="example-stack">
  {#if removed}
    <p>{'The attachment was removed from the list.'}</p>
  {:else}
    <Attachment
      name={'search-quality-report.pdf'}
      description={'PDF · 2.4 MB'}
      {status}
      progress={62}
      {preview}
      statusLabel={(value) =>
        ({
          ready: 'Ready to upload',
          uploading: 'Uploading',
          success: 'Upload complete',
          error: 'Upload failed',
        })[value]}
      retryLabel={'Retry'}
      removeLabel={'Remove attachment'}
      onretry={() => (status = 'uploading')}
      onremove={() => (removed = true)}
    />
  {/if}
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .file-preview {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
    background: var(--soya-danger-surface);
    color: var(--soya-danger);
    font: 700 0.75rem/1 var(--soya-font-sans);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},avatar:{ko:`<script lang="ts">
  import { Avatar, CodeBlock } from 'soya-ui';
  import type { ComponentSize } from 'soya-ui';
  const avatarSource =
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"%3E%3Crect width="96" height="96" fill="%237c6ee6"/%3E%3Ccircle cx="48" cy="38" r="18" fill="%23fff"/%3E%3Cpath d="M18 92c4-22 16-32 30-32s26 10 30 32" fill="%23fff"/%3E%3C/svg%3E';
  let showImage = $state(true);
  let size = $state<ComponentSize>('md');
  let shape = $state<'circle' | 'square'>('circle');
  let stateJson = $derived(JSON.stringify({ showImage, size, shape }, null, 2));
<\/script>

<div class="example-stack avatar-example">
  <Avatar
    src={showImage ? avatarSource : undefined}
    alt="Alex Morgan"
    fallback="AM"
    {size}
    {shape}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  .avatar-example {
    justify-items: center;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Avatar, CodeBlock } from 'soya-ui';
  import type { ComponentSize } from 'soya-ui';
  const avatarSource =
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"%3E%3Crect width="96" height="96" fill="%237c6ee6"/%3E%3Ccircle cx="48" cy="38" r="18" fill="%23fff"/%3E%3Cpath d="M18 92c4-22 16-32 30-32s26 10 30 32" fill="%23fff"/%3E%3C/svg%3E';
  let showImage = $state(true);
  let size = $state<ComponentSize>('md');
  let shape = $state<'circle' | 'square'>('circle');
  let stateJson = $derived(JSON.stringify({ showImage, size, shape }, null, 2));
<\/script>

<div class="example-stack avatar-example">
  <Avatar
    src={showImage ? avatarSource : undefined}
    alt="Alex Morgan"
    fallback="AM"
    {size}
    {shape}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  .avatar-example {
    justify-items: center;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},badge:{ko:`<script lang="ts">
  import { Badge, CodeBlock } from 'soya-ui';
  let tone = $state<'neutral' | 'info' | 'success' | 'warning' | 'danger'>('success');
  let rounded = $state(false);
  let stateJson = $derived(JSON.stringify({ tone, rounded }, null, 2));
<\/script>

<div class="example-stack">
  <div><Badge {tone} {rounded}>{'검증 완료'}</Badge></div>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Badge, CodeBlock } from 'soya-ui';
  let tone = $state<'neutral' | 'info' | 'success' | 'warning' | 'danger'>('success');
  let rounded = $state(false);
  let stateJson = $derived(JSON.stringify({ tone, rounded }, null, 2));
<\/script>

<div class="example-stack">
  <div><Badge {tone} {rounded}>{'Validation complete'}</Badge></div>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"bar-chart":{ko:`<script lang="ts">
  import { BarChart, CodeBlock } from 'soya-ui';
  let period = $state<'week' | 'month'>('week');
  let data = $derived(
    (period === 'week' ? [42, 56, 49, 73, 66, 88, 94] : [56, 72, 64, 81, 77, 96, 108]).map(
      (value, index) => ({ label: String(index + 1), value }),
    ),
  );
  let stateJson = $derived(JSON.stringify({ period, data }, null, 2));
<\/script>

<BarChart
  {data}
  label={'최근 7일 완료한 작업'}
  description={'막대의 높이는 일별 완료 작업 수입니다.'}
  height={200}
  showValues
/>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
`,en:`<script lang="ts">
  import { BarChart, CodeBlock } from 'soya-ui';
  let period = $state<'week' | 'month'>('week');
  let data = $derived(
    (period === 'week' ? [42, 56, 49, 73, 66, 88, 94] : [56, 72, 64, 81, 77, 96, 108]).map(
      (value, index) => ({ label: String(index + 1), value }),
    ),
  );
  let stateJson = $derived(JSON.stringify({ period, data }, null, 2));
<\/script>

<BarChart
  {data}
  label={'Completed tasks over seven days'}
  description={'Bars show completed jobs per day.'}
  height={200}
  showValues
/>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
`},breadcrumb:{ko:`<script lang="ts">
  import { Breadcrumb } from 'soya-ui';

  let items = $derived([
    { label: '작업 공간', href: '#workspace' },
    {
      label: '검색 품질 검증과 매우 긴 기관별 권한 비교',
      href: '#project',
    },
    { label: 'run-1048 상세', current: true },
  ]);
<\/script>

<div id="workspace" class="example-stack breadcrumb-example">
  <span id="project" hidden></span>
  <Breadcrumb {items} label={'현재 위치'} separator="›" />
</div>

<style>
  .breadcrumb-example {
    inline-size: min(100%, 46rem);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Breadcrumb } from 'soya-ui';

  let items = $derived([
    { label: 'Workspace', href: '#workspace' },
    {
      label: 'Search validation and a very long organization permission comparison',
      href: '#project',
    },
    { label: 'run-1048 details', current: true },
  ]);
<\/script>

<div id="workspace" class="example-stack breadcrumb-example">
  <span id="project" hidden></span>
  <Breadcrumb {items} label={'Current location'} separator="›" />
</div>

<style>
  .breadcrumb-example {
    inline-size: min(100%, 46rem);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},bubble:{ko:`<script lang="ts">
  import { Bubble, CodeBlock } from 'soya-ui';
  type BubbleSide = 'incoming' | 'outgoing';
  type BubbleTone = 'neutral' | 'primary';
  let side = $state<BubbleSide>('outgoing');
  let tone = $state<BubbleTone>('primary');
  let stateJson = $derived(JSON.stringify({ side, tone }, null, 2));
<\/script>

{#snippet footer()}<time datetime="2026-09-24T14:32:00+09:00">14:32</time>{/snippet}

<div class="bubble-preview">
  <Bubble {side} {tone} label={'검색 검토 메시지'} {footer}>
    <p>
      {'기관별 권한 결과를 비교했고 차이가 있는 두 항목을 표시했습니다.'}
    </p>
  </Bubble>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .bubble-preview {
    display: grid;
    inline-size: 100%;
  }
</style>
`,en:`<script lang="ts">
  import { Bubble, CodeBlock } from 'soya-ui';
  type BubbleSide = 'incoming' | 'outgoing';
  type BubbleTone = 'neutral' | 'primary';
  let side = $state<BubbleSide>('outgoing');
  let tone = $state<BubbleTone>('primary');
  let stateJson = $derived(JSON.stringify({ side, tone }, null, 2));
<\/script>

{#snippet footer()}<time datetime="2026-09-24T14:32:00+09:00">14:32</time>{/snippet}

<div class="bubble-preview">
  <Bubble {side} {tone} label={'Search review message'} {footer}>
    <p>
      {'I compared organization permissions and marked the two differing items.'}
    </p>
  </Bubble>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .bubble-preview {
    display: grid;
    inline-size: 100%;
  }
</style>
`},button:{ko:`<script lang="ts">
  import { Button, CodeBlock } from 'soya-ui';
  import type { ComponentSize, ControlVariant } from 'soya-ui';
  let variant = $state<ControlVariant>('primary');
  let size = $state<ComponentSize>('md');
  let fullWidth = $state(false);
  let loading = $state(false);
  let clicks = $state(0);
  let stateJson = $derived(JSON.stringify({ variant, size, fullWidth, loading, clicks }, null, 2));
<\/script>

<div class="example-stack">
  <Button {variant} {size} {fullWidth} {loading} onclick={() => (clicks += 1)}
    >{'작업 실행'} · {clicks}</Button
  >
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Button, CodeBlock } from 'soya-ui';
  import type { ComponentSize, ControlVariant } from 'soya-ui';
  let variant = $state<ControlVariant>('primary');
  let size = $state<ComponentSize>('md');
  let fullWidth = $state(false);
  let loading = $state(false);
  let clicks = $state(0);
  let stateJson = $derived(JSON.stringify({ variant, size, fullWidth, loading, clicks }, null, 2));
<\/script>

<div class="example-stack">
  <Button {variant} {size} {fullWidth} {loading} onclick={() => (clicks += 1)}
    >{'Run task'} · {clicks}</Button
  >
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"button-group":{ko:`<script lang="ts">
  import { Button, ButtonGroup, CodeBlock } from 'soya-ui';
  let action = $state<'none' | 'preview' | 'save'>('none');
  let equalWidth = $state(true);
  let stateJson = $derived(JSON.stringify({ action, equalWidth }, null, 2));
<\/script>

<div class="example-stack">
  <ButtonGroup label={'문서 편집 행동'} attached {equalWidth}>
    <Button variant="secondary" onclick={() => (action = 'preview')}>{'미리보기'}</Button>
    <Button onclick={() => (action = 'save')}>{'저장'}</Button>
    <Button variant="danger" disabled>{'배포'}</Button>
  </ButtonGroup>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Button, ButtonGroup, CodeBlock } from 'soya-ui';
  let action = $state<'none' | 'preview' | 'save'>('none');
  let equalWidth = $state(true);
  let stateJson = $derived(JSON.stringify({ action, equalWidth }, null, 2));
<\/script>

<div class="example-stack">
  <ButtonGroup label={'Document editing actions'} attached {equalWidth}>
    <Button variant="secondary" onclick={() => (action = 'preview')}>{'Preview'}</Button>
    <Button onclick={() => (action = 'save')}>{'Save'}</Button>
    <Button variant="danger" disabled>{'Deploy'}</Button>
  </ButtonGroup>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},calendar:{ko:`<script lang="ts">
  import { Calendar, CodeBlock } from 'soya-ui';
  import type { CalendarMode, CalendarValue } from 'soya-ui';
  function dateKey(date: Date | null) {
    if (!date) return null;
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return \`\${date.getFullYear()}-\${month}-\${day}\`;
  }
  function serialiseValue(current: CalendarValue) {
    if (current instanceof Date) return dateKey(current);
    if (Array.isArray(current)) return current.map(dateKey);
    if (current) return { start: dateKey(current.start), end: dateKey(current.end) };
    return null;
  }
  let mode = $state<CalendarMode>('range');
  let value = $state<CalendarValue>({ start: new Date(2026, 8, 8), end: new Date(2026, 8, 12) });
  let month = $state(new Date(2026, 8, 1));
  let stateJson = $derived(
    JSON.stringify({ mode, month: dateKey(month), value: serialiseValue(value) }, null, 2),
  );
<\/script>

<div class="calendar-example">
  <Calendar
    bind:value
    bind:month
    {mode}
    locale={'ko-KR'}
    weekStartsOn={Number('1') as 0 | 1}
    min={new Date(2026, 8, 3)}
    max={new Date(2026, 9, 20)}
    isDateDisabled={(date) => date.getDay() === 0}
    label={'배포 날짜'}
    previousMonthLabel={'이전 달'}
    nextMonthLabel={'다음 달'}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .calendar-example {
    display: grid;
    place-items: center;
  }
</style>
`,en:`<script lang="ts">
  import { Calendar, CodeBlock } from 'soya-ui';
  import type { CalendarMode, CalendarValue } from 'soya-ui';
  function dateKey(date: Date | null) {
    if (!date) return null;
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return \`\${date.getFullYear()}-\${month}-\${day}\`;
  }
  function serialiseValue(current: CalendarValue) {
    if (current instanceof Date) return dateKey(current);
    if (Array.isArray(current)) return current.map(dateKey);
    if (current) return { start: dateKey(current.start), end: dateKey(current.end) };
    return null;
  }
  let mode = $state<CalendarMode>('range');
  let value = $state<CalendarValue>({ start: new Date(2026, 8, 8), end: new Date(2026, 8, 12) });
  let month = $state(new Date(2026, 8, 1));
  let stateJson = $derived(
    JSON.stringify({ mode, month: dateKey(month), value: serialiseValue(value) }, null, 2),
  );
<\/script>

<div class="calendar-example">
  <Calendar
    bind:value
    bind:month
    {mode}
    locale={'en-US'}
    weekStartsOn={Number('0') as 0 | 1}
    min={new Date(2026, 8, 3)}
    max={new Date(2026, 9, 20)}
    isDateDisabled={(date) => date.getDay() === 0}
    label={'Deployment dates'}
    previousMonthLabel={'Previous month'}
    nextMonthLabel={'Next month'}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .calendar-example {
    display: grid;
    place-items: center;
  }
</style>
`},card:{ko:`<script lang="ts">
  import { Card, CodeBlock } from 'soya-ui';
  let padding = $state<'none' | 'compact' | 'comfortable'>('comfortable');
  let elevated = $state(false);
  let stateJson = $derived(JSON.stringify({ padding, elevated }, null, 2));
<\/script>

<div class="example-stack">
  <Card {padding} {elevated}
    ><h3>{'색인 작업'}</h3>
    <p>
      {'중립 배경과 일관된 간격으로 관련 정보를 묶습니다.'}
    </p></Card
  >
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Card, CodeBlock } from 'soya-ui';
  let padding = $state<'none' | 'compact' | 'comfortable'>('comfortable');
  let elevated = $state(false);
  let stateJson = $derived(JSON.stringify({ padding, elevated }, null, 2));
<\/script>

<div class="example-stack">
  <Card {padding} {elevated}
    ><h3>{'Indexing task'}</h3>
    <p>
      {'Group related information with a neutral surface and consistent spacing.'}
    </p></Card
  >
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},carousel:{ko:`<script lang="ts">
  import { Card, Carousel, CodeBlock } from 'soya-ui';

  let index = $state(0);
  let stateJson = $derived(JSON.stringify({ index }, null, 2));
<\/script>

{#snippet search()}<Card class="carousel-card">
    <strong>{'검색 품질'}</strong>
    <p>{'정확도 94%'}</p>
  </Card>{/snippet}
{#snippet access()}<Card class="carousel-card">
    <strong>{'권한 검증'}</strong>
    <p>{'실패 0건'}</p>
  </Card>{/snippet}
{#snippet indexing()}<Card class="carousel-card">
    <strong>{'색인 상태'}</strong>
    <p>{'최신 상태'}</p>
  </Card>{/snippet}

<Carousel
  bind:index
  label={'검증 결과 요약'}
  previousLabel={'이전 결과'}
  nextLabel={'다음 결과'}
  slideLabel={(current, count) => \`\${count}개 결과 중 \${current + 1}번째\`}
  items={[
    { id: 'search', content: search },
    { id: 'access', content: access },
    { id: 'indexing', content: indexing },
  ]}
/>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  :global(.carousel-card) {
    display: grid;
    gap: var(--soya-space-2);
    min-block-size: 10rem;
  }
  :global(.carousel-card p) {
    margin: 0;
    color: var(--soya-text-secondary);
  }
</style>
`,en:`<script lang="ts">
  import { Card, Carousel, CodeBlock } from 'soya-ui';

  let index = $state(0);
  let stateJson = $derived(JSON.stringify({ index }, null, 2));
<\/script>

{#snippet search()}<Card class="carousel-card">
    <strong>{'Search quality'}</strong>
    <p>{'94% accuracy'}</p>
  </Card>{/snippet}
{#snippet access()}<Card class="carousel-card">
    <strong>{'Permission checks'}</strong>
    <p>{'No failures'}</p>
  </Card>{/snippet}
{#snippet indexing()}<Card class="carousel-card">
    <strong>{'Index status'}</strong>
    <p>{'Up to date'}</p>
  </Card>{/snippet}

<Carousel
  bind:index
  label={'Validation result summaries'}
  previousLabel={'Previous result'}
  nextLabel={'Next result'}
  slideLabel={(current, count) => \`Result \${current + 1} of \${count}\`}
  items={[
    { id: 'search', content: search },
    { id: 'access', content: access },
    { id: 'indexing', content: indexing },
  ]}
/>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  :global(.carousel-card) {
    display: grid;
    gap: var(--soya-space-2);
    min-block-size: 10rem;
  }
  :global(.carousel-card p) {
    margin: 0;
    color: var(--soya-text-secondary);
  }
</style>
`},checkbox:{ko:`<script lang="ts">
  import { Checkbox, CodeBlock } from 'soya-ui';
  let checked = $state(true);
  let invalid = $state(false);
  let stateJson = $derived(JSON.stringify({ checked, invalid }, null, 2));
<\/script>

<div class="example-stack">
  <Checkbox bind:checked description={'결과를 비교할 때 권한 필터를 적용합니다.'} {invalid}
    >{'권한 검사 포함'}</Checkbox
  >
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Checkbox, CodeBlock } from 'soya-ui';
  let checked = $state(true);
  let invalid = $state(false);
  let stateJson = $derived(JSON.stringify({ checked, invalid }, null, 2));
<\/script>

<div class="example-stack">
  <Checkbox bind:checked description={'Apply permission filters when comparing results.'} {invalid}
    >{'Include permission checks'}</Checkbox
  >
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"code-block":{ko:`<script lang="ts">
  import { onMount } from 'svelte';
  import { CodeBlock, ThemeProvider, useTheme } from 'soya-ui';
  import type { CodeTokenLine } from 'soya-ui';
  const closeScript = '</' + 'script>';
  let samples = $derived({
    svelte: \`<script lang="ts">\\n  import { Button } from 'soya-ui';\\n  let saved = $state(false);\\n\${closeScript}\\n\\n<Button onclick={() => (saved = true)}>\${'저장'}</Button>\`,
    sql: \`select task_srno, task_nm\\nfrom flow_task\\nwhere use_intt_id = $1\\norder by task_srno desc;\`,
    json: JSON.stringify({ task: '검색 색인 검증', status: 'ready', records: 1240 }, null, 2),
    yaml: \`sample: run-1048\\nstatus: ready\\nrecords: 1240\`,
  });
  const languages = ['svelte', 'sql', 'json', 'yaml'] as const;
  type DemoLanguage = (typeof languages)[number];
  let language = $state<DemoLanguage>('svelte');
  let code = $derived(samples[language]);
  let wrap = $state(false);
  let lineNumbers = $state(true);
  let copy = $state(true);
  let startLine = $state(1);
  const parentTheme = useTheme();
  let mode = $derived(parentTheme.mode);
  let highlightedLines = $state<CodeTokenLine[] | undefined>(undefined);
  let highlightState = $state<'ready' | 'loading' | 'applied' | 'unsupported' | 'missing'>('ready');
  let requestId = 0;
  let destroyed = false;
  async function applyHighlight(nextLanguage: DemoLanguage, nextCode: string) {
    const currentRequest = ++requestId;
    highlightState = 'loading';
    try {
      const { highlightCode } = await import('soya-ui/code-block/shiki');
      const nextLines = await highlightCode(nextCode, nextLanguage);
      if (destroyed || currentRequest !== requestId) return;
      highlightedLines = nextLines;
      highlightState = nextLines ? 'applied' : 'unsupported';
    } catch {
      if (destroyed || currentRequest !== requestId) return;
      highlightedLines = undefined;
      highlightState = 'missing';
    }
  }
  onMount(() => {
    void applyHighlight(language, code);
    return () => {
      destroyed = true;
      requestId += 1;
    };
  });
<\/script>

{#key \`\${mode}-\${parentTheme.preset}-\${parentTheme.density}\`}
  <ThemeProvider
    scope="local"
    initialMode={mode}
    initialPreset={parentTheme.preset}
    density={parentTheme.density}
    persist={false}
    class="code-example-theme-stage"
  >
    {#snippet children(theme)}
      <div class="code-example">
        <CodeBlock
          {code}
          {language}
          label={\`\${language} 예제 코드\`}
          {wrap}
          {lineNumbers}
          {startLine}
          {copy}
          copyLabel={'원본 코드 복사'}
          copiedLabel={'원본 코드 복사됨'}
          copyErrorLabel={'원본 코드를 복사할 수 없음'}
          {highlightedLines}
        />
      </div>

      <CodeBlock
        code={JSON.stringify(
          {
            language,
            wrap,
            lineNumbers,
            copy,
            startLine,
            highlightState,
            mode: theme.mode,
            effectiveMode: theme.effectiveMode,
            preset: theme.preset,
            density: theme.density,
          },
          null,
          2,
        )}
        language="json"
        label={'현재 상태'}
        copy={false}
      />
    {/snippet}
  </ThemeProvider>
{/key}

<style lang="scss">
  .code-example {
    grid-template-columns: minmax(0, 1fr);
  }
  .code-example > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
  .code-example :global(.soya-code-block),
  .code-example :global(.soya-code-block figcaption),
  .code-example :global(.soya-code-block__actions),
  .code-example :global(.soya-copy-button),
  .code-example :global(.soya-copy-button .soya-button) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
  .code-example :global(.soya-copy-button .soya-button) {
    white-space: normal;
    overflow-wrap: anywhere;
  }
</style>
`,en:`<script lang="ts">
  import { onMount } from 'svelte';
  import { CodeBlock, ThemeProvider, useTheme } from 'soya-ui';
  import type { CodeTokenLine } from 'soya-ui';
  const closeScript = '</' + 'script>';
  let samples = $derived({
    svelte: \`<script lang="ts">\\n  import { Button } from 'soya-ui';\\n  let saved = $state(false);\\n\${closeScript}\\n\\n<Button onclick={() => (saved = true)}>\${'Save'}</Button>\`,
    sql: \`select task_srno, task_nm\\nfrom flow_task\\nwhere use_intt_id = $1\\norder by task_srno desc;\`,
    json: JSON.stringify(
      { task: 'Search index validation', status: 'ready', records: 1240 },
      null,
      2,
    ),
    yaml: \`sample: run-1048\\nstatus: ready\\nrecords: 1240\`,
  });
  const languages = ['svelte', 'sql', 'json', 'yaml'] as const;
  type DemoLanguage = (typeof languages)[number];
  let language = $state<DemoLanguage>('svelte');
  let code = $derived(samples[language]);
  let wrap = $state(false);
  let lineNumbers = $state(true);
  let copy = $state(true);
  let startLine = $state(1);
  const parentTheme = useTheme();
  let mode = $derived(parentTheme.mode);
  let highlightedLines = $state<CodeTokenLine[] | undefined>(undefined);
  let highlightState = $state<'ready' | 'loading' | 'applied' | 'unsupported' | 'missing'>('ready');
  let requestId = 0;
  let destroyed = false;
  async function applyHighlight(nextLanguage: DemoLanguage, nextCode: string) {
    const currentRequest = ++requestId;
    highlightState = 'loading';
    try {
      const { highlightCode } = await import('soya-ui/code-block/shiki');
      const nextLines = await highlightCode(nextCode, nextLanguage);
      if (destroyed || currentRequest !== requestId) return;
      highlightedLines = nextLines;
      highlightState = nextLines ? 'applied' : 'unsupported';
    } catch {
      if (destroyed || currentRequest !== requestId) return;
      highlightedLines = undefined;
      highlightState = 'missing';
    }
  }
  onMount(() => {
    void applyHighlight(language, code);
    return () => {
      destroyed = true;
      requestId += 1;
    };
  });
<\/script>

{#key \`\${mode}-\${parentTheme.preset}-\${parentTheme.density}\`}
  <ThemeProvider
    scope="local"
    initialMode={mode}
    initialPreset={parentTheme.preset}
    density={parentTheme.density}
    persist={false}
    class="code-example-theme-stage"
  >
    {#snippet children(theme)}
      <div class="code-example">
        <CodeBlock
          {code}
          {language}
          label={\`\${language} example code\`}
          {wrap}
          {lineNumbers}
          {startLine}
          {copy}
          copyLabel={'Copy original code'}
          copiedLabel={'Original code copied'}
          copyErrorLabel={'Unable to copy original code'}
          {highlightedLines}
        />
      </div>

      <CodeBlock
        code={JSON.stringify(
          {
            language,
            wrap,
            lineNumbers,
            copy,
            startLine,
            highlightState,
            mode: theme.mode,
            effectiveMode: theme.effectiveMode,
            preset: theme.preset,
            density: theme.density,
          },
          null,
          2,
        )}
        language="json"
        label={'Current state'}
        copy={false}
      />
    {/snippet}
  </ThemeProvider>
{/key}

<style lang="scss">
  .code-example {
    grid-template-columns: minmax(0, 1fr);
  }
  .code-example > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
  .code-example :global(.soya-code-block),
  .code-example :global(.soya-code-block figcaption),
  .code-example :global(.soya-code-block__actions),
  .code-example :global(.soya-copy-button),
  .code-example :global(.soya-copy-button .soya-button) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
  .code-example :global(.soya-copy-button .soya-button) {
    white-space: normal;
    overflow-wrap: anywhere;
  }
</style>
`},collapsible:{ko:`<script lang="ts">
  import { Button, CodeBlock, Collapsible } from 'soya-ui';
  let open = $state(false);
  let disabled = $state(false);
  let stateJson = $derived(JSON.stringify({ open, disabled }, null, 2));
<\/script>

<div class="example-stack collapsible-example">
  <Collapsible bind:open {disabled}>
    {#snippet trigger(props)}
      <Button {...props} variant="secondary" class="example-long-label">
        {'진단 단계와 권한 판정 세부 정보'}
        {open ? '접기' : '펼치기'}
      </Button>
    {/snippet}
    <ul>
      <li>{'검색 후보 1,240건 수집'}</li>
      <li>
        {'PostgreSQL 권한 판정 864건 통과'}
      </li>
      <li>
        {'긴 설명을 포함한 프로젝트 메타데이터 정합성 확인 완료'}
      </li>
    </ul>
  </Collapsible>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .collapsible-example {
    inline-size: min(100%, 36rem);
    min-inline-size: 0;
  }
  .collapsible-example ul {
    margin: 0;
    padding: var(--soya-space-4) var(--soya-space-4) var(--soya-space-4) 2rem;
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-md);
    background: var(--soya-surface);
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  :global(.example-long-label) {
    min-inline-size: 0;
    max-inline-size: 100%;
    overflow-wrap: anywhere;
    white-space: normal;
  }
</style>
`,en:`<script lang="ts">
  import { Button, CodeBlock, Collapsible } from 'soya-ui';
  let open = $state(false);
  let disabled = $state(false);
  let stateJson = $derived(JSON.stringify({ open, disabled }, null, 2));
<\/script>

<div class="example-stack collapsible-example">
  <Collapsible bind:open {disabled}>
    {#snippet trigger(props)}
      <Button {...props} variant="secondary" class="example-long-label">
        {'Diagnostic steps and permission details'}
        {open ? 'Collapse' : 'Expand'}
      </Button>
    {/snippet}
    <ul>
      <li>{'Collected 1,240 search candidates'}</li>
      <li>
        {'864 candidates passed PostgreSQL authorization'}
      </li>
      <li>
        {'Verified project metadata consistency, including long descriptions'}
      </li>
    </ul>
  </Collapsible>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .collapsible-example {
    inline-size: min(100%, 36rem);
    min-inline-size: 0;
  }
  .collapsible-example ul {
    margin: 0;
    padding: var(--soya-space-4) var(--soya-space-4) var(--soya-space-4) 2rem;
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-md);
    background: var(--soya-surface);
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  :global(.example-long-label) {
    min-inline-size: 0;
    max-inline-size: 100%;
    overflow-wrap: anywhere;
    white-space: normal;
  }
</style>
`},"color-input":{ko:`<script lang="ts">
  import { CodeBlock, ColorInput } from 'soya-ui';

  let value = $state('#2563EB');
  let stateJson = $derived(JSON.stringify({ value }, null, 2));
<\/script>

<div class="example-stack">
  <ColorInput
    bind:value
    label={'브랜드 색상'}
    pickerLabel={'브랜드 색상 선택'}
    name="brand-color"
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, ColorInput } from 'soya-ui';

  let value = $state('#2563EB');
  let stateJson = $derived(JSON.stringify({ value }, null, 2));
<\/script>

<div class="example-stack">
  <ColorInput
    bind:value
    label={'Brand color'}
    pickerLabel={'Choose brand color'}
    name="brand-color"
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},combobox:{ko:`<script lang="ts">
  import { CodeBlock, Combobox, Field } from 'soya-ui';

  let options = $derived([
    {
      value: 'search',
      label: '통합 검색 품질 평가',
      description: '검색 결과와 권한 필터를 함께 검증합니다.',
    },
    { value: 'index', label: '전체 색인 정합성 확인' },
    {
      value: 'enterprise',
      label: '엔터프라이즈 기관별 사용자 권한 동기화 및 검색 결과 비교',
      description: '긴 이름이 좁은 화면에서도 잘려서는 안 됩니다.',
    },
    { value: 'archived', label: '보관된 프로젝트', disabled: true },
  ]);
  let value = $state('search');
  let open = $state(false);
  let stateJson = $derived(JSON.stringify({ value, open }, null, 2));
<\/script>

<div class="example-stack combobox-example">
  <Field label={'검증 프로젝트'} description={'이름을 입력해 프로젝트를 검색합니다.'} required>
    {#snippet children({ id, describedBy, invalid })}
      <Combobox
        {id}
        aria-describedby={describedBy}
        aria-label={'검증 프로젝트 검색'}
        bind:value
        bind:open
        {options}
        placeholder={'프로젝트 선택'}
        triggerLabel={'프로젝트 선택 열기'}
        searchPlaceholder={'프로젝트 이름 검색'}
        emptyLabel={'검색 결과가 없습니다.'}
        {invalid}
      />
    {/snippet}
  </Field>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .combobox-example {
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Combobox, Field } from 'soya-ui';

  let options = $derived([
    {
      value: 'search',
      label: 'Unified search quality evaluation',
      description: 'Validate search results and permission filters together.',
    },
    { value: 'index', label: 'Full index consistency check' },
    {
      value: 'enterprise',
      label: 'Enterprise user permission synchronization and search result comparison',
      description: 'Long names must remain readable on narrow screens.',
    },
    { value: 'archived', label: 'Archived project', disabled: true },
  ]);
  let value = $state('search');
  let open = $state(false);
  let stateJson = $derived(JSON.stringify({ value, open }, null, 2));
<\/script>

<div class="example-stack combobox-example">
  <Field label={'Validation project'} description={'Type a name to search for a project.'} required>
    {#snippet children({ id, describedBy, invalid })}
      <Combobox
        {id}
        aria-describedby={describedBy}
        aria-label={'Search validation projects'}
        bind:value
        bind:open
        {options}
        placeholder={'Select a project'}
        triggerLabel={'Open project selection'}
        searchPlaceholder={'Search project names'}
        emptyLabel={'No search results.'}
        {invalid}
      />
    {/snippet}
  </Field>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .combobox-example {
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},command:{ko:`<script lang="ts">
  import { CodeBlock, Command } from 'soya-ui';

  let options = $derived([
    {
      value: 'reindex',
      label: '전체 검색 색인 다시 실행',
      group: '작업',
      keywords: ['index', 'retry'],
      description: '현재 조건으로 새 실행을 만듭니다.',
    },
    {
      value: 'compare',
      label: '선택 결과 비교',
      group: '작업',
      keywords: ['diff'],
      description: '두 실행의 순위와 권한 결과를 비교합니다.',
    },
    {
      value: 'audit',
      label: '기관별 권한 스냅샷과 검색 결과의 긴 정합성 보고서 열기',
      group: '이동',
      keywords: ['permission', 'report'],
    },
    {
      value: 'production',
      label: '운영 데이터 삭제',
      group: '제한됨',
      disabled: true,
      description: '예제 문서에서는 사용할 수 없습니다.',
    },
  ]);
  let query = $state('');
  let value = $state('');
  let stateJson = $derived(JSON.stringify({ query, value }, null, 2));
<\/script>

<div class="example-stack command-example">
  <Command
    bind:query
    bind:value
    {options}
    label={'예제 명령 메뉴'}
    placeholder={'작업 또는 페이지 검색'}
    emptyLabel={'일치하는 명령이 없습니다. 다른 검색어를 입력하세요.'}
    loop
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .command-example {
    inline-size: min(100%, 34rem);
    min-inline-size: 0;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Command } from 'soya-ui';

  let options = $derived([
    {
      value: 'reindex',
      label: 'Rerun the full search index',
      group: 'Actions',
      keywords: ['index', 'retry'],
      description: 'Create a new run with the current criteria.',
    },
    {
      value: 'compare',
      label: 'Compare selected results',
      group: 'Actions',
      keywords: ['diff'],
      description: 'Compare ranking and permission results from two runs.',
    },
    {
      value: 'audit',
      label: 'Open the detailed organization permission and search consistency report',
      group: 'Navigation',
      keywords: ['permission', 'report'],
    },
    {
      value: 'production',
      label: 'Delete production data',
      group: 'Restricted',
      disabled: true,
      description: 'Unavailable in the sample documentation.',
    },
  ]);
  let query = $state('');
  let value = $state('');
  let stateJson = $derived(JSON.stringify({ query, value }, null, 2));
<\/script>

<div class="example-stack command-example">
  <Command
    bind:query
    bind:value
    {options}
    label={'Sample command menu'}
    placeholder={'Search actions or pages'}
    emptyLabel={'No matching commands. Try another search term.'}
    loop
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .command-example {
    inline-size: min(100%, 34rem);
    min-inline-size: 0;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"context-menu":{ko:`<script lang="ts">
  import { Button, CodeBlock, ContextMenu } from 'soya-ui';
  import type { ContextMenuItem } from 'soya-ui';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  let items = $derived([
    {
      value: 'open',
      label: '상세 열기',
      description: '선택한 작업의 상세 패널을 엽니다.',
    },
    { value: 'duplicate', label: '조건 복제', shortcut: '⌘ D' },
    { value: 'archive', label: '완료 보관', disabled: true },
    { value: 'delete', label: '예제 데이터 삭제', danger: true },
  ]);
  let selectedValue = $state('');
  let disabled = $state(false);
  let open = $state(false);
  let stateJson = $derived(JSON.stringify({ open, selectedValue, disabled }, null, 2));
<\/script>

{#snippet target()}
  <div class="context-target">
    <strong>{'검색 색인 검증'} run-1048</strong>
    <span>{'오른쪽 클릭, 길게 누르기 또는 아래 버튼으로 메뉴를 여세요.'}</span>
  </div>
{/snippet}

{#snippet fallback(props: HTMLButtonAttributes)}
  <Button {...props} variant="secondary">{'작업 메뉴 열기'}</Button>
{/snippet}

<div class="example-stack context-example">
  <ContextMenu
    bind:open
    {items}
    children={target}
    fallbackTrigger={fallback}
    fallbackLabel={'작업 메뉴 열기'}
    {disabled}
    onselect={(item: ContextMenuItem) => (selectedValue = item.value)}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .context-example {
    inline-size: min(100%, 34rem);
  }
  .context-target {
    display: grid;
    gap: var(--soya-space-2);
    min-inline-size: 0;
    padding: var(--soya-space-6);
    border: 1px dashed var(--soya-border-strong);
    border-radius: var(--soya-radius-md);
    background: var(--soya-surface);
    overflow-wrap: anywhere;
  }
  .context-target span {
    color: var(--soya-text-secondary);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Button, CodeBlock, ContextMenu } from 'soya-ui';
  import type { ContextMenuItem } from 'soya-ui';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  let items = $derived([
    {
      value: 'open',
      label: 'Open details',
      description: 'Open the selected job details panel.',
    },
    { value: 'duplicate', label: 'Duplicate criteria', shortcut: '⌘ D' },
    { value: 'archive', label: 'Archive completed job', disabled: true },
    { value: 'delete', label: 'Delete sample data', danger: true },
  ]);
  let selectedValue = $state('');
  let disabled = $state(false);
  let open = $state(false);
  let stateJson = $derived(JSON.stringify({ open, selectedValue, disabled }, null, 2));
<\/script>

{#snippet target()}
  <div class="context-target">
    <strong>{'Search index validation'} run-1048</strong>
    <span>{'Right-click, long-press, or use the button below to open the menu.'}</span>
  </div>
{/snippet}

{#snippet fallback(props: HTMLButtonAttributes)}
  <Button {...props} variant="secondary">{'Open job menu'}</Button>
{/snippet}

<div class="example-stack context-example">
  <ContextMenu
    bind:open
    {items}
    children={target}
    fallbackTrigger={fallback}
    fallbackLabel={'Open job menu'}
    {disabled}
    onselect={(item: ContextMenuItem) => (selectedValue = item.value)}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .context-example {
    inline-size: min(100%, 34rem);
  }
  .context-target {
    display: grid;
    gap: var(--soya-space-2);
    min-inline-size: 0;
    padding: var(--soya-space-6);
    border: 1px dashed var(--soya-border-strong);
    border-radius: var(--soya-radius-md);
    background: var(--soya-surface);
    overflow-wrap: anywhere;
  }
  .context-target span {
    color: var(--soya-text-secondary);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"copy-button":{ko:`<script lang="ts">
  import { CodeBlock, CopyButton } from 'soya-ui';
  import type { CodeTokenLine } from 'soya-ui';

  let payload = $derived(
    JSON.stringify(
      {
        task: '검색 색인 검증',
        status: 'ready',
        scope: ['wiki', 'post'],
      },
      null,
      2,
    ),
  );
  let status = $state<'idle' | 'copied' | 'error'>('idle');
  let stateJson = $derived(JSON.stringify({ status }, null, 2));
  let highlightedLines = $state<CodeTokenLine[] | undefined>(undefined);

  $effect(() => {
    let current = true;
    void import('soya-ui/code-block/shiki')
      .then(async ({ highlightCode }) => {
        const lines = await highlightCode(payload, 'json');
        if (current) highlightedLines = lines;
      })
      .catch(() => {
        if (current) highlightedLines = undefined;
      });
    return () => {
      current = false;
    };
  });
<\/script>

<div class="example-stack copy-example">
  <CodeBlock
    code={payload}
    language="json"
    label={'JSON 페이로드'}
    copy={false}
    {highlightedLines}
  />
  <div class="example-row">
    <CopyButton
      value={payload}
      label={'JSON 복사'}
      copiedLabel={'JSON 복사됨'}
      errorLabel={'복사할 수 없음'}
      oncopy={() => (status = 'copied')}
      onerror={() => (status = 'error')}
    />
    <CopyButton value={payload} label={'비활성 복사'} disabled />
  </div>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .copy-example :global(.soya-code-block) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
  }
  .example-row > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, CopyButton } from 'soya-ui';
  import type { CodeTokenLine } from 'soya-ui';

  let payload = $derived(
    JSON.stringify(
      {
        task: 'Search index validation',
        status: 'ready',
        scope: ['wiki', 'post'],
      },
      null,
      2,
    ),
  );
  let status = $state<'idle' | 'copied' | 'error'>('idle');
  let stateJson = $derived(JSON.stringify({ status }, null, 2));
  let highlightedLines = $state<CodeTokenLine[] | undefined>(undefined);

  $effect(() => {
    let current = true;
    void import('soya-ui/code-block/shiki')
      .then(async ({ highlightCode }) => {
        const lines = await highlightCode(payload, 'json');
        if (current) highlightedLines = lines;
      })
      .catch(() => {
        if (current) highlightedLines = undefined;
      });
    return () => {
      current = false;
    };
  });
<\/script>

<div class="example-stack copy-example">
  <CodeBlock
    code={payload}
    language="json"
    label={'JSON payload'}
    copy={false}
    {highlightedLines}
  />
  <div class="example-row">
    <CopyButton
      value={payload}
      label={'Copy JSON'}
      copiedLabel={'JSON copied'}
      errorLabel={'Unable to copy'}
      oncopy={() => (status = 'copied')}
      onerror={() => (status = 'error')}
    />
    <CopyButton value={payload} label={'Disabled copy'} disabled />
  </div>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .copy-example :global(.soya-code-block) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
  }
  .example-row > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
</style>
`},"data-table":{ko:`<script lang="ts">
  import { CodeBlock, DataTable } from 'soya-ui';
  import type { DataTableColumn, TableRow, TableSort } from 'soya-ui';
  let fixtureRows = $derived<TableRow[]>([
    {
      id: '1048',
      name: '검색 색인 검증',
      owner: 'Alex',
      status: '성공',
      records: 1240,
    },
    {
      id: '1047',
      name: '기관별 권한 스냅샷 비교',
      owner: 'Jamie',
      status: '실행 중',
      records: 392,
    },
    {
      id: '1046',
      name: '매우 긴 Wiki 문서 경로와 댓글 관계 정합성 확인',
      owner: 'Taylor',
      status: '대기',
      records: 218,
    },
    {
      id: '1045',
      name: '메타데이터 정합성',
      owner: 'Alex',
      status: '오류',
      records: 0,
    },
    {
      id: '1044',
      name: '통합 검색 재현',
      owner: 'Jamie',
      status: '성공',
      records: 864,
    },
    {
      id: '1043',
      name: '파일 접근 경로 점검',
      owner: 'Taylor',
      status: '성공',
      records: 96,
    },
  ]);
  let columns = $derived<DataTableColumn[]>([
    { key: 'name', label: '작업', sortable: true, searchable: true, hideable: false },
    { key: 'owner', label: '담당자', sortable: true, searchable: true, hideable: true },
    { key: 'status', label: '상태', searchable: true, hideable: true },
    {
      key: 'records',
      label: '처리 건수',
      align: 'end',
      sortable: true,
      hideable: true,
    },
  ]);
  let showSampleRows = $state(true);
  let density = $state<'comfortable' | 'compact'>('comfortable');
  let rows = $derived<TableRow[]>(showSampleRows ? fixtureRows : []);
  let query = $state('');
  let sort = $state<TableSort | undefined>({ key: 'records', direction: 'desc' });
  let page = $state(1);
  let pageSize = $state(3);
  let selected = $state<string[]>([]);
  let visibleColumns = $state(['name', 'owner', 'status', 'records']);
  let stateJson = $derived(
    JSON.stringify(
      {
        query,
        sort: sort ?? null,
        page,
        pageSize,
        selected,
        visibleColumns,
        rowCount: rows.length,
        density,
      },
      null,
      2,
    ),
  );
<\/script>

<div class="example-stack data-table-example">
  <DataTable
    {rows}
    {columns}
    {density}
    rowKey={(row: TableRow) => String(row.id)}
    caption={'예제 작업 목록'}
    bind:query
    bind:sort
    bind:page
    bind:pageSize
    bind:selected
    bind:visibleColumns
    selectable
    searchLabel={'작업 검색'}
    searchPlaceholder={'작업명·담당자·상태 검색'}
    columnsLabel={'표시할 열'}
    pageSizeLabel={'페이지당 행 수'}
    paginationLabel={'표 페이지 이동'}
    selectColumnLabel={'행 선택'}
    rowSelectLabel={(row, index) => \`\${index + 1}번째 행 선택\`}
    emptyLabel={'표시할 작업이 없습니다.'}
    noColumnsLabel={'표시할 열을 선택하세요.'}
    previousPageLabel={'이전 페이지'}
    nextPageLabel={'다음 페이지'}
    pageSizeOptions={[3, 6]}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  .data-table-example {
    inline-size: min(100%, 64rem);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, DataTable } from 'soya-ui';
  import type { DataTableColumn, TableRow, TableSort } from 'soya-ui';
  let fixtureRows = $derived<TableRow[]>([
    {
      id: '1048',
      name: 'Search index validation',
      owner: 'Alex',
      status: 'Success',
      records: 1240,
    },
    {
      id: '1047',
      name: 'Compare organization permission snapshots',
      owner: 'Jamie',
      status: 'Running',
      records: 392,
    },
    {
      id: '1046',
      name: 'Validate a very long wiki document path and comment relationship',
      owner: 'Taylor',
      status: 'Queued',
      records: 218,
    },
    {
      id: '1045',
      name: 'Metadata consistency',
      owner: 'Alex',
      status: 'Error',
      records: 0,
    },
    {
      id: '1044',
      name: 'Reproduce unified search',
      owner: 'Jamie',
      status: 'Success',
      records: 864,
    },
    {
      id: '1043',
      name: 'Check file access paths',
      owner: 'Taylor',
      status: 'Success',
      records: 96,
    },
  ]);
  let columns = $derived<DataTableColumn[]>([
    { key: 'name', label: 'Job', sortable: true, searchable: true, hideable: false },
    { key: 'owner', label: 'Owner', sortable: true, searchable: true, hideable: true },
    { key: 'status', label: 'Status', searchable: true, hideable: true },
    {
      key: 'records',
      label: 'Records',
      align: 'end',
      sortable: true,
      hideable: true,
    },
  ]);
  let showSampleRows = $state(true);
  let density = $state<'comfortable' | 'compact'>('comfortable');
  let rows = $derived<TableRow[]>(showSampleRows ? fixtureRows : []);
  let query = $state('');
  let sort = $state<TableSort | undefined>({ key: 'records', direction: 'desc' });
  let page = $state(1);
  let pageSize = $state(3);
  let selected = $state<string[]>([]);
  let visibleColumns = $state(['name', 'owner', 'status', 'records']);
  let stateJson = $derived(
    JSON.stringify(
      {
        query,
        sort: sort ?? null,
        page,
        pageSize,
        selected,
        visibleColumns,
        rowCount: rows.length,
        density,
      },
      null,
      2,
    ),
  );
<\/script>

<div class="example-stack data-table-example">
  <DataTable
    {rows}
    {columns}
    {density}
    rowKey={(row: TableRow) => String(row.id)}
    caption={'Sample job list'}
    bind:query
    bind:sort
    bind:page
    bind:pageSize
    bind:selected
    bind:visibleColumns
    selectable
    searchLabel={'Search jobs'}
    searchPlaceholder={'Search job, owner, or status'}
    columnsLabel={'Visible columns'}
    pageSizeLabel={'Rows per page'}
    paginationLabel={'Table pagination'}
    selectColumnLabel={'Select rows'}
    rowSelectLabel={(row, index) => \`Select row \${index + 1}\`}
    emptyLabel={'No jobs to display.'}
    noColumnsLabel={'Choose at least one visible column.'}
    previousPageLabel={'Previous page'}
    nextPageLabel={'Next page'}
    pageSizeOptions={[3, 6]}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  .data-table-example {
    inline-size: min(100%, 64rem);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"date-picker":{ko:`<script lang="ts">
  import { CodeBlock, DatePicker } from 'soya-ui';
  import type { DatePickerMode, DatePickerValue } from 'soya-ui';
  let mode = $state<DatePickerMode>('single');
  let value = $state<DatePickerValue>(new Date(2026, 8, 18));
  let showClear = $state(true);
  let pickerLocale = $derived('ko-KR');
  let stateJson = $derived(JSON.stringify({ mode, value }, null, 2));
<\/script>

<div class="example-stack date-picker-example">
  <DatePicker
    {mode}
    bind:value
    locale={pickerLocale}
    month={new Date(2026, 8, 1)}
    min={new Date(2026, 8, 1)}
    max={new Date(2026, 11, 31)}
    placeholder={'검토 기간 선택'}
    label={'검색 품질 검토 기간'}
    clearLabel={'선택 지우기'}
    previousMonthLabel={'이전 달'}
    nextMonthLabel={'다음 달'}
    {showClear}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  .date-picker-example {
    inline-size: min(100%, 32rem);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, DatePicker } from 'soya-ui';
  import type { DatePickerMode, DatePickerValue } from 'soya-ui';
  let mode = $state<DatePickerMode>('single');
  let value = $state<DatePickerValue>(new Date(2026, 8, 18));
  let showClear = $state(true);
  let pickerLocale = $derived('en-US');
  let stateJson = $derived(JSON.stringify({ mode, value }, null, 2));
<\/script>

<div class="example-stack date-picker-example">
  <DatePicker
    {mode}
    bind:value
    locale={pickerLocale}
    month={new Date(2026, 8, 1)}
    min={new Date(2026, 8, 1)}
    max={new Date(2026, 11, 31)}
    placeholder={'Select review date'}
    label={'Search quality review date'}
    clearLabel={'Clear selection'}
    previousMonthLabel={'Previous month'}
    nextMonthLabel={'Next month'}
    {showClear}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  .date-picker-example {
    inline-size: min(100%, 32rem);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"description-list":{ko:`<script lang="ts">
  import { Badge, DescriptionList } from 'soya-ui';
<\/script>

{#snippet statusValue()}<Badge tone="success">{'정상'}</Badge>{/snippet}

<div class="example-stack">
  <DescriptionList
    label={'작업 상세'}
    columns={2}
    items={[
      { term: '작업 ID', value: 'run-1048' },
      { term: '상태', value: statusValue },
      {
        term: '담당 범위',
        value: '기관별 검색 권한과 매우 긴 Wiki 문서 경로의 정합성 검증',
      },
      { term: '마지막 실행', value: '2026-09-23 14:32 KST' },
    ]}
  />
</div>

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Badge, DescriptionList } from 'soya-ui';
<\/script>

{#snippet statusValue()}<Badge tone="success">{'Healthy'}</Badge>{/snippet}

<div class="example-stack">
  <DescriptionList
    label={'Job details'}
    columns={2}
    items={[
      { term: 'Job ID', value: 'run-1048' },
      { term: 'Status', value: statusValue },
      {
        term: 'Scope',
        value: 'Validate organization search permissions and a very long Wiki document path',
      },
      { term: 'Last run', value: '2026-09-23 14:32 KST' },
    ]}
  />
</div>

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},dialog:{ko:`<script lang="ts">
  import { Button, CodeBlock, Dialog } from 'soya-ui';
  let open = $state(false);
  let size = $state<'sm' | 'md' | 'lg'>('md');
  let stateJson = $derived(JSON.stringify({ open, size }, null, 2));
<\/script>

<Dialog
  bind:open
  {size}
  title={'작업 상세'}
  description={'선택한 예제 작업의 실행 정보를 확인합니다.'}
  closeLabel={'닫기'}
  >{#snippet trigger(props)}<Button {...props} variant="secondary">{'상세 열기'}</Button>{/snippet}
  <dl>
    <div>
      <dt>{'작업 ID'}</dt>
      <dd>run-1048</dd>
    </div>
    <div>
      <dt>{'처리 건수'}</dt>
      <dd>1,240</dd>
    </div>
  </dl>
  {#snippet footer()}<Button variant="secondary" onclick={() => (open = false)}>{'닫기'}</Button
    ><Button onclick={() => (open = false)}>{'확인'}</Button>{/snippet}</Dialog
>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
`,en:`<script lang="ts">
  import { Button, CodeBlock, Dialog } from 'soya-ui';
  let open = $state(false);
  let size = $state<'sm' | 'md' | 'lg'>('md');
  let stateJson = $derived(JSON.stringify({ open, size }, null, 2));
<\/script>

<Dialog
  bind:open
  {size}
  title={'Job details'}
  description={'Review execution information for the selected sample job.'}
  closeLabel={'Close'}
  >{#snippet trigger(props)}<Button {...props} variant="secondary">{'Open details'}</Button
    >{/snippet}
  <dl>
    <div>
      <dt>{'Job ID'}</dt>
      <dd>run-1048</dd>
    </div>
    <div>
      <dt>{'Records'}</dt>
      <dd>1,240</dd>
    </div>
  </dl>
  {#snippet footer()}<Button variant="secondary" onclick={() => (open = false)}>{'Close'}</Button
    ><Button onclick={() => (open = false)}>{'Confirm'}</Button>{/snippet}</Dialog
>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
`},"donut-chart":{ko:`<script lang="ts">
  import { CodeBlock, DonutChart } from 'soya-ui';
  let includeQueued = $state(true);
  let data = $derived([
    { label: '완료', value: 68 },
    { label: '실행 중', value: 21 },
    ...(includeQueued ? [{ label: '대기', value: 11 }] : []),
  ]);
  let stateJson = $derived(JSON.stringify({ includeQueued, data }, null, 2));
<\/script>

<DonutChart
  {data}
  label={'작업 상태 비율'}
  description={'작업을 상태별 비율로 나눕니다.'}
  size={192}
/>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
`,en:`<script lang="ts">
  import { CodeBlock, DonutChart } from 'soya-ui';
  let includeQueued = $state(true);
  let data = $derived([
    { label: 'Complete', value: 68 },
    { label: 'Running', value: 21 },
    ...(includeQueued ? [{ label: 'Queued', value: 11 }] : []),
  ]);
  let stateJson = $derived(JSON.stringify({ includeQueued, data }, null, 2));
<\/script>

<DonutChart
  {data}
  label={'Task status distribution'}
  description={'Tasks grouped by their current status.'}
  size={192}
/>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
`},"dropdown-menu":{ko:`<script lang="ts">
  import { Button, CodeBlock, DropdownMenu, Icon } from 'soya-ui';
  let items = $derived([
    {
      value: 'duplicate',
      label: '복제',
      description: '같은 조건으로 새 작업 생성',
    },
    { value: 'archive', label: '보관' },
    { value: 'delete', label: '삭제', danger: true },
  ]);
  let selectedValue = $state('');
  let side = $state<'top' | 'right' | 'bottom' | 'left'>('bottom');
  let align = $state<'start' | 'center' | 'end'>('center');
  let sideOffset = $state(4);
  let stateJson = $derived(JSON.stringify({ selectedValue, side, align, sideOffset }, null, 2));
<\/script>

<DropdownMenu
  {items}
  {side}
  {align}
  {sideOffset}
  onselect={(item) => (selectedValue = item.value)}
  label={'작업 메뉴'}
>
  {#snippet trigger(props)}
    <Button {...props} variant="secondary">
      {'작업 메뉴'}
      <Icon name="chevron-down" size="0.875rem" />
    </Button>
  {/snippet}
</DropdownMenu>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
`,en:`<script lang="ts">
  import { Button, CodeBlock, DropdownMenu, Icon } from 'soya-ui';
  let items = $derived([
    {
      value: 'duplicate',
      label: 'Duplicate',
      description: 'Create a new job with the same criteria',
    },
    { value: 'archive', label: 'Archive' },
    { value: 'delete', label: 'Delete', danger: true },
  ]);
  let selectedValue = $state('');
  let side = $state<'top' | 'right' | 'bottom' | 'left'>('bottom');
  let align = $state<'start' | 'center' | 'end'>('center');
  let sideOffset = $state(4);
  let stateJson = $derived(JSON.stringify({ selectedValue, side, align, sideOffset }, null, 2));
<\/script>

<DropdownMenu
  {items}
  {side}
  {align}
  {sideOffset}
  onselect={(item) => (selectedValue = item.value)}
  label={'Job menu'}
>
  {#snippet trigger(props)}
    <Button {...props} variant="secondary">
      {'Job menu'}
      <Icon name="chevron-down" size="0.875rem" />
    </Button>
  {/snippet}
</DropdownMenu>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
`},"empty-state":{ko:`<script lang="ts">
  import { Button, CodeBlock, EmptyState, Icon } from 'soya-ui';

  let resetCount = $state(0);
  let stateJson = $derived(JSON.stringify({ resetCount }, null, 2));
<\/script>

<EmptyState
  title={'조건에 맞는 결과가 없습니다'}
  description={'검색 범위를 넓히거나 필터를 초기화하세요.'}
  >{#snippet icon()}<Icon name="search" size="1.5rem" />{/snippet}{#snippet actions()}<Button
      variant="secondary"
      onclick={() => (resetCount += 1)}
      >{'필터 초기화'}{resetCount ? \` · \${resetCount}\` : ''}</Button
    >{/snippet}</EmptyState
>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
`,en:`<script lang="ts">
  import { Button, CodeBlock, EmptyState, Icon } from 'soya-ui';

  let resetCount = $state(0);
  let stateJson = $derived(JSON.stringify({ resetCount }, null, 2));
<\/script>

<EmptyState
  title={'No results match these criteria'}
  description={'Broaden the search or reset the filters.'}
  >{#snippet icon()}<Icon name="search" size="1.5rem" />{/snippet}{#snippet actions()}<Button
      variant="secondary"
      onclick={() => (resetCount += 1)}
      >{'Reset filters'}{resetCount ? \` · \${resetCount}\` : ''}</Button
    >{/snippet}</EmptyState
>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
`},field:{ko:`<script lang="ts">
  import { CodeBlock, Field, Input } from 'soya-ui';
  let value = $state('');
  let showError = $state(true);
  let stateJson = $derived(
    JSON.stringify({ value, showError, invalid: showError && !value }, null, 2),
  );
<\/script>

<div class="example-stack">
  <Field
    label={'프로젝트 이름'}
    description={'목록에서 식별할 수 있는 이름을 입력하세요.'}
    error={showError && !value ? '프로젝트 이름은 필수입니다.' : undefined}
    required
    >{#snippet children({ id, describedBy, invalid })}<Input
        {id}
        bind:value
        aria-describedby={describedBy}
        placeholder={'예: 검색 품질 평가'}
        {invalid}
      />{/snippet}</Field
  >
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Field, Input } from 'soya-ui';
  let value = $state('');
  let showError = $state(true);
  let stateJson = $derived(
    JSON.stringify({ value, showError, invalid: showError && !value }, null, 2),
  );
<\/script>

<div class="example-stack">
  <Field
    label={'Project name'}
    description={'Enter a name that identifies the project in a list.'}
    error={showError && !value ? 'Project name is required.' : undefined}
    required
    >{#snippet children({ id, describedBy, invalid })}<Input
        {id}
        bind:value
        aria-describedby={describedBy}
        placeholder={'For example, Search quality evaluation'}
        {invalid}
      />{/snippet}</Field
  >
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"hover-card":{ko:`<script lang="ts">
  import { Button, CodeBlock, HoverCard } from 'soya-ui';
  import type { HTMLAttributes } from 'svelte/elements';

  let open = $state(false);
  let stateJson = $derived(JSON.stringify({ open }, null, 2));
<\/script>

{#snippet hoverTrigger(props: HTMLAttributes<HTMLElement>)}
  <Button {...props} variant="secondary">
    {'검색 평가 실행 정보'}
  </Button>
{/snippet}

<div class="hover-card-example">
  <HoverCard bind:open trigger={hoverTrigger} side="bottom" align="start">
    <div id="hover-card-details" class="hover-card-content">
      <strong>{'검색 평가 #184'}</strong>
      <p>
        {'정확도 94% · 마지막 실행 오늘 10:42'}
      </p>
      <a href="#hover-card-details">{'상세 결과 보기'}</a>
    </div>
  </HoverCard>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .hover-card-example {
    display: grid;
    place-items: center;
    min-block-size: 14rem;
  }
  .hover-card-content {
    display: grid;
    gap: var(--soya-space-2);
  }
  .hover-card-content p {
    margin: 0;
    color: var(--soya-text-secondary);
  }
  .hover-card-content a {
    color: var(--soya-primary);
  }
</style>
`,en:`<script lang="ts">
  import { Button, CodeBlock, HoverCard } from 'soya-ui';
  import type { HTMLAttributes } from 'svelte/elements';

  let open = $state(false);
  let stateJson = $derived(JSON.stringify({ open }, null, 2));
<\/script>

{#snippet hoverTrigger(props: HTMLAttributes<HTMLElement>)}
  <Button {...props} variant="secondary">
    {'Search evaluation run'}
  </Button>
{/snippet}

<div class="hover-card-example">
  <HoverCard bind:open trigger={hoverTrigger} side="bottom" align="start">
    <div id="hover-card-details" class="hover-card-content">
      <strong>{'Search evaluation #184'}</strong>
      <p>
        {'94% accuracy · last run today at 10:42'}
      </p>
      <a href="#hover-card-details">{'View detailed results'}</a>
    </div>
  </HoverCard>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .hover-card-example {
    display: grid;
    place-items: center;
    min-block-size: 14rem;
  }
  .hover-card-content {
    display: grid;
    gap: var(--soya-space-2);
  }
  .hover-card-content p {
    margin: 0;
    color: var(--soya-text-secondary);
  }
  .hover-card-content a {
    color: var(--soya-primary);
  }
</style>
`},"icon-button":{ko:`<script lang="ts">
  import { CodeBlock, Icon, IconButton } from 'soya-ui';
  let disabled = $state(false);
  let saved = $state(false);
  let stateJson = $derived(JSON.stringify({ saved, disabled }, null, 2));
<\/script>

<div class="example-stack">
  <IconButton label={'즐겨찾기'} variant="secondary" {disabled} onclick={() => (saved = !saved)}
    ><Icon name={saved ? 'star-filled' : 'star'} /></IconButton
  >
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Icon, IconButton } from 'soya-ui';
  let disabled = $state(false);
  let saved = $state(false);
  let stateJson = $derived(JSON.stringify({ saved, disabled }, null, 2));
<\/script>

<div class="example-stack">
  <IconButton label={'Favorite'} variant="secondary" {disabled} onclick={() => (saved = !saved)}
    ><Icon name={saved ? 'star-filled' : 'star'} /></IconButton
  >
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},icon:{ko:`<script lang="ts">
  import { Icon, IconButton } from 'soya-ui';
  import type { IconName } from 'soya-ui';
  let selectedName = $state<IconName>('search');
<\/script>

<div class="icon-stage">
  <div class="icon-sizes" aria-label={'아이콘 크기 예시'}>
    <Icon name={selectedName} size="1rem" />
    <Icon name={selectedName} size="1.5rem" class="accent-icon" />
    <Icon name={selectedName} size={32} />
    <IconButton label={\`\${selectedName} 버튼\`} variant="secondary">
      <Icon name={selectedName} size="1.25rem" />
    </IconButton>
  </div>
</div>

<style lang="scss">
  .icon-stage {
    display: grid;
    place-items: center;
  }
  .icon-sizes {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: var(--soya-space-5);
  }
  .icon-sizes :global(.accent-icon) {
    color: var(--soya-primary);
  }
</style>
`,en:`<script lang="ts">
  import { Icon, IconButton } from 'soya-ui';
  import type { IconName } from 'soya-ui';
  let selectedName = $state<IconName>('search');
<\/script>

<div class="icon-stage">
  <div class="icon-sizes" aria-label={'Icon size examples'}>
    <Icon name={selectedName} size="1rem" />
    <Icon name={selectedName} size="1.5rem" class="accent-icon" />
    <Icon name={selectedName} size={32} />
    <IconButton label={\`\${selectedName} button\`} variant="secondary">
      <Icon name={selectedName} size="1.25rem" />
    </IconButton>
  </div>
</div>

<style lang="scss">
  .icon-stage {
    display: grid;
    place-items: center;
  }
  .icon-sizes {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: var(--soya-space-5);
  }
  .icon-sizes :global(.accent-icon) {
    color: var(--soya-primary);
  }
</style>
`},input:{ko:`<script lang="ts">
  import { CodeBlock, Field, Input } from 'soya-ui';
  import type { ComponentSize } from 'soya-ui';
  let value = $state('검색 색인');
  let size = $state<ComponentSize>('md');
  let invalid = $state(false);
  let stateJson = $derived(JSON.stringify({ value, size, invalid }, null, 2));
<\/script>

<div class="example-stack">
  <Field label={'검색어'}>
    {#snippet children({ id, describedBy })}
      <Input
        {id}
        aria-describedby={describedBy}
        bind:value
        {size}
        {invalid}
        placeholder={'검색어를 입력하세요'}
      />
    {/snippet}
  </Field>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Field, Input } from 'soya-ui';
  import type { ComponentSize } from 'soya-ui';
  let value = $state('Search index');
  let size = $state<ComponentSize>('md');
  let invalid = $state(false);
  let stateJson = $derived(JSON.stringify({ value, size, invalid }, null, 2));
<\/script>

<div class="example-stack">
  <Field label={'Search term'}>
    {#snippet children({ id, describedBy })}
      <Input
        {id}
        aria-describedby={describedBy}
        bind:value
        {size}
        {invalid}
        placeholder={'Enter a search term'}
      />
    {/snippet}
  </Field>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"input-group":{ko:`<script lang="ts">
  import { CodeBlock, Icon, Input, InputGroup } from 'soya-ui';
  let path = $state('search/jobs');
  let disabled = $state(false);
  let stateJson = $derived(
    JSON.stringify({ value: path, disabled, fullAddress: \`https://flow.team/\${path}\` }, null, 2),
  );
<\/script>

{#snippet prefix()}<span class="affix">https://flow.team/</span>{/snippet}

{#snippet suffix()}<span class="affix"><Icon name="external-link" size="1rem" /></span>{/snippet}

<div class="example-stack input-group-example">
  <InputGroup {prefix} {suffix} {disabled}>
    <Input bind:value={path} aria-label={'작업 경로'} placeholder={'작업 경로 입력'} {disabled} />
  </InputGroup>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .input-group-example {
    inline-size: min(100%, 38rem);
  }
  .affix {
    display: inline-flex;
    align-items: center;
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Icon, Input, InputGroup } from 'soya-ui';
  let path = $state('search/jobs');
  let disabled = $state(false);
  let stateJson = $derived(
    JSON.stringify({ value: path, disabled, fullAddress: \`https://flow.team/\${path}\` }, null, 2),
  );
<\/script>

{#snippet prefix()}<span class="affix">https://flow.team/</span>{/snippet}

{#snippet suffix()}<span class="affix"><Icon name="external-link" size="1rem" /></span>{/snippet}

<div class="example-stack input-group-example">
  <InputGroup {prefix} {suffix} {disabled}>
    <Input bind:value={path} aria-label={'Job path'} placeholder={'Enter a job path'} {disabled} />
  </InputGroup>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .input-group-example {
    inline-size: min(100%, 38rem);
  }
  .affix {
    display: inline-flex;
    align-items: center;
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"input-otp":{ko:`<script lang="ts">
  import { Button, CodeBlock, InputOTP } from 'soya-ui';

  let value = $state('');
  let invalid = $state(false);
  let completed = $state(false);
  let stateJson = $derived(JSON.stringify({ value, invalid, completed }, null, 2));
<\/script>

<div class="otp-example">
  <InputOTP
    bind:value
    length={6}
    label={'6자리 인증 코드'}
    completeLabel={'인증 코드 입력이 완료되었습니다.'}
    {invalid}
    oncomplete={() => (completed = true)}
    onvaluechange={() => (completed = false)}
  />
  <Button size="sm" variant="secondary" aria-pressed={invalid} onclick={() => (invalid = !invalid)}>
    {invalid ? '오류 해제' : '오류 상태'}
  </Button>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .otp-example {
    display: grid;
    justify-items: start;
    gap: var(--soya-space-4);
  }
</style>
`,en:`<script lang="ts">
  import { Button, CodeBlock, InputOTP } from 'soya-ui';

  let value = $state('');
  let invalid = $state(false);
  let completed = $state(false);
  let stateJson = $derived(JSON.stringify({ value, invalid, completed }, null, 2));
<\/script>

<div class="otp-example">
  <InputOTP
    bind:value
    length={6}
    label={'Six-digit verification code'}
    completeLabel={'Verification code entry is complete.'}
    {invalid}
    oncomplete={() => (completed = true)}
    onvaluechange={() => (completed = false)}
  />
  <Button size="sm" variant="secondary" aria-pressed={invalid} onclick={() => (invalid = !invalid)}>
    {invalid ? 'Clear error' : 'Mark invalid'}
  </Button>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .otp-example {
    display: grid;
    justify-items: start;
    gap: var(--soya-space-4);
  }
</style>
`},item:{ko:`<script lang="ts">
  import { Avatar, Badge, Button, CodeBlock, Item } from 'soya-ui';
  import type { ItemSize, ItemVariant } from 'soya-ui';
  let variant = $state<ItemVariant>('outline');
  let size = $state<ItemSize>('md');
  let opened = $state(false);
  let stateJson = $derived(JSON.stringify({ variant, size, opened }, null, 2));
<\/script>

{#snippet itemMedia()}<Avatar alt="Alex Morgan" fallback="AM" size="sm" />{/snippet}

{#snippet itemMeta()}<Badge tone="success" rounded>{'완료'}</Badge>{/snippet}

{#snippet itemAction()}
  <Button size="sm" variant="ghost" onclick={() => (opened = true)}>{'열기'}</Button>
{/snippet}

<div class="example-stack item-example">
  <Item
    title={'검색 품질 검토'}
    description={'최근 실행 결과와 권한 검증 요약을 확인합니다.'}
    media={itemMedia}
    meta={itemMeta}
    action={itemAction}
    {variant}
    {size}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  .item-example {
    inline-size: min(100%, 38rem);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Avatar, Badge, Button, CodeBlock, Item } from 'soya-ui';
  import type { ItemSize, ItemVariant } from 'soya-ui';
  let variant = $state<ItemVariant>('outline');
  let size = $state<ItemSize>('md');
  let opened = $state(false);
  let stateJson = $derived(JSON.stringify({ variant, size, opened }, null, 2));
<\/script>

{#snippet itemMedia()}<Avatar alt="Alex Morgan" fallback="AM" size="sm" />{/snippet}

{#snippet itemMeta()}<Badge tone="success" rounded>{'Complete'}</Badge>{/snippet}

{#snippet itemAction()}
  <Button size="sm" variant="ghost" onclick={() => (opened = true)}>{'Open'}</Button>
{/snippet}

<div class="example-stack item-example">
  <Item
    title={'Search quality review'}
    description={'Review the latest run and permission validation summary.'}
    media={itemMedia}
    meta={itemMeta}
    action={itemAction}
    {variant}
    {size}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  .item-example {
    inline-size: min(100%, 38rem);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},kbd:{ko:`<script lang="ts">
  import { Kbd } from 'soya-ui';
<\/script>

<div class="example-stack kbd-example">
  <p>
    <span>{'문서 검색 열기'}</span><span class="shortcut"><Kbd>⌘</Kbd><Kbd>K</Kbd></span>
  </p>
  <p>
    <span class="example-long-label">{'선택한 작업을 새 탭에서 상세하게 열기'}</span><span
      class="shortcut"><Kbd>Shift</Kbd><Kbd>Enter</Kbd></span
    >
  </p>
  <p>
    <span>{'현재 메뉴 닫기'}</span><span class="shortcut"><Kbd>Esc</Kbd></span>
  </p>
</div>

<style lang="scss">
  .kbd-example p {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
    margin: 0;
    padding-block: var(--soya-space-3);
    border-block-end: 1px solid var(--soya-border);
  }
  .shortcut {
    display: inline-flex;
    flex-wrap: wrap;
    gap: var(--soya-space-1);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  :global(.example-long-label) {
    min-inline-size: 0;
    max-inline-size: 100%;
    overflow-wrap: anywhere;
    white-space: normal;
  }
</style>
`,en:`<script lang="ts">
  import { Kbd } from 'soya-ui';
<\/script>

<div class="example-stack kbd-example">
  <p>
    <span>{'Open documentation search'}</span><span class="shortcut"><Kbd>⌘</Kbd><Kbd>K</Kbd></span>
  </p>
  <p>
    <span class="example-long-label">{'Open selected job details in a new tab'}</span><span
      class="shortcut"><Kbd>Shift</Kbd><Kbd>Enter</Kbd></span
    >
  </p>
  <p>
    <span>{'Close current menu'}</span><span class="shortcut"><Kbd>Esc</Kbd></span>
  </p>
</div>

<style lang="scss">
  .kbd-example p {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
    margin: 0;
    padding-block: var(--soya-space-3);
    border-block-end: 1px solid var(--soya-border);
  }
  .shortcut {
    display: inline-flex;
    flex-wrap: wrap;
    gap: var(--soya-space-1);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  :global(.example-long-label) {
    min-inline-size: 0;
    max-inline-size: 100%;
    overflow-wrap: anywhere;
    white-space: normal;
  }
</style>
`},label:{ko:`<script lang="ts">
  import { CodeBlock, Input, Label } from 'soya-ui';
  let required = $state(true);
  let disabled = $state(false);
  let value = $state('');
  let stateJson = $derived(JSON.stringify({ required, disabled, value }, null, 2));
<\/script>

<div class="label-example">
  <Label for="label-example-input" {required} {disabled}>{'프로젝트 이름'}</Label>
  <Input id="label-example-input" bind:value {required} {disabled} placeholder={'이름 입력'} />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  .label-example {
    display: grid;
    gap: var(--soya-space-2);
    inline-size: min(100%, 28rem);
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Input, Label } from 'soya-ui';
  let required = $state(true);
  let disabled = $state(false);
  let value = $state('');
  let stateJson = $derived(JSON.stringify({ required, disabled, value }, null, 2));
<\/script>

<div class="label-example">
  <Label for="label-example-input" {required} {disabled}>{'Project name'}</Label>
  <Input id="label-example-input" bind:value {required} {disabled} placeholder={'Enter a name'} />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  .label-example {
    display: grid;
    gap: var(--soya-space-2);
    inline-size: min(100%, 28rem);
  }
</style>
`},"line-chart":{ko:`<script lang="ts">
  import { CodeBlock, LineChart } from 'soya-ui';
  let latest = $state(84);
  let showDots = $state(true);
  let data = $derived(
    [42, 48, 45, 60, 57, 68, latest].map((value, index) => ({
      label: String(index + 1),
      value,
    })),
  );
  let stateJson = $derived(JSON.stringify({ latest, showDots, data }, null, 2));
<\/script>

<LineChart
  {data}
  label={'최근 7일 검색 성공률'}
  description={'선을 따라 값의 변화를 비교합니다.'}
  height={220}
  {showDots}
  formatValue={(value) => \`\${value}%\`}
/>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
`,en:`<script lang="ts">
  import { CodeBlock, LineChart } from 'soya-ui';
  let latest = $state(84);
  let showDots = $state(true);
  let data = $derived(
    [42, 48, 45, 60, 57, 68, latest].map((value, index) => ({
      label: String(index + 1),
      value,
    })),
  );
  let stateJson = $derived(JSON.stringify({ latest, showDots, data }, null, 2));
<\/script>

<LineChart
  {data}
  label={'Search success over seven days'}
  description={'Compare changes along the line.'}
  height={220}
  {showDots}
  formatValue={(value) => \`\${value}%\`}
/>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
`},marker:{ko:`<script lang="ts">
  import { CodeBlock, Marker } from 'soya-ui';
  import type { StatusTone } from 'soya-ui';
  type MarkerTone = 'neutral' | StatusTone;
  let tone = $state<MarkerTone>('info');
  let pulse = $state(true);
  let stateJson = $derived(JSON.stringify({ tone, pulse }, null, 2));
<\/script>

<div class="example-stack">
  <Marker label={'검색 색인 동기화 중'} description={'마지막 변경 2분 전'} {tone} {pulse} />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Marker } from 'soya-ui';
  import type { StatusTone } from 'soya-ui';
  type MarkerTone = 'neutral' | StatusTone;
  let tone = $state<MarkerTone>('info');
  let pulse = $state(true);
  let stateJson = $derived(JSON.stringify({ tone, pulse }, null, 2));
<\/script>

<div class="example-stack">
  <Marker
    label={'Search index synchronization'}
    description={'Last change 2 minutes ago'}
    {tone}
    {pulse}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},masonry:{ko:`<script lang="ts">
  import { Card, CodeBlock, Masonry } from 'soya-ui';
  let columns = $state(3);
  let minColumnWidth = $state('10rem');
  let cards = $derived([
    {
      id: 'search',
      title: '작업 찾기',
      description: '이름과 상태로 필요한 작업을 빠르게 찾습니다.',
    },
    {
      id: 'review',
      title: '검토 체크리스트',
      description: '스키마와 권한 결과를 비교하고, 배포 전에 확인할 항목을 차례대로 완료합니다.',
    },
    {
      id: 'validation',
      title: '작업 검증',
      description: '필수 값을 확인합니다.',
    },
    {
      id: 'notifications',
      title: '알림 설정',
      description:
        '완료와 실패 알림을 나눠 선택하고, 팀이 확인하기 편한 곳으로 결과를 받습니다. 필요한 변화만 알리면 업무 흐름이 더 차분해집니다.',
    },
    {
      id: 'access',
      title: '멤버 권한',
      description: '역할에 맞는 권한을 지정하고 변경 결과를 확인합니다.',
    },
    {
      id: 'queue',
      title: '실행 대기열',
      description: '진행 중인 작업과 실행 한도를 함께 살펴봅니다.',
    },
  ]);
  let stateJson = $derived(JSON.stringify({ columns, minColumnWidth }, null, 2));
<\/script>

<Masonry {columns} {minColumnWidth} class="masonry-demo">
  {#each cards as card (card.id)}
    <Card padding="compact">
      <strong class="demo-title">{card.title}</strong>
      <p class="demo-copy">{card.description}</p>
    </Card>
  {/each}
</Masonry>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  :global(.masonry-demo) {
    inline-size: min(100%, 56rem);
  }
  .demo-title {
    display: block;
    font-weight: 700;
  }
  .demo-copy {
    margin: var(--soya-space-2) 0 0;
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }
</style>
`,en:`<script lang="ts">
  import { Card, CodeBlock, Masonry } from 'soya-ui';
  let columns = $state(3);
  let minColumnWidth = $state('10rem');
  let cards = $derived([
    {
      id: 'search',
      title: 'Find jobs',
      description: 'Find the right job by name and status.',
    },
    {
      id: 'review',
      title: 'Review checklist',
      description:
        'Compare schema and permission results, then complete each check before deployment.',
    },
    {
      id: 'validation',
      title: 'Validate a job',
      description: 'Check required values.',
    },
    {
      id: 'notifications',
      title: 'Notification settings',
      description:
        'Choose completion and failure alerts separately, then receive results where your team can review them. Focused alerts keep the workflow calm.',
    },
    {
      id: 'access',
      title: 'Member access',
      description: 'Assign the right role and review the resulting access.',
    },
    {
      id: 'queue',
      title: 'Execution queue',
      description: 'Review active jobs and capacity together.',
    },
  ]);
  let stateJson = $derived(JSON.stringify({ columns, minColumnWidth }, null, 2));
<\/script>

<Masonry {columns} {minColumnWidth} class="masonry-demo">
  {#each cards as card (card.id)}
    <Card padding="compact">
      <strong class="demo-title">{card.title}</strong>
      <p class="demo-copy">{card.description}</p>
    </Card>
  {/each}
</Masonry>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  :global(.masonry-demo) {
    inline-size: min(100%, 56rem);
  }
  .demo-title {
    display: block;
    font-weight: 700;
  }
  .demo-copy {
    margin: var(--soya-space-2) 0 0;
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }
</style>
`},menubar:{ko:`<script lang="ts">
  import { CodeBlock, Menubar } from 'soya-ui';
  import type { MenubarMenu } from 'soya-ui';

  let menus = $derived<MenubarMenu[]>([
    {
      value: 'project',
      label: '프로젝트',
      items: [
        {
          value: 'new',
          label: '새 프로젝트',
          description: '빈 작업 공간을 만듭니다.',
          shortcut: '⌘ N',
        },
        { value: 'duplicate', label: '프로젝트 복제' },
        { value: 'archive', label: '보관', disabled: true },
      ],
    },
    {
      value: 'edit',
      label: '편집',
      items: [
        { value: 'undo', label: '실행 취소', shortcut: '⌘ Z' },
        { value: 'copy', label: '복사', shortcut: '⌘ C' },
        { value: 'delete', label: '선택 삭제', danger: true },
      ],
    },
    {
      value: 'view',
      label: '보기',
      items: [
        { value: 'sidebar', label: '사이드바 열기' },
        { value: 'fullscreen', label: '전체 화면' },
      ],
    },
  ]);

  let openMenu = $state('');
  let selectedValue = $state('');
  let stateJson = $derived(JSON.stringify({ openMenu, selectedValue }, null, 2));
<\/script>

<Menubar
  bind:value={openMenu}
  {menus}
  label={'프로젝트 명령'}
  onselect={(item) => (selectedValue = item.value)}
/>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
`,en:`<script lang="ts">
  import { CodeBlock, Menubar } from 'soya-ui';
  import type { MenubarMenu } from 'soya-ui';

  let menus = $derived<MenubarMenu[]>([
    {
      value: 'project',
      label: 'Project',
      items: [
        {
          value: 'new',
          label: 'New project',
          description: 'Create an empty workspace.',
          shortcut: '⌘ N',
        },
        { value: 'duplicate', label: 'Duplicate project' },
        { value: 'archive', label: 'Archive', disabled: true },
      ],
    },
    {
      value: 'edit',
      label: 'Edit',
      items: [
        { value: 'undo', label: 'Undo', shortcut: '⌘ Z' },
        { value: 'copy', label: 'Copy', shortcut: '⌘ C' },
        { value: 'delete', label: 'Delete selection', danger: true },
      ],
    },
    {
      value: 'view',
      label: 'View',
      items: [
        { value: 'sidebar', label: 'Show sidebar' },
        { value: 'fullscreen', label: 'Enter fullscreen' },
      ],
    },
  ]);

  let openMenu = $state('');
  let selectedValue = $state('');
  let stateJson = $derived(JSON.stringify({ openMenu, selectedValue }, null, 2));
<\/script>

<Menubar
  bind:value={openMenu}
  {menus}
  label={'Project commands'}
  onselect={(item) => (selectedValue = item.value)}
/>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
`},message:{ko:`<script lang="ts">
  import { Bubble, CodeBlock, Message } from 'soya-ui';
  type MessageAlign = 'start' | 'end';
  let align = $state<MessageAlign>('start');
  let stateJson = $derived(JSON.stringify({ align }, null, 2));
<\/script>

{#snippet avatar()}<span class="message-avatar">A</span>{/snippet}

{#snippet header()}<span>{'Alex · 방금'}</span>{/snippet}

{#snippet footer()}<span>{'읽음'}</span>{/snippet}

<div class="message-preview">
  <Message {align} label={'Alex의 메시지'} {avatar} {header} {footer}>
    <Bubble side={align === 'end' ? 'outgoing' : 'incoming'} tone="neutral">
      <p>{'검토 결과를 공유했습니다.'}</p>
    </Bubble>
  </Message>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .message-preview {
    display: grid;
    inline-size: 100%;
  }
  .message-avatar {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
    background: var(--soya-primary);
    color: var(--soya-primary-foreground);
    font-weight: 700;
  }
</style>
`,en:`<script lang="ts">
  import { Bubble, CodeBlock, Message } from 'soya-ui';
  type MessageAlign = 'start' | 'end';
  let align = $state<MessageAlign>('start');
  let stateJson = $derived(JSON.stringify({ align }, null, 2));
<\/script>

{#snippet avatar()}<span class="message-avatar">A</span>{/snippet}

{#snippet header()}<span>{'Alex · just now'}</span>{/snippet}

{#snippet footer()}<span>{'Read'}</span>{/snippet}

<div class="message-preview">
  <Message {align} label={'Message from Alex'} {avatar} {header} {footer}>
    <Bubble side={align === 'end' ? 'outgoing' : 'incoming'} tone="neutral">
      <p>{'The review results are ready.'}</p>
    </Bubble>
  </Message>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .message-preview {
    display: grid;
    inline-size: 100%;
  }
  .message-avatar {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
    background: var(--soya-primary);
    color: var(--soya-primary-foreground);
    font-weight: 700;
  }
</style>
`},"message-scroller":{ko:`<script lang="ts">
  import { Button, CodeBlock, MessageScroller } from 'soya-ui';
  import type { MessageScrollerPosition } from 'soya-ui';
  type ExampleMessage = {
    id: string;
    author: string;
    body: () => string;
    own?: boolean;
  };
  let messages = $state<ExampleMessage[]>([
    {
      id: 'm-1',
      author: 'Alex',
      body: () => '오늘 배포 범위를 확인했습니다.',
    },
    {
      id: 'm-2',
      author: 'Morgan',
      body: () => '검색 화면부터 점검할게요.',
      own: true,
    },
    {
      id: 'm-3',
      author: 'Taylor',
      body: () => '모바일 결과도 함께 확인해 주세요.',
    },
    {
      id: 'm-4',
      author: 'Morgan',
      body: () => '첫 번째 시나리오는 통과했습니다.',
      own: true,
    },
    {
      id: 'm-5',
      author: 'Alex',
      body: () => '키보드 탐색 결과는 어떤가요?',
    },
    {
      id: 'm-6',
      author: 'Morgan',
      body: () => '포커스 순서도 정상입니다.',
      own: true,
    },
  ]);
  let follow = $state(true);
  let threshold = $state(32);
  let position = $state<MessageScrollerPosition>({ atLiveEdge: true, hasNewContent: false });
  let nextId = 7;
  let stateJson = $derived(JSON.stringify({ ...position, messageCount: messages.length }, null, 2));
  function appendMessage() {
    messages.push({
      id: \`m-\${nextId++}\`,
      author: nextId % 2 === 0 ? 'Alex' : 'Morgan',
      body: () => '새 검증 결과가 도착했습니다.',
      own: nextId % 2 !== 0,
    });
  }
  function prependHistory() {
    const id = \`m-\${nextId++}\`;
    messages.unshift({
      id,
      author: 'Jordan',
      body: () => '이전 대화 기록을 불러왔습니다.',
    });
  }
<\/script>

<div class="message-scroller-preview">
  <div class="message-scroller-actions">
    <Button size="sm" variant="secondary" onclick={prependHistory}>
      {'이전 기록 추가'}
    </Button>
    <Button size="sm" onclick={appendMessage}>{'새 메시지 추가'}</Button>
  </div>

  <MessageScroller
    label={'검증 대화'}
    latestLabel={'최신 메시지로 이동'}
    {follow}
    {threshold}
    maxBlockSize="18rem"
    onpositionchange={(next) => (position = next)}
  >
    {#snippet children({ scrollToMessage })}
      <Button size="sm" variant="ghost" onclick={() => scrollToMessage('m-1')}>
        {'첫 메시지로 이동'}
      </Button>
      {#each messages as message (message.id)}
        <article data-message-id={message.id} data-own={message.own || undefined}>
          <strong>{message.author}</strong>
          <p>{message.body()}</p>
        </article>
      {/each}
    {/snippet}
  </MessageScroller>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .message-scroller-preview {
    display: grid;
    gap: var(--soya-space-3);
    inline-size: min(100%, 40rem);
  }
  .message-scroller-actions {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: var(--soya-space-2);
  }
  :global(.message-scroller-preview .soya-message-scroller) {
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-surface);
    background: var(--soya-surface-raised);
  }
  :global(.message-scroller-preview article) {
    inline-size: min(80%, 28rem);
    padding: var(--soya-space-3);
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-surface);
    background: var(--soya-surface);
  }
  :global(.message-scroller-preview article[data-own='true']) {
    justify-self: end;
    border-color: var(--soya-primary);
  }
  :global(.message-scroller-preview article strong) {
    display: block;
    margin-block-end: var(--soya-space-1);
    font-size: var(--soya-type-body-sm-size);
  }
  :global(.message-scroller-preview article p) {
    margin: 0;
    color: var(--soya-text-secondary);
  }
</style>
`,en:`<script lang="ts">
  import { Button, CodeBlock, MessageScroller } from 'soya-ui';
  import type { MessageScrollerPosition } from 'soya-ui';
  type ExampleMessage = {
    id: string;
    author: string;
    body: () => string;
    own?: boolean;
  };
  let messages = $state<ExampleMessage[]>([
    {
      id: 'm-1',
      author: 'Alex',
      body: () => 'I reviewed today’s deployment scope.',
    },
    {
      id: 'm-2',
      author: 'Morgan',
      body: () => 'I will verify the search screen first.',
      own: true,
    },
    {
      id: 'm-3',
      author: 'Taylor',
      body: () => 'Please check the mobile results as well.',
    },
    {
      id: 'm-4',
      author: 'Morgan',
      body: () => 'The first scenario passed.',
      own: true,
    },
    {
      id: 'm-5',
      author: 'Alex',
      body: () => 'How did keyboard navigation behave?',
    },
    {
      id: 'm-6',
      author: 'Morgan',
      body: () => 'The focus order is correct too.',
      own: true,
    },
  ]);
  let follow = $state(true);
  let threshold = $state(32);
  let position = $state<MessageScrollerPosition>({ atLiveEdge: true, hasNewContent: false });
  let nextId = 7;
  let stateJson = $derived(JSON.stringify({ ...position, messageCount: messages.length }, null, 2));
  function appendMessage() {
    messages.push({
      id: \`m-\${nextId++}\`,
      author: nextId % 2 === 0 ? 'Alex' : 'Morgan',
      body: () => 'A new verification result arrived.',
      own: nextId % 2 !== 0,
    });
  }
  function prependHistory() {
    const id = \`m-\${nextId++}\`;
    messages.unshift({
      id,
      author: 'Jordan',
      body: () => 'Earlier conversation history was loaded.',
    });
  }
<\/script>

<div class="message-scroller-preview">
  <div class="message-scroller-actions">
    <Button size="sm" variant="secondary" onclick={prependHistory}>
      {'Prepend history'}
    </Button>
    <Button size="sm" onclick={appendMessage}>{'Append message'}</Button>
  </div>

  <MessageScroller
    label={'Verification conversation'}
    latestLabel={'Jump to latest'}
    {follow}
    {threshold}
    maxBlockSize="18rem"
    onpositionchange={(next) => (position = next)}
  >
    {#snippet children({ scrollToMessage })}
      <Button size="sm" variant="ghost" onclick={() => scrollToMessage('m-1')}>
        {'Jump to first message'}
      </Button>
      {#each messages as message (message.id)}
        <article data-message-id={message.id} data-own={message.own || undefined}>
          <strong>{message.author}</strong>
          <p>{message.body()}</p>
        </article>
      {/each}
    {/snippet}
  </MessageScroller>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .message-scroller-preview {
    display: grid;
    gap: var(--soya-space-3);
    inline-size: min(100%, 40rem);
  }
  .message-scroller-actions {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: var(--soya-space-2);
  }
  :global(.message-scroller-preview .soya-message-scroller) {
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-surface);
    background: var(--soya-surface-raised);
  }
  :global(.message-scroller-preview article) {
    inline-size: min(80%, 28rem);
    padding: var(--soya-space-3);
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-surface);
    background: var(--soya-surface);
  }
  :global(.message-scroller-preview article[data-own='true']) {
    justify-self: end;
    border-color: var(--soya-primary);
  }
  :global(.message-scroller-preview article strong) {
    display: block;
    margin-block-end: var(--soya-space-1);
    font-size: var(--soya-type-body-sm-size);
  }
  :global(.message-scroller-preview article p) {
    margin: 0;
    color: var(--soya-text-secondary);
  }
</style>
`},"native-select":{ko:`<script lang="ts">
  import { CodeBlock, Field, NativeSelect } from 'soya-ui';
  let value = $state('');
  let invalid = $state(false);
  let disabled = $state(false);
  let options = $derived([
    { value: 'development', label: '개발 환경' },
    { value: 'staging', label: '검증 환경' },
    { value: 'production', label: '운영 환경' },
  ]);
  let stateJson = $derived(JSON.stringify({ value, invalid, disabled }, null, 2));
<\/script>

<div class="native-select-example">
  <Field label={'실행 환경'} error={invalid ? '환경을 선택하세요.' : undefined}>
    {#snippet children({ id, describedBy, invalid: fieldInvalid })}
      <NativeSelect
        {id}
        aria-describedby={describedBy}
        bind:value
        {options}
        placeholder={'환경 선택'}
        invalid={fieldInvalid}
        {disabled}
        name="environment"
      />
    {/snippet}
  </Field>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  .native-select-example {
    inline-size: min(100%, 28rem);
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Field, NativeSelect } from 'soya-ui';
  let value = $state('');
  let invalid = $state(false);
  let disabled = $state(false);
  let options = $derived([
    { value: 'development', label: 'Development' },
    { value: 'staging', label: 'Staging' },
    { value: 'production', label: 'Production' },
  ]);
  let stateJson = $derived(JSON.stringify({ value, invalid, disabled }, null, 2));
<\/script>

<div class="native-select-example">
  <Field label={'Environment'} error={invalid ? 'Choose an environment.' : undefined}>
    {#snippet children({ id, describedBy, invalid: fieldInvalid })}
      <NativeSelect
        {id}
        aria-describedby={describedBy}
        bind:value
        {options}
        placeholder={'Choose an environment'}
        invalid={fieldInvalid}
        {disabled}
        name="environment"
      />
    {/snippet}
  </Field>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  .native-select-example {
    inline-size: min(100%, 28rem);
  }
</style>
`},"navigation-menu":{ko:`<script lang="ts">
  import { CodeBlock, NavigationMenu } from 'soya-ui';
  import type { NavigationMenuItem } from 'soya-ui';

  let items = $derived<NavigationMenuItem[]>([
    {
      value: 'docs',
      label: '문서',
      href: '#docs',
      children: [
        {
          value: 'start',
          label: '시작하기',
          href: '#start',
          description: '설치와 첫 화면 구성을 확인합니다.',
        },
        {
          value: 'principles',
          label: '기초 원칙',
          href: '#principles',
          description: '토큰, 밀도, 접근성 원칙을 읽습니다.',
        },
      ],
    },
    {
      value: 'components',
      label: '컴포넌트',
      href: '#components',
      children: [
        {
          value: 'inputs',
          label: '입력과 선택',
          href: '#inputs',
          description: '폼과 선택 컴포넌트를 찾습니다.',
        },
        {
          value: 'navigation',
          label: '탐색',
          href: '#navigation',
          description: '경로와 메뉴 컴포넌트를 찾습니다.',
        },
      ],
    },
    {
      value: 'themes',
      label: '테마',
      href: '#themes',
      active: true,
    },
  ]);

  let openGroup = $state('');
  let selectedValue = $state('');
  let stateJson = $derived(JSON.stringify({ openGroup, selectedValue }, null, 2));
<\/script>

<div id="themes" class="navigation-example">
  <span id="docs" hidden></span>
  <span id="start" hidden></span>
  <span id="principles" hidden></span>
  <span id="components" hidden></span>
  <span id="inputs" hidden></span>
  <span id="navigation" hidden></span>
  <NavigationMenu
    bind:value={openGroup}
    {items}
    label={'주요 문서 탐색'}
    onselect={(link) => (selectedValue = link.value)}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .navigation-example {
    align-items: start;
    justify-content: start;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, NavigationMenu } from 'soya-ui';
  import type { NavigationMenuItem } from 'soya-ui';

  let items = $derived<NavigationMenuItem[]>([
    {
      value: 'docs',
      label: 'Docs',
      href: '#docs',
      children: [
        {
          value: 'start',
          label: 'Get started',
          href: '#start',
          description: 'Review installation and first-screen setup.',
        },
        {
          value: 'principles',
          label: 'Principles',
          href: '#principles',
          description: 'Read the token, density, and accessibility principles.',
        },
      ],
    },
    {
      value: 'components',
      label: 'Components',
      href: '#components',
      children: [
        {
          value: 'inputs',
          label: 'Inputs and selection',
          href: '#inputs',
          description: 'Browse form and selection components.',
        },
        {
          value: 'navigation',
          label: 'Navigation',
          href: '#navigation',
          description: 'Browse path and menu components.',
        },
      ],
    },
    {
      value: 'themes',
      label: 'Themes',
      href: '#themes',
      active: true,
    },
  ]);

  let openGroup = $state('');
  let selectedValue = $state('');
  let stateJson = $derived(JSON.stringify({ openGroup, selectedValue }, null, 2));
<\/script>

<div id="themes" class="navigation-example">
  <span id="docs" hidden></span>
  <span id="start" hidden></span>
  <span id="principles" hidden></span>
  <span id="components" hidden></span>
  <span id="inputs" hidden></span>
  <span id="navigation" hidden></span>
  <NavigationMenu
    bind:value={openGroup}
    {items}
    label={'Primary documentation navigation'}
    onselect={(link) => (selectedValue = link.value)}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .navigation-example {
    align-items: start;
    justify-content: start;
  }
</style>
`},pagination:{ko:`<script lang="ts">
  import { CodeBlock, Pagination } from 'soya-ui';
  let page = $state(3);
  let pageSize = $state(10);
  let stateJson = $derived(
    JSON.stringify({ page, pageSize, pageCount: Math.ceil(86 / pageSize) }, null, 2),
  );
<\/script>

<div class="example-stack">
  <Pagination
    bind:page
    count={86}
    {pageSize}
    label={'작업 페이지'}
    previousLabel={'이전 페이지'}
    nextLabel={'다음 페이지'}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Pagination } from 'soya-ui';
  let page = $state(3);
  let pageSize = $state(10);
  let stateJson = $derived(
    JSON.stringify({ page, pageSize, pageCount: Math.ceil(86 / pageSize) }, null, 2),
  );
<\/script>

<div class="example-stack">
  <Pagination
    bind:page
    count={86}
    {pageSize}
    label={'Job pages'}
    previousLabel={'Previous page'}
    nextLabel={'Next page'}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},popover:{ko:`<script lang="ts">
  import { Button, Checkbox, CodeBlock, Popover } from 'soya-ui';

  let open = $state(false);
  let onlyFailures = $state(true);
  let stateJson = $derived(JSON.stringify({ open, onlyFailures }, null, 2));
<\/script>

<Popover bind:open side="bottom" align="start" sideOffset={8}>
  {#snippet trigger(props)}
    <Button {...props} variant="secondary" class="example-long-label">
      {'검색 품질 검증 결과 필터 열기'}
    </Button>
  {/snippet}
  <div class="popover-content">
    <strong>{'표시할 실행 결과'}</strong>
    <p>
      {'실패한 검증만 남기거나 전체 실행을 다시 표시합니다.'}
    </p>
    <Checkbox bind:checked={onlyFailures}>{'실패한 검증만 표시'}</Checkbox>
    <Button size="sm" onclick={() => (open = false)}>{'적용하고 닫기'}</Button>
  </div>
</Popover>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .popover-content {
    display: grid;
    gap: var(--soya-space-3);
    min-inline-size: 0;
  }
  .popover-content p {
    max-inline-size: 28rem;
    margin: 0;
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }

  :global(.example-long-label) {
    min-inline-size: 0;
    max-inline-size: 100%;
    overflow-wrap: anywhere;
    white-space: normal;
  }
</style>
`,en:`<script lang="ts">
  import { Button, Checkbox, CodeBlock, Popover } from 'soya-ui';

  let open = $state(false);
  let onlyFailures = $state(true);
  let stateJson = $derived(JSON.stringify({ open, onlyFailures }, null, 2));
<\/script>

<Popover bind:open side="bottom" align="start" sideOffset={8}>
  {#snippet trigger(props)}
    <Button {...props} variant="secondary" class="example-long-label">
      {'Open validation filters'}
    </Button>
  {/snippet}
  <div class="popover-content">
    <strong>{'Results to display'}</strong>
    <p>
      {'Show only failed validations or restore every run.'}
    </p>
    <Checkbox bind:checked={onlyFailures}>{'Show failed validations only'}</Checkbox>
    <Button size="sm" onclick={() => (open = false)}>{'Apply and close'}</Button>
  </div>
</Popover>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .popover-content {
    display: grid;
    gap: var(--soya-space-3);
    min-inline-size: 0;
  }
  .popover-content p {
    max-inline-size: 28rem;
    margin: 0;
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }

  :global(.example-long-label) {
    min-inline-size: 0;
    max-inline-size: 100%;
    overflow-wrap: anywhere;
    white-space: normal;
  }
</style>
`},progress:{ko:`<script lang="ts">
  import { CodeBlock, Progress } from 'soya-ui';
  let value = $state<number | null>(62);
  let stateJson = $derived(JSON.stringify({ value, indeterminate: value === null }, null, 2));
<\/script>

<Progress
  {value}
  max={100}
  label={'검색 색인 검증 진행률'}
  showValue
  indeterminateLabel={'진행 중'}
  tone={value === null ? 'primary' : value >= 80 ? 'success' : 'primary'}
/>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
`,en:`<script lang="ts">
  import { CodeBlock, Progress } from 'soya-ui';
  let value = $state<number | null>(62);
  let stateJson = $derived(JSON.stringify({ value, indeterminate: value === null }, null, 2));
<\/script>

<Progress
  {value}
  max={100}
  label={'Search index validation progress'}
  showValue
  indeterminateLabel={'In progress'}
  tone={value === null ? 'primary' : value >= 80 ? 'success' : 'primary'}
/>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
`},questionnaire:{ko:`<script lang="ts">
  import { CodeBlock, Questionnaire } from 'soya-ui';
  import type { QuestionnaireAnswers, QuestionnaireQuestion } from 'soya-ui';

  let answers = $state<QuestionnaireAnswers>({});
  let submitted = $state<QuestionnaireAnswers | null>(null);
  let questions = $derived<QuestionnaireQuestion[]>([
    {
      id: 'format',
      kind: 'single',
      required: true,
      label: '어떤 형식이 필요한가요?',
      options: [
        { value: 'summary', label: '요약' },
        { value: 'full', label: '상세 보고서' },
      ],
    },
    {
      id: 'details',
      kind: 'multiple',
      label: '포함할 정보를 선택하세요.',
      options: [
        { value: 'metrics', label: '지표' },
        { value: 'notes', label: '검토 메모' },
      ],
    },
    {
      id: 'message',
      kind: 'text',
      label: '추가 요청이 있나요?',
      placeholder: '요청 사항을 입력하세요.',
    },
  ]);
  let labels = $derived({
    progress: '질문',
    back: '이전',
    next: '다음',
    skip: '건너뛰기',
    submit: '제출',
  });
  let stateJson = $derived(JSON.stringify({ answers, submitted }, null, 2));
<\/script>

<div class="questionnaire-example">
  <Questionnaire
    {questions}
    {labels}
    bind:answers
    label={'보고서 설정 설문'}
    onsubmit={(value) => (submitted = value)}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  .questionnaire-example {
    inline-size: min(100%, 30rem);
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Questionnaire } from 'soya-ui';
  import type { QuestionnaireAnswers, QuestionnaireQuestion } from 'soya-ui';

  let answers = $state<QuestionnaireAnswers>({});
  let submitted = $state<QuestionnaireAnswers | null>(null);
  let questions = $derived<QuestionnaireQuestion[]>([
    {
      id: 'format',
      kind: 'single',
      required: true,
      label: 'Which format do you need?',
      options: [
        { value: 'summary', label: 'Summary' },
        { value: 'full', label: 'Full report' },
      ],
    },
    {
      id: 'details',
      kind: 'multiple',
      label: 'Choose what to include.',
      options: [
        { value: 'metrics', label: 'Metrics' },
        { value: 'notes', label: 'Review notes' },
      ],
    },
    {
      id: 'message',
      kind: 'text',
      label: 'Any additional requests?',
      placeholder: 'Enter any requests.',
    },
  ]);
  let labels = $derived({
    progress: 'Question',
    back: 'Back',
    next: 'Next',
    skip: 'Skip',
    submit: 'Submit',
  });
  let stateJson = $derived(JSON.stringify({ answers, submitted }, null, 2));
<\/script>

<div class="questionnaire-example">
  <Questionnaire
    {questions}
    {labels}
    bind:answers
    label={'Report configuration survey'}
    onsubmit={(value) => (submitted = value)}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  .questionnaire-example {
    inline-size: min(100%, 30rem);
  }
</style>
`},"radio-group":{ko:`<script lang="ts">
  import { CodeBlock, RadioGroup } from 'soya-ui';

  let options = $derived([
    {
      value: 'summary',
      label: '요약만',
      description: '상태와 주요 수치만 내보냅니다.',
    },
    {
      value: 'diagnostics',
      label: '진단 포함',
      description: '검색 단계와 권한 판정 근거를 함께 내보냅니다.',
    },
    {
      value: 'full',
      label: '전체 진단과 기관별 권한 스냅샷을 포함하는 상세 보고서',
      description: '긴 레이블도 작은 화면 안에서 줄바꿈됩니다.',
    },
    {
      value: 'production',
      label: '운영 원문 포함',
      disabled: true,
      description: '예제 환경에서는 사용할 수 없습니다.',
    },
  ]);
  let value = $state('diagnostics');
  let stateJson = $derived(JSON.stringify({ value }, null, 2));
<\/script>

<div class="radio-example">
  <RadioGroup
    bind:value
    {options}
    label={'보고서 상세 수준'}
    description={'내보낼 예제 정보의 범위를 선택하세요.'}
    name="report-detail"
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .radio-example {
    inline-size: min(100%, 38rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, RadioGroup } from 'soya-ui';

  let options = $derived([
    {
      value: 'summary',
      label: 'Summary only',
      description: 'Export only status and key metrics.',
    },
    {
      value: 'diagnostics',
      label: 'Include diagnostics',
      description: 'Export search steps and permission evidence.',
    },
    {
      value: 'full',
      label: 'Detailed report with full diagnostics and organization permission snapshots',
      description: 'Long labels wrap on small screens.',
    },
    {
      value: 'production',
      label: 'Include production source',
      disabled: true,
      description: 'Unavailable in the sample environment.',
    },
  ]);
  let value = $state('diagnostics');
  let stateJson = $derived(JSON.stringify({ value }, null, 2));
<\/script>

<div class="radio-example">
  <RadioGroup
    bind:value
    {options}
    label={'Report detail level'}
    description={'Choose how much sample information to export.'}
    name="report-detail"
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .radio-example {
    inline-size: min(100%, 38rem);
    min-inline-size: 0;
  }
</style>
`},"range-input":{ko:`<script lang="ts">
  import { CodeBlock, RangeInput } from 'soya-ui';

  let value = $state(60);
  let stateJson = $derived(JSON.stringify({ value }, null, 2));
<\/script>

<RangeInput
  class="range-input-example"
  bind:value
  label={'완료율'}
  name="completion"
  min={0}
  max={100}
  step={5}
  formatValue={(current) => \`\${current}%\`}
/>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  :global(.range-input-example) {
    inline-size: min(100%, 32rem);
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, RangeInput } from 'soya-ui';

  let value = $state(60);
  let stateJson = $derived(JSON.stringify({ value }, null, 2));
<\/script>

<RangeInput
  class="range-input-example"
  bind:value
  label={'Completion'}
  name="completion"
  min={0}
  max={100}
  step={5}
  formatValue={(current) => \`\${current}%\`}
/>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  :global(.range-input-example) {
    inline-size: min(100%, 32rem);
  }
</style>
`},resizable:{ko:`<script lang="ts">
  import { Button, CodeBlock, Resizable } from 'soya-ui';
  let size = $state(42);
  let disabled = $state(false);
  let selectedJob = $state('search-index');
  let jobs = $derived([
    {
      value: 'search-index',
      label: '검색 색인 검증',
      description: '검색 색인의 문서 수와 권한 필터 결과를 확인합니다.',
    },
    {
      value: 'permission-snapshot',
      label: '기관별 권한 스냅샷 비교',
      description: '기관별 권한 차이와 긴 프로젝트 경로를 비교합니다.',
    },
  ]);
  let selectedJobDetails = $derived(jobs.find((job) => job.value === selectedJob) ?? jobs[0]!);
  let stateJson = $derived(
    JSON.stringify({ size: Math.round(size), disabled, selectedJob }, null, 2),
  );
<\/script>

{#snippet primary()}
  <section class="pane-content">
    <strong>{'작업 목록'}</strong>
    {#each jobs as job (job.value)}
      <Button
        variant="ghost"
        aria-pressed={selectedJob === job.value}
        onclick={() => (selectedJob = job.value)}>{job.label}</Button
      >
    {/each}
  </section>
{/snippet}

{#snippet secondary()}
  <section class="pane-content">
    <strong>{'선택한 작업'}</strong>
    <p><b>{selectedJobDetails.label}</b></p>
    <p>{selectedJobDetails.description}</p>
  </section>
{/snippet}

<Resizable
  bind:size
  {primary}
  {secondary}
  primaryLabel={'작업 목록 너비'}
  secondaryLabel={'선택한 작업 상세'}
  min={28}
  max={72}
  step={4}
  {disabled}
/>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .pane-content {
    display: grid;
    gap: var(--soya-space-2);
    min-inline-size: 0;
    padding: var(--soya-space-4);
  }
  .pane-content :global(button) {
    min-inline-size: 0;
    padding: var(--soya-space-2);
    text-align: start;
    overflow-wrap: anywhere;
  }
  .pane-content :global(button[aria-pressed='true']) {
    background: var(--soya-surface-hover);
  }
  .pane-content p {
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }
</style>
`,en:`<script lang="ts">
  import { Button, CodeBlock, Resizable } from 'soya-ui';
  let size = $state(42);
  let disabled = $state(false);
  let selectedJob = $state('search-index');
  let jobs = $derived([
    {
      value: 'search-index',
      label: 'Search index validation',
      description: 'Review the document count and permission filters for the search index.',
    },
    {
      value: 'permission-snapshot',
      label: 'Compare organization permission snapshots',
      description: 'Compare organization permission differences and long project paths.',
    },
  ]);
  let selectedJobDetails = $derived(jobs.find((job) => job.value === selectedJob) ?? jobs[0]!);
  let stateJson = $derived(
    JSON.stringify({ size: Math.round(size), disabled, selectedJob }, null, 2),
  );
<\/script>

{#snippet primary()}
  <section class="pane-content">
    <strong>{'Job list'}</strong>
    {#each jobs as job (job.value)}
      <Button
        variant="ghost"
        aria-pressed={selectedJob === job.value}
        onclick={() => (selectedJob = job.value)}>{job.label}</Button
      >
    {/each}
  </section>
{/snippet}

{#snippet secondary()}
  <section class="pane-content">
    <strong>{'Selected job'}</strong>
    <p><b>{selectedJobDetails.label}</b></p>
    <p>{selectedJobDetails.description}</p>
  </section>
{/snippet}

<Resizable
  bind:size
  {primary}
  {secondary}
  primaryLabel={'Job list width'}
  secondaryLabel={'Selected job details'}
  min={28}
  max={72}
  step={4}
  {disabled}
/>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .pane-content {
    display: grid;
    gap: var(--soya-space-2);
    min-inline-size: 0;
    padding: var(--soya-space-4);
  }
  .pane-content :global(button) {
    min-inline-size: 0;
    padding: var(--soya-space-2);
    text-align: start;
    overflow-wrap: anywhere;
  }
  .pane-content :global(button[aria-pressed='true']) {
    background: var(--soya-surface-hover);
  }
  .pane-content p {
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }
</style>
`},"scroll-area":{ko:`<script lang="ts">
  import { ScrollArea } from 'soya-ui';

  let logs = $derived(
    Array.from({ length: 18 }, (_, index) => ({
      id: index + 1,
      level: index % 5 === 0 ? 'WARN' : 'INFO',
      message:
        index % 4 === 0
          ? '기관별 권한 스냅샷과 검색 결과의 매우 긴 식별자 경로를 비교했습니다.'
          : '예제 단계가 정상적으로 완료되었습니다.',
    })),
  );
<\/script>

<div class="example-stack scroll-example">
  <ScrollArea label={'실행 로그'} orientation="both" maxBlockSize="16rem" maxInlineSize="100%">
    <ol>
      {#each logs as log (log.id)}
        <li>
          <code>{String(log.id).padStart(2, '0')} {log.level}</code><span>{log.message}</span>
        </li>
      {/each}
    </ol>
  </ScrollArea>
</div>

<style lang="scss">
  .scroll-example {
    inline-size: min(100%, 42rem);
  }
  ol {
    display: grid;
    gap: var(--soya-space-2);
    min-inline-size: 38rem;
    margin: 0;
    padding: var(--soya-space-4);
  }
  li {
    display: grid;
    grid-template-columns: 5rem minmax(0, 1fr);
    gap: var(--soya-space-3);
  }
  code {
    color: var(--soya-primary);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { ScrollArea } from 'soya-ui';

  let logs = $derived(
    Array.from({ length: 18 }, (_, index) => ({
      id: index + 1,
      level: index % 5 === 0 ? 'WARN' : 'INFO',
      message:
        index % 4 === 0
          ? 'Compared organization permission snapshots with a very long search result identifier path.'
          : 'The sample step completed successfully.',
    })),
  );
<\/script>

<div class="example-stack scroll-example">
  <ScrollArea label={'Execution log'} orientation="both" maxBlockSize="16rem" maxInlineSize="100%">
    <ol>
      {#each logs as log (log.id)}
        <li>
          <code>{String(log.id).padStart(2, '0')} {log.level}</code><span>{log.message}</span>
        </li>
      {/each}
    </ol>
  </ScrollArea>
</div>

<style lang="scss">
  .scroll-example {
    inline-size: min(100%, 42rem);
  }
  ol {
    display: grid;
    gap: var(--soya-space-2);
    min-inline-size: 38rem;
    margin: 0;
    padding: var(--soya-space-4);
  }
  li {
    display: grid;
    grid-template-columns: 5rem minmax(0, 1fr);
    gap: var(--soya-space-3);
  }
  code {
    color: var(--soya-primary);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"scroll-top":{ko:`<script lang="ts">
  import { CodeBlock, ScrollTop } from 'soya-ui';

  let target: HTMLElement | null = $state(null);
  let scrollTop = $state(0);
  const threshold = 80;
  let results = $derived(Array.from({ length: 16 }, (_, index) => \`\${index + 1}번째 검색 결과\`));
<\/script>

<div class="scroll-top-example">
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (the scroll region is keyboard-scrollable) -->
  <section
    bind:this={target}
    onscroll={(event) => (scrollTop = event.currentTarget.scrollTop)}
    class="scroll-top-results"
    tabindex="0"
    aria-label={'스크롤 가능한 검색 결과'}
  >
    <h3>{'검색 결과'}</h3>
    <ol>
      {#each results as result, index (\`\${index}-\${result}\`)}
        <li>{result}</li>
      {/each}
    </ol>
  </section>
  <ScrollTop
    {target}
    position="absolute"
    {threshold}
    label={'검색 결과 맨 위로 이동'}
    blockOffset="var(--soya-space-3)"
    inlineOffset="var(--soya-space-3)"
  />
</div>

<CodeBlock
  code={JSON.stringify({ scrollTop, threshold }, null, 2)}
  language="json"
  label={'현재 상태'}
  copy={false}
/>

<style lang="scss">
  .scroll-top-example {
    position: relative;
    inline-size: min(100%, 36rem);
    min-inline-size: 0;
  }
  .scroll-top-results {
    max-block-size: 16rem;
    padding: var(--soya-space-4);
    overflow: auto;
    overscroll-behavior: contain;
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-md);
    background: var(--soya-surface);
  }
  .scroll-top-results:focus-visible {
    outline: 3px solid
      color-mix(in srgb, var(--soya-focus-ring-color, var(--soya-focus)) 32%, transparent);
    outline-offset: 2px;
  }
  .scroll-top-results h3 {
    margin-block: 0 var(--soya-space-3);
  }
  .scroll-top-results ol {
    display: grid;
    gap: var(--soya-space-3);
    margin: 0;
    padding-inline-start: var(--soya-space-6);
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, ScrollTop } from 'soya-ui';

  let target: HTMLElement | null = $state(null);
  let scrollTop = $state(0);
  const threshold = 80;
  let results = $derived(Array.from({ length: 16 }, (_, index) => \`Search result \${index + 1}\`));
<\/script>

<div class="scroll-top-example">
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (the scroll region is keyboard-scrollable) -->
  <section
    bind:this={target}
    onscroll={(event) => (scrollTop = event.currentTarget.scrollTop)}
    class="scroll-top-results"
    tabindex="0"
    aria-label={'Scrollable search results'}
  >
    <h3>{'Search results'}</h3>
    <ol>
      {#each results as result, index (\`\${index}-\${result}\`)}
        <li>{result}</li>
      {/each}
    </ol>
  </section>
  <ScrollTop
    {target}
    position="absolute"
    {threshold}
    label={'Back to the top of search results'}
    blockOffset="var(--soya-space-3)"
    inlineOffset="var(--soya-space-3)"
  />
</div>

<CodeBlock
  code={JSON.stringify({ scrollTop, threshold }, null, 2)}
  language="json"
  label={'Current state'}
  copy={false}
/>

<style lang="scss">
  .scroll-top-example {
    position: relative;
    inline-size: min(100%, 36rem);
    min-inline-size: 0;
  }
  .scroll-top-results {
    max-block-size: 16rem;
    padding: var(--soya-space-4);
    overflow: auto;
    overscroll-behavior: contain;
    border: 1px solid var(--soya-border);
    border-radius: var(--soya-radius-md);
    background: var(--soya-surface);
  }
  .scroll-top-results:focus-visible {
    outline: 3px solid
      color-mix(in srgb, var(--soya-focus-ring-color, var(--soya-focus)) 32%, transparent);
    outline-offset: 2px;
  }
  .scroll-top-results h3 {
    margin-block: 0 var(--soya-space-3);
  }
  .scroll-top-results ol {
    display: grid;
    gap: var(--soya-space-3);
    margin: 0;
    padding-inline-start: var(--soya-space-6);
  }
</style>
`},select:{ko:`<script lang="ts">
  import { CodeBlock, Field, Select } from 'soya-ui';
  let options = $derived([
    { value: 'all', label: '전체 상태' },
    {
      value: 'success',
      label: '성공',
      description: '완료된 작업',
    },
    { value: 'running', label: '실행 중' },
    { value: 'error', label: '오류' },
  ]);
  let value = $state('all');
  let invalid = $state(false);
  let stateJson = $derived(JSON.stringify({ value, invalid }, null, 2));
<\/script>

<div class="example-stack">
  <Field
    label={'상태'}
    description={'작업 상태로 결과를 좁힙니다.'}
    error={invalid ? '상태를 확인하세요.' : undefined}
    >{#snippet children({ id, describedBy, invalid: fieldInvalid })}<Select
        {id}
        aria-describedby={describedBy}
        aria-label={'작업 상태'}
        bind:value
        {options}
        invalid={fieldInvalid}
      />{/snippet}</Field
  >
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Field, Select } from 'soya-ui';
  let options = $derived([
    { value: 'all', label: 'All statuses' },
    {
      value: 'success',
      label: 'Success',
      description: 'Completed jobs',
    },
    { value: 'running', label: 'Running' },
    { value: 'error', label: 'Error' },
  ]);
  let value = $state('all');
  let invalid = $state(false);
  let stateJson = $derived(JSON.stringify({ value, invalid }, null, 2));
<\/script>

<div class="example-stack">
  <Field
    label={'Status'}
    description={'Narrow the results by job status.'}
    error={invalid ? 'Check the selected status.' : undefined}
    >{#snippet children({ id, describedBy, invalid: fieldInvalid })}<Select
        {id}
        aria-describedby={describedBy}
        aria-label={'Job status'}
        bind:value
        {options}
        invalid={fieldInvalid}
      />{/snippet}</Field
  >
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},separator:{ko:`<script lang="ts">
  import { CodeBlock, Separator } from 'soya-ui';
  let orientation = $state<'horizontal' | 'vertical'>('horizontal');
  let stateJson = $derived(JSON.stringify({ orientation }, null, 2));
<\/script>

<div class="separator-example" class:vertical={orientation === 'vertical'}>
  <section>
    <strong>{'검색 조건'}</strong>
    <p>
      {'기간, 담당자, 상태를 조합해 결과 범위를 정합니다.'}
    </p>
  </section>
  <Separator {orientation} />
  <section>
    <strong>{'검색 결과'}</strong>
    <p>
      {'조건과 구분된 영역에서 일치한 작업과 처리 상태를 확인합니다.'}
    </p>
  </section>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .separator-example {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--soya-space-4);
    inline-size: min(100%, 36rem);
    min-inline-size: 0;
  }
  .separator-example section {
    display: grid;
    align-content: start;
    gap: var(--soya-space-2);
    min-inline-size: 0;
  }
  .separator-example p {
    margin: 0;
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Separator } from 'soya-ui';
  let orientation = $state<'horizontal' | 'vertical'>('horizontal');
  let stateJson = $derived(JSON.stringify({ orientation }, null, 2));
<\/script>

<div class="separator-example" class:vertical={orientation === 'vertical'}>
  <section>
    <strong>{'Search criteria'}</strong>
    <p>
      {'Combine date, owner, and status to define the result set.'}
    </p>
  </section>
  <Separator {orientation} />
  <section>
    <strong>{'Search results'}</strong>
    <p>
      {'Review matching jobs and processing states in a visibly separated region.'}
    </p>
  </section>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .separator-example {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--soya-space-4);
    inline-size: min(100%, 36rem);
    min-inline-size: 0;
  }
  .separator-example section {
    display: grid;
    align-content: start;
    gap: var(--soya-space-2);
    min-inline-size: 0;
  }
  .separator-example p {
    margin: 0;
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }
</style>
`},sheet:{ko:`<script lang="ts">
  import { Button, CodeBlock, Combobox, Field, Sheet } from 'soya-ui';

  let projects = $derived([
    { value: 'search', label: '통합 검색 품질 평가' },
    { value: 'index', label: '전체 색인 정합성 확인' },
    {
      value: 'enterprise',
      label: '엔터프라이즈 기관별 사용자 권한 동기화 및 검색 결과 비교',
    },
  ]);
  let open = $state(false);
  let project = $state('search');
  let appliedProject = $state('');
  let stateJson = $derived(JSON.stringify({ open, project, appliedProject }, null, 2));

  function applyFilters() {
    appliedProject = project;
    open = false;
  }
<\/script>

<Sheet
  bind:open
  side="right"
  closeLabel={'닫기'}
  title={'검색 결과의 고급 필터와 기관별 권한 조건'}
  description={'시트 안에서 검색 가능한 콤보박스를 열어 오버레이 계층과 포커스 이동을 확인합니다.'}
>
  {#snippet trigger(props)}
    <Button {...props} variant="secondary" class="example-long-label">
      {'고급 검색 필터와 권한 조건 열기'}
    </Button>
  {/snippet}
  <div class="sheet-fields">
    <Field label={'검증 프로젝트'} description={'시트 위에 콤보박스 목록이 열립니다.'}>
      {#snippet children({ id, describedBy, invalid })}
        <Combobox
          {id}
          aria-describedby={describedBy}
          aria-label={'검증 프로젝트 검색'}
          bind:value={project}
          options={projects}
          triggerLabel={'프로젝트 선택 열기'}
          searchPlaceholder={'프로젝트 검색'}
          emptyLabel={'프로젝트를 찾지 못했습니다.'}
          {invalid}
        />
      {/snippet}
    </Field>
    <p>
      {'선택한 프로젝트의 성공, 실행 중, 오류 상태를 모두 비교합니다.'}
    </p>
  </div>
  {#snippet footer()}
    <Button variant="secondary" onclick={() => (open = false)}>{'취소'}</Button>
    <Button onclick={applyFilters}>{'필터 적용'}</Button>
  {/snippet}
</Sheet>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .sheet-fields {
    display: grid;
    gap: var(--soya-space-6);
    min-inline-size: 0;
  }
  .sheet-fields p {
    margin: 0;
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }

  :global(.example-long-label) {
    min-inline-size: 0;
    max-inline-size: 100%;
    overflow-wrap: anywhere;
    white-space: normal;
  }
</style>
`,en:`<script lang="ts">
  import { Button, CodeBlock, Combobox, Field, Sheet } from 'soya-ui';

  let projects = $derived([
    { value: 'search', label: 'Unified search quality evaluation' },
    { value: 'index', label: 'Full index consistency check' },
    {
      value: 'enterprise',
      label: 'Enterprise user permission synchronization and search result comparison',
    },
  ]);
  let open = $state(false);
  let project = $state('search');
  let appliedProject = $state('');
  let stateJson = $derived(JSON.stringify({ open, project, appliedProject }, null, 2));

  function applyFilters() {
    appliedProject = project;
    open = false;
  }
<\/script>

<Sheet
  bind:open
  side="right"
  closeLabel={'Close'}
  title={'Advanced search filters and organization permission criteria'}
  description={'Open a searchable Combobox in the Sheet to inspect overlay stacking and focus movement.'}
>
  {#snippet trigger(props)}
    <Button {...props} variant="secondary" class="example-long-label">
      {'Open advanced search and permission filters'}
    </Button>
  {/snippet}
  <div class="sheet-fields">
    <Field label={'Validation project'} description={'The Combobox popup opens above the Sheet.'}>
      {#snippet children({ id, describedBy, invalid })}
        <Combobox
          {id}
          aria-describedby={describedBy}
          aria-label={'Search validation projects in the Sheet'}
          bind:value={project}
          options={projects}
          triggerLabel={'Open project selection'}
          searchPlaceholder={'Search projects'}
          emptyLabel={'No projects found.'}
          {invalid}
        />
      {/snippet}
    </Field>
    <p>
      {'Compare success, running, and error states for the selected project.'}
    </p>
  </div>
  {#snippet footer()}
    <Button variant="secondary" onclick={() => (open = false)}>{'Cancel'}</Button>
    <Button onclick={applyFilters}>{'Apply filters'}</Button>
  {/snippet}
</Sheet>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .sheet-fields {
    display: grid;
    gap: var(--soya-space-6);
    min-inline-size: 0;
  }
  .sheet-fields p {
    margin: 0;
    color: var(--soya-text-secondary);
    overflow-wrap: anywhere;
  }

  :global(.example-long-label) {
    min-inline-size: 0;
    max-inline-size: 100%;
    overflow-wrap: anywhere;
    white-space: normal;
  }
</style>
`},sidebar:{ko:`<script lang="ts">
  import { Button, CodeBlock, Icon, Sidebar } from 'soya-ui';
  import type { SidebarSnippetState } from 'soya-ui';
  let collapsed = $state(false);
  let open = $state(false);
  let section = $state('overview');
  let sections = $derived([
    { value: 'overview', label: '개요' },
    { value: 'runs', label: '실행 기록' },
    {
      value: 'permissions',
      label: '매우 긴 기관별 권한 비교 결과',
    },
  ]);
  let stateJson = $derived(JSON.stringify({ collapsed, open, section }, null, 2));
<\/script>

{#snippet navigation({ collapsed: compact }: SidebarSnippetState)}
  <nav class="example-navigation" aria-label={'예제 작업 공간'}>
    {#each sections as item (item.value)}
      <Button
        variant="ghost"
        class={compact ? 'sidebar-nav-action is-compact' : 'sidebar-nav-action'}
        aria-pressed={section === item.value}
        aria-label={compact ? item.label : undefined}
        title={compact ? item.label : undefined}
        onclick={() => (section = item.value)}
      >
        <span class="sidebar-nav-icon" aria-hidden="true">
          <Icon
            name={item.value === 'overview'
              ? 'grid'
              : item.value === 'runs'
                ? 'history'
                : 'shield-check'}
            size="1rem"
          />
        </span>
        {#if !compact}<span class="sidebar-nav-label">{item.label}</span>{/if}
      </Button>
    {/each}
  </nav>
{/snippet}

{#snippet footer({ collapsed: compact }: SidebarSnippetState)}
  <small
    class={compact ? 'sidebar-footer-label is-compact' : 'sidebar-footer-label'}
    aria-label={compact ? 'Soya 예제 작업 공간 버전 0.1' : undefined}
    >{compact ? 'v0.1' : 'Soya 예제 작업 공간 · v0.1'}</small
  >
{/snippet}

<div class="sidebar-example">
  <Sidebar
    bind:collapsed
    bind:open
    title={'검색 품질 작업 공간'}
    description={'긴 프로젝트 이름과 도구 탐색 영역 예제'}
    {navigation}
    {footer}
    collapseLabel={'사이드바 축소'}
    expandLabel={'사이드바 확장'}
    mobileTriggerLabel={'예제 작업 공간 메뉴 열기'}
    mobileCloseLabel={'닫기'}
  />

  <CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
</div>

<style lang="scss">
  .sidebar-example {
    inline-size: 100%;
  }
  .example-navigation {
    display: grid;
    gap: var(--soya-space-1);
    min-inline-size: 0;
  }
  .example-navigation :global(button) {
    display: flex;
    inline-size: 100%;
    justify-content: flex-start;
    gap: var(--soya-space-2);
    min-inline-size: 0;
    padding: var(--soya-space-2);
    text-align: start;
  }
  .example-navigation :global(button.is-compact) {
    justify-content: center;
    padding-inline: 0;
  }
  .example-navigation :global(button[aria-pressed='true']) {
    background: var(--soya-surface-hover);
  }
  .sidebar-nav-icon {
    display: inline-flex;
    flex: 0 0 auto;
    inline-size: 1rem;
    block-size: 1rem;
  }
  .sidebar-nav-label {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }
</style>
`,en:`<script lang="ts">
  import { Button, CodeBlock, Icon, Sidebar } from 'soya-ui';
  import type { SidebarSnippetState } from 'soya-ui';
  let collapsed = $state(false);
  let open = $state(false);
  let section = $state('overview');
  let sections = $derived([
    { value: 'overview', label: 'Overview' },
    { value: 'runs', label: 'Run history' },
    {
      value: 'permissions',
      label: 'Very long organization permission comparison results',
    },
  ]);
  let stateJson = $derived(JSON.stringify({ collapsed, open, section }, null, 2));
<\/script>

{#snippet navigation({ collapsed: compact }: SidebarSnippetState)}
  <nav class="example-navigation" aria-label={'Sample workspace'}>
    {#each sections as item (item.value)}
      <Button
        variant="ghost"
        class={compact ? 'sidebar-nav-action is-compact' : 'sidebar-nav-action'}
        aria-pressed={section === item.value}
        aria-label={compact ? item.label : undefined}
        title={compact ? item.label : undefined}
        onclick={() => (section = item.value)}
      >
        <span class="sidebar-nav-icon" aria-hidden="true">
          <Icon
            name={item.value === 'overview'
              ? 'grid'
              : item.value === 'runs'
                ? 'history'
                : 'shield-check'}
            size="1rem"
          />
        </span>
        {#if !compact}<span class="sidebar-nav-label">{item.label}</span>{/if}
      </Button>
    {/each}
  </nav>
{/snippet}

{#snippet footer({ collapsed: compact }: SidebarSnippetState)}
  <small
    class={compact ? 'sidebar-footer-label is-compact' : 'sidebar-footer-label'}
    aria-label={compact ? 'Soya sample workspace version 0.1' : undefined}
    >{compact ? 'v0.1' : 'Soya sample workspace · v0.1'}</small
  >
{/snippet}

<div class="sidebar-example">
  <Sidebar
    bind:collapsed
    bind:open
    title={'Search quality workspace'}
    description={'Long project name and tool navigation example'}
    {navigation}
    {footer}
    collapseLabel={'Collapse sidebar'}
    expandLabel={'Expand sidebar'}
    mobileTriggerLabel={'Open sample workspace menu'}
    mobileCloseLabel={'Close'}
  />

  <CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
</div>

<style lang="scss">
  .sidebar-example {
    inline-size: 100%;
  }
  .example-navigation {
    display: grid;
    gap: var(--soya-space-1);
    min-inline-size: 0;
  }
  .example-navigation :global(button) {
    display: flex;
    inline-size: 100%;
    justify-content: flex-start;
    gap: var(--soya-space-2);
    min-inline-size: 0;
    padding: var(--soya-space-2);
    text-align: start;
  }
  .example-navigation :global(button.is-compact) {
    justify-content: center;
    padding-inline: 0;
  }
  .example-navigation :global(button[aria-pressed='true']) {
    background: var(--soya-surface-hover);
  }
  .sidebar-nav-icon {
    display: inline-flex;
    flex: 0 0 auto;
    inline-size: 1rem;
    block-size: 1rem;
  }
  .sidebar-nav-label {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }
</style>
`},skeleton:{ko:`<script lang="ts">
  import { CodeBlock, Skeleton } from 'soya-ui';
  let lines = $state(3);
  let stateJson = $derived(JSON.stringify({ lines }, null, 2));
<\/script>

<Skeleton class="skeleton-example" {lines} label={'결과를 불러오는 중'} />

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  :global(.skeleton-example) {
    inline-size: min(100%, 32rem);
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Skeleton } from 'soya-ui';
  let lines = $state(3);
  let stateJson = $derived(JSON.stringify({ lines }, null, 2));
<\/script>

<Skeleton class="skeleton-example" {lines} label={'Loading results'} />

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  :global(.skeleton-example) {
    inline-size: min(100%, 32rem);
  }
</style>
`},"sortable-list":{ko:`<script lang="ts">
  import { CodeBlock, Item, SortableList } from 'soya-ui';
  import type { SortableListMove, SortableListStrategy } from 'soya-ui';
  type Step = 'load' | 'validate' | 'locked' | 'normalize' | 'save';
  let items = $state<Step[]>(['load', 'validate', 'locked', 'normalize', 'save']);
  let strategy = $state<SortableListStrategy>('move');
  let fixed = $state(true);
  let disabled = $state(false);
  let lastMove = $state<SortableListMove | null>(null);
  let titles = $derived({
    load: '원본 읽기',
    validate: '형식 검증',
    locked: '권한 검사',
    normalize: '값 정규화',
    save: '결과 저장',
  });
  let labels = $derived({
    menu: (label: string) => \`\${label} 순서 변경\`,
    up: '위로 이동',
    down: '아래로 이동',
    fixed: '위치 고정',
    instructions: '이동 메뉴를 사용하거나 Alt 키와 위쪽 또는 아래쪽 화살표를 누르세요.',
    moved: (label: string, position: number, total: number) =>
      \`\${label} 항목이 \${total}개 중 \${position}번째로 이동했습니다.\`,
  });
  let stateJson = $derived(JSON.stringify({ items, strategy, fixed, disabled, lastMove }, null, 2));
<\/script>

<div class="sortable-list-example">
  <SortableList
    bind:items
    {strategy}
    {labels}
    {disabled}
    label={'변환 단계'}
    getKey={(step) => step}
    getLabel={(step) => titles[step]}
    isFixed={(step) => fixed && step === 'locked'}
    onreorder={(_, move) => (lastMove = move)}
  >
    {#snippet children(step, { index })}
      <Item title={titles[step]} size="sm">
        {#snippet media()}<span class="step-number" aria-hidden="true">{index + 1}</span>{/snippet}
      </Item>
    {/snippet}
  </SortableList>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  .sortable-list-example {
    inline-size: min(100%, 33rem);
  }
  .step-number {
    color: var(--soya-text-secondary);
    font-variant-numeric: tabular-nums;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Item, SortableList } from 'soya-ui';
  import type { SortableListMove, SortableListStrategy } from 'soya-ui';
  type Step = 'load' | 'validate' | 'locked' | 'normalize' | 'save';
  let items = $state<Step[]>(['load', 'validate', 'locked', 'normalize', 'save']);
  let strategy = $state<SortableListStrategy>('move');
  let fixed = $state(true);
  let disabled = $state(false);
  let lastMove = $state<SortableListMove | null>(null);
  let titles = $derived({
    load: 'Load records',
    validate: 'Validate format',
    locked: 'Check access',
    normalize: 'Normalize values',
    save: 'Save results',
  });
  let labels = $derived({
    menu: (label: string) => \`Reorder \${label}\`,
    up: 'Move up',
    down: 'Move down',
    fixed: 'Fixed',
    instructions: 'Use the move menu or press Alt with the Up or Down arrow.',
    moved: (label: string, position: number, total: number) =>
      \`\${label} moved to position \${position} of \${total}.\`,
  });
  let stateJson = $derived(JSON.stringify({ items, strategy, fixed, disabled, lastMove }, null, 2));
<\/script>

<div class="sortable-list-example">
  <SortableList
    bind:items
    {strategy}
    {labels}
    {disabled}
    label={'Transform steps'}
    getKey={(step) => step}
    getLabel={(step) => titles[step]}
    isFixed={(step) => fixed && step === 'locked'}
    onreorder={(_, move) => (lastMove = move)}
  >
    {#snippet children(step, { index })}
      <Item title={titles[step]} size="sm">
        {#snippet media()}<span class="step-number" aria-hidden="true">{index + 1}</span>{/snippet}
      </Item>
    {/snippet}
  </SortableList>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  .sortable-list-example {
    inline-size: min(100%, 33rem);
  }
  .step-number {
    color: var(--soya-text-secondary);
    font-variant-numeric: tabular-nums;
  }
</style>
`},spinner:{ko:`<script lang="ts">
  import { Spinner } from 'soya-ui';
<\/script>

<div class="example-stack spinner-example">
  <div class="example-row">
    <Spinner size="sm" label={'작은 예제 데이터 로딩'} />
    <Spinner size="md" label={'검색 결과를 불러오는 중'} />
    <Spinner size="lg" label={'전체 색인 상태를 확인하는 중'} />
  </div>
  <div class="loading-line">
    <Spinner decorative size="sm" />
    <span>{'기관별 권한 스냅샷과 긴 프로젝트 이름을 확인하는 중...'}</span>
  </div>
</div>

<style lang="scss">
  .spinner-example,
  .loading-line {
    min-inline-size: 0;
  }
  .loading-line {
    display: flex;
    align-items: center;
    gap: var(--soya-space-2);
  }
  .loading-line span {
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
  }
  .example-row > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
</style>
`,en:`<script lang="ts">
  import { Spinner } from 'soya-ui';
<\/script>

<div class="example-stack spinner-example">
  <div class="example-row">
    <Spinner size="sm" label={'Loading a small sample'} />
    <Spinner size="md" label={'Loading search results'} />
    <Spinner size="lg" label={'Checking full index status'} />
  </div>
  <div class="loading-line">
    <Spinner decorative size="sm" />
    <span>{'Checking organization permission snapshots and long project names...'}</span>
  </div>
</div>

<style lang="scss">
  .spinner-example,
  .loading-line {
    min-inline-size: 0;
  }
  .loading-line {
    display: flex;
    align-items: center;
    gap: var(--soya-space-2);
  }
  .loading-line span {
    overflow-wrap: anywhere;
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
  }
  .example-row > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
</style>
`},switch:{ko:`<script lang="ts">
  import { CodeBlock, Switch } from 'soya-ui';

  let checked = $state(false);
  let stateJson = $derived(JSON.stringify({ checked }, null, 2));
<\/script>

<Switch bind:checked description={'켜면 30초마다 결과를 갱신합니다.'}>{'자동 새로고침'}</Switch>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
`,en:`<script lang="ts">
  import { CodeBlock, Switch } from 'soya-ui';

  let checked = $state(false);
  let stateJson = $derived(JSON.stringify({ checked }, null, 2));
<\/script>

<Switch bind:checked description={'Refresh results every 30 seconds when enabled.'}
  >{'Automatic refresh'}</Switch
>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
`},table:{ko:`<script lang="ts">
  import { Button, CodeBlock, Table } from 'soya-ui';
  import type { TableColumn, TableRow, TableSort } from 'soya-ui';

  let rows = $derived<TableRow[]>([
    {
      id: '1048',
      name: '검색 색인 검증',
      status: '성공',
      records: 1240,
    },
    {
      id: '1047',
      name: '권한 스냅샷',
      status: '실행 중',
      records: 392,
    },
    {
      id: '1045',
      name: '메타 정합성',
      status: '오류',
      records: 0,
    },
  ]);
  let columns = $derived<TableColumn[]>([
    { key: 'name', label: '작업', sortable: true },
    { key: 'status', label: '상태' },
    { key: 'records', label: '처리 건수', align: 'end', sortable: true },
  ]);
  let selected = $state<string[]>([]);
  let sort = $state<TableSort>({ key: 'name', direction: 'asc' });
  let density = $state<'comfortable' | 'compact'>('comfortable');
  let stateJson = $derived(JSON.stringify({ selected, sort, density }, null, 2));
<\/script>

<div class="table-example">
  <Table
    {rows}
    {columns}
    {density}
    rowKey={(row) => String(row.id)}
    selectable
    bind:selected
    {sort}
    onsort={(next) => (sort = next)}
    caption={'최근 작업'}
    selectColumnLabel={'행 선택'}
    rowSelectLabel={(row, index) => \`\${index + 1}번째 행 선택\`}
    emptyLabel={'표시할 작업이 없습니다.'}
  />
  <Button
    size="sm"
    variant="secondary"
    onclick={() => (density = density === 'comfortable' ? 'compact' : 'comfortable')}
  >
    {density === 'comfortable' ? '컴팩트 밀도 보기' : '기본 밀도 보기'}
  </Button>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  .table-example {
    display: grid;
    justify-items: start;
    gap: var(--soya-space-3);
    inline-size: min(100%, 48rem);
  }
</style>
`,en:`<script lang="ts">
  import { Button, CodeBlock, Table } from 'soya-ui';
  import type { TableColumn, TableRow, TableSort } from 'soya-ui';

  let rows = $derived<TableRow[]>([
    {
      id: '1048',
      name: 'Search index validation',
      status: 'Success',
      records: 1240,
    },
    {
      id: '1047',
      name: 'Permission snapshot',
      status: 'Running',
      records: 392,
    },
    {
      id: '1045',
      name: 'Metadata consistency',
      status: 'Error',
      records: 0,
    },
  ]);
  let columns = $derived<TableColumn[]>([
    { key: 'name', label: 'Job', sortable: true },
    { key: 'status', label: 'Status' },
    { key: 'records', label: 'Records', align: 'end', sortable: true },
  ]);
  let selected = $state<string[]>([]);
  let sort = $state<TableSort>({ key: 'name', direction: 'asc' });
  let density = $state<'comfortable' | 'compact'>('comfortable');
  let stateJson = $derived(JSON.stringify({ selected, sort, density }, null, 2));
<\/script>

<div class="table-example">
  <Table
    {rows}
    {columns}
    {density}
    rowKey={(row) => String(row.id)}
    selectable
    bind:selected
    {sort}
    onsort={(next) => (sort = next)}
    caption={'Recent jobs'}
    selectColumnLabel={'Select rows'}
    rowSelectLabel={(row, index) => \`Select row \${index + 1}\`}
    emptyLabel={'No jobs to display.'}
  />
  <Button
    size="sm"
    variant="secondary"
    onclick={() => (density = density === 'comfortable' ? 'compact' : 'comfortable')}
  >
    {density === 'comfortable' ? 'Use compact density' : 'Use comfortable density'}
  </Button>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  .table-example {
    display: grid;
    justify-items: start;
    gap: var(--soya-space-3);
    inline-size: min(100%, 48rem);
  }
</style>
`},tabs:{ko:`<script lang="ts">
  import { Badge, CodeBlock, Tabs } from 'soya-ui';
  import type { CodeTokenLine } from 'soya-ui';

  let value = $state('summary');
  let stateJson = $derived(JSON.stringify({ value }, null, 2));
  const rawSource = JSON.stringify({ selected: 6, success: 5 }, null, 2);
  let highlightedLines = $state<CodeTokenLine[] | undefined>(undefined);

  $effect(() => {
    let current = true;
    void import('soya-ui/code-block/shiki')
      .then(async ({ highlightCode }) => {
        const lines = await highlightCode(rawSource, 'json');
        if (current) highlightedLines = lines;
      })
      .catch(() => {
        if (current) highlightedLines = undefined;
      });
    return () => {
      current = false;
    };
  });
<\/script>

{#snippet summary()}<p>
    {'선택된 작업 6건 중 5건이 성공했습니다.'}
  </p>{/snippet}
{#snippet diagnostics()}<p>
    <Badge tone="warning">{'경고 1건'}</Badge>
    {'오래 걸린 색인 단계를 확인하세요.'}
  </p>{/snippet}
{#snippet raw()}<CodeBlock
    code={rawSource}
    language="json"
    label={'원본 결과'}
    copyLabel={'원본 결과 복사'}
    copiedLabel={'원본 결과 복사됨'}
    copyErrorLabel={'원본 결과를 복사할 수 없음'}
    {highlightedLines}
  />{/snippet}

<Tabs
  class="tabs-example"
  bind:value
  label={'작업 결과 탭'}
  items={[
    { value: 'summary', label: '요약', content: summary },
    { value: 'diagnostics', label: '진단', content: diagnostics },
    { value: 'raw', label: '원본', content: raw },
  ]}
/>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style>
  :global(.tabs-example .soya-tabs__content) {
    padding-block-start: var(--soya-space-4);
  }
  :global(.tabs-example .soya-tabs__content > :first-child) {
    margin-block-start: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Badge, CodeBlock, Tabs } from 'soya-ui';
  import type { CodeTokenLine } from 'soya-ui';

  let value = $state('summary');
  let stateJson = $derived(JSON.stringify({ value }, null, 2));
  const rawSource = JSON.stringify({ selected: 6, success: 5 }, null, 2);
  let highlightedLines = $state<CodeTokenLine[] | undefined>(undefined);

  $effect(() => {
    let current = true;
    void import('soya-ui/code-block/shiki')
      .then(async ({ highlightCode }) => {
        const lines = await highlightCode(rawSource, 'json');
        if (current) highlightedLines = lines;
      })
      .catch(() => {
        if (current) highlightedLines = undefined;
      });
    return () => {
      current = false;
    };
  });
<\/script>

{#snippet summary()}<p>
    {'Five of six selected jobs succeeded.'}
  </p>{/snippet}
{#snippet diagnostics()}<p>
    <Badge tone="warning">{'1 warning'}</Badge>
    {'Review the slow indexing step.'}
  </p>{/snippet}
{#snippet raw()}<CodeBlock
    code={rawSource}
    language="json"
    label={'Raw result'}
    copyLabel={'Copy raw result'}
    copiedLabel={'Raw result copied'}
    copyErrorLabel={'Unable to copy raw result'}
    {highlightedLines}
  />{/snippet}

<Tabs
  class="tabs-example"
  bind:value
  label={'Job result tabs'}
  items={[
    { value: 'summary', label: 'Summary', content: summary },
    { value: 'diagnostics', label: 'Diagnostics', content: diagnostics },
    { value: 'raw', label: 'Raw', content: raw },
  ]}
/>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style>
  :global(.tabs-example .soya-tabs__content) {
    padding-block-start: var(--soya-space-4);
  }
  :global(.tabs-example .soya-tabs__content > :first-child) {
    margin-block-start: 0;
  }
</style>
`},"tag-input":{ko:`<script lang="ts">
  import { CodeBlock, TagInput } from 'soya-ui';
  let values = $state(['검색', '권한']);
  let disabled = $state(false);
  let readonly = $state(false);
  let stateJson = $derived(JSON.stringify({ values, disabled, readonly }, null, 2));
<\/script>

<div class="example-stack">
  <TagInput
    bind:values
    label={'검색 결과에 적용할 태그'}
    name="tags"
    placeholder={'태그를 입력하고 Enter'}
    removeLabel={(tag) => \`\${tag} 삭제\`}
    {disabled}
    {readonly}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, TagInput } from 'soya-ui';
  let values = $state(['Search', 'Permissions']);
  let disabled = $state(false);
  let readonly = $state(false);
  let stateJson = $derived(JSON.stringify({ values, disabled, readonly }, null, 2));
<\/script>

<div class="example-stack">
  <TagInput
    bind:values
    label={'Tags applied to search results'}
    name="tags"
    placeholder={'Enter a tag and press Enter'}
    removeLabel={(tag) => \`Remove \${tag}\`}
    {disabled}
    {readonly}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},textarea:{ko:`<script lang="ts">
  import { CodeBlock, Textarea } from 'soya-ui';
  let value = $state('재현 조건과 기대 결과를 기록하세요.');
  let resize = $state<'none' | 'vertical' | 'both'>('vertical');
  let invalid = $state(false);
  let stateJson = $derived(
    JSON.stringify({ value, resize, invalid, characterCount: value.length }, null, 2),
  );
<\/script>

<div class="example-stack">
  <Textarea
    bind:value
    {resize}
    {invalid}
    rows={4}
    aria-label={'작업 메모'}
    placeholder={'재현 조건과 기대 결과를 입력하세요'}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Textarea } from 'soya-ui';
  let value = $state('Record the reproduction steps and expected result.');
  let resize = $state<'none' | 'vertical' | 'both'>('vertical');
  let invalid = $state(false);
  let stateJson = $derived(
    JSON.stringify({ value, resize, invalid, characterCount: value.length }, null, 2),
  );
<\/script>

<div class="example-stack">
  <Textarea
    bind:value
    {resize}
    {invalid}
    rows={4}
    aria-label={'Job notes'}
    placeholder={'Enter reproduction steps and expected results'}
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"theme-provider":{ko:`<script lang="ts">
  import { Card, CodeBlock, ThemeProvider, ThemeToggle, useTheme } from 'soya-ui';
  const parentTheme = useTheme();

  let modeLabels = $derived({
    light: '라이트',
    dark: '다크',
    system: '시스템',
  });
  let presetLabels = $derived({
    neutral: '중립',
    blue: '파랑',
    violet: '보라',
    green: '초록',
  });
<\/script>

{#key \`\${parentTheme.mode}-\${parentTheme.preset}-\${parentTheme.density}\`}
  <ThemeProvider
    scope="local"
    initialMode={parentTheme.mode}
    initialPreset={parentTheme.preset}
    density={parentTheme.density}
    persist={false}
    class="example-full-theme-stage theme-example-stage"
  >
    {#snippet children(theme)}
      <Card padding="comfortable"
        ><div class="example-stack">
          <strong>{presetLabels[theme.preset]} · {modeLabels[theme.mode]}</strong>
          <ThemeToggle
            showPreset
            modeLabel={'색상 모드'}
            lightLabel={'라이트'}
            darkLabel={'다크'}
            systemLabel={'시스템'}
            presetLabel={'색상 프리셋'}
            neutralLabel={'중립'}
            blueLabel={'파랑'}
            violetLabel={'보라'}
            greenLabel={'초록'}
          />
        </div></Card
      >

      <CodeBlock
        code={JSON.stringify(
          {
            scope: theme.scope,
            mode: theme.mode,
            effectiveMode: theme.effectiveMode,
            preset: theme.preset,
            density: theme.density,
            template: theme.template ?? null,
          },
          null,
          2,
        )}
        language="json"
        label={'현재 상태'}
        copy={false}
      />
    {/snippet}
  </ThemeProvider>
{/key}

<style lang="scss">
  :global(.theme-example-stage) {
    inline-size: 100%;
    min-inline-size: 0;
    background: var(--soya-background);
    color: var(--soya-foreground);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { Card, CodeBlock, ThemeProvider, ThemeToggle, useTheme } from 'soya-ui';
  const parentTheme = useTheme();

  let modeLabels = $derived({
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  });
  let presetLabels = $derived({
    neutral: 'Neutral',
    blue: 'Blue',
    violet: 'Violet',
    green: 'Green',
  });
<\/script>

{#key \`\${parentTheme.mode}-\${parentTheme.preset}-\${parentTheme.density}\`}
  <ThemeProvider
    scope="local"
    initialMode={parentTheme.mode}
    initialPreset={parentTheme.preset}
    density={parentTheme.density}
    persist={false}
    class="example-full-theme-stage theme-example-stage"
  >
    {#snippet children(theme)}
      <Card padding="comfortable"
        ><div class="example-stack">
          <strong>{presetLabels[theme.preset]} · {modeLabels[theme.mode]}</strong>
          <ThemeToggle
            showPreset
            modeLabel={'Color mode'}
            lightLabel={'Light'}
            darkLabel={'Dark'}
            systemLabel={'System'}
            presetLabel={'Color preset'}
            neutralLabel={'Neutral'}
            blueLabel={'Blue'}
            violetLabel={'Violet'}
            greenLabel={'Green'}
          />
        </div></Card
      >

      <CodeBlock
        code={JSON.stringify(
          {
            scope: theme.scope,
            mode: theme.mode,
            effectiveMode: theme.effectiveMode,
            preset: theme.preset,
            density: theme.density,
            template: theme.template ?? null,
          },
          null,
          2,
        )}
        language="json"
        label={'Current state'}
        copy={false}
      />
    {/snippet}
  </ThemeProvider>
{/key}

<style lang="scss">
  :global(.theme-example-stage) {
    inline-size: 100%;
    min-inline-size: 0;
    background: var(--soya-background);
    color: var(--soya-foreground);
  }

  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"theme-toggle":{ko:`<script lang="ts">
  import { CodeBlock, ThemeProvider, ThemeToggle, useTheme } from 'soya-ui';
  const parentTheme = useTheme();
<\/script>

{#key \`\${parentTheme.mode}-\${parentTheme.preset}-\${parentTheme.density}\`}
  <ThemeProvider
    scope="local"
    initialMode={parentTheme.mode}
    initialPreset={parentTheme.preset}
    density={parentTheme.density}
    persist={false}
    class="example-full-theme-stage theme-example-stage"
  >
    {#snippet children(theme)}
      <ThemeToggle
        showPreset
        modeLabel={'색상 모드'}
        lightLabel={'라이트'}
        darkLabel={'다크'}
        systemLabel={'시스템'}
        presetLabel={'색상 프리셋'}
        neutralLabel={'중립'}
        blueLabel={'파랑'}
        violetLabel={'보라'}
        greenLabel={'초록'}
      />

      <CodeBlock
        code={JSON.stringify(
          {
            scope: theme.scope,
            mode: theme.mode,
            effectiveMode: theme.effectiveMode,
            preset: theme.preset,
            density: theme.density,
            template: theme.template ?? null,
          },
          null,
          2,
        )}
        language="json"
        label={'현재 상태'}
        copy={false}
      />
    {/snippet}
  </ThemeProvider>
{/key}

<style lang="scss">
  :global(.theme-example-stage) {
    inline-size: 100%;
    min-inline-size: 0;
    background: var(--soya-background);
    color: var(--soya-foreground);
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, ThemeProvider, ThemeToggle, useTheme } from 'soya-ui';
  const parentTheme = useTheme();
<\/script>

{#key \`\${parentTheme.mode}-\${parentTheme.preset}-\${parentTheme.density}\`}
  <ThemeProvider
    scope="local"
    initialMode={parentTheme.mode}
    initialPreset={parentTheme.preset}
    density={parentTheme.density}
    persist={false}
    class="example-full-theme-stage theme-example-stage"
  >
    {#snippet children(theme)}
      <ThemeToggle
        showPreset
        modeLabel={'Color mode'}
        lightLabel={'Light'}
        darkLabel={'Dark'}
        systemLabel={'System'}
        presetLabel={'Color preset'}
        neutralLabel={'Neutral'}
        blueLabel={'Blue'}
        violetLabel={'Violet'}
        greenLabel={'Green'}
      />

      <CodeBlock
        code={JSON.stringify(
          {
            scope: theme.scope,
            mode: theme.mode,
            effectiveMode: theme.effectiveMode,
            preset: theme.preset,
            density: theme.density,
            template: theme.template ?? null,
          },
          null,
          2,
        )}
        language="json"
        label={'Current state'}
        copy={false}
      />
    {/snippet}
  </ThemeProvider>
{/key}

<style lang="scss">
  :global(.theme-example-stage) {
    inline-size: 100%;
    min-inline-size: 0;
    background: var(--soya-background);
    color: var(--soya-foreground);
  }
</style>
`},timeline:{ko:`<script lang="ts">
  import { Badge, Card, Timeline } from 'soya-ui';

  let milestones = $derived([
    {
      id: 'released',
      date: '2026-09-28',
      dateLabel: '2026년 9월 28일',
      title: '첫 공개 릴리스',
      description: 'Soya UI 컴포넌트와 문서를 공개했습니다.',
    },
    {
      id: 'preview',
      date: '2026-09-24',
      dateLabel: '2026년 9월 24일',
      title: '구성 요소 검증',
      description: '조합 예제와 반응형 화면을 점검했습니다.',
    },
  ]);
<\/script>

<Timeline label={'릴리스 이력'} class="timeline-example">
  {#each milestones as milestone, index (milestone.id)}
    <li id={milestone.id}>
      <Card padding="compact">
        <div class="milestone-meta">
          <strong>{milestone.title}</strong>
          {#if index === 0}<Badge tone="info">{'최신'}</Badge>{/if}
        </div>
        <time datetime={milestone.date}>{milestone.dateLabel}</time>
        <p>{milestone.description}</p>
      </Card>
    </li>
  {/each}
</Timeline>

<style lang="scss">
  :global(.timeline-example) {
    inline-size: min(100%, 38rem);
  }

  .milestone-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--soya-space-2);
  }

  time {
    display: block;
    margin-block-start: var(--soya-space-2);
    color: var(--soya-text-secondary);
    font-size: var(--soya-type-body-sm-size);
  }

  p {
    margin: var(--soya-space-2) 0 0;
    color: var(--soya-text-secondary);
  }
</style>
`,en:`<script lang="ts">
  import { Badge, Card, Timeline } from 'soya-ui';

  let milestones = $derived([
    {
      id: 'released',
      date: '2026-09-28',
      dateLabel: 'September 28, 2026',
      title: 'First public release',
      description: 'Published Soya UI components and documentation.',
    },
    {
      id: 'preview',
      date: '2026-09-24',
      dateLabel: 'September 24, 2026',
      title: 'Component validation',
      description: 'Checked composition examples and responsive layouts.',
    },
  ]);
<\/script>

<Timeline label={'Release history'} class="timeline-example">
  {#each milestones as milestone, index (milestone.id)}
    <li id={milestone.id}>
      <Card padding="compact">
        <div class="milestone-meta">
          <strong>{milestone.title}</strong>
          {#if index === 0}<Badge tone="info">{'Latest'}</Badge>{/if}
        </div>
        <time datetime={milestone.date}>{milestone.dateLabel}</time>
        <p>{milestone.description}</p>
      </Card>
    </li>
  {/each}
</Timeline>

<style lang="scss">
  :global(.timeline-example) {
    inline-size: min(100%, 38rem);
  }

  .milestone-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--soya-space-2);
  }

  time {
    display: block;
    margin-block-start: var(--soya-space-2);
    color: var(--soya-text-secondary);
    font-size: var(--soya-type-body-sm-size);
  }

  p {
    margin: var(--soya-space-2) 0 0;
    color: var(--soya-text-secondary);
  }
</style>
`},"toast-provider":{ko:`<script lang="ts">
  import { onDestroy } from 'svelte';
  import { Button, CodeBlock, ToastProvider, Toaster, createToastState } from 'soya-ui';
  import type { ToastState } from 'soya-ui';
  type Policy = 'queue' | 'dismiss-oldest';
  let policy = $state<Policy>('queue');
  let capacity = $state(2);
  let activeState = $state.raw<ToastState>(
    createToastState({ maxVisible: 2, defaultDuration: 12000, overflow: 'queue' }),
  );
  let stateJson = $derived(
    JSON.stringify(
      {
        policy,
        capacity,
        visible: activeState.items.map(({ id, title, tone }) => ({ id, title, tone })),
      },
      null,
      2,
    ),
  );
  function addOverflowSet() {
    activeState.clear();
    for (let index = 0; index < capacity + 1; index += 1) {
      activeState.push({
        title: \`\${index + 1}번째 알림\`,
        description: \`예제 알림 \${index + 1}\`,
        tone: index === capacity ? 'warning' : 'info',
      });
    }
  }
  onDestroy(() => activeState.destroy());
<\/script>

{#key activeState}
  <ToastProvider state={activeState}>
    <div class="example-stack toast-policy-example">
      <div class="example-row">
        <Button onclick={addOverflowSet}>{\`알림 \${capacity + 1}개 추가\`}</Button>
        <Button
          variant="secondary"
          disabled={!activeState.items.length}
          onclick={() => activeState.items[0] && activeState.dismiss(activeState.items[0].id)}
        >
          {'가장 오래된 표시 중 알림 닫기'}
        </Button>
      </div>
      <Toaster label={\`\${policy} 알림\`} closeLabel={(title) => \`\${title} 닫기\`} />
    </div>

    <CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
  </ToastProvider>
{/key}

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
  }
  .example-row > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
</style>
`,en:`<script lang="ts">
  import { onDestroy } from 'svelte';
  import { Button, CodeBlock, ToastProvider, Toaster, createToastState } from 'soya-ui';
  import type { ToastState } from 'soya-ui';
  type Policy = 'queue' | 'dismiss-oldest';
  let policy = $state<Policy>('queue');
  let capacity = $state(2);
  let activeState = $state.raw<ToastState>(
    createToastState({ maxVisible: 2, defaultDuration: 12000, overflow: 'queue' }),
  );
  let stateJson = $derived(
    JSON.stringify(
      {
        policy,
        capacity,
        visible: activeState.items.map(({ id, title, tone }) => ({ id, title, tone })),
      },
      null,
      2,
    ),
  );
  function addOverflowSet() {
    activeState.clear();
    for (let index = 0; index < capacity + 1; index += 1) {
      activeState.push({
        title: \`Notification \${index + 1}\`,
        description: \`Sample notification \${index + 1}\`,
        tone: index === capacity ? 'warning' : 'info',
      });
    }
  }
  onDestroy(() => activeState.destroy());
<\/script>

{#key activeState}
  <ToastProvider state={activeState}>
    <div class="example-stack toast-policy-example">
      <div class="example-row">
        <Button onclick={addOverflowSet}>{\`Add \${capacity + 1} notifications\`}</Button>
        <Button
          variant="secondary"
          disabled={!activeState.items.length}
          onclick={() => activeState.items[0] && activeState.dismiss(activeState.items[0].id)}
        >
          {'Dismiss the oldest visible notification'}
        </Button>
      </div>
      <Toaster label={\`\${policy} notifications\`} closeLabel={(title) => \`Dismiss \${title}\`} />
    </div>

    <CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
  </ToastProvider>
{/key}

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
  }
  .example-row > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
</style>
`},toaster:{ko:`<script lang="ts">
  import { onDestroy } from 'svelte';
  import { Button, CodeBlock, ToastProvider, Toaster, createToastState } from 'soya-ui';
  import type { ToastPosition, ToastTone } from 'soya-ui';
  const toastState = createToastState({ defaultDuration: 6000 });
  let position = $state<ToastPosition>('bottom-end');
  let tone = $state<ToastTone>('success');
  let showProgress = $state(true);
  let autoDismiss = $state(true);
  let dismissible = $state(true);
  let stateJson = $derived(
    JSON.stringify(
      {
        position,
        tone,
        showProgress,
        autoDismiss,
        dismissible,
        notifications: toastState.items.map(({ id, title, tone: itemTone }) => ({
          id,
          title,
          tone: itemTone,
        })),
      },
      null,
      2,
    ),
  );
  onDestroy(() => toastState.destroy());
<\/script>

<ToastProvider state={toastState}>
  <div class="example-stack">
    <div class="example-row">
      <Button
        onclick={() =>
          toastState.push({
            title: '예제 알림',
            description: '선택한 색상과 동작을 적용했습니다.',
            tone,
            duration: 6000,
            showProgress,
            autoDismiss,
            dismissible,
          })}>{'설정한 알림 표시'}</Button
      >
      <Button
        variant="danger"
        onclick={() =>
          toastState.push({
            title: '작업 실패',
            description: '예제 데이터 스키마를 확인하세요.',
            tone: 'danger',
            duration: 0,
            showProgress: false,
            autoDismiss: false,
            dismissible: true,
          })}>{'고정 알림 표시'}</Button
      >
      <Button variant="ghost" onclick={() => toastState.clear()}>{'알림 모두 지우기'}</Button>
    </div>
    <Toaster label={'예제 알림'} closeLabel={(title) => \`\${title} 닫기\`} {position} />
  </div>

  <CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
</ToastProvider>

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
  }
  .example-row > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
</style>
`,en:`<script lang="ts">
  import { onDestroy } from 'svelte';
  import { Button, CodeBlock, ToastProvider, Toaster, createToastState } from 'soya-ui';
  import type { ToastPosition, ToastTone } from 'soya-ui';
  const toastState = createToastState({ defaultDuration: 6000 });
  let position = $state<ToastPosition>('bottom-end');
  let tone = $state<ToastTone>('success');
  let showProgress = $state(true);
  let autoDismiss = $state(true);
  let dismissible = $state(true);
  let stateJson = $derived(
    JSON.stringify(
      {
        position,
        tone,
        showProgress,
        autoDismiss,
        dismissible,
        notifications: toastState.items.map(({ id, title, tone: itemTone }) => ({
          id,
          title,
          tone: itemTone,
        })),
      },
      null,
      2,
    ),
  );
  onDestroy(() => toastState.destroy());
<\/script>

<ToastProvider state={toastState}>
  <div class="example-stack">
    <div class="example-row">
      <Button
        onclick={() =>
          toastState.push({
            title: 'Sample notification',
            description: 'The selected tone and behavior are applied.',
            tone,
            duration: 6000,
            showProgress,
            autoDismiss,
            dismissible,
          })}>{'Show configured notification'}</Button
      >
      <Button
        variant="danger"
        onclick={() =>
          toastState.push({
            title: 'Job failed',
            description: 'Check the sample data schema.',
            tone: 'danger',
            duration: 0,
            showProgress: false,
            autoDismiss: false,
            dismissible: true,
          })}>{'Show persistent notification'}</Button
      >
      <Button variant="ghost" onclick={() => toastState.clear()}>{'Clear notifications'}</Button>
    </div>
    <Toaster
      label={'Example notifications'}
      closeLabel={(title) => \`Dismiss \${title}\`}
      {position}
    />
  </div>

  <CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
</ToastProvider>

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }

  .example-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--soya-space-3);
  }
  .example-row > :global(*) {
    min-inline-size: 0;
    max-inline-size: 100%;
  }
</style>
`},toggle:{ko:`<script lang="ts">
  import { CodeBlock, Toggle } from 'soya-ui';
  import type { ComponentSize } from 'soya-ui';
  let pressed = $state(false);
  let disabled = $state(false);
  let variant = $state<'ghost' | 'outline'>('outline');
  let size = $state<ComponentSize>('md');
  let stateJson = $derived(JSON.stringify({ pressed, variant, size, disabled }, null, 2));
<\/script>

<div class="example-stack">
  <Toggle bind:pressed {variant} {size} {disabled}>{'중요 표시'}</Toggle>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Toggle } from 'soya-ui';
  import type { ComponentSize } from 'soya-ui';
  let pressed = $state(false);
  let disabled = $state(false);
  let variant = $state<'ghost' | 'outline'>('outline');
  let size = $state<ComponentSize>('md');
  let stateJson = $derived(JSON.stringify({ pressed, variant, size, disabled }, null, 2));
<\/script>

<div class="example-stack">
  <Toggle bind:pressed {variant} {size} {disabled}>{'Mark important'}</Toggle>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},"toggle-group":{ko:`<script lang="ts">
  import { CodeBlock, ToggleGroup } from 'soya-ui';

  let viewItems = $derived([
    { value: 'list', label: '목록' },
    { value: 'board', label: '보드' },
    { value: 'timeline', label: '타임라인', disabled: true },
  ]);
  let fieldItems = $derived([
    { value: 'owner', label: '담당자' },
    { value: 'status', label: '상태' },
    { value: 'updated', label: '수정일' },
  ]);
  let view = $state<string | string[]>('list');
  let fields = $state<string | string[]>(['owner', 'status']);
  let stateJson = $derived(JSON.stringify({ view, fields }, null, 2));
<\/script>

<div class="example-stack">
  <ToggleGroup bind:value={view} items={viewItems} label={'결과 보기 방식'} name="view" />
  <ToggleGroup
    type="multiple"
    bind:value={fields}
    items={fieldItems}
    label={'표시할 메타 정보'}
    name="fields"
  />
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, ToggleGroup } from 'soya-ui';

  let viewItems = $derived([
    { value: 'list', label: 'List' },
    { value: 'board', label: 'Board' },
    { value: 'timeline', label: 'Timeline', disabled: true },
  ]);
  let fieldItems = $derived([
    { value: 'owner', label: 'Owner' },
    { value: 'status', label: 'Status' },
    { value: 'updated', label: 'Updated' },
  ]);
  let view = $state<string | string[]>('list');
  let fields = $state<string | string[]>(['owner', 'status']);
  let stateJson = $derived(JSON.stringify({ view, fields }, null, 2));
<\/script>

<div class="example-stack">
  <ToggleGroup bind:value={view} items={viewItems} label={'Result view'} name="view" />
  <ToggleGroup
    type="multiple"
    bind:value={fields}
    items={fieldItems}
    label={'Metadata to display'}
    name="fields"
  />
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .example-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: var(--soya-space-4);
    inline-size: min(100%, 32rem);
    min-inline-size: 0;
  }
</style>
`},tooltip:{ko:`<script lang="ts">
  import { CodeBlock, Icon, IconButton, Tooltip } from 'soya-ui';
  import type { TooltipProps } from 'soya-ui';
  let disabled = $state(false);
  let viewed = $state(false);
  let side = $state<NonNullable<TooltipProps['side']>>('top');
  let align = $state<NonNullable<TooltipProps['align']>>('center');
  let sideOffset = $state(2);
  let stateJson = $derived(JSON.stringify({ disabled, viewed, side, align, sideOffset }, null, 2));
<\/script>

<Tooltip content={'작업 ID와 실행 정보를 확인합니다.'} {disabled} {side} {align} {sideOffset}
  >{#snippet children(props)}<IconButton
      {...props}
      label={viewed ? '작업 정보 확인됨' : '작업 정보 보기'}
      variant="secondary"
      {disabled}
      aria-pressed={viewed}
      onclick={() => (viewed = true)}
      ><Icon name={viewed ? 'check' : 'info'} size="1rem" /></IconButton
    >{/snippet}</Tooltip
>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />
`,en:`<script lang="ts">
  import { CodeBlock, Icon, IconButton, Tooltip } from 'soya-ui';
  import type { TooltipProps } from 'soya-ui';
  let disabled = $state(false);
  let viewed = $state(false);
  let side = $state<NonNullable<TooltipProps['side']>>('top');
  let align = $state<NonNullable<TooltipProps['align']>>('center');
  let sideOffset = $state(2);
  let stateJson = $derived(JSON.stringify({ disabled, viewed, side, align, sideOffset }, null, 2));
<\/script>

<Tooltip content={'View the job ID and run details.'} {disabled} {side} {align} {sideOffset}
  >{#snippet children(props)}<IconButton
      {...props}
      label={viewed ? 'Job details viewed' : 'View job details'}
      variant="secondary"
      {disabled}
      aria-pressed={viewed}
      onclick={() => (viewed = true)}
      ><Icon name={viewed ? 'check' : 'info'} size="1rem" /></IconButton
    >{/snippet}</Tooltip
>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />
`},trace:{ko:`<script lang="ts">
  import { CodeBlock, Icon, Trace } from 'soya-ui';
  import type { TraceStatus } from 'soya-ui';
  let status = $state<TraceStatus>('running');
  let open = $state(true);
  let disabled = $state(false);
  let statusOptions = $derived([
    { value: 'queued', label: '대기 중' },
    { value: 'running', label: '실행 중' },
    { value: 'success', label: '완료' },
    { value: 'error', label: '오류' },
  ]);
  let currentStatusLabel = $derived(
    statusOptions.find((option) => option.value === status)?.label ?? status,
  );
  let stateJson = $derived(JSON.stringify({ status, open, disabled }, null, 2));
  let requestJson = $derived(
    JSON.stringify({ query: 'deployment checklist', sources: ['docs', 'tasks'] }, null, 2),
  );
<\/script>

<div class="trace-preview">
  <Trace title={'요청 분석'} status="success" statusLabel={'완료'}>
    {#snippet leading()}<Icon name="check" size="1rem" />{/snippet}
    {#snippet description()}{'검색 의도와 범위를 확인했습니다.'}{/snippet}
  </Trace>

  <Trace title={'관련 문서 검색'} {status} statusLabel={currentStatusLabel} bind:open {disabled}>
    {#snippet leading()}<Icon name="search" size="1rem" />{/snippet}
    {#snippet description()}{'문서와 작업에서 근거를 수집합니다.'}{/snippet}
    {#snippet trailing()}1.8s{/snippet}
    <CodeBlock
      code={requestJson}
      language="json"
      label={'검색 요청'}
      copy={false}
      lineNumbers={false}
    />
  </Trace>

  <Trace title={'응답 작성'} status="queued" statusLabel={'대기 중'}>
    {#snippet leading()}<Icon name="history" size="1rem" />{/snippet}
    {#snippet description()}{'검색 단계가 끝나면 시작합니다.'}{/snippet}
  </Trace>
</div>

<CodeBlock code={stateJson} language="json" label={'현재 상태'} copy={false} />

<style lang="scss">
  .trace-preview {
    display: grid;
    align-content: center;
    gap: var(--soya-space-2);
    inline-size: min(100%, 42rem);
  }
</style>
`,en:`<script lang="ts">
  import { CodeBlock, Icon, Trace } from 'soya-ui';
  import type { TraceStatus } from 'soya-ui';
  let status = $state<TraceStatus>('running');
  let open = $state(true);
  let disabled = $state(false);
  let statusOptions = $derived([
    { value: 'queued', label: 'Queued' },
    { value: 'running', label: 'Running' },
    { value: 'success', label: 'Success' },
    { value: 'error', label: 'Error' },
  ]);
  let currentStatusLabel = $derived(
    statusOptions.find((option) => option.value === status)?.label ?? status,
  );
  let stateJson = $derived(JSON.stringify({ status, open, disabled }, null, 2));
  let requestJson = $derived(
    JSON.stringify({ query: 'deployment checklist', sources: ['docs', 'tasks'] }, null, 2),
  );
<\/script>

<div class="trace-preview">
  <Trace title={'Analyze request'} status="success" statusLabel={'Success'}>
    {#snippet leading()}<Icon name="check" size="1rem" />{/snippet}
    {#snippet description()}{'Identified search intent and scope.'}{/snippet}
  </Trace>

  <Trace
    title={'Search related documents'}
    {status}
    statusLabel={currentStatusLabel}
    bind:open
    {disabled}
  >
    {#snippet leading()}<Icon name="search" size="1rem" />{/snippet}
    {#snippet description()}{'Collecting evidence from documents and tasks.'}{/snippet}
    {#snippet trailing()}1.8s{/snippet}
    <CodeBlock
      code={requestJson}
      language="json"
      label={'Search request'}
      copy={false}
      lineNumbers={false}
    />
  </Trace>

  <Trace title={'Compose response'} status="queued" statusLabel={'Queued'}>
    {#snippet leading()}<Icon name="history" size="1rem" />{/snippet}
    {#snippet description()}{'Starts when search is complete.'}{/snippet}
  </Trace>
</div>

<CodeBlock code={stateJson} language="json" label={'Current state'} copy={false} />

<style lang="scss">
  .trace-preview {
    display: grid;
    align-content: center;
    gap: var(--soya-space-2);
    inline-size: min(100%, 42rem);
  }
</style>
`}},$u=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),ed=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),td=l(`<div class="example-layout-shell"><!></div>`);function nd(e,t){H(t,!0);let n=e=>{var t=$u(),n=L(t),r=L(n),i=L(r);{let e=A(()=>s(`동기화 상태`,`Synchronization status`)),t=A(()=>s(`예제 데이터만 사용하며 운영 시스템에는 연결하지 않습니다.`,`This example uses sample data and does not connect to production systems.`));qe(i,{get title(){return z(e)},get description(){return z(t)},get tone(){return z(c)}})}N(r),N(n);var a=E(n,2),l=L(a);{let e=A(()=>s(`현재 상태`,`Current state`));Q(l,{get code(){return z(f)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},i=e=>{var t=ed(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return l},get invalid(){return i()},get value(){return z(c)},set value(e){D(c,e,!0)}})},t=A(()=>s(`톤`,`Tone`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>s(`옵션`,`Options`)]),o(e,t)},a=w(t,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}let c=R(`info`),l=[`info`,`success`,`warning`,`danger`].map(e=>({value:e,label:e})),u=R(70),f=A(()=>JSON.stringify({tone:z(c)},null,2));var p=td(),m=L(p);{let e=A(()=>s(`예제 미리보기`,`Example preview`)),t=A(()=>s(`예제 옵션`,`Example options`));K(m,{class:`example-layout`,get primary(){return n},get secondary(){return i},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(u)},set size(e){D(u,e,!0)}})}N(p),o(e,p),r()}var rd=l(`<p class="dialog-note svelte-at7wz7"> </p>`),id=l(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`);function ad(e,i){H(i,!0);let a=w(i,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}let c=R(!1),l=R(`idle`),f=A(()=>JSON.stringify({open:z(c),status:z(l)},null,2));async function p(){await new Promise(e=>setTimeout(e,700)),D(l,`deleted`)}var m=id(),h=L(m),g=L(h),_=L(g);{let e=(e,r=u)=>{W(e,se(r,{variant:`danger`,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>s(`삭제 확인 열기`,`Open delete confirmation`)]),o(e,i)},$$slots:{default:!0}}))},r=A(()=>s(`선택한 예제 실행을 삭제할까요?`,`Delete the selected sample run?`)),i=A(()=>s(`검색 품질 검증 결과와 연결된 임시 비교 기록도 함께 제거됩니다. 이 문서 예시는 실제 데이터를 변경하지 않습니다.`,`Temporary comparison records linked to the validation result will also be removed. This documentation example does not change real data.`)),a=A(()=>s(`계속 보관`,`Keep it`)),l=A(()=>s(`예제 실행 삭제`,`Delete sample run`)),f=A(()=>s(`삭제하는 중...`,`Deleting...`)),m=A(()=>s(`삭제하지 못했습니다. 다시 시도하세요.`,`Unable to delete. Try again.`));mc(_,{get title(){return z(r)},get description(){return z(i)},get cancelLabel(){return z(a)},get actionLabel(){return z(l)},get pendingLabel(){return z(f)},get errorLabel(){return z(m)},actionTone:`danger`,onconfirm:p,get open(){return z(c)},set open(e){D(c,e,!0)},trigger:e,children:(e,t)=>{var n=rd(),r=L(n);N(n),V(e=>d(r,`${e??``}: run-1048`),[()=>s(`삭제 대상`,`Delete target`)]),o(e,n)},$$slots:{trigger:!0,default:!0}})}N(g),N(h);var v=E(h,2),y=L(v);{let e=A(()=>s(`현재 상태`,`Current state`));Q(y,{get code(){return z(f)},language:`json`,get label(){return z(e)},copy:!1})}N(v),N(m),o(e,m),r()}var od=l(`<p class="svelte-1sli503"> </p>`),sd=l(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack accordion-example svelte-1sli503"><!></div></div> <div class="example-feedback"><!></div></div>`);function cd(e,t){let n=e=>{var t=od(),n=L(t,!0);N(t),V(e=>d(n,e),[()=>s(`검색 결과, 권한 판정, 색인 시각을 한 실행 단위에서 비교합니다.`,`Compare search results, permission decisions, and indexing time in one run.`)]),o(e,t)},r=e=>{var t=od(),n=L(t,!0);N(t),V(e=>d(n,e),[()=>s(`예제 결과는 로컬 세션 동안만 유지되며 외부 서비스로 전송되지 않습니다.`,`Sample results remain only for the local session and are not sent to external services.`)]),o(e,t)},i=e=>{var t=od(),n=L(t,!0);N(t),V(e=>d(n,e),[()=>s(`비활성 항목의 내용입니다.`,`This content belongs to a disabled item.`)]),o(e,t)},a=w(t,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}let c=R(`scope`),l=A(()=>JSON.stringify({value:z(c)},null,2));var u=sd(),f=L(u),p=L(f),m=L(p);{let e=A(()=>[{value:`scope`,title:s(`어떤 결과를 비교하나요?`,`Which results are compared?`),content:n},{value:`retention`,title:s(`기관별 권한 스냅샷과 검색 결과를 얼마나 오래 보관하나요?`,`How long are organization permission snapshots and search results retained?`),content:r},{value:`unavailable`,title:s(`운영 데이터 연결`,`Production data connection`),content:i,disabled:!0}]);yc(m,{headingLevel:3,get items(){return z(e)},get value(){return z(c)},set value(e){D(c,e,!0)}})}N(p),N(f);var h=E(f,2),g=L(h);{let e=A(()=>s(`현재 상태`,`Current state`));Q(g,{get code(){return z(l)},language:`json`,get label(){return z(e)},copy:!1})}N(h),N(u),o(e,u)}var ld=l(`<div class="aspect-ratio-example__content svelte-bbk60m" role="img"><span> </span></div>`),ud=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),dd=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),fd=l(`<div class="example-layout-shell"><!></div>`);function pd(e,t){let n=e=>{var t=ud(),n=L(t);Ml(L(n),{class:`aspect-ratio-example`,get ratio(){return z(l)},children:(e,t)=>{var n=ld(),r=L(n),i=L(r,!0);N(r),N(n),V((e,t)=>{k(n,`aria-label`,e),d(i,t)},[()=>a(`산 풍경`,`Mountain landscape`),()=>a(`미디어 미리보기`,`Media preview`)]),o(e,n)},$$slots:{default:!0}}),N(n);var r=E(n,2),i=L(r);{let e=A(()=>a(`현재 상태`,`Current state`));Q(i,{get code(){return z(f)},language:`json`,get label(){return z(e)},copy:!1})}N(r),N(t),o(e,t)},r=e=>{var t=dd(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return z(u)},get invalid(){return i()},get value(){return z(s)},set value(e){D(s,e,!0)}})},t=A(()=>a(`비율`,`Ratio`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>a(`옵션`,`Options`)]),o(e,t)},i=w(t,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=R(`wide`),c=R(70),l=A(()=>z(s)===`square`?1:z(s)===`portrait`?3/4:16/9),u=A(()=>[{value:`wide`,label:a(`와이드 16:9`,`Wide 16:9`)},{value:`square`,label:a(`정사각형 1:1`,`Square 1:1`)},{value:`portrait`,label:a(`세로 3:4`,`Portrait 3:4`)}]),f=A(()=>JSON.stringify({ratio:z(l)},null,2));var p=fd(),m=L(p);{let e=A(()=>a(`예제 미리보기`,`Example preview`)),t=A(()=>a(`예제 옵션`,`Example options`));K(m,{class:`example-layout`,get primary(){return n},get secondary(){return r},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(c)},set size(e){D(c,e,!0)}})}N(p),o(e,p)}var md=e=>{var t=hd();o(e,t)},hd=l(`<span class="file-preview svelte-nw5f36">PDF</span>`),gd=l(`<p> </p>`),_d=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),vd=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),yd=l(`<div class="example-layout-shell"><!></div>`);function bd(e,t){H(t,!0);let n=e=>{var t=_d(),n=L(t),r=L(n),i=L(r),a=e=>{var t=gd(),n=L(t,!0);N(t),V(e=>d(n,e),[()=>s(`첨부가 목록에서 제거되었습니다.`,`The attachment was removed from the list.`)]),o(e,t)},u=e=>{{let t=A(()=>s(`검색-품질-보고서.pdf`,`search-quality-report.pdf`)),n=A(()=>s(`PDF · 2.4 MB`,`PDF · 2.4 MB`)),r=A(()=>s(`다시 시도`,`Retry`)),i=A(()=>s(`첨부 삭제`,`Remove attachment`));Bl(e,{get name(){return z(t)},get description(){return z(n)},get status(){return z(c)},progress:62,get preview(){return md},statusLabel:e=>({ready:s(`업로드 준비`,`Ready to upload`),uploading:s(`업로드 중`,`Uploading`),success:s(`업로드 완료`,`Upload complete`),error:s(`업로드 실패`,`Upload failed`)})[e],get retryLabel(){return z(r)},get removeLabel(){return z(i)},onretry:()=>D(c,`uploading`),onremove:()=>D(l,!0)})}};M(i,e=>{z(l)?e(a):e(u,-1)}),N(r),N(n);var f=E(n,2),m=L(f);{let e=A(()=>s(`현재 상태`,`Current state`));Q(m,{get code(){return z(p)},language:`json`,get label(){return z(e)},copy:!1})}N(f),N(t),o(e,t)},i=e=>{var t=vd(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return f},get invalid(){return i()},onvaluechange:()=>D(l,!1),get value(){return z(c)},set value(e){D(c,e,!0)}})},t=A(()=>s(`업로드 상태`,`Upload status`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>s(`옵션`,`Options`)]),o(e,t)},a=w(t,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}let c=R(`uploading`),l=R(!1),u=R(70),f=[`ready`,`uploading`,`success`,`error`].map(e=>({value:e,label:e})),p=A(()=>JSON.stringify({status:z(c),progress:62,removed:z(l)},null,2));var m=yd(),h=L(m);{let e=A(()=>s(`예제 미리보기`,`Example preview`)),t=A(()=>s(`예제 옵션`,`Example options`));K(h,{class:`example-layout`,get primary(){return n},get secondary(){return i},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(u)},set size(e){D(u,e,!0)}})}N(m),o(e,m),r()}var xd=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack avatar-example svelte-1oy7nse"><!></div></div> <div class="example-feedback"><!></div></div>`),Sd=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!> <!></div>`),Cd=l(`<div class="example-layout-shell"><!></div>`);function wd(e,i){H(i,!0);let a=e=>{var t=xd(),n=L(t),r=L(n),i=L(r);{let e=A(()=>z(f)?u:void 0);We(i,{get src(){return z(e)},alt:`Alex Morgan`,fallback:`AM`,get size(){return z(p)},get shape(){return z(m)}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>l(`현재 상태`,`Current state`));Q(s,{get code(){return z(v)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},s=e=>{var r=Sd(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return g},get invalid(){return i()},get value(){return z(p)},set value(e){D(p,e,!0)}})},t=A(()=>l(`크기`,`Size`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var c=E(s,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return _},get invalid(){return i()},get value(){return z(m)},set value(e){D(m,e,!0)}})},t=A(()=>l(`형태`,`Shape`));G(c,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var u=E(c,2);Oe(u,{get checked(){return z(f)},set checked(e){D(f,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`이미지 표시`,`Show image`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=`data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"%3E%3Crect width="96" height="96" fill="%237c6ee6"/%3E%3Ccircle cx="48" cy="38" r="18" fill="%23fff"/%3E%3Cpath d="M18 92c4-22 16-32 30-32s26 10 30 32" fill="%23fff"/%3E%3C/svg%3E`,f=R(!0),p=R(`md`),m=R(`circle`),h=R(70),g=[`sm`,`md`,`lg`].map(e=>({value:e,label:e})),_=[`circle`,`square`].map(e=>({value:e,label:e})),v=A(()=>JSON.stringify({showImage:z(f),size:z(p),shape:z(m)},null,2));var y=Cd(),b=L(y);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(b,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(h)},set size(e){D(h,e,!0)}})}N(y),o(e,y),r()}var Td=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><div><!></div></div></div> <div class="example-feedback"><!></div></div>`),Ed=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),Dd=l(`<div class="example-layout-shell"><!></div>`);function Od(e,i){H(i,!0);let a=e=>{var r=Td(),i=L(r),a=L(i),s=L(a),c=L(s);ke(c,{get tone(){return z(u)},get rounded(){return z(f)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`검증 완료`,`Validation complete`)]),o(e,i)},$$slots:{default:!0}}),N(s),N(a),N(i);var p=E(i,2),m=L(p);{let e=A(()=>l(`현재 상태`,`Current state`));Q(m,{get code(){return z(h)},language:`json`,get label(){return z(e)},copy:!1})}N(p),N(r),o(e,r)},s=e=>{var r=Ed(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return p},get invalid(){return i()},get value(){return z(u)},set value(e){D(u,e,!0)}})},t=A(()=>l(`톤`,`Tone`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var c=E(s,2);we(c,{get checked(){return z(f)},set checked(e){D(f,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`둥근 모양`,`Rounded shape`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(`success`),f=R(!1),p=[`neutral`,`info`,`success`,`warning`,`danger`].map(e=>({value:e,label:e})),m=R(70),h=A(()=>JSON.stringify({tone:z(u),rounded:z(f)},null,2));var g=Dd(),_=L(g);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(_,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(m)},set size(e){D(m,e,!0)}})}N(g),o(e,g),r()}var kd=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),Ad=l(`<!> <!>`,1),jd=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),Md=l(`<div class="example-layout-shell"><!></div>`);function Nd(e,i){H(i,!0);let a=e=>{var t=kd(),n=L(t),r=L(n);{let e=A(()=>l(`최근 7일 완료한 작업`,`Completed tasks over seven days`)),t=A(()=>l(`막대의 높이는 일별 완료 작업 수입니다.`,`Bars show completed jobs per day.`));Re(r,{get data(){return z(p)},get label(){return z(e)},get description(){return z(t)},height:200,showValues:!0})}N(n);var i=E(n,2),a=L(i);{let e=A(()=>l(`현재 상태`,`Current state`));Q(a,{get code(){return z(m)},language:`json`,get label(){return z(e)},copy:!1})}N(i),N(t),o(e,t)},s=e=>{var r=jd(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=A(()=>l(`조회 기간`,`Reporting period`));ze(s,{get label(){return z(e)},attached:!1,children:(e,r)=>{var i=Ad(),a=B(i);{let e=A(()=>z(u)===`week`?`primary`:`secondary`),r=A(()=>z(u)===`week`);W(a,{size:`sm`,get variant(){return z(e)},get"aria-pressed"(){return z(r)},onclick:()=>D(u,`week`),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`이번 주`,`This week`)]),o(e,i)},$$slots:{default:!0}})}var s=E(a,2);{let e=A(()=>z(u)===`month`?`primary`:`secondary`),r=A(()=>z(u)===`month`);W(s,{size:`sm`,get variant(){return z(e)},get"aria-pressed"(){return z(r)},onclick:()=>D(u,`month`),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`이번 달`,`This month`)]),o(e,i)},$$slots:{default:!0}})}o(e,i)},$$slots:{default:!0}})}N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(`week`),f=R(70),p=A(()=>(z(u)===`week`?[42,56,49,73,66,88,94]:[56,72,64,81,77,96,108]).map((e,t)=>({label:String(t+1),value:e}))),m=A(()=>JSON.stringify({period:z(u),data:z(p)},null,2));var h=Md(),g=L(h);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(g,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(f)},set size(e){D(f,e,!0)}})}N(h),o(e,h),r()}var Pd=l(`<div class="example-preview-main"><div id="workspace" class="example-stack breadcrumb-example svelte-15mp0qm"><span id="project" hidden=""></span> <!></div></div>`);function Fd(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}let i=A(()=>[{label:r(`작업 공간`,`Workspace`),href:`#workspace`},{label:r(`검색 품질 검증과 매우 긴 기관별 권한 비교`,`Search validation and a very long organization permission comparison`),href:`#project`},{label:r(`run-1048 상세`,`run-1048 details`),current:!0}]);var a=Pd(),s=L(a),c=E(L(s),2);{let e=A(()=>r(`현재 위치`,`Current location`));In(c,{get items(){return z(i)},get label(){return z(e)},separator:`›`})}N(s),N(a),o(e,a)}var Id=e=>{var t=Ld();o(e,t)},Ld=l(`<time datetime="2026-09-24T14:32:00+09:00">14:32</time>`),Rd=l(`<p> </p>`),zd=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="bubble-preview svelte-1adpraj"><!></div></div> <div class="example-feedback"><!></div></div>`),Bd=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),Vd=l(`<div class="example-layout-shell"><!></div>`);function Hd(e,t){H(t,!0);let n=e=>{var t=zd(),n=L(t),r=L(n),i=L(r);{let e=A(()=>s(`검색 검토 메시지`,`Search review message`));Gl(i,{get side(){return z(c)},get tone(){return z(l)},get label(){return z(e)},get footer(){return Id},children:(e,t)=>{var n=Rd(),r=L(n,!0);N(n),V(e=>d(r,e),[()=>s(`기관별 권한 결과를 비교했고 차이가 있는 두 항목을 표시했습니다.`,`I compared organization permissions and marked the two differing items.`)]),o(e,n)},$$slots:{default:!0}})}N(r),N(n);var a=E(n,2),u=L(a);{let e=A(()=>s(`현재 상태`,`Current state`));Q(u,{get code(){return z(m)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},i=e=>{var t=Bd(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return f},get invalid(){return i()},get value(){return z(c)},set value(e){D(c,e,!0)}})},t=A(()=>s(`방향`,`Side`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var a=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return p},get invalid(){return i()},get value(){return z(l)},set value(e){D(l,e,!0)}})},t=A(()=>s(`톤`,`Tone`));G(a,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>s(`옵션`,`Options`)]),o(e,t)},a=w(t,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}let c=R(`outgoing`),l=R(`primary`),u=R(70),f=[`incoming`,`outgoing`].map(e=>({value:e,label:e})),p=[`neutral`,`primary`].map(e=>({value:e,label:e})),m=A(()=>JSON.stringify({side:z(c),tone:z(l)},null,2));var h=Vd(),g=L(h);{let e=A(()=>s(`예제 미리보기`,`Example preview`)),t=A(()=>s(`예제 옵션`,`Example options`));K(g,{class:`example-layout`,get primary(){return n},get secondary(){return i},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(u)},set size(e){D(u,e,!0)}})}N(h),o(e,h),r()}var Ud=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),Wd=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!> <!> <!></div>`),Gd=l(`<div class="example-layout-shell"><!></div>`);function Kd(e,i){H(i,!0);let a=e=>{var r=Ud(),i=L(r),a=L(i),s=L(a);W(s,{get variant(){return z(u)},get size(){return z(f)},get fullWidth(){return z(p)},get loading(){return z(m)},onclick:()=>D(h,z(h)+1),children:(e,r)=>{t();var i=n();V(e=>d(i,`${e??``} · ${z(h)??``}`),[()=>l(`작업 실행`,`Run task`)]),o(e,i)},$$slots:{default:!0}}),N(a),N(i);var c=E(i,2),g=L(c);{let e=A(()=>l(`현재 상태`,`Current state`));Q(g,{get code(){return z(y)},language:`json`,get label(){return z(e)},copy:!1})}N(c),N(r),o(e,r)},s=e=>{var r=Wd(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return g},get invalid(){return i()},get value(){return z(u)},set value(e){D(u,e,!0)}})},t=A(()=>l(`모양`,`Variant`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var c=E(s,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return _},get invalid(){return i()},get value(){return z(f)},set value(e){D(f,e,!0)}})},t=A(()=>l(`크기`,`Size`));G(c,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var h=E(c,2);Oe(h,{get checked(){return z(p)},set checked(e){D(p,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`전체 너비`,`Full width`)]),o(e,i)},$$slots:{default:!0}});var v=E(h,2);Oe(v,{get checked(){return z(m)},set checked(e){D(m,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`로딩`,`Loading`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(`primary`),f=R(`md`),p=R(!1),m=R(!1),h=R(0),g=[`primary`,`secondary`,`ghost`,`danger`].map(e=>({value:e,label:e})),_=[`sm`,`md`,`lg`].map(e=>({value:e,label:e})),v=R(70),y=A(()=>JSON.stringify({variant:z(u),size:z(f),fullWidth:z(p),loading:z(m),clicks:z(h)},null,2));var b=Gd(),x=L(b);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(x,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(v)},set size(e){D(v,e,!0)}})}N(b),o(e,b),r()}var qd=l(`<!> <!> <!>`,1),Jd=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),Yd=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),Xd=l(`<div class="example-layout-shell"><!></div>`);function Zd(e,r){let i=e=>{var r=Jd(),i=L(r),a=L(i),s=L(a);{let e=A(()=>c(`문서 편집 행동`,`Document editing actions`));ze(s,{get label(){return z(e)},attached:!0,get equalWidth(){return z(u)},children:(e,r)=>{var i=qd(),a=B(i);W(a,{variant:`secondary`,onclick:()=>D(l,`preview`),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`미리보기`,`Preview`)]),o(e,i)},$$slots:{default:!0}});var s=E(a,2);W(s,{onclick:()=>D(l,`save`),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`저장`,`Save`)]),o(e,i)},$$slots:{default:!0}});var u=E(s,2);W(u,{variant:`danger`,disabled:!0,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`배포`,`Deploy`)]),o(e,i)},$$slots:{default:!0}}),o(e,i)},$$slots:{default:!0}})}N(a),N(i);var f=E(i,2),m=L(f);{let e=A(()=>c(`현재 상태`,`Current state`));Q(m,{get code(){return z(p)},language:`json`,get label(){return z(e)},copy:!1})}N(f),N(r),o(e,r)},a=e=>{var r=Yd(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);Oe(s,{get checked(){return z(u)},set checked(e){D(u,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`버튼 너비 균등하게 맞추기`,`Make button widths equal`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(`none`),u=R(!0),f=R(70),p=A(()=>JSON.stringify({action:z(l),equalWidth:z(u)},null,2));var m=Xd(),h=L(m);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(h,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(f)},set size(e){D(f,e,!0)}})}N(m),o(e,m)}var Qd=l(`<h3> </h3> <p> </p>`,1),$d=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),ef=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),tf=l(`<div class="example-layout-shell"><!></div>`);function nf(e,i){H(i,!0);let a=e=>{var t=$d(),n=L(t),r=L(n),i=L(r);Ae(i,{get padding(){return z(u)},get elevated(){return z(f)},children:(e,t)=>{var n=Qd(),r=B(n),i=L(r,!0);N(r);var a=E(r,2),s=L(a,!0);N(a),V((e,t)=>{d(i,e),d(s,t)},[()=>l(`색인 작업`,`Indexing task`),()=>l(`중립 배경과 일관된 간격으로 관련 정보를 묶습니다.`,`Group related information with a neutral surface and consistent spacing.`)]),o(e,n)},$$slots:{default:!0}}),N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>l(`현재 상태`,`Current state`));Q(s,{get code(){return z(h)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},s=e=>{var r=ef(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return p},get invalid(){return i()},get value(){return z(u)},set value(e){D(u,e,!0)}})},t=A(()=>l(`안쪽 여백`,`Padding`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var c=E(s,2);Oe(c,{get checked(){return z(f)},set checked(e){D(f,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`높임 효과`,`Elevated`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(`comfortable`),f=R(!1),p=[`none`,`compact`,`comfortable`].map(e=>({value:e,label:e})),m=R(70),h=A(()=>JSON.stringify({padding:z(u),elevated:z(f)},null,2));var g=tf(),_=L(g);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(_,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(m)},set size(e){D(m,e,!0)}})}N(g),o(e,g),r()}var rf=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main calendar-example svelte-16gl1p7"><!></div> <div class="example-feedback"><!></div></div>`),af=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),of=l(`<div class="example-layout-shell"><!></div>`);function sf(e,t){H(t,!0);let n=e=>{var t=rf(),n=L(t),r=L(n);{let e=A(()=>s(`ko-KR`,`en-US`)),t=A(()=>Number(s(`1`,`0`))),n=A(()=>s(`배포 날짜`,`Deployment dates`)),i=A(()=>s(`이전 달`,`Previous month`)),a=A(()=>s(`다음 달`,`Next month`));kn(r,{get mode(){return z(u)},get locale(){return z(e)},get weekStartsOn(){return z(t)},min:new Date(2026,8,3),max:new Date(2026,9,20),isDateDisabled:e=>e.getDay()===0,get label(){return z(n)},get previousMonthLabel(){return z(i)},get nextMonthLabel(){return z(a)},get value(){return z(f)},set value(e){D(f,e,!0)},get month(){return z(p)},set month(e){D(p,e,!0)}})}N(n);var i=E(n,2),a=L(i);{let e=A(()=>s(`현재 상태`,`Current state`));Q(a,{get code(){return z(g)},language:`json`,get label(){return z(e)},copy:!1})}N(i),N(t),o(e,t)},i=e=>{var t=af(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get value(){return z(u)},get options(){return z(h)},onvaluechange:_,get invalid(){return i()}})},t=A(()=>s(`선택 방식`,`Selection mode`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>s(`옵션`,`Options`)]),o(e,t)},a=w(t,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}function c(e){if(!e)return null;let t=String(e.getMonth()+1).padStart(2,`0`),n=String(e.getDate()).padStart(2,`0`);return`${e.getFullYear()}-${t}-${n}`}function l(e){return e instanceof Date?c(e):Array.isArray(e)?e.map(c):e?{start:c(e.start),end:c(e.end)}:null}let u=R(`range`),f=R(P({start:new Date(2026,8,8),end:new Date(2026,8,12)})),p=R(P(new Date(2026,8,1))),m=R(70),h=A(()=>[{value:`single`,label:s(`하나`,`Single`)},{value:`multiple`,label:s(`여러 개`,`Multiple`)},{value:`range`,label:s(`범위`,`Range`)}]),g=A(()=>JSON.stringify({mode:z(u),month:c(z(p)),value:l(z(f))},null,2));function _(e){D(u,e,!0),D(f,z(u)===`single`?new Date(2026,8,10):z(u)===`multiple`?[new Date(2026,8,8),new Date(2026,8,12)]:{start:new Date(2026,8,8),end:new Date(2026,8,12)},!0)}var v=of(),y=L(v);{let e=A(()=>s(`예제 미리보기`,`Example preview`)),t=A(()=>s(`예제 옵션`,`Example options`));K(y,{class:`example-layout`,get primary(){return n},get secondary(){return i},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(m)},set size(e){D(m,e,!0)}})}N(v),o(e,v),r()}var cf=l(`<strong> </strong> <p> </p>`,1),lf=l(`<div class="example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`);function uf(e,t){let n=e=>{Ae(e,{class:`carousel-card`,children:(e,t)=>{var n=cf(),r=B(n),i=L(r,!0);N(r);var a=E(r,2),c=L(a,!0);N(a),V((e,t)=>{d(i,e),d(c,t)},[()=>s(`검색 품질`,`Search quality`),()=>s(`정확도 94%`,`94% accuracy`)]),o(e,n)},$$slots:{default:!0}})},r=e=>{Ae(e,{class:`carousel-card`,children:(e,t)=>{var n=cf(),r=B(n),i=L(r,!0);N(r);var a=E(r,2),c=L(a,!0);N(a),V((e,t)=>{d(i,e),d(c,t)},[()=>s(`권한 검증`,`Permission checks`),()=>s(`실패 0건`,`No failures`)]),o(e,n)},$$slots:{default:!0}})},i=e=>{Ae(e,{class:`carousel-card`,children:(e,t)=>{var n=cf(),r=B(n),i=L(r,!0);N(r);var a=E(r,2),c=L(a,!0);N(a),V((e,t)=>{d(i,e),d(c,t)},[()=>s(`색인 상태`,`Index status`),()=>s(`최신 상태`,`Up to date`)]),o(e,n)},$$slots:{default:!0}})},a=w(t,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}let c=R(0),l=A(()=>JSON.stringify({index:z(c)},null,2));var u=lf(),f=L(u),p=L(f);{let e=A(()=>s(`검증 결과 요약`,`Validation result summaries`)),t=A(()=>s(`이전 결과`,`Previous result`)),a=A(()=>s(`다음 결과`,`Next result`)),o=A(()=>[{id:`search`,content:n},{id:`access`,content:r},{id:`indexing`,content:i}]);Yl(p,{get label(){return z(e)},get previousLabel(){return z(t)},get nextLabel(){return z(a)},slideLabel:(e,t)=>s(`${t}개 결과 중 ${e+1}번째`,`Result ${e+1} of ${t}`),get items(){return z(o)},get index(){return z(c)},set index(e){D(c,e,!0)}})}N(f);var m=E(f,2),h=L(m);{let e=A(()=>s(`현재 상태`,`Current state`));Q(h,{get code(){return z(l)},language:`json`,get label(){return z(e)},copy:!1})}N(m),N(u),o(e,u)}var df=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),ff=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),pf=l(`<div class="example-layout-shell"><!></div>`);function mf(e,r){let i=e=>{var r=df(),i=L(r),a=L(i),s=L(a);{let e=A(()=>c(`결과를 비교할 때 권한 필터를 적용합니다.`,`Apply permission filters when comparing results.`));Oe(s,{get description(){return z(e)},get invalid(){return z(u)},get checked(){return z(l)},set checked(e){D(l,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`권한 검사 포함`,`Include permission checks`)]),o(e,i)},$$slots:{default:!0}})}N(a),N(i);var f=E(i,2),m=L(f);{let e=A(()=>c(`현재 상태`,`Current state`));Q(m,{get code(){return z(p)},language:`json`,get label(){return z(e)},copy:!1})}N(f),N(r),o(e,r)},a=e=>{var r=ff(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);Oe(s,{get checked(){return z(u)},set checked(e){D(u,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`오류 상태`,`Invalid`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(!0),u=R(!1),f=R(70),p=A(()=>JSON.stringify({checked:z(l),invalid:z(u)},null,2));var m=pf(),h=L(m);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(h,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(f)},set size(e){D(f,e,!0)}})}N(m),o(e,m)}var hf=l(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`);function gf(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}let i=R(`#2563EB`),a=A(()=>JSON.stringify({value:z(i)},null,2));var s=hf(),c=L(s),l=L(c),u=L(l);{let e=A(()=>r(`브랜드 색상`,`Brand color`)),t=A(()=>r(`브랜드 색상 선택`,`Choose brand color`));Se(u,{get label(){return z(e)},get pickerLabel(){return z(t)},name:`brand-color`,get value(){return z(i)},set value(e){D(i,e,!0)}})}N(l),N(c);var d=E(c,2),f=L(d);{let e=A(()=>r(`현재 상태`,`Current state`));Q(f,{get code(){return z(a)},language:`json`,get label(){return z(e)},copy:!1})}N(d),N(s),o(e,s)}var _f=l(`<ul class="svelte-16x5pkp"><li> </li> <li> </li> <li> </li></ul>`),vf=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack collapsible-example svelte-16x5pkp"><!></div></div> <div class="example-feedback"><!></div></div>`),yf=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),bf=l(`<div class="example-layout-shell"><!></div>`);function xf(e,r){let i=e=>{var r=vf(),i=L(r),a=L(i);Cc(L(a),{get disabled(){return z(f)},get open(){return z(l)},set open(e){D(l,e,!0)},trigger:(e,r=u)=>{W(e,se(r,{variant:`secondary`,class:`example-long-label`,children:(e,r)=>{t();var i=n();V((e,t)=>d(i,`${e??``}
              ${t??``}`),[()=>c(`진단 단계와 권한 판정 세부 정보`,`Diagnostic steps and permission details`),()=>z(l)?c(`접기`,`Collapse`):c(`펼치기`,`Expand`)]),o(e,i)},$$slots:{default:!0}}))},children:(e,t)=>{var n=_f(),r=L(n),i=L(r,!0);N(r);var a=E(r,2),s=L(a,!0);N(a);var l=E(a,2),u=L(l,!0);N(l),N(n),V((e,t,n)=>{d(i,e),d(s,t),d(u,n)},[()=>c(`검색 후보 1,240건 수집`,`Collected 1,240 search candidates`),()=>c(`PostgreSQL 권한 판정 864건 통과`,`864 candidates passed PostgreSQL authorization`),()=>c(`긴 설명을 포함한 프로젝트 메타데이터 정합성 확인 완료`,`Verified project metadata consistency, including long descriptions`)]),o(e,n)},$$slots:{trigger:!0,default:!0}}),N(a),N(i);var s=E(i,2),p=L(s);{let e=A(()=>c(`현재 상태`,`Current state`));Q(p,{get code(){return z(m)},language:`json`,get label(){return z(e)},copy:!1})}N(s),N(r),o(e,r)},a=e=>{var r=yf(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);Oe(s,{get checked(){return z(f)},set checked(e){D(f,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`상세 영역 비활성화`,`Disable details`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(!1),f=R(!1),p=R(70),m=A(()=>JSON.stringify({open:z(l),disabled:z(f)},null,2));var h=bf(),g=L(h);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(g,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(p)},set size(e){D(p,e,!0)}})}N(h),o(e,h)}var Sf=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="code-example svelte-ynfpeb"><!></div></div> <div class="example-feedback"><!></div></div>`),Cf=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <div class="example-option-group"><strong> </strong> <div class="example-row" role="group"></div></div> <!> <!> <!> <!> <div class="example-option-group"><strong> </strong> <div class="example-row" role="group"><!> <!> <!></div></div></div>`),wf=l(`<div class="example-layout-shell"><!></div>`);function Tf(i,a){H(a,!0);let s=t=>{var n=c(),r=B(n);e(r,()=>`${z(T)}-${C.preset}-${C.density}`,e=>{tt(e,{scope:`local`,get initialMode(){return z(T)},get initialPreset(){return C.preset},get density(){return C.density},persist:!1,class:`code-example-theme-stage`,children:(e,t=u)=>{var n=Sf(),r=L(n),i=L(r),a=L(i);{let e=A(()=>m(`${z(_)} 예제 코드`,`${z(_)} example code`)),t=A(()=>m(`원본 코드 복사`,`Copy original code`)),n=A(()=>m(`원본 코드 복사됨`,`Original code copied`)),r=A(()=>m(`원본 코드를 복사할 수 없음`,`Unable to copy original code`));Q(a,{get code(){return z(v)},get language(){return z(_)},get label(){return z(e)},get wrap(){return z(y)},get lineNumbers(){return z(b)},get startLine(){return z(S)},get copy(){return z(x)},get copyLabel(){return z(t)},get copiedLabel(){return z(n)},get copyErrorLabel(){return z(r)},get highlightedLines(){return z(O)}})}N(i),N(r);var s=E(r,2),c=L(s);{let e=A(()=>JSON.stringify({language:z(_),wrap:z(y),lineNumbers:z(b),copy:z(x),startLine:z(S),highlightState:z(te),mode:t().mode,effectiveMode:t().effectiveMode,preset:t().preset,density:t().density},null,2)),n=A(()=>m(`현재 상태`,`Current state`));Q(c,{get code(){return z(e)},language:`json`,get label(){return z(n)},copy:!1})}N(s),N(n),o(e,n)},$$slots:{default:!0}})}),o(t,n)},l=e=>{var r=Cf(),i=L(r),a=L(i,!0);N(i);var s=E(i,2),c=L(s),l=L(c,!0);N(c);var u=E(c,2);f(u,20,()=>g,e=>e,(e,r)=>{{let i=A(()=>z(_)===r?`primary`:`secondary`),a=A(()=>z(_)===r);W(e,{size:`sm`,get variant(){return z(i)},get"aria-pressed"(){return z(a)},onclick:()=>F(r),children:(e,i)=>{t();var a=n();V(()=>d(a,r)),o(e,a)},$$slots:{default:!0}})}}),N(u),N(s);var p=E(s,2);Oe(p,{get checked(){return z(y)},set checked(e){D(y,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>m(`긴 줄 줄바꿈`,`Wrap long lines`)]),o(e,i)},$$slots:{default:!0}});var h=E(p,2);Oe(h,{get checked(){return z(b)},set checked(e){D(b,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>m(`줄 번호 표시`,`Show line numbers`)]),o(e,i)},$$slots:{default:!0}});var v=E(h,2);Oe(v,{get checked(){return z(x)},set checked(e){D(x,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>m(`복사 버튼 표시`,`Show copy button`)]),o(e,i)},$$slots:{default:!0}});var C=E(v,2);{let e=A(()=>m(`시작 줄`,`Starting line`));Te(C,{get label(){return z(e)},min:1,max:99,get value(){return z(S)},set value(e){D(S,e,!0)}})}var w=E(C,2),ee=L(w),O=L(ee,!0);N(ee);var te=E(ee,2),j=L(te);{let e=A(()=>z(T)===`system`?`primary`:`secondary`),r=A(()=>z(T)===`system`);W(j,{size:`sm`,get variant(){return z(e)},get"aria-pressed"(){return z(r)},onclick:()=>D(T,`system`),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>m(`시스템`,`System`)]),o(e,i)},$$slots:{default:!0}})}var M=E(j,2);{let e=A(()=>z(T)===`light`?`primary`:`secondary`),r=A(()=>z(T)===`light`);W(M,{size:`sm`,get variant(){return z(e)},get"aria-pressed"(){return z(r)},onclick:()=>D(T,`light`),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>m(`라이트`,`Light`)]),o(e,i)},$$slots:{default:!0}})}var P=E(M,2);{let e=A(()=>z(T)===`dark`?`primary`:`secondary`),r=A(()=>z(T)===`dark`);W(P,{size:`sm`,get variant(){return z(e)},get"aria-pressed"(){return z(r)},onclick:()=>D(T,`dark`),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>m(`다크`,`Dark`)]),o(e,i)},$$slots:{default:!0}})}N(te),N(w),N(r),V((e,t,n,r,i)=>{d(a,e),d(l,t),k(u,`aria-label`,n),d(O,r),k(te,`aria-label`,i)},[()=>m(`옵션`,`Options`),()=>m(`언어`,`Language`),()=>m(`CodeBlock 언어`,`CodeBlock language`),()=>m(`로컬 테마`,`Local theme`),()=>m(`CodeBlock 로컬 테마`,`CodeBlock local theme`)]),o(e,r)},p=w(a,`locale`,3,`ko`);function m(e,t){return p()===`en`?t:e}let h=A(()=>({svelte:`<script lang="ts">\n  import { Button } from 'soya-ui';\n  let saved = $state(false);\n<\/script>\n\n<Button onclick={() => (saved = true)}>${m(`저장`,`Save`)}</Button>`,sql:`select task_srno, task_nm
from flow_task
where use_intt_id = $1
order by task_srno desc;`,json:JSON.stringify({task:m(`검색 색인 검증`,`Search index validation`),status:`ready`,records:1240},null,2),yaml:`sample: run-1048
status: ready
records: 1240`})),g=[`svelte`,`sql`,`json`,`yaml`],_=R(`svelte`),v=A(()=>z(h)[z(_)]),y=R(!1),b=R(!0),x=R(!0),S=R(1),C=Mt(),T=A(()=>C.mode),ee=R(70),O=R(void 0),te=R(`ready`),j=0,M=!1;async function P(e,t){let n=++j;D(te,`loading`);try{let{highlightCode:r}=await he(async()=>{let{highlightCode:e}=await import(`../chunks/CfZntF_6.js`);return{highlightCode:e}},__vite__mapDeps([0,1]),import.meta.url),i=await r(t,e);if(M||n!==j)return;D(O,i,!0),D(te,i?`applied`:`unsupported`,!0)}catch{if(M||n!==j)return;D(O,void 0),D(te,`missing`)}}function F(e){D(_,e,!0),P(e,z(h)[e])}ae(()=>(P(z(_),z(v)),()=>{M=!0,j+=1}));var ne=wf(),re=L(ne);{let e=A(()=>m(`예제 미리보기`,`Example preview`)),t=A(()=>m(`예제 옵션`,`Example options`));K(re,{class:`example-layout`,get primary(){return s},get secondary(){return l},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(ee)},set size(e){D(ee,e,!0)}})}N(ne),o(i,ne),r()}var Ef=l(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack combobox-example svelte-y7k2us"><!></div></div> <div class="example-feedback"><!></div></div>`);function Df(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}let i=A(()=>[{value:`search`,label:r(`통합 검색 품질 평가`,`Unified search quality evaluation`),description:r(`검색 결과와 권한 필터를 함께 검증합니다.`,`Validate search results and permission filters together.`)},{value:`index`,label:r(`전체 색인 정합성 확인`,`Full index consistency check`)},{value:`enterprise`,label:r(`엔터프라이즈 기관별 사용자 권한 동기화 및 검색 결과 비교`,`Enterprise user permission synchronization and search result comparison`),description:r(`긴 이름이 좁은 화면에서도 잘려서는 안 됩니다.`,`Long names must remain readable on narrow screens.`)},{value:`archived`,label:r(`보관된 프로젝트`,`Archived project`),disabled:!0}]),a=R(`search`),s=R(!1),c=A(()=>JSON.stringify({value:z(a),open:z(s)},null,2));var l=Ef(),u=L(l),d=L(u),f=L(d);{let e=(e,t)=>{let n=()=>(t?.()).id,o=()=>(t?.()).describedBy,c=()=>(t?.()).invalid;{let t=A(()=>r(`검증 프로젝트 검색`,`Search validation projects`)),l=A(()=>r(`프로젝트 선택`,`Select a project`)),u=A(()=>r(`프로젝트 선택 열기`,`Open project selection`)),d=A(()=>r(`프로젝트 이름 검색`,`Search project names`)),f=A(()=>r(`검색 결과가 없습니다.`,`No search results.`));cc(e,{get id(){return n()},get"aria-describedby"(){return o()},get"aria-label"(){return z(t)},get options(){return z(i)},get placeholder(){return z(l)},get triggerLabel(){return z(u)},get searchPlaceholder(){return z(d)},get emptyLabel(){return z(f)},get invalid(){return c()},get value(){return z(a)},set value(e){D(a,e,!0)},get open(){return z(s)},set open(e){D(s,e,!0)}})}},t=A(()=>r(`검증 프로젝트`,`Validation project`)),n=A(()=>r(`이름을 입력해 프로젝트를 검색합니다.`,`Type a name to search for a project.`));G(f,{get label(){return z(t)},get description(){return z(n)},required:!0,children:e,$$slots:{default:!0}})}N(d),N(u);var p=E(u,2),m=L(p);{let e=A(()=>r(`현재 상태`,`Current state`));Q(m,{get code(){return z(c)},language:`json`,get label(){return z(e)},copy:!1})}N(p),N(l),o(e,l)}var Of=l(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack command-example svelte-ivzbh0"><!></div></div> <div class="example-feedback"><!></div></div>`);function kf(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}let i=A(()=>[{value:`reindex`,label:r(`전체 검색 색인 다시 실행`,`Rerun the full search index`),group:r(`작업`,`Actions`),keywords:[`index`,`retry`],description:r(`현재 조건으로 새 실행을 만듭니다.`,`Create a new run with the current criteria.`)},{value:`compare`,label:r(`선택 결과 비교`,`Compare selected results`),group:r(`작업`,`Actions`),keywords:[`diff`],description:r(`두 실행의 순위와 권한 결과를 비교합니다.`,`Compare ranking and permission results from two runs.`)},{value:`audit`,label:r(`기관별 권한 스냅샷과 검색 결과의 긴 정합성 보고서 열기`,`Open the detailed organization permission and search consistency report`),group:r(`이동`,`Navigation`),keywords:[`permission`,`report`]},{value:`production`,label:r(`운영 데이터 삭제`,`Delete production data`),group:r(`제한됨`,`Restricted`),disabled:!0,description:r(`예제 문서에서는 사용할 수 없습니다.`,`Unavailable in the sample documentation.`)}]),a=R(``),s=R(``),c=A(()=>JSON.stringify({query:z(a),value:z(s)},null,2));var l=Of(),u=L(l),d=L(u),f=L(d);{let e=A(()=>r(`예제 명령 메뉴`,`Sample command menu`)),t=A(()=>r(`작업 또는 페이지 검색`,`Search actions or pages`)),n=A(()=>r(`일치하는 명령이 없습니다. 다른 검색어를 입력하세요.`,`No matching commands. Try another search term.`));nc(f,{get options(){return z(i)},get label(){return z(e)},get placeholder(){return z(t)},get emptyLabel(){return z(n)},loop:!0,get query(){return z(a)},set query(e){D(a,e,!0)},get value(){return z(s)},set value(e){D(s,e,!0)}})}N(d),N(u);var p=E(u,2),m=L(p);{let e=A(()=>r(`현재 상태`,`Current state`));Q(m,{get code(){return z(c)},language:`json`,get label(){return z(e)},copy:!1})}N(p),N(l),o(e,l)}var Af=l(`<div class="context-target svelte-89sb45"><strong> </strong> <span class="svelte-89sb45"> </span></div>`),jf=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack context-example svelte-89sb45"><!></div></div> <div class="example-feedback"><!></div></div>`),Mf=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),Nf=l(`<div class="example-layout-shell"><!></div>`);function Pf(e,r){let i=e=>{var t=Af(),n=L(t),r=L(n);N(n);var i=E(n,2),a=L(i,!0);N(i),N(t),V((e,t)=>{d(r,`${e??``} run-1048`),d(a,t)},[()=>f(`검색 색인 검증`,`Search index validation`),()=>f(`오른쪽 클릭, 길게 누르기 또는 아래 버튼으로 메뉴를 여세요.`,`Right-click, long-press, or use the button below to open the menu.`)]),o(e,t)},a=(e,r=u)=>{W(e,se(r,{variant:`secondary`,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>f(`작업 메뉴 열기`,`Open job menu`)]),o(e,i)},$$slots:{default:!0}}))},s=e=>{var t=jf(),n=L(t),r=L(n),s=L(r);{let e=A(()=>f(`작업 메뉴 열기`,`Open job menu`));il(s,{get items(){return z(p)},get children(){return i},get fallbackTrigger(){return a},get fallbackLabel(){return z(e)},get disabled(){return z(h)},onselect:e=>D(m,e.value,!0),get open(){return z(g)},set open(e){D(g,e,!0)}})}N(r),N(n);var c=E(n,2),l=L(c);{let e=A(()=>f(`현재 상태`,`Current state`));Q(l,{get code(){return z(v)},language:`json`,get label(){return z(e)},copy:!1})}N(c),N(t),o(e,t)},c=e=>{var r=Mf(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);W(s,{size:`sm`,variant:`secondary`,onclick:()=>D(h,!z(h)),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>z(h)?f(`메뉴 활성화`,`Enable menu`):f(`메뉴 비활성화`,`Disable menu`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>f(`옵션`,`Options`)]),o(e,r)},l=w(r,`locale`,3,`ko`);function f(e,t){return l()===`en`?t:e}let p=A(()=>[{value:`open`,label:f(`상세 열기`,`Open details`),description:f(`선택한 작업의 상세 패널을 엽니다.`,`Open the selected job details panel.`)},{value:`duplicate`,label:f(`조건 복제`,`Duplicate criteria`),shortcut:`⌘ D`},{value:`archive`,label:f(`완료 보관`,`Archive completed job`),disabled:!0},{value:`delete`,label:f(`예제 데이터 삭제`,`Delete sample data`),danger:!0}]),m=R(``),h=R(!1),g=R(!1),_=R(70),v=A(()=>JSON.stringify({open:z(g),selectedValue:z(m),disabled:z(h)},null,2));var y=Nf(),b=L(y);{let e=A(()=>f(`예제 미리보기`,`Example preview`)),t=A(()=>f(`예제 옵션`,`Example options`));K(b,{class:`example-layout`,get primary(){return s},get secondary(){return c},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(_)},set size(e){D(_,e,!0)}})}N(y),o(e,y)}var Ff=l(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack copy-example svelte-cmq5ai"><!> <div class="example-row"><!> <!></div></div></div> <div class="example-feedback"><!></div></div>`);function If(e,t){H(t,!0);let n=w(t,`locale`,3,`ko`);function i(e,t){return n()===`en`?t:e}let a=A(()=>JSON.stringify({task:i(`검색 색인 검증`,`Search index validation`),status:`ready`,scope:[`wiki`,`post`]},null,2)),s=R(`idle`),c=A(()=>JSON.stringify({status:z(s)},null,2)),l=R(void 0);re(()=>{let e=!0;return he(async()=>{let{highlightCode:e}=await import(`../chunks/CfZntF_6.js`);return{highlightCode:e}},__vite__mapDeps([0,1]),import.meta.url).then(async({highlightCode:t})=>{let n=await t(z(a),`json`);e&&D(l,n,!0)}).catch(()=>{e&&D(l,void 0)}),()=>{e=!1}});var u=Ff(),d=L(u),f=L(d),p=L(f);{let e=A(()=>i(`JSON 페이로드`,`JSON payload`));Q(p,{get code(){return z(a)},language:`json`,get label(){return z(e)},copy:!1,get highlightedLines(){return z(l)}})}var m=E(p,2),h=L(m);{let e=A(()=>i(`JSON 복사`,`Copy JSON`)),t=A(()=>i(`JSON 복사됨`,`JSON copied`)),n=A(()=>i(`복사할 수 없음`,`Unable to copy`));Fn(h,{get value(){return z(a)},get label(){return z(e)},get copiedLabel(){return z(t)},get errorLabel(){return z(n)},oncopy:()=>D(s,`copied`),onerror:()=>D(s,`error`)})}var g=E(h,2);{let e=A(()=>i(`비활성 복사`,`Disabled copy`));Fn(g,{get value(){return z(a)},get label(){return z(e)},disabled:!0})}N(m),N(f),N(d);var _=E(d,2),v=L(_);{let e=A(()=>i(`현재 상태`,`Current state`));Q(v,{get code(){return z(c)},language:`json`,get label(){return z(e)},copy:!1})}N(_),N(u),o(e,u),r()}var Lf=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack data-table-example svelte-1alqjdx"><!></div></div> <div class="example-feedback"><!></div></div>`),Rf=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),zf=l(`<div class="example-layout-shell"><!></div>`);function Bf(e,r){let i=e=>{var t=Lf(),n=L(t),r=L(n),i=L(r);{let e=A(()=>c(`예제 작업 목록`,`Sample job list`)),t=A(()=>c(`작업 검색`,`Search jobs`)),n=A(()=>c(`작업명·담당자·상태 검색`,`Search job, owner, or status`)),r=A(()=>c(`표시할 열`,`Visible columns`)),a=A(()=>c(`페이지당 행 수`,`Rows per page`)),o=A(()=>c(`표 페이지 이동`,`Table pagination`)),s=A(()=>c(`행 선택`,`Select rows`)),l=A(()=>c(`표시할 작업이 없습니다.`,`No jobs to display.`)),d=A(()=>c(`표시할 열을 선택하세요.`,`Choose at least one visible column.`)),f=A(()=>c(`이전 페이지`,`Previous page`)),x=A(()=>c(`다음 페이지`,`Next page`));Kc(i,{get rows(){return z(m)},get columns(){return z(u)},get density(){return z(p)},rowKey:e=>String(e.id),get caption(){return z(e)},selectable:!0,get searchLabel(){return z(t)},get searchPlaceholder(){return z(n)},get columnsLabel(){return z(r)},get pageSizeLabel(){return z(a)},get paginationLabel(){return z(o)},get selectColumnLabel(){return z(s)},rowSelectLabel:(e,t)=>c(`${t+1}번째 행 선택`,`Select row ${t+1}`),get emptyLabel(){return z(l)},get noColumnsLabel(){return z(d)},get previousPageLabel(){return z(f)},get nextPageLabel(){return z(x)},pageSizeOptions:[3,6],get query(){return z(h)},set query(e){D(h,e,!0)},get sort(){return z(g)},set sort(e){D(g,e,!0)},get page(){return z(_)},set page(e){D(_,e,!0)},get pageSize(){return z(v)},set pageSize(e){D(v,e,!0)},get selected(){return z(y)},set selected(e){D(y,e,!0)},get visibleColumns(){return z(b)},set visibleColumns(e){D(b,e,!0)}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>c(`현재 상태`,`Current state`));Q(s,{get code(){return z(S)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},a=e=>{var r=Rf(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);W(s,{size:`sm`,variant:`secondary`,onclick:()=>D(f,!z(f)),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>z(m).length?c(`빈 상태 보기`,`Show empty state`):c(`예제 데이터 복원`,`Restore sample data`)]),o(e,i)},$$slots:{default:!0}});var l=E(s,2);W(l,{size:`sm`,variant:`secondary`,onclick:()=>D(p,z(p)===`comfortable`?`compact`:`comfortable`,!0),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>z(p)===`comfortable`?c(`컴팩트 밀도 보기`,`Use compact density`):c(`기본 밀도 보기`,`Use comfortable density`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=A(()=>[{id:`1048`,name:c(`검색 색인 검증`,`Search index validation`),owner:`Alex`,status:c(`성공`,`Success`),records:1240},{id:`1047`,name:c(`기관별 권한 스냅샷 비교`,`Compare organization permission snapshots`),owner:`Jamie`,status:c(`실행 중`,`Running`),records:392},{id:`1046`,name:c(`매우 긴 Wiki 문서 경로와 댓글 관계 정합성 확인`,`Validate a very long wiki document path and comment relationship`),owner:`Taylor`,status:c(`대기`,`Queued`),records:218},{id:`1045`,name:c(`메타데이터 정합성`,`Metadata consistency`),owner:`Alex`,status:c(`오류`,`Error`),records:0},{id:`1044`,name:c(`통합 검색 재현`,`Reproduce unified search`),owner:`Jamie`,status:c(`성공`,`Success`),records:864},{id:`1043`,name:c(`파일 접근 경로 점검`,`Check file access paths`),owner:`Taylor`,status:c(`성공`,`Success`),records:96}]),u=A(()=>[{key:`name`,label:c(`작업`,`Job`),sortable:!0,searchable:!0,hideable:!1},{key:`owner`,label:c(`담당자`,`Owner`),sortable:!0,searchable:!0,hideable:!0},{key:`status`,label:c(`상태`,`Status`),searchable:!0,hideable:!0},{key:`records`,label:c(`처리 건수`,`Records`),align:`end`,sortable:!0,hideable:!0}]),f=R(!0),p=R(`comfortable`),m=A(()=>z(f)?z(l):[]),h=R(``),g=R(P({key:`records`,direction:`desc`})),_=R(1),v=R(3),y=R(P([])),b=R(P([`name`,`owner`,`status`,`records`])),x=R(70),S=A(()=>JSON.stringify({query:z(h),sort:z(g)??null,page:z(_),pageSize:z(v),selected:z(y),visibleColumns:z(b),rowCount:z(m).length,density:z(p)},null,2));var C=zf(),T=L(C);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(T,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(x)},set size(e){D(x,e,!0)}})}N(C),o(e,C)}var Vf=l(`<div class="example-stack"><!></div>`);function Hf(e,r){let i=e=>{ke(e,{tone:`success`,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>s(`정상`,`Healthy`)]),o(e,i)},$$slots:{default:!0}})},a=w(r,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}var c=Vf(),l=L(c);{let e=A(()=>s(`작업 상세`,`Job details`)),t=A(()=>[{term:s(`작업 ID`,`Job ID`),value:`run-1048`},{term:s(`상태`,`Status`),value:i},{term:s(`담당 범위`,`Scope`),value:s(`기관별 검색 권한과 매우 긴 Wiki 문서 경로의 정합성 검증`,`Validate organization search permissions and a very long Wiki document path`)},{term:s(`마지막 실행`,`Last run`),value:`2026-09-23 14:32 KST`}]);Dn(l,{get label(){return z(e)},columns:2,get items(){return z(t)}})}N(c),o(e,c)}var Uf=l(`<!><!>`,1),Wf=l(`<dl><div><dt> </dt> <dd>run-1048</dd></div> <div><dt> </dt> <dd>1,240</dd></div></dl>`),Gf=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),Kf=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),qf=l(`<div class="example-layout-shell"><!></div>`);function Jf(e,i){H(i,!0);let a=e=>{var r=Gf(),i=L(r),a=L(i);{let e=(e,r=u)=>{W(e,se(r,{variant:`secondary`,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`상세 열기`,`Open details`)]),o(e,i)},$$slots:{default:!0}}))},r=e=>{var r=Uf(),i=B(r);W(i,{variant:`secondary`,onclick:()=>D(f,!1),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`닫기`,`Close`)]),o(e,i)},$$slots:{default:!0}});var a=E(i);W(a,{onclick:()=>D(f,!1),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`확인`,`Confirm`)]),o(e,i)},$$slots:{default:!0}}),o(e,r)},i=A(()=>l(`작업 상세`,`Job details`)),s=A(()=>l(`선택한 예제 작업의 실행 정보를 확인합니다.`,`Review execution information for the selected sample job.`)),c=A(()=>l(`닫기`,`Close`));at(a,{get size(){return z(p)},get title(){return z(i)},get description(){return z(s)},get closeLabel(){return z(c)},get open(){return z(f)},set open(e){D(f,e,!0)},trigger:e,footer:r,children:(e,n)=>{var r=Wf(),i=L(r),a=L(i),s=L(a,!0);N(a),t(2),N(i);var c=E(i,2),u=L(c),f=L(u,!0);N(u),t(2),N(c),N(r),V((e,t)=>{d(s,e),d(f,t)},[()=>l(`작업 ID`,`Job ID`),()=>l(`처리 건수`,`Records`)]),o(e,r)},$$slots:{trigger:!0,footer:!0,default:!0}})}N(i);var s=E(i,2),c=L(s);{let e=A(()=>l(`현재 상태`,`Current state`));Q(c,{get code(){return z(g)},language:`json`,get label(){return z(e)},copy:!1})}N(s),N(r),o(e,r)},s=e=>{var t=Kf(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return h},get invalid(){return i()},get value(){return z(p)},set value(e){D(p,e,!0)}})},t=A(()=>l(`크기`,`Size`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>l(`옵션`,`Options`)]),o(e,t)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let f=R(!1),p=R(`md`),m=R(70),h=[`sm`,`md`,`lg`].map(e=>({value:e,label:e})),g=A(()=>JSON.stringify({open:z(f),size:z(p)},null,2));var _=qf(),v=L(_);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(v,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(m)},set size(e){D(m,e,!0)}})}N(_),o(e,_),r()}var Yf=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),Xf=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),Zf=l(`<div class="example-layout-shell"><!></div>`);function Qf(e,r){let i=e=>{var t=Yf(),n=L(t),r=L(n);{let e=A(()=>c(`작업 상태 비율`,`Task status distribution`)),t=A(()=>c(`작업을 상태별 비율로 나눕니다.`,`Tasks grouped by their current status.`));Dl(r,{get data(){return z(f)},get label(){return z(e)},get description(){return z(t)},size:192})}N(n);var i=E(n,2),a=L(i);{let e=A(()=>c(`현재 상태`,`Current state`));Q(a,{get code(){return z(p)},language:`json`,get label(){return z(e)},copy:!1})}N(i),N(t),o(e,t)},a=e=>{var r=Xf(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=A(()=>z(l)?`secondary`:`ghost`);W(s,{size:`sm`,get variant(){return z(e)},get"aria-pressed"(){return z(l)},onclick:()=>D(l,!z(l)),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`대기 작업 포함`,`Include queued tasks`)]),o(e,i)},$$slots:{default:!0}})}N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(!0),u=R(70),f=A(()=>[{label:c(`완료`,`Complete`),value:68},{label:c(`실행 중`,`Running`),value:21},...z(l)?[{label:c(`대기`,`Queued`),value:11}]:[]]),p=A(()=>JSON.stringify({includeQueued:z(l),data:z(f)},null,2));var m=Zf(),h=L(m);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(h,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(u)},set size(e){D(u,e,!0)}})}N(m),o(e,m)}var $f=l(` <!>`,1),ep=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),tp=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!> <!></div>`),np=l(`<div class="example-layout-shell"><!></div>`);function rp(e,n){let r=e=>{var n=ep(),r=L(n),i=L(r);{let e=(e,n=u)=>{W(e,se(n,{variant:`secondary`,children:(e,n)=>{t();var r=$f(),i=B(r),a=E(i);ve(a,{name:`chevron-down`,size:`0.875rem`}),V(e=>d(i,`${e??``} `),[()=>s(`작업 메뉴`,`Job menu`)]),o(e,r)},$$slots:{default:!0}}))},n=A(()=>s(`작업 메뉴`,`Job menu`));Ys(i,{get items(){return z(c)},get side(){return z(f)},get align(){return z(p)},get sideOffset(){return z(m)},onselect:e=>D(l,e.value,!0),get label(){return z(n)},trigger:e,$$slots:{trigger:!0}})}N(r);var a=E(r,2),h=L(a);{let e=A(()=>s(`현재 상태`,`Current state`));Q(h,{get code(){return z(y)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(n),o(e,n)},i=e=>{var t=tp(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get value(){return z(f)},get options(){return z(g)},get invalid(){return i()},onvaluechange:e=>D(f,e,!0)})},t=A(()=>s(`방향`,`Side`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var a=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get value(){return z(p)},get options(){return z(_)},get invalid(){return i()},onvaluechange:e=>D(p,e,!0)})},t=A(()=>s(`정렬`,`Alignment`));G(a,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var c=E(a,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;{let t=A(()=>String(z(m)));Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get value(){return z(t)},get options(){return v},get invalid(){return i()},onvaluechange:e=>D(m,Number(e),!0)})}},t=A(()=>s(`간격`,`Offset`));G(c,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>s(`옵션`,`Options`)]),o(e,t)},a=w(n,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}let c=A(()=>[{value:`duplicate`,label:s(`복제`,`Duplicate`),description:s(`같은 조건으로 새 작업 생성`,`Create a new job with the same criteria`)},{value:`archive`,label:s(`보관`,`Archive`)},{value:`delete`,label:s(`삭제`,`Delete`),danger:!0}]),l=R(``),f=R(`bottom`),p=R(`center`),m=R(4),h=R(70),g=A(()=>[{value:`top`,label:s(`위`,`Top`)},{value:`right`,label:s(`오른쪽`,`Right`)},{value:`bottom`,label:s(`아래`,`Bottom`)},{value:`left`,label:s(`왼쪽`,`Left`)}]),_=A(()=>[{value:`start`,label:s(`시작`,`Start`)},{value:`center`,label:s(`가운데`,`Center`)},{value:`end`,label:s(`끝`,`End`)}]),v=[{value:`0`,label:`0px`},{value:`4`,label:`4px`},{value:`8`,label:`8px`}],y=A(()=>JSON.stringify({selectedValue:z(l),side:z(f),align:z(p),sideOffset:z(m)},null,2));var b=np(),x=L(b);{let e=A(()=>s(`예제 미리보기`,`Example preview`)),t=A(()=>s(`예제 옵션`,`Example options`));K(x,{class:`example-layout`,get primary(){return r},get secondary(){return i},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(h)},set size(e){D(h,e,!0)}})}N(b),o(e,b)}var ip=l(`<div class="example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`);function ap(e,r){let i=w(r,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=R(0),c=A(()=>JSON.stringify({resetCount:z(s)},null,2));var l=ip(),u=L(l),f=L(u);{let e=e=>{ve(e,{name:`search`,size:`1.5rem`})},r=e=>{W(e,{variant:`secondary`,onclick:()=>D(s,z(s)+1),children:(e,r)=>{t();var i=n();V(e=>d(i,`${e??``}${z(s)?` · ${z(s)}`:``}`),[()=>a(`필터 초기화`,`Reset filters`)]),o(e,i)},$$slots:{default:!0}})},i=A(()=>a(`조건에 맞는 결과가 없습니다`,`No results match these criteria`)),c=A(()=>a(`검색 범위를 넓히거나 필터를 초기화하세요.`,`Broaden the search or reset the filters.`));Ye(f,{get title(){return z(i)},get description(){return z(c)},icon:e,actions:r,$$slots:{icon:!0,actions:!0}})}N(u);var p=E(u,2),m=L(p);{let e=A(()=>a(`현재 상태`,`Current state`));Q(m,{get code(){return z(c)},language:`json`,get label(){return z(e)},copy:!1})}N(p),N(l),o(e,l)}var op=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),sp=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),cp=l(`<div class="example-layout-shell"><!></div>`);function lp(e,r){let i=e=>{var t=op(),n=L(t),r=L(n),i=L(r);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;{let t=A(()=>c(`예: 검색 품질 평가`,`For example, Search quality evaluation`));be(e,{get id(){return n()},get"aria-describedby"(){return r()},get placeholder(){return z(t)},get invalid(){return i()},get value(){return z(l)},set value(e){D(l,e,!0)}})}},t=A(()=>c(`프로젝트 이름`,`Project name`)),n=A(()=>c(`목록에서 식별할 수 있는 이름을 입력하세요.`,`Enter a name that identifies the project in a list.`)),r=A(()=>z(u)&&!z(l)?c(`프로젝트 이름은 필수입니다.`,`Project name is required.`):void 0);G(i,{get label(){return z(t)},get description(){return z(n)},get error(){return z(r)},required:!0,children:e,$$slots:{default:!0}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>c(`현재 상태`,`Current state`));Q(s,{get code(){return z(p)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},a=e=>{var r=sp(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);Oe(s,{get checked(){return z(u)},set checked(e){D(u,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`오류 표시`,`Show error`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(``),u=R(!0),f=R(70),p=A(()=>JSON.stringify({value:z(l),showError:z(u),invalid:z(u)&&!z(l)},null,2));var m=cp(),h=L(m);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(h,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(f)},set size(e){D(f,e,!0)}})}N(m),o(e,m)}var up=l(`<div id="hover-card-details" class="hover-card-content svelte-o04fb5"><strong> </strong> <p class="svelte-o04fb5"> </p> <a href="#hover-card-details" class="svelte-o04fb5"> </a></div>`),dp=l(`<div class="example-feedback-layout"><div class="example-preview-main hover-card-example svelte-o04fb5"><!></div> <div class="example-feedback"><!></div></div>`);function fp(e,r){let i=(e,r=u)=>{W(e,se(r,{variant:`secondary`,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>s(`검색 평가 실행 정보`,`Search evaluation run`)]),o(e,i)},$$slots:{default:!0}}))},a=w(r,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}let c=R(!1),l=A(()=>JSON.stringify({open:z(c)},null,2));var f=dp(),p=L(f);$l(L(p),{get trigger(){return i},side:`bottom`,align:`start`,get open(){return z(c)},set open(e){D(c,e,!0)},children:(e,t)=>{var n=up(),r=L(n),i=L(r,!0);N(r);var a=E(r,2),c=L(a,!0);N(a);var l=E(a,2),u=L(l,!0);N(l),N(n),V((e,t,n)=>{d(i,e),d(c,t),d(u,n)},[()=>s(`검색 평가 #184`,`Search evaluation #184`),()=>s(`정확도 94% · 마지막 실행 오늘 10:42`,`94% accuracy · last run today at 10:42`),()=>s(`상세 결과 보기`,`View detailed results`)]),o(e,n)},$$slots:{default:!0}}),N(p);var m=E(p,2),h=L(m);{let e=A(()=>s(`현재 상태`,`Current state`));Q(h,{get code(){return z(l)},language:`json`,get label(){return z(e)},copy:!1})}N(m),N(f),o(e,f)}var pp=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),mp=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),hp=l(`<div class="example-layout-shell"><!></div>`);function gp(e,r){let i=e=>{var t=pp(),n=L(t),r=L(n),i=L(r);{let e=A(()=>c(`즐겨찾기`,`Favorite`));ge(i,{get label(){return z(e)},variant:`secondary`,get disabled(){return z(l)},onclick:()=>D(u,!z(u)),children:(e,t)=>{{let t=A(()=>z(u)?`star-filled`:`star`);ve(e,{get name(){return z(t)}})}},$$slots:{default:!0}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>c(`현재 상태`,`Current state`));Q(s,{get code(){return z(p)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},a=e=>{var r=mp(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);Oe(s,{get checked(){return z(l)},set checked(e){D(l,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`비활성화`,`Disabled`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(!1),u=R(!1),f=R(70),p=A(()=>JSON.stringify({saved:z(u),disabled:z(l)},null,2));var m=hp(),h=L(m);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(h,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(f)},set size(e){D(f,e,!0)}})}N(m),o(e,m)}var _p=l(`<div class="example-preview icon-stage svelte-166r3j6"><div class="icon-sizes svelte-166r3j6"><!> <!> <!> <!></div></div>`),vp=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),yp=l(`<div class="example-layout-shell"><!></div>`);function bp(e,t){H(t,!0);let n=e=>{var t=_p(),n=L(t),r=L(n);ve(r,{get name(){return z(c)},size:`1rem`});var i=E(r,2);ve(i,{get name(){return z(c)},size:`1.5rem`,class:`accent-icon`});var a=E(i,2);ve(a,{get name(){return z(c)},size:32});var l=E(a,2);{let e=A(()=>s(`${z(c)} 버튼`,`${z(c)} button`));ge(l,{get label(){return z(e)},variant:`secondary`,children:(e,t)=>{ve(e,{get name(){return z(c)},size:`1.25rem`})},$$slots:{default:!0}})}N(n),N(t),V(e=>k(n,`aria-label`,e),[()=>s(`아이콘 크기 예시`,`Icon size examples`)]),o(e,t)},i=e=>{var t=vp(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return u},get invalid(){return i()},get value(){return z(c)},set value(e){D(c,e,!0)}})},t=A(()=>s(`아이콘`,`Icon`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>s(`옵션`,`Options`)]),o(e,t)},a=w(t,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}let c=R(`search`),l=R(70),u=_e.map(e=>({value:e,label:e}));var f=yp(),p=L(f);{let e=A(()=>s(`아이콘 미리보기`,`Icon preview`)),t=A(()=>s(`아이콘 옵션`,`Icon options`));K(p,{class:`example-layout`,get primary(){return n},get secondary(){return i},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(l)},set size(e){D(l,e,!0)}})}N(f),o(e,f),r()}var xp=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),Sp=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),Cp=l(`<div class="example-layout-shell"><!></div>`);function wp(e,i){H(i,!0);let a=e=>{var t=xp(),n=L(t),r=L(n),i=L(r);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy;{let t=A(()=>l(`검색어를 입력하세요`,`Enter a search term`));be(e,{get id(){return n()},get"aria-describedby"(){return r()},get size(){return z(f)},get invalid(){return z(p)},get placeholder(){return z(t)},get value(){return z(u)},set value(e){D(u,e,!0)}})}},t=A(()=>l(`검색어`,`Search term`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>l(`현재 상태`,`Current state`));Q(s,{get code(){return z(g)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},s=e=>{var r=Sp(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return m},get invalid(){return i()},get value(){return z(f)},set value(e){D(f,e,!0)}})},t=A(()=>l(`크기`,`Size`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var c=E(s,2);Oe(c,{get checked(){return z(p)},set checked(e){D(p,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`오류 상태`,`Invalid`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(P(l(`검색 색인`,`Search index`))),f=R(`md`),p=R(!1),m=[`sm`,`md`,`lg`].map(e=>({value:e,label:e})),h=R(70),g=A(()=>JSON.stringify({value:z(u),size:z(f),invalid:z(p)},null,2));var _=Cp(),v=L(_);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(v,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(h)},set size(e){D(h,e,!0)}})}N(_),o(e,_),r()}var Tp=e=>{var t=Dp();o(e,t)},Ep=e=>{var t=Op(),n=L(t);ve(n,{name:`external-link`,size:`1rem`}),N(t),o(e,t)},Dp=l(`<span class="affix svelte-a4xamo">https://flow.team/</span>`),Op=l(`<span class="affix svelte-a4xamo"><!></span>`),kp=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack input-group-example svelte-a4xamo"><!></div></div> <div class="example-feedback"><!></div></div>`),Ap=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),jp=l(`<div class="example-layout-shell"><!></div>`);function Mp(e,r){let i=e=>{var t=kp(),n=L(t),r=L(n);Xc(L(r),{get prefix(){return Tp},get suffix(){return Ep},get disabled(){return z(u)},children:(e,t)=>{{let t=A(()=>c(`작업 경로`,`Job path`)),n=A(()=>c(`작업 경로 입력`,`Enter a job path`));be(e,{get"aria-label"(){return z(t)},get placeholder(){return z(n)},get disabled(){return z(u)},get value(){return z(l)},set value(e){D(l,e,!0)}})}},$$slots:{default:!0}}),N(r),N(n);var i=E(n,2),a=L(i);{let e=A(()=>c(`현재 상태`,`Current state`));Q(a,{get code(){return z(p)},language:`json`,get label(){return z(e)},copy:!1})}N(i),N(t),o(e,t)},a=e=>{var r=Ap(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);W(s,{size:`sm`,variant:`secondary`,onclick:()=>D(u,!z(u)),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>z(u)?c(`입력 활성화`,`Enable input`):c(`입력 비활성화`,`Disable input`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(`search/jobs`),u=R(!1),f=R(70),p=A(()=>JSON.stringify({value:z(l),disabled:z(u),fullAddress:`https://flow.team/${z(l)}`},null,2));var m=jp(),h=L(m);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(h,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(f)},set size(e){D(f,e,!0)}})}N(m),o(e,m)}var Np=l(`<div class="example-feedback-layout"><div class="example-preview-main otp-example svelte-50ooe2"><!> <!></div> <div class="example-feedback"><!></div></div>`);function Pp(e,r){let i=w(r,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=R(``),c=R(!1),l=R(!1),u=A(()=>JSON.stringify({value:z(s),invalid:z(c),completed:z(l)},null,2));var f=Np(),p=L(f),m=L(p);{let e=A(()=>a(`6자리 인증 코드`,`Six-digit verification code`)),t=A(()=>a(`인증 코드 입력이 완료되었습니다.`,`Verification code entry is complete.`));iu(m,{length:6,get label(){return z(e)},get completeLabel(){return z(t)},get invalid(){return z(c)},oncomplete:()=>D(l,!0),onvaluechange:()=>D(l,!1),get value(){return z(s)},set value(e){D(s,e,!0)}})}var h=E(m,2);W(h,{size:`sm`,variant:`secondary`,get"aria-pressed"(){return z(c)},onclick:()=>D(c,!z(c)),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>z(c)?a(`오류 해제`,`Clear error`):a(`오류 상태`,`Mark invalid`)]),o(e,i)},$$slots:{default:!0}}),N(p);var g=E(p,2),_=L(g);{let e=A(()=>a(`현재 상태`,`Current state`));Q(_,{get code(){return z(u)},language:`json`,get label(){return z(e)},copy:!1})}N(g),N(f),o(e,f)}var Fp=l(`<div class="example-stack kbd-example svelte-1r6y1eq"><p class="svelte-1r6y1eq"><span> </span><span class="shortcut svelte-1r6y1eq"><!><!></span></p> <p class="svelte-1r6y1eq"><span class="example-long-label"> </span><span class="shortcut svelte-1r6y1eq"><!><!></span></p> <p class="svelte-1r6y1eq"><span> </span><span class="shortcut svelte-1r6y1eq"><!></span></p></div>`);function Ip(e,r){let i=w(r,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}var s=Fp(),c=L(s),l=L(c),u=L(l,!0);N(l);var f=E(l),p=L(f);ol(p,{children:(e,r)=>{t();var i=n(`⌘`);o(e,i)},$$slots:{default:!0}}),ol(E(p),{children:(e,r)=>{t();var i=n(`K`);o(e,i)},$$slots:{default:!0}}),N(f),N(c);var m=E(c,2),h=L(m),g=L(h,!0);N(h);var _=E(h),v=L(_);ol(v,{children:(e,r)=>{t();var i=n(`Shift`);o(e,i)},$$slots:{default:!0}}),ol(E(v),{children:(e,r)=>{t();var i=n(`Enter`);o(e,i)},$$slots:{default:!0}}),N(_),N(m);var y=E(m,2),b=L(y),x=L(b,!0);N(b);var S=E(b);ol(L(S),{children:(e,r)=>{t();var i=n(`Esc`);o(e,i)},$$slots:{default:!0}}),N(S),N(y),N(s),V((e,t,n)=>{d(u,e),d(g,t),d(x,n)},[()=>a(`문서 검색 열기`,`Open documentation search`),()=>a(`선택한 작업을 새 탭에서 상세하게 열기`,`Open selected job details in a new tab`),()=>a(`현재 메뉴 닫기`,`Close current menu`)]),o(e,s)}var Lp=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="label-example svelte-1uv51xv"><!> <!></div></div> <div class="example-feedback"><!></div></div>`),Rp=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),zp=l(`<div class="example-layout-shell"><!></div>`);function Bp(e,r){let i=e=>{var r=Lp(),i=L(r),a=L(i),s=L(a);lu(s,{for:`label-example-input`,get required(){return z(l)},get disabled(){return z(u)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`프로젝트 이름`,`Project name`)]),o(e,i)},$$slots:{default:!0}});var p=E(s,2);{let e=A(()=>c(`이름 입력`,`Enter a name`));be(p,{id:`label-example-input`,get required(){return z(l)},get disabled(){return z(u)},get placeholder(){return z(e)},get value(){return z(f)},set value(e){D(f,e,!0)}})}N(a),N(i);var h=E(i,2),g=L(h);{let e=A(()=>c(`현재 상태`,`Current state`));Q(g,{get code(){return z(m)},language:`json`,get label(){return z(e)},copy:!1})}N(h),N(r),o(e,r)},a=e=>{var r=Rp(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);Oe(s,{get checked(){return z(l)},set checked(e){D(l,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`필수 표시`,`Required indicator`)]),o(e,i)},$$slots:{default:!0}});var f=E(s,2);Oe(f,{get checked(){return z(u)},set checked(e){D(u,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`비활성`,`Disabled`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(!0),u=R(!1),f=R(``),p=R(70),m=A(()=>JSON.stringify({required:z(l),disabled:z(u),value:z(f)},null,2));var h=zp(),g=L(h);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(g,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(p)},set size(e){D(p,e,!0)}})}N(h),o(e,h)}var Vp=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),Hp=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),Up=l(`<div class="example-layout-shell"><!></div>`);function Wp(e,i){H(i,!0);let a=e=>{var t=Vp(),n=L(t),r=L(n);{let e=A(()=>l(`최근 7일 검색 성공률`,`Search success over seven days`)),t=A(()=>l(`선을 따라 값의 변화를 비교합니다.`,`Compare changes along the line.`));Ne(r,{get data(){return z(m)},get label(){return z(e)},get description(){return z(t)},height:220,get showDots(){return z(f)},formatValue:e=>`${e}%`})}N(n);var i=E(n,2),a=L(i);{let e=A(()=>l(`현재 상태`,`Current state`));Q(a,{get code(){return z(h)},language:`json`,get label(){return z(e)},copy:!1})}N(i),N(t),o(e,t)},s=e=>{var r=Hp(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=A(()=>l(`마지막 값`,`Latest value`));Te(s,{get label(){return z(e)},min:20,max:100,get value(){return z(u)},set value(e){D(u,e,!0)}})}var c=E(s,2);{let e=A(()=>z(f)?`secondary`:`ghost`);W(c,{size:`sm`,get variant(){return z(e)},get"aria-pressed"(){return z(f)},onclick:()=>D(f,!z(f)),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`데이터 점 표시`,`Show data points`)]),o(e,i)},$$slots:{default:!0}})}N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(84),f=R(!0),p=R(70),m=A(()=>[42,48,45,60,57,68,z(u)].map((e,t)=>({label:String(t+1),value:e}))),h=A(()=>JSON.stringify({latest:z(u),showDots:z(f),data:z(m)},null,2));var g=Up(),_=L(g);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(_,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(p)},set size(e){D(p,e,!0)}})}N(g),o(e,g),r()}var Gp=l(`<strong class="demo-title svelte-1ggk2we"> </strong> <p class="demo-copy svelte-1ggk2we"> </p>`,1),Kp=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),qp=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),Jp=l(`<div class="example-layout-shell"><!></div>`);function Yp(e,t){let n=e=>{var t=Kp(),n=L(t),r=L(n);Cn(r,{get columns(){return z(s)},get minColumnWidth(){return z(l)},class:`masonry-demo`,children:(e,t)=>{var n=c(),r=B(n);f(r,17,()=>z(m),e=>e.id,(e,t)=>{Ae(e,{padding:`compact`,children:(e,n)=>{var r=Gp(),i=B(r),a=L(i,!0);N(i);var s=E(i,2),c=L(s,!0);N(s),V(()=>{d(a,z(t).title),d(c,z(t).description)}),o(e,r)},$$slots:{default:!0}})}),o(e,n)},$$slots:{default:!0}}),N(n);var i=E(n,2),u=L(i);{let e=A(()=>a(`현재 상태`,`Current state`));Q(u,{get code(){return z(h)},language:`json`,get label(){return z(e)},copy:!1})}N(i),N(t),o(e,t)},r=e=>{var t=qp(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=A(()=>a(`최대 열 수`,`Maximum columns`));Te(i,{get label(){return z(e)},min:1,max:4,get value(){return z(s)},set value(e){D(s,e,!0)}})}var c=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return z(p)},get invalid(){return i()},get value(){return z(l)},set value(e){D(l,e,!0)}})},t=A(()=>a(`최소 열 너비`,`Minimum column width`));G(c,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>a(`옵션`,`Options`)]),o(e,t)},i=w(t,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=R(3),l=R(`10rem`),u=R(70),p=A(()=>[{value:`10rem`,label:a(`기본 · 10rem`,`Default · 10rem`)},{value:`12rem`,label:a(`중간 · 12rem`,`Medium · 12rem`)},{value:`14rem`,label:a(`넓게 · 14rem`,`Wide · 14rem`)}]),m=A(()=>[{id:`search`,title:a(`작업 찾기`,`Find jobs`),description:a(`이름과 상태로 필요한 작업을 빠르게 찾습니다.`,`Find the right job by name and status.`)},{id:`review`,title:a(`검토 체크리스트`,`Review checklist`),description:a(`스키마와 권한 결과를 비교하고, 배포 전에 확인할 항목을 차례대로 완료합니다.`,`Compare schema and permission results, then complete each check before deployment.`)},{id:`validation`,title:a(`작업 검증`,`Validate a job`),description:a(`필수 값을 확인합니다.`,`Check required values.`)},{id:`notifications`,title:a(`알림 설정`,`Notification settings`),description:a(`완료와 실패 알림을 나눠 선택하고, 팀이 확인하기 편한 곳으로 결과를 받습니다. 필요한 변화만 알리면 업무 흐름이 더 차분해집니다.`,`Choose completion and failure alerts separately, then receive results where your team can review them. Focused alerts keep the workflow calm.`)},{id:`access`,title:a(`멤버 권한`,`Member access`),description:a(`역할에 맞는 권한을 지정하고 변경 결과를 확인합니다.`,`Assign the right role and review the resulting access.`)},{id:`queue`,title:a(`실행 대기열`,`Execution queue`),description:a(`진행 중인 작업과 실행 한도를 함께 살펴봅니다.`,`Review active jobs and capacity together.`)}]),h=A(()=>JSON.stringify({columns:z(s),minColumnWidth:z(l)},null,2));var g=Jp(),_=L(g);{let e=A(()=>a(`예제 미리보기`,`Example preview`)),t=A(()=>a(`예제 옵션`,`Example options`));K(_,{class:`example-layout`,get primary(){return n},get secondary(){return r},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(u)},set size(e){D(u,e,!0)}})}N(g),o(e,g)}var Xp=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),Zp=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),Qp=l(`<div class="example-layout-shell"><!></div>`);function $p(e,i){H(i,!0);let a=e=>{var t=Xp(),n=L(t),r=L(n),i=L(r);{let e=A(()=>l(`검색 색인 동기화 중`,`Search index synchronization`)),t=A(()=>l(`마지막 변경 2분 전`,`Last change 2 minutes ago`));mu(i,{get label(){return z(e)},get description(){return z(t)},get tone(){return z(u)},get pulse(){return z(f)}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>l(`현재 상태`,`Current state`));Q(s,{get code(){return z(h)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},s=e=>{var r=Zp(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return m},get invalid(){return i()},get value(){return z(u)},set value(e){D(u,e,!0)}})},t=A(()=>l(`톤`,`Tone`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var c=E(s,2);we(c,{get checked(){return z(f)},set checked(e){D(f,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`활성 상태 움직임`,`Active-state motion`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(`info`),f=R(!0),p=R(70),m=[`neutral`,`info`,`success`,`warning`,`danger`].map(e=>({value:e,label:e})),h=A(()=>JSON.stringify({tone:z(u),pulse:z(f)},null,2));var g=Qp(),_=L(g);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(_,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(p)},set size(e){D(p,e,!0)}})}N(g),o(e,g),r()}var em=l(`<div class="example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`);function tm(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}let i=A(()=>[{value:`project`,label:r(`프로젝트`,`Project`),items:[{value:`new`,label:r(`새 프로젝트`,`New project`),description:r(`빈 작업 공간을 만듭니다.`,`Create an empty workspace.`),shortcut:`⌘ N`},{value:`duplicate`,label:r(`프로젝트 복제`,`Duplicate project`)},{value:`archive`,label:r(`보관`,`Archive`),disabled:!0}]},{value:`edit`,label:r(`편집`,`Edit`),items:[{value:`undo`,label:r(`실행 취소`,`Undo`),shortcut:`⌘ Z`},{value:`copy`,label:r(`복사`,`Copy`),shortcut:`⌘ C`},{value:`delete`,label:r(`선택 삭제`,`Delete selection`),danger:!0}]},{value:`view`,label:r(`보기`,`View`),items:[{value:`sidebar`,label:r(`사이드바 열기`,`Show sidebar`)},{value:`fullscreen`,label:r(`전체 화면`,`Enter fullscreen`)}]}]),a=R(``),s=R(``),c=A(()=>JSON.stringify({openMenu:z(a),selectedValue:z(s)},null,2));var l=em(),u=L(l),d=L(u);{let e=A(()=>r(`프로젝트 명령`,`Project commands`));bu(d,{get menus(){return z(i)},get label(){return z(e)},onselect:e=>D(s,e.value,!0),get value(){return z(a)},set value(e){D(a,e,!0)}})}N(u);var f=E(u,2),p=L(f);{let e=A(()=>r(`현재 상태`,`Current state`));Q(p,{get code(){return z(c)},language:`json`,get label(){return z(e)},copy:!1})}N(f),N(l),o(e,l)}var nm=e=>{var t=rm();o(e,t)},rm=l(`<span class="message-avatar svelte-16te9vm">A</span>`),im=l(`<span> </span>`),am=l(`<p> </p>`),om=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="message-preview svelte-16te9vm"><!></div></div> <div class="example-feedback"><!></div></div>`),sm=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),cm=l(`<div class="example-layout-shell"><!></div>`);function lm(e,t){H(t,!0);let n=e=>{var t=im(),n=L(t,!0);N(t),V(e=>d(n,e),[()=>l(`Alex · 방금`,`Alex · just now`)]),o(e,t)},i=e=>{var t=im(),n=L(t,!0);N(t),V(e=>d(n,e),[()=>l(`읽음`,`Read`)]),o(e,t)},a=e=>{var t=om(),r=L(t),a=L(r),s=L(a);{let e=A(()=>l(`Alex의 메시지`,`Message from Alex`));Ve(s,{get align(){return z(u)},get label(){return z(e)},get avatar(){return nm},get header(){return n},get footer(){return i},children:(e,t)=>{{let t=A(()=>z(u)===`end`?`outgoing`:`incoming`);Gl(e,{get side(){return z(t)},tone:`neutral`,children:(e,t)=>{var n=am(),r=L(n,!0);N(n),V(e=>d(r,e),[()=>l(`검토 결과를 공유했습니다.`,`The review results are ready.`)]),o(e,n)},$$slots:{default:!0}})}},$$slots:{default:!0}})}N(a),N(r);var c=E(r,2),f=L(c);{let e=A(()=>l(`현재 상태`,`Current state`));Q(f,{get code(){return z(m)},language:`json`,get label(){return z(e)},copy:!1})}N(c),N(t),o(e,t)},s=e=>{var t=sm(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return p},get invalid(){return i()},get value(){return z(u)},set value(e){D(u,e,!0)}})},t=A(()=>l(`정렬`,`Alignment`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>l(`옵션`,`Options`)]),o(e,t)},c=w(t,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(`start`),f=R(70),p=[`start`,`end`].map(e=>({value:e,label:e})),m=A(()=>JSON.stringify({align:z(u)},null,2));var h=cm(),g=L(h);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(g,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(f)},set size(e){D(f,e,!0)}})}N(h),o(e,h),r()}var um=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="native-select-example svelte-45iw2g"><!></div></div> <div class="example-feedback"><!></div></div>`),dm=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),fm=l(`<div class="example-layout-shell"><!></div>`);function pm(e,r){let i=e=>{var t=um(),n=L(t),r=L(n),i=L(r);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;{let t=A(()=>c(`환경 선택`,`Choose an environment`));Eu(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return z(m)},get placeholder(){return z(t)},get invalid(){return i()},get disabled(){return z(f)},name:`environment`,get value(){return z(l)},set value(e){D(l,e,!0)}})}},t=A(()=>c(`실행 환경`,`Environment`)),n=A(()=>z(u)?c(`환경을 선택하세요.`,`Choose an environment.`):void 0);G(i,{get label(){return z(t)},get error(){return z(n)},children:e,$$slots:{default:!0}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>c(`현재 상태`,`Current state`));Q(s,{get code(){return z(h)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},a=e=>{var r=dm(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);Oe(s,{get checked(){return z(u)},set checked(e){D(u,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`오류 상태`,`Invalid`)]),o(e,i)},$$slots:{default:!0}});var l=E(s,2);Oe(l,{get checked(){return z(f)},set checked(e){D(f,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`비활성`,`Disabled`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(``),u=R(!1),f=R(!1),p=R(70),m=A(()=>[{value:`development`,label:c(`개발 환경`,`Development`)},{value:`staging`,label:c(`검증 환경`,`Staging`)},{value:`production`,label:c(`운영 환경`,`Production`)}]),h=A(()=>JSON.stringify({value:z(l),invalid:z(u),disabled:z(f)},null,2));var g=fm(),_=L(g);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(_,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(p)},set size(e){D(p,e,!0)}})}N(g),o(e,g)}var mm=l(`<div class="example-feedback-layout"><div id="themes" class="example-preview-main navigation-example svelte-fzisae"><span id="docs" hidden=""></span> <span id="start" hidden=""></span> <span id="principles" hidden=""></span> <span id="components" hidden=""></span> <span id="inputs" hidden=""></span> <span id="navigation" hidden=""></span> <!></div> <div class="example-feedback"><!></div></div>`);function hm(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}let i=A(()=>[{value:`docs`,label:r(`문서`,`Docs`),href:`#docs`,children:[{value:`start`,label:r(`시작하기`,`Get started`),href:`#start`,description:r(`설치와 첫 화면 구성을 확인합니다.`,`Review installation and first-screen setup.`)},{value:`principles`,label:r(`기초 원칙`,`Principles`),href:`#principles`,description:r(`토큰, 밀도, 접근성 원칙을 읽습니다.`,`Read the token, density, and accessibility principles.`)}]},{value:`components`,label:r(`컴포넌트`,`Components`),href:`#components`,children:[{value:`inputs`,label:r(`입력과 선택`,`Inputs and selection`),href:`#inputs`,description:r(`폼과 선택 컴포넌트를 찾습니다.`,`Browse form and selection components.`)},{value:`navigation`,label:r(`탐색`,`Navigation`),href:`#navigation`,description:r(`경로와 메뉴 컴포넌트를 찾습니다.`,`Browse path and menu components.`)}]},{value:`themes`,label:r(`테마`,`Themes`),href:`#themes`,active:!0}]),a=R(``),s=R(``),c=A(()=>JSON.stringify({openGroup:z(a),selectedValue:z(s)},null,2));var l=mm(),u=L(l),d=E(L(u),12);{let e=A(()=>r(`주요 문서 탐색`,`Primary documentation navigation`));Nu(d,{get items(){return z(i)},get label(){return z(e)},onselect:e=>D(s,e.value,!0),get value(){return z(a)},set value(e){D(a,e,!0)}})}N(u);var f=E(u,2),p=L(f);{let e=A(()=>r(`현재 상태`,`Current state`));Q(p,{get code(){return z(c)},language:`json`,get label(){return z(e)},copy:!1})}N(f),N(l),o(e,l)}var gm=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),_m=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),vm=l(`<div class="example-layout-shell"><!></div>`);function ym(e,t){H(t,!0);let n=e=>{var t=gm(),n=L(t),r=L(n),i=L(r);{let e=A(()=>s(`작업 페이지`,`Job pages`)),t=A(()=>s(`이전 페이지`,`Previous page`)),n=A(()=>s(`다음 페이지`,`Next page`));Bs(i,{count:86,get pageSize(){return z(l)},get label(){return z(e)},get previousLabel(){return z(t)},get nextLabel(){return z(n)},get page(){return z(c)},set page(e){D(c,e,!0)}})}N(r),N(n);var a=E(n,2),u=L(a);{let e=A(()=>s(`현재 상태`,`Current state`));Q(u,{get code(){return z(h)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},i=e=>{var t=_m(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get value(){return z(f)},get options(){return u},onvaluechange:p,get invalid(){return i()}})},t=A(()=>s(`페이지 크기`,`Page size`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>s(`옵션`,`Options`)]),o(e,t)},a=w(t,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}let c=R(3),l=R(10),u=[10,20].map(e=>({value:String(e),label:String(e)})),f=A(()=>String(z(l)));function p(e){D(l,Number(e),!0)}let m=R(70),h=A(()=>JSON.stringify({page:z(c),pageSize:z(l),pageCount:Math.ceil(86/z(l))},null,2));var g=vm(),_=L(g);{let e=A(()=>s(`예제 미리보기`,`Example preview`)),t=A(()=>s(`예제 옵션`,`Example options`));K(_,{class:`example-layout`,get primary(){return n},get secondary(){return i},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(m)},set size(e){D(m,e,!0)}})}N(g),o(e,g),r()}var bm=l(`<div class="popover-content svelte-rb2qts"><strong> </strong> <p class="svelte-rb2qts"> </p> <!> <!></div>`),xm=l(`<div class="example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`);function Sm(e,r){let i=w(r,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=R(!1),c=R(!0),l=A(()=>JSON.stringify({open:z(s),onlyFailures:z(c)},null,2));var f=xm(),p=L(f),m=L(p);En(m,{side:`bottom`,align:`start`,sideOffset:8,get open(){return z(s)},set open(e){D(s,e,!0)},trigger:(e,r=u)=>{W(e,se(r,{variant:`secondary`,class:`example-long-label`,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>a(`검색 품질 검증 결과 필터 열기`,`Open validation filters`)]),o(e,i)},$$slots:{default:!0}}))},children:(e,r)=>{var i=bm(),l=L(i),u=L(l,!0);N(l);var f=E(l,2),p=L(f,!0);N(f);var m=E(f,2);Oe(m,{get checked(){return z(c)},set checked(e){D(c,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>a(`실패한 검증만 표시`,`Show failed validations only`)]),o(e,i)},$$slots:{default:!0}});var h=E(m,2);W(h,{size:`sm`,onclick:()=>D(s,!1),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>a(`적용하고 닫기`,`Apply and close`)]),o(e,i)},$$slots:{default:!0}}),N(i),V((e,t)=>{d(u,e),d(p,t)},[()=>a(`표시할 실행 결과`,`Results to display`),()=>a(`실패한 검증만 남기거나 전체 실행을 다시 표시합니다.`,`Show only failed validations or restore every run.`)]),o(e,i)},$$slots:{trigger:!0,default:!0}}),N(p);var h=E(p,2),g=L(h);{let e=A(()=>a(`현재 상태`,`Current state`));Q(g,{get code(){return z(l)},language:`json`,get label(){return z(e)},copy:!1})}N(h),N(f),o(e,f)}var Cm=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),wm=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <div class="example-row"><!> <!></div></div>`),Tm=l(`<div class="example-layout-shell"><!></div>`);function Em(e,r){let i=e=>{var t=Cm(),n=L(t),r=L(n);{let e=A(()=>c(`검색 색인 검증 진행률`,`Search index validation progress`)),t=A(()=>c(`진행 중`,`In progress`)),n=A(()=>z(l)===null?`primary`:z(l)>=80?`success`:`primary`);Ee(r,{get value(){return z(l)},max:100,get label(){return z(e)},showValue:!0,get indeterminateLabel(){return z(t)},get tone(){return z(n)}})}N(n);var i=E(n,2),a=L(i);{let e=A(()=>c(`현재 상태`,`Current state`));Q(a,{get code(){return z(f)},language:`json`,get label(){return z(e)},copy:!1})}N(i),N(t),o(e,t)},a=e=>{var r=wm(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=A(()=>c(`완료율`,`Completion`)),t=A(()=>z(l)??0),n=A(()=>z(l)===null);Te(s,{get label(){return z(e)},min:0,max:100,get value(){return z(t)},get disabled(){return z(n)},onvaluechange:e=>D(l,e,!0)})}var u=E(s,2),f=L(u);W(f,{size:`sm`,variant:`secondary`,onclick:()=>D(l,null),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`미정`,`Indeterminate`)]),o(e,i)},$$slots:{default:!0}});var p=E(f,2);W(p,{size:`sm`,variant:`ghost`,onclick:()=>D(l,62),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`62% 복원`,`Restore 62%`)]),o(e,i)},$$slots:{default:!0}}),N(u),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(62),u=R(70),f=A(()=>JSON.stringify({value:z(l),indeterminate:z(l)===null},null,2));var p=Tm(),m=L(p);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(m,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(u)},set size(e){D(u,e,!0)}})}N(p),o(e,p)}var Dm=l(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="radio-example svelte-t8dsiv"><!></div></div> <div class="example-feedback"><!></div></div>`);function Om(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}let i=A(()=>[{value:`summary`,label:r(`요약만`,`Summary only`),description:r(`상태와 주요 수치만 내보냅니다.`,`Export only status and key metrics.`)},{value:`diagnostics`,label:r(`진단 포함`,`Include diagnostics`),description:r(`검색 단계와 권한 판정 근거를 함께 내보냅니다.`,`Export search steps and permission evidence.`)},{value:`full`,label:r(`전체 진단과 기관별 권한 스냅샷을 포함하는 상세 보고서`,`Detailed report with full diagnostics and organization permission snapshots`),description:r(`긴 레이블도 작은 화면 안에서 줄바꿈됩니다.`,`Long labels wrap on small screens.`)},{value:`production`,label:r(`운영 원문 포함`,`Include production source`),disabled:!0,description:r(`예제 환경에서는 사용할 수 없습니다.`,`Unavailable in the sample environment.`)}]),a=R(`diagnostics`),s=A(()=>JSON.stringify({value:z(a)},null,2));var c=Dm(),l=L(c),u=L(l),d=L(u);{let e=A(()=>r(`보고서 상세 수준`,`Report detail level`)),t=A(()=>r(`내보낼 예제 정보의 범위를 선택하세요.`,`Choose how much sample information to export.`));Pt(d,{get options(){return z(i)},get label(){return z(e)},get description(){return z(t)},name:`report-detail`,get value(){return z(a)},set value(e){D(a,e,!0)}})}N(u),N(l);var f=E(l,2),p=L(f);{let e=A(()=>r(`현재 상태`,`Current state`));Q(p,{get code(){return z(s)},language:`json`,get label(){return z(e)},copy:!1})}N(f),N(c),o(e,c)}var km=l(`<div class="example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`);function Am(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}let i=R(60),a=A(()=>JSON.stringify({value:z(i)},null,2));var s=km(),c=L(s),l=L(c);{let e=A(()=>r(`완료율`,`Completion`));Te(l,{class:`range-input-example`,get label(){return z(e)},name:`completion`,min:0,max:100,step:5,formatValue:e=>`${e}%`,get value(){return z(i)},set value(e){D(i,e,!0)}})}N(c);var u=E(c,2),d=L(u);{let e=A(()=>r(`현재 상태`,`Current state`));Q(d,{get code(){return z(a)},language:`json`,get label(){return z(e)},copy:!1})}N(u),N(s),o(e,s)}var jm=l(`<section class="pane-content svelte-103dpps"><strong> </strong> <!></section>`),Mm=l(`<section class="pane-content svelte-103dpps"><strong> </strong> <p class="svelte-103dpps"><b> </b></p> <p class="svelte-103dpps"> </p></section>`),Nm=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),Pm=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),Fm=l(`<div class="example-layout-shell"><!></div>`);function Im(e,r){let i=e=>{var r=jm(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);f(s,17,()=>z(_),e=>e.value,(e,r)=>{{let i=A(()=>z(h)===z(r).value);W(e,{variant:`ghost`,get"aria-pressed"(){return z(i)},onclick:()=>D(h,z(r).value,!0),children:(e,i)=>{t();var a=n();V(()=>d(a,z(r).label)),o(e,a)},$$slots:{default:!0}})}}),N(r),V(e=>d(a,e),[()=>u(`작업 목록`,`Job list`)]),o(e,r)},a=e=>{var t=Mm(),n=L(t),r=L(n,!0);N(n);var i=E(n,2),a=L(i),s=L(a,!0);N(a),N(i);var c=E(i,2),l=L(c,!0);N(c),N(t),V(e=>{d(r,e),d(s,z(v).label),d(l,z(v).description)},[()=>u(`선택한 작업`,`Selected job`)]),o(e,t)},s=e=>{var t=Nm(),n=L(t),r=L(n);{let e=A(()=>u(`작업 목록 너비`,`Job list width`)),t=A(()=>u(`선택한 작업 상세`,`Selected job details`));K(r,{get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:28,max:72,step:4,get disabled(){return z(m)},get size(){return z(p)},set size(e){D(p,e,!0)}})}N(n);var s=E(n,2),c=L(s);{let e=A(()=>u(`현재 상태`,`Current state`));Q(c,{get code(){return z(y)},language:`json`,get label(){return z(e)},copy:!1})}N(s),N(t),o(e,t)},c=e=>{var r=Pm(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);W(s,{size:`sm`,variant:`secondary`,onclick:()=>D(p,50),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>u(`50:50으로 초기화`,`Reset to 50:50`)]),o(e,i)},$$slots:{default:!0}});var c=E(s,2);W(c,{size:`sm`,variant:`secondary`,onclick:()=>D(m,!z(m)),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>z(m)?u(`크기 조절 활성화`,`Enable resizing`):u(`크기 조절 비활성화`,`Disable resizing`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>u(`옵션`,`Options`)]),o(e,r)},l=w(r,`locale`,3,`ko`);function u(e,t){return l()===`en`?t:e}let p=R(42),m=R(!1),h=R(`search-index`),g=R(70),_=A(()=>[{value:`search-index`,label:u(`검색 색인 검증`,`Search index validation`),description:u(`검색 색인의 문서 수와 권한 필터 결과를 확인합니다.`,`Review the document count and permission filters for the search index.`)},{value:`permission-snapshot`,label:u(`기관별 권한 스냅샷 비교`,`Compare organization permission snapshots`),description:u(`기관별 권한 차이와 긴 프로젝트 경로를 비교합니다.`,`Compare organization permission differences and long project paths.`)}]),v=A(()=>z(_).find(e=>e.value===z(h))??z(_)[0]),y=A(()=>JSON.stringify({size:Math.round(z(p)),disabled:z(m),selectedJob:z(h)},null,2));var b=Fm(),x=L(b);{let e=A(()=>u(`예제 미리보기`,`Example preview`)),t=A(()=>u(`예제 옵션`,`Example options`));K(x,{class:`example-layout`,get primary(){return s},get secondary(){return c},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(g)},set size(e){D(g,e,!0)}})}N(b),o(e,b)}var Lm=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),Rm=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),zm=l(`<div class="example-layout-shell"><!></div>`);function Bm(e,r){let i=e=>{var t=Lm(),n=L(t),r=L(n),i=L(r);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;{let t=A(()=>c(`작업 상태`,`Job status`));Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get"aria-label"(){return z(t)},get options(){return z(l)},get invalid(){return i()},get value(){return z(u)},set value(e){D(u,e,!0)}})}},t=A(()=>c(`상태`,`Status`)),n=A(()=>c(`작업 상태로 결과를 좁힙니다.`,`Narrow the results by job status.`)),r=A(()=>z(f)?c(`상태를 확인하세요.`,`Check the selected status.`):void 0);G(i,{get label(){return z(t)},get description(){return z(n)},get error(){return z(r)},children:e,$$slots:{default:!0}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>c(`현재 상태`,`Current state`));Q(s,{get code(){return z(m)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},a=e=>{var r=Rm(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);Oe(s,{get checked(){return z(f)},set checked(e){D(f,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`오류 상태`,`Invalid`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=A(()=>[{value:`all`,label:c(`전체 상태`,`All statuses`)},{value:`success`,label:c(`성공`,`Success`),description:c(`완료된 작업`,`Completed jobs`)},{value:`running`,label:c(`실행 중`,`Running`)},{value:`error`,label:c(`오류`,`Error`)}]),u=R(`all`),f=R(!1),p=R(70),m=A(()=>JSON.stringify({value:z(u),invalid:z(f)},null,2));var h=zm(),g=L(h);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(g,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(p)},set size(e){D(p,e,!0)}})}N(h),o(e,h)}var Vm=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div><section class="svelte-1gisztm"><strong> </strong> <p class="svelte-1gisztm"> </p></section> <!> <section class="svelte-1gisztm"><strong> </strong> <p class="svelte-1gisztm"> </p></section></div></div> <div class="example-feedback"><!></div></div>`),Hm=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),Um=l(`<div class="example-layout-shell"><!></div>`);function Wm(e,t){H(t,!0);let n=e=>{var t=Vm(),n=L(t),r=L(n);let i;var a=L(r),l=L(a),u=L(l,!0);N(l);var p=E(l,2),m=L(p,!0);N(p),N(a);var h=E(a,2);je(h,{get orientation(){return z(c)}});var g=E(h,2),_=L(g),v=L(_,!0);N(_);var y=E(_,2),b=L(y,!0);N(y),N(g),N(r),N(n);var x=E(n,2),S=L(x);{let e=A(()=>s(`현재 상태`,`Current state`));Q(S,{get code(){return z(f)},language:`json`,get label(){return z(e)},copy:!1})}N(x),N(t),V((e,t,n,a)=>{i=de(r,1,`separator-example svelte-1gisztm`,null,i,{vertical:z(c)===`vertical`}),d(u,e),d(m,t),d(v,n),d(b,a)},[()=>s(`검색 조건`,`Search criteria`),()=>s(`기간, 담당자, 상태를 조합해 결과 범위를 정합니다.`,`Combine date, owner, and status to define the result set.`),()=>s(`검색 결과`,`Search results`),()=>s(`조건과 구분된 영역에서 일치한 작업과 처리 상태를 확인합니다.`,`Review matching jobs and processing states in a visibly separated region.`)]),o(e,t)},i=e=>{var t=Hm(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return u},get invalid(){return i()},get value(){return z(c)},set value(e){D(c,e,!0)}})},t=A(()=>s(`방향`,`Orientation`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>s(`옵션`,`Options`)]),o(e,t)},a=w(t,`locale`,3,`ko`);function s(e,t){return a()===`en`?t:e}let c=R(`horizontal`),l=R(70),u=[`horizontal`,`vertical`].map(e=>({value:e,label:e})),f=A(()=>JSON.stringify({orientation:z(c)},null,2));var p=Um(),m=L(p);{let e=A(()=>s(`예제 미리보기`,`Example preview`)),t=A(()=>s(`예제 옵션`,`Example options`));K(m,{class:`example-layout`,get primary(){return n},get secondary(){return i},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(l)},set size(e){D(l,e,!0)}})}N(p),o(e,p),r()}var Gm=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),Km=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),qm=l(`<div class="example-layout-shell"><!></div>`);function Jm(e,t){let n=e=>{var t=Gm(),n=L(t),r=L(n);{let e=A(()=>a(`결과를 불러오는 중`,`Loading results`));Je(r,{class:`skeleton-example`,get lines(){return z(s)},get label(){return z(e)}})}N(n);var i=E(n,2),c=L(i);{let e=A(()=>a(`현재 상태`,`Current state`));Q(c,{get code(){return z(l)},language:`json`,get label(){return z(e)},copy:!1})}N(i),N(t),o(e,t)},r=e=>{var t=Km(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=A(()=>a(`줄 수`,`Lines`));Te(i,{get label(){return z(e)},min:1,max:5,get value(){return z(s)},set value(e){D(s,e,!0)}})}N(t),V(e=>d(r,e),[()=>a(`옵션`,`Options`)]),o(e,t)},i=w(t,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=R(3),c=R(70),l=A(()=>JSON.stringify({lines:z(s)},null,2));var u=qm(),f=L(u);{let e=A(()=>a(`예제 미리보기`,`Example preview`)),t=A(()=>a(`예제 옵션`,`Example options`));K(f,{class:`example-layout`,get primary(){return n},get secondary(){return r},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(c)},set size(e){D(c,e,!0)}})}N(u),o(e,u)}var Ym=l(`<li class="svelte-1nxwk0t"><code class="svelte-1nxwk0t"> </code><span> </span></li>`),Xm=l(`<ol class="svelte-1nxwk0t"></ol>`),Zm=l(`<div class="example-stack scroll-example svelte-1nxwk0t"><!></div>`);function Qm(e,t){H(t,!0);let n=w(t,`locale`,3,`ko`);function i(e,t){return n()===`en`?t:e}let a=A(()=>Array.from({length:18},(e,t)=>({id:t+1,level:t%5==0?`WARN`:`INFO`,message:t%4==0?i(`기관별 권한 스냅샷과 검색 결과의 매우 긴 식별자 경로를 비교했습니다.`,`Compared organization permission snapshots with a very long search result identifier path.`):i(`예제 단계가 정상적으로 완료되었습니다.`,`The sample step completed successfully.`)})));var s=Zm(),c=L(s);{let e=A(()=>i(`실행 로그`,`Execution log`));Ce(c,{get label(){return z(e)},orientation:`both`,maxBlockSize:`16rem`,maxInlineSize:`100%`,children:(e,t)=>{var n=Xm();f(n,21,()=>z(a),e=>e.id,(e,t)=>{var n=Ym(),r=L(n),i=L(r);N(r);var a=E(r),s=L(a,!0);N(a),N(n),V(e=>{d(i,`${e??``} ${z(t).level??``}`),d(s,z(t).message)},[()=>String(z(t).id).padStart(2,`0`)]),o(e,n)}),N(n),o(e,n)},$$slots:{default:!0}})}N(s),o(e,s),r()}var $m=l(`<li> </li>`),eh=l(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="scroll-top-example svelte-963lpd"><section class="scroll-top-results svelte-963lpd" tabindex="0"><h3 class="svelte-963lpd"> </h3> <ol class="svelte-963lpd"></ol></section> <!></div></div> <div class="example-feedback"><!></div></div>`);function th(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}let i=R(null),a=R(0),s=A(()=>Array.from({length:16},(e,t)=>r(`${t+1}번째 검색 결과`,`Search result ${t+1}`)));var c=eh(),l=L(c),u=L(l),p=L(u),m=L(p),h=L(m,!0);N(m);var g=E(m,2);f(g,23,()=>z(s),(e,t)=>`${t}-${e}`,(e,t)=>{var n=$m(),r=L(n,!0);N(n),V(()=>d(r,z(t))),o(e,n)}),N(g),N(p),ce(p,e=>D(i,e),()=>z(i));var _=E(p,2);{let e=A(()=>r(`검색 결과 맨 위로 이동`,`Back to the top of search results`));ut(_,{get target(){return z(i)},position:`absolute`,threshold:80,get label(){return z(e)},blockOffset:`var(--soya-space-3)`,inlineOffset:`var(--soya-space-3)`})}N(u),N(l);var v=E(l,2),b=L(v);{let e=A(()=>JSON.stringify({scrollTop:z(a),threshold:80},null,2)),t=A(()=>r(`현재 상태`,`Current state`));Q(b,{get code(){return z(e)},language:`json`,get label(){return z(t)},copy:!1})}N(v),N(c),V((e,t)=>{k(p,`aria-label`,e),d(h,t)},[()=>r(`스크롤 가능한 검색 결과`,`Scrollable search results`),()=>r(`검색 결과`,`Search results`)]),y(`scroll`,p,e=>D(a,e.currentTarget.scrollTop,!0)),o(e,c)}var nh=l(`<!> <!>`,1),rh=l(`<div class="sheet-fields svelte-1s44uhi"><!> <p class="svelte-1s44uhi"> </p></div>`),ih=l(`<div class="example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`);function ah(e,r){let i=w(r,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=A(()=>[{value:`search`,label:a(`통합 검색 품질 평가`,`Unified search quality evaluation`)},{value:`index`,label:a(`전체 색인 정합성 확인`,`Full index consistency check`)},{value:`enterprise`,label:a(`엔터프라이즈 기관별 사용자 권한 동기화 및 검색 결과 비교`,`Enterprise user permission synchronization and search result comparison`)}]),c=R(!1),l=R(`search`),f=R(``),p=A(()=>JSON.stringify({open:z(c),project:z(l),appliedProject:z(f)},null,2));function m(){D(f,z(l),!0),D(c,!1)}var h=ih(),g=L(h),_=L(g);{let e=(e,r=u)=>{W(e,se(r,{variant:`secondary`,class:`example-long-label`,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>a(`고급 검색 필터와 권한 조건 열기`,`Open advanced search and permission filters`)]),o(e,i)},$$slots:{default:!0}}))},r=e=>{var r=nh(),i=B(r);W(i,{variant:`secondary`,onclick:()=>D(c,!1),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>a(`취소`,`Cancel`)]),o(e,i)},$$slots:{default:!0}});var s=E(i,2);W(s,{onclick:m,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>a(`필터 적용`,`Apply filters`)]),o(e,i)},$$slots:{default:!0}}),o(e,r)},i=A(()=>a(`닫기`,`Close`)),f=A(()=>a(`검색 결과의 고급 필터와 기관별 권한 조건`,`Advanced search filters and organization permission criteria`)),p=A(()=>a(`시트 안에서 검색 가능한 콤보박스를 열어 오버레이 계층과 포커스 이동을 확인합니다.`,`Open a searchable Combobox in the Sheet to inspect overlay stacking and focus movement.`));Oc(_,{side:`right`,get closeLabel(){return z(i)},get title(){return z(f)},get description(){return z(p)},get open(){return z(c)},set open(e){D(c,e,!0)},trigger:e,footer:r,children:(e,t)=>{var n=rh(),r=L(n);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;{let t=A(()=>a(`검증 프로젝트 검색`,`Search validation projects in the Sheet`)),o=A(()=>a(`프로젝트 선택 열기`,`Open project selection`)),c=A(()=>a(`프로젝트 검색`,`Search projects`)),u=A(()=>a(`프로젝트를 찾지 못했습니다.`,`No projects found.`));cc(e,{get id(){return n()},get"aria-describedby"(){return r()},get"aria-label"(){return z(t)},get options(){return z(s)},get triggerLabel(){return z(o)},get searchPlaceholder(){return z(c)},get emptyLabel(){return z(u)},get invalid(){return i()},get value(){return z(l)},set value(e){D(l,e,!0)}})}},t=A(()=>a(`검증 프로젝트`,`Validation project`)),n=A(()=>a(`시트 위에 콤보박스 목록이 열립니다.`,`The Combobox popup opens above the Sheet.`));G(r,{get label(){return z(t)},get description(){return z(n)},children:e,$$slots:{default:!0}})}var i=E(r,2),c=L(i,!0);N(i),N(n),V(e=>d(c,e),[()=>a(`선택한 프로젝트의 성공, 실행 중, 오류 상태를 모두 비교합니다.`,`Compare success, running, and error states for the selected project.`)]),o(e,n)},$$slots:{trigger:!0,footer:!0,default:!0}})}N(g);var v=E(g,2),y=L(v);{let e=A(()=>a(`현재 상태`,`Current state`));Q(y,{get code(){return z(p)},language:`json`,get label(){return z(e)},copy:!1})}N(v),N(h),o(e,h)}var oh=l(`<div class="example-stack spinner-example svelte-113usxw"><div class="example-row"><!> <!> <!></div> <div class="loading-line svelte-113usxw"><!> <span class="svelte-113usxw"> </span></div></div>`);function sh(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}var i=oh(),a=L(i),s=L(a);{let e=A(()=>r(`작은 예제 데이터 로딩`,`Loading a small sample`));Ie(s,{size:`sm`,get label(){return z(e)}})}var c=E(s,2);{let e=A(()=>r(`검색 결과를 불러오는 중`,`Loading search results`));Ie(c,{size:`md`,get label(){return z(e)}})}var l=E(c,2);{let e=A(()=>r(`전체 색인 상태를 확인하는 중`,`Checking full index status`));Ie(l,{size:`lg`,get label(){return z(e)}})}N(a);var u=E(a,2),f=L(u);Ie(f,{decorative:!0,size:`sm`});var p=E(f,2),m=L(p,!0);N(p),N(u),N(i),V(e=>d(m,e),[()=>r(`기관별 권한 스냅샷과 긴 프로젝트 이름을 확인하는 중...`,`Checking organization permission snapshots and long project names...`)]),o(e,i)}var ch=l(`<span class="sidebar-nav-label svelte-96v9j9"> </span>`),lh=l(`<span class="sidebar-nav-icon svelte-96v9j9" aria-hidden="true"><!></span> <!>`,1),uh=l(`<nav class="example-navigation svelte-96v9j9"></nav>`),dh=l(`<small> </small>`),fh=l(`<div class="example-preview example-feedback-layout sidebar-example svelte-96v9j9"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),ph=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!></div>`),mh=l(`<div class="example-layout-shell"><!></div>`);function hh(e,r){let i=(e,t)=>{let n=()=>(t?.()).collapsed;var r=uh();f(r,21,()=>z(v),e=>e.value,(e,t)=>{{let r=A(()=>n()?`sidebar-nav-action is-compact`:`sidebar-nav-action`),i=A(()=>z(h)===z(t).value),a=A(()=>n()?z(t).label:void 0),s=A(()=>n()?z(t).label:void 0);W(e,{variant:`ghost`,get class(){return z(r)},get"aria-pressed"(){return z(i)},get"aria-label"(){return z(a)},get title(){return z(s)},onclick:()=>D(h,z(t).value,!0),children:(e,r)=>{var i=lh(),a=B(i),s=L(a);{let e=A(()=>z(t).value===`overview`?`grid`:z(t).value===`runs`?`history`:`shield-check`);ve(s,{get name(){return z(e)},size:`1rem`})}N(a);var c=E(a,2),l=e=>{var n=ch(),r=L(n,!0);N(n),V(()=>d(r,z(t).label)),o(e,n)};M(c,e=>{n()||e(l)}),o(e,i)},$$slots:{default:!0}})}}),N(r),V(e=>k(r,`aria-label`,e),[()=>u(`예제 작업 공간`,`Sample workspace`)]),o(e,r)},a=(e,t)=>{let n=()=>(t?.()).collapsed;var r=dh(),i=L(r,!0);N(r),V((e,t)=>{de(r,1,_(n()?`sidebar-footer-label is-compact`:`sidebar-footer-label`),`svelte-96v9j9`),k(r,`aria-label`,e),d(i,t)},[()=>n()?u(`Soya 예제 작업 공간 버전 0.1`,`Soya sample workspace version 0.1`):void 0,()=>n()?`v0.1`:u(`Soya 예제 작업 공간 · v0.1`,`Soya sample workspace · v0.1`)]),o(e,r)},s=e=>{var t=fh(),n=L(t),r=L(n);{let e=A(()=>u(`검색 품질 작업 공간`,`Search quality workspace`)),t=A(()=>u(`긴 프로젝트 이름과 도구 탐색 영역 예제`,`Long project name and tool navigation example`)),n=A(()=>u(`사이드바 축소`,`Collapse sidebar`)),o=A(()=>u(`사이드바 확장`,`Expand sidebar`)),s=A(()=>u(`예제 작업 공간 메뉴 열기`,`Open sample workspace menu`)),c=A(()=>u(`닫기`,`Close`));hl(r,{get title(){return z(e)},get description(){return z(t)},get navigation(){return i},get footer(){return a},get collapseLabel(){return z(n)},get expandLabel(){return z(o)},get mobileTriggerLabel(){return z(s)},get mobileCloseLabel(){return z(c)},get collapsed(){return z(p)},set collapsed(e){D(p,e,!0)},get open(){return z(m)},set open(e){D(m,e,!0)}})}N(n);var s=E(n,2),c=L(s);{let e=A(()=>u(`현재 상태`,`Current state`));Q(c,{get code(){return z(y)},language:`json`,get label(){return z(e)},copy:!1})}N(s),N(t),o(e,t)},c=e=>{var r=ph(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);W(s,{size:`sm`,variant:`secondary`,onclick:()=>D(p,!z(p)),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>z(p)?u(`데스크톱 사이드바 펼치기`,`Expand desktop sidebar`):u(`데스크톱 사이드바 축소하기`,`Collapse desktop sidebar`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>u(`옵션`,`Options`)]),o(e,r)},l=w(r,`locale`,3,`ko`);function u(e,t){return l()===`en`?t:e}let p=R(!1),m=R(!1),h=R(`overview`),g=R(70),v=A(()=>[{value:`overview`,label:u(`개요`,`Overview`)},{value:`runs`,label:u(`실행 기록`,`Run history`)},{value:`permissions`,label:u(`매우 긴 기관별 권한 비교 결과`,`Very long organization permission comparison results`)}]),y=A(()=>JSON.stringify({collapsed:z(p),open:z(m),section:z(h)},null,2));var b=mh(),x=L(b);{let e=A(()=>u(`예제 미리보기`,`Example preview`)),t=A(()=>u(`예제 옵션`,`Example options`));K(x,{class:`example-layout`,get primary(){return s},get secondary(){return c},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(g)},set size(e){D(g,e,!0)}})}N(b),o(e,b)}var gh=l(`<div class="example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`);function _h(e,r){let i=w(r,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=R(!1),c=A(()=>JSON.stringify({checked:z(s)},null,2));var l=gh(),u=L(l),f=L(u);{let e=A(()=>a(`켜면 30초마다 결과를 갱신합니다.`,`Refresh results every 30 seconds when enabled.`));we(f,{get description(){return z(e)},get checked(){return z(s)},set checked(e){D(s,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>a(`자동 새로고침`,`Automatic refresh`)]),o(e,i)},$$slots:{default:!0}})}N(u);var p=E(u,2),m=L(p);{let e=A(()=>a(`현재 상태`,`Current state`));Q(m,{get code(){return z(c)},language:`json`,get label(){return z(e)},copy:!1})}N(p),N(l),o(e,l)}var vh=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),yh=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <div class="example-row"><!> <!></div></div>`),bh=l(`<div class="example-layout-shell"><!></div>`);function xh(e,r){let i=e=>{var t=vh(),n=L(t),r=L(n),i=L(r);{let e=A(()=>c(`검색 결과에 적용할 태그`,`Tags applied to search results`)),t=A(()=>c(`태그를 입력하고 Enter`,`Enter a tag and press Enter`));Fc(i,{get label(){return z(e)},name:`tags`,get placeholder(){return z(t)},removeLabel:e=>c(`${e} 삭제`,`Remove ${e}`),get disabled(){return z(u)},get readonly(){return z(f)},get values(){return z(l)},set values(e){D(l,e,!0)}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>c(`현재 상태`,`Current state`));Q(s,{get code(){return z(m)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},a=e=>{var r=yh(),i=L(r),a=L(i,!0);N(i);var s=E(i,2),l=L(s);W(l,{size:`sm`,variant:`secondary`,onclick:()=>D(u,!z(u)),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>z(u)?c(`사용 가능하게`,`Enable`):c(`비활성화`,`Disable`)]),o(e,i)},$$slots:{default:!0}});var p=E(l,2);W(p,{size:`sm`,variant:`secondary`,onclick:()=>D(f,!z(f)),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>z(f)?c(`편집 가능하게`,`Allow editing`):c(`읽기 전용`,`Make read-only`)]),o(e,i)},$$slots:{default:!0}}),N(s),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(P([c(`검색`,`Search`),c(`권한`,`Permissions`)])),u=R(!1),f=R(!1),p=R(70),m=A(()=>JSON.stringify({values:z(l),disabled:z(u),readonly:z(f)},null,2));var h=bh(),g=L(h);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(g,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(p)},set size(e){D(p,e,!0)}})}N(h),o(e,h)}var Sh=l(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="table-example svelte-c5v7x1"><!> <!></div></div> <div class="example-feedback"><!></div></div>`);function Ch(e,r){let i=w(r,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=A(()=>[{id:`1048`,name:a(`검색 색인 검증`,`Search index validation`),status:a(`성공`,`Success`),records:1240},{id:`1047`,name:a(`권한 스냅샷`,`Permission snapshot`),status:a(`실행 중`,`Running`),records:392},{id:`1045`,name:a(`메타 정합성`,`Metadata consistency`),status:a(`오류`,`Error`),records:0}]),c=A(()=>[{key:`name`,label:a(`작업`,`Job`),sortable:!0},{key:`status`,label:a(`상태`,`Status`)},{key:`records`,label:a(`처리 건수`,`Records`),align:`end`,sortable:!0}]),l=R(P([])),u=R(P({key:`name`,direction:`asc`})),f=R(`comfortable`),p=A(()=>JSON.stringify({selected:z(l),sort:z(u),density:z(f)},null,2));var m=Sh(),h=L(m),g=L(h),_=L(g);{let e=A(()=>a(`최근 작업`,`Recent jobs`)),t=A(()=>a(`행 선택`,`Select rows`)),n=A(()=>a(`표시할 작업이 없습니다.`,`No jobs to display.`));An(_,{get rows(){return z(s)},get columns(){return z(c)},get density(){return z(f)},rowKey:e=>String(e.id),selectable:!0,get sort(){return z(u)},onsort:e=>D(u,e,!0),get caption(){return z(e)},get selectColumnLabel(){return z(t)},rowSelectLabel:(e,t)=>a(`${t+1}번째 행 선택`,`Select row ${t+1}`),get emptyLabel(){return z(n)},get selected(){return z(l)},set selected(e){D(l,e,!0)}})}var v=E(_,2);W(v,{size:`sm`,variant:`secondary`,onclick:()=>D(f,z(f)===`comfortable`?`compact`:`comfortable`,!0),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>z(f)===`comfortable`?a(`컴팩트 밀도 보기`,`Use compact density`):a(`기본 밀도 보기`,`Use comfortable density`)]),o(e,i)},$$slots:{default:!0}}),N(g),N(h);var y=E(h,2),b=L(y);{let e=A(()=>a(`현재 상태`,`Current state`));Q(b,{get code(){return z(p)},language:`json`,get label(){return z(e)},copy:!1})}N(y),N(m),o(e,m)}var wh=l(`<p> </p>`),Th=l(`<p><!> </p>`),Eh=l(`<div class="example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`);function Dh(e,i){H(i,!0);let a=e=>{var t=wh(),n=L(t,!0);N(t),V(e=>d(n,e),[()=>u(`선택된 작업 6건 중 5건이 성공했습니다.`,`Five of six selected jobs succeeded.`)]),o(e,t)},s=e=>{var r=Th(),i=L(r);ke(i,{tone:`warning`,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>u(`경고 1건`,`1 warning`)]),o(e,i)},$$slots:{default:!0}});var a=E(i);N(r),V(e=>d(a,` ${e??``}`),[()=>u(`오래 걸린 색인 단계를 확인하세요.`,`Review the slow indexing step.`)]),o(e,r)},c=e=>{{let t=A(()=>u(`원본 결과`,`Raw result`)),n=A(()=>u(`원본 결과 복사`,`Copy raw result`)),r=A(()=>u(`원본 결과 복사됨`,`Raw result copied`)),i=A(()=>u(`원본 결과를 복사할 수 없음`,`Unable to copy raw result`));Q(e,{get code(){return m},language:`json`,get label(){return z(t)},get copyLabel(){return z(n)},get copiedLabel(){return z(r)},get copyErrorLabel(){return z(i)},get highlightedLines(){return z(h)}})}},l=w(i,`locale`,3,`ko`);function u(e,t){return l()===`en`?t:e}let f=R(`summary`),p=A(()=>JSON.stringify({value:z(f)},null,2)),m=JSON.stringify({selected:6,success:5},null,2),h=R(void 0);re(()=>{let e=!0;return he(async()=>{let{highlightCode:e}=await import(`../chunks/CfZntF_6.js`);return{highlightCode:e}},__vite__mapDeps([0,1]),import.meta.url).then(async({highlightCode:t})=>{let n=await t(m,`json`);e&&D(h,n,!0)}).catch(()=>{e&&D(h,void 0)}),()=>{e=!1}});var g=Eh(),_=L(g),v=L(_);{let e=A(()=>u(`작업 결과 탭`,`Job result tabs`)),t=A(()=>[{value:`summary`,label:u(`요약`,`Summary`),content:a},{value:`diagnostics`,label:u(`진단`,`Diagnostics`),content:s},{value:`raw`,label:u(`원본`,`Raw`),content:c}]);On(v,{class:`tabs-example`,get label(){return z(e)},get items(){return z(t)},get value(){return z(f)},set value(e){D(f,e,!0)}})}N(_);var y=E(_,2),b=L(y);{let e=A(()=>u(`현재 상태`,`Current state`));Q(b,{get code(){return z(p)},language:`json`,get label(){return z(e)},copy:!1})}N(y),N(g),o(e,g),r()}var Oh=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),kh=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),Ah=l(`<div class="example-layout-shell"><!></div>`);function jh(e,i){H(i,!0);let a=e=>{var t=Oh(),n=L(t),r=L(n),i=L(r);{let e=A(()=>l(`작업 메모`,`Job notes`)),t=A(()=>l(`재현 조건과 기대 결과를 입력하세요`,`Enter reproduction steps and expected results`));De(i,{get resize(){return z(f)},get invalid(){return z(p)},rows:4,get"aria-label"(){return z(e)},get placeholder(){return z(t)},get value(){return z(u)},set value(e){D(u,e,!0)}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>l(`현재 상태`,`Current state`));Q(s,{get code(){return z(h)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},s=e=>{var r=kh(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return g},get invalid(){return i()},get value(){return z(f)},set value(e){D(f,e,!0)}})},t=A(()=>l(`크기 조절`,`Resize`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var c=E(s,2);Oe(c,{get checked(){return z(p)},set checked(e){D(p,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`오류 상태`,`Invalid`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(P(l(`재현 조건과 기대 결과를 기록하세요.`,`Record the reproduction steps and expected result.`))),f=R(`vertical`),p=R(!1),m=R(70),h=A(()=>JSON.stringify({value:z(u),resize:z(f),invalid:z(p),characterCount:z(u).length},null,2)),g=[`none`,`vertical`,`both`].map(e=>({value:e,label:e}));var _=Ah(),v=L(_);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(v,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(m)},set size(e){D(m,e,!0)}})}N(_),o(e,_),r()}var Mh=l(`<div class="milestone-meta svelte-1jr5za0"><strong> </strong> <!></div> <time class="svelte-1jr5za0"> </time> <p class="svelte-1jr5za0"> </p>`,1),Nh=l(`<li><!></li>`),Ph=l(`<div class="example-preview-main"><!></div>`);function Fh(e,r){let i=w(r,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=A(()=>[{id:`released`,date:`2026-09-28`,dateLabel:a(`2026년 9월 28일`,`September 28, 2026`),title:a(`첫 공개 릴리스`,`First public release`),description:a(`Soya UI 컴포넌트와 문서를 공개했습니다.`,`Published Soya UI components and documentation.`)},{id:`preview`,date:`2026-09-24`,dateLabel:a(`2026년 9월 24일`,`September 24, 2026`),title:a(`구성 요소 검증`,`Component validation`),description:a(`조합 예제와 반응형 화면을 점검했습니다.`,`Checked composition examples and responsive layouts.`)}]);var l=Ph(),u=L(l);{let e=A(()=>a(`릴리스 이력`,`Release history`));Ln(u,{get label(){return z(e)},class:`timeline-example`,children:(e,r)=>{var i=c(),l=B(i);f(l,19,()=>z(s),e=>e.id,(e,r,i)=>{var s=Nh(),c=L(s);Ae(c,{padding:`compact`,children:(e,s)=>{var c=Mh(),l=B(c),u=L(l),f=L(u,!0);N(u);var p=E(u,2),m=e=>{ke(e,{tone:`info`,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>a(`최신`,`Latest`)]),o(e,i)},$$slots:{default:!0}})};M(p,e=>{z(i)===0&&e(m)}),N(l);var h=E(l,2),g=L(h,!0);N(h);var _=E(h,2),v=L(_,!0);N(_),V(()=>{d(f,z(r).title),k(h,`datetime`,z(r).date),d(g,z(r).dateLabel),d(v,z(r).description)}),o(e,c)},$$slots:{default:!0}}),N(s),V(()=>k(s,`id`,z(r).id)),o(e,s)}),o(e,i)},$$slots:{default:!0}})}N(l),o(e,l)}var Ih=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack date-picker-example svelte-1dqkoi3"><!></div></div> <div class="example-feedback"><!></div></div>`),Lh=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),Rh=l(`<div class="example-layout-shell"><!></div>`);function zh(e,i){H(i,!0);let a=e=>{var t=Ih(),n=L(t),r=L(n),i=L(r);{let e=A(()=>l(`검토 기간 선택`,`Select review date`)),t=A(()=>l(`검색 품질 검토 기간`,`Search quality review date`)),n=A(()=>l(`선택 지우기`,`Clear selection`)),r=A(()=>l(`이전 달`,`Previous month`)),a=A(()=>l(`다음 달`,`Next month`));Me(i,{get mode(){return z(u)},get locale(){return z(h)},month:new Date(2026,8,1),min:new Date(2026,8,1),max:new Date(2026,11,31),get placeholder(){return z(e)},get label(){return z(t)},get clearLabel(){return z(n)},get previousMonthLabel(){return z(r)},get nextMonthLabel(){return z(a)},get showClear(){return z(p)},get value(){return z(f)},set value(e){D(f,e,!0)}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>l(`현재 상태`,`Current state`));Q(s,{get code(){return z(_)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},s=e=>{var r=Lh(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get value(){return z(u)},get options(){return g},onvaluechange:v,get invalid(){return i()}})},t=A(()=>l(`선택 방식`,`Selection mode`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var c=E(s,2);Oe(c,{get checked(){return z(p)},set checked(e){D(p,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`선택 지우기 표시`,`Show clear action`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(`single`),f=R(P(new Date(2026,8,18))),p=R(!0),m=R(70),h=A(()=>l(`ko-KR`,`en-US`)),g=[{value:`single`,label:`single`},{value:`range`,label:`range`}],_=A(()=>JSON.stringify({mode:z(u),value:z(f)},null,2));function v(e){D(u,e,!0),D(f,null)}var y=Rh(),b=L(y);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(b,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(m)},set size(e){D(m,e,!0)}})}N(y),o(e,y),r()}var Bh=e=>{We(e,{alt:`Alex Morgan`,fallback:`AM`,size:`sm`})},Vh=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack item-example svelte-bpx7e4"><!></div></div> <div class="example-feedback"><!></div></div>`),Hh=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),Uh=l(`<div class="example-layout-shell"><!></div>`);function Wh(e,i){H(i,!0);let a=e=>{ke(e,{tone:`success`,rounded:!0,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>f(`완료`,`Complete`)]),o(e,i)},$$slots:{default:!0}})},s=e=>{W(e,{size:`sm`,variant:`ghost`,onclick:()=>D(h,!0),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>f(`열기`,`Open`)]),o(e,i)},$$slots:{default:!0}})},c=e=>{var t=Vh(),n=L(t),r=L(n),i=L(r);{let e=A(()=>f(`검색 품질 검토`,`Search quality review`)),t=A(()=>f(`최근 실행 결과와 권한 검증 요약을 확인합니다.`,`Review the latest run and permission validation summary.`));Le(i,{get title(){return z(e)},get description(){return z(t)},get media(){return Bh},get meta(){return a},get action(){return s},get variant(){return z(p)},get size(){return z(m)}})}N(r),N(n);var c=E(n,2),l=L(c);{let e=A(()=>f(`현재 상태`,`Current state`));Q(l,{get code(){return z(y)},language:`json`,get label(){return z(e)},copy:!1})}N(c),N(t),o(e,t)},l=e=>{var t=Hh(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return _},get invalid(){return i()},get value(){return z(p)},set value(e){D(p,e,!0)}})},t=A(()=>f(`형태`,`Variant`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var a=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return v},get invalid(){return i()},get value(){return z(m)},set value(e){D(m,e,!0)}})},t=A(()=>f(`크기`,`Size`));G(a,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>f(`옵션`,`Options`)]),o(e,t)},u=w(i,`locale`,3,`ko`);function f(e,t){return u()===`en`?t:e}let p=R(`outline`),m=R(`md`),h=R(!1),g=R(70),_=[`default`,`outline`,`muted`].map(e=>({value:e,label:e})),v=[`sm`,`md`].map(e=>({value:e,label:e})),y=A(()=>JSON.stringify({variant:z(p),size:z(m),opened:z(h)},null,2));var b=Uh(),x=L(b);{let e=A(()=>f(`예제 미리보기`,`Example preview`)),t=A(()=>f(`예제 옵션`,`Example options`));K(x,{class:`example-layout`,get primary(){return c},get secondary(){return l},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(g)},set size(e){D(g,e,!0)}})}N(b),o(e,b),r()}var Gh=l(`<article><strong> </strong> <p> </p></article>`),Kh=l(`<!> <!>`,1),qh=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main message-scroller-preview svelte-1digcks"><div class="message-scroller-actions svelte-1digcks"><!> <!></div> <!></div> <div class="example-feedback"><!></div></div>`),Jh=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),Yh=l(`<div class="example-layout-shell"><!></div>`);function Xh(e,r){let i=e=>{var r=qh(),i=L(r),a=L(i),s=L(a);W(s,{size:`sm`,variant:`secondary`,onclick:y,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`이전 기록 추가`,`Prepend history`)]),o(e,i)},$$slots:{default:!0}});var m=E(s,2);W(m,{size:`sm`,onclick:v,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`새 메시지 추가`,`Append message`)]),o(e,i)},$$slots:{default:!0}}),N(a);var g=E(a,2);{let e=(e,r)=>{let i=()=>(r?.()).scrollToMessage;var a=Kh(),s=B(a);W(s,{size:`sm`,variant:`ghost`,onclick:()=>i()(`m-1`),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`첫 메시지로 이동`,`Jump to first message`)]),o(e,i)},$$slots:{default:!0}});var u=E(s,2);f(u,17,()=>l,e=>e.id,(e,t)=>{var n=Gh(),r=L(n),i=L(r,!0);N(r);var a=E(r,2),s=L(a,!0);N(a),N(n),V(e=>{k(n,`data-message-id`,z(t).id),k(n,`data-own`,z(t).own||void 0),d(i,z(t).author),d(s,e)},[()=>z(t).body()]),o(e,n)}),o(e,a)},r=A(()=>c(`검증 대화`,`Verification conversation`)),i=A(()=>c(`최신 메시지로 이동`,`Jump to latest`));Ue(g,{get label(){return z(r)},get latestLabel(){return z(i)},get follow(){return z(u)},get threshold(){return z(p)},maxBlockSize:`18rem`,onpositionchange:e=>D(h,e,!0),children:e,$$slots:{default:!0}})}N(i);var b=E(i,2),x=L(b);{let e=A(()=>c(`현재 상태`,`Current state`));Q(x,{get code(){return z(_)},language:`json`,get label(){return z(e)},copy:!1})}N(b),N(r),o(e,r)},a=e=>{var r=Jh(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);Oe(s,{get checked(){return z(u)},set checked(e){D(u,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`최신 콘텐츠 자동 추적`,`Follow live content`)]),o(e,i)},$$slots:{default:!0}});var l=E(s,2);{let e=A(()=>c(`최신 위치 판정 거리`,`Live-edge threshold`));Te(l,{get label(){return z(e)},min:0,max:96,step:8,formatValue:e=>`${e}px`,get value(){return z(p)},set value(e){D(p,e,!0)}})}N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=P([{id:`m-1`,author:`Alex`,body:()=>c(`오늘 배포 범위를 확인했습니다.`,`I reviewed today’s deployment scope.`)},{id:`m-2`,author:`Morgan`,body:()=>c(`검색 화면부터 점검할게요.`,`I will verify the search screen first.`),own:!0},{id:`m-3`,author:`Taylor`,body:()=>c(`모바일 결과도 함께 확인해 주세요.`,`Please check the mobile results as well.`)},{id:`m-4`,author:`Morgan`,body:()=>c(`첫 번째 시나리오는 통과했습니다.`,`The first scenario passed.`),own:!0},{id:`m-5`,author:`Alex`,body:()=>c(`키보드 탐색 결과는 어떤가요?`,`How did keyboard navigation behave?`)},{id:`m-6`,author:`Morgan`,body:()=>c(`포커스 순서도 정상입니다.`,`The focus order is correct too.`),own:!0}]),u=R(!0),p=R(32),m=R(70),h=R(P({atLiveEdge:!0,hasNewContent:!1})),g=7,_=A(()=>JSON.stringify({...z(h),messageCount:l.length},null,2));function v(){l.push({id:`m-${g++}`,author:g%2==0?`Alex`:`Morgan`,body:()=>c(`새 검증 결과가 도착했습니다.`,`A new verification result arrived.`),own:g%2!=0})}function y(){let e=`m-${g++}`;l.unshift({id:e,author:`Jordan`,body:()=>c(`이전 대화 기록을 불러왔습니다.`,`Earlier conversation history was loaded.`)})}var b=Yh(),x=L(b);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(x,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(m)},set size(e){D(m,e,!0)}})}N(b),o(e,b)}var Zh=l(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="questionnaire-example svelte-jthkec"><!></div></div> <div class="example-feedback"><!></div></div>`);function Qh(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}let i=R(P({})),a=R(null),s=A(()=>[{id:`format`,kind:`single`,required:!0,label:r(`어떤 형식이 필요한가요?`,`Which format do you need?`),options:[{value:`summary`,label:r(`요약`,`Summary`)},{value:`full`,label:r(`상세 보고서`,`Full report`)}]},{id:`details`,kind:`multiple`,label:r(`포함할 정보를 선택하세요.`,`Choose what to include.`),options:[{value:`metrics`,label:r(`지표`,`Metrics`)},{value:`notes`,label:r(`검토 메모`,`Review notes`)}]},{id:`message`,kind:`text`,label:r(`추가 요청이 있나요?`,`Any additional requests?`),placeholder:r(`요청 사항을 입력하세요.`,`Enter any requests.`)}]),c=A(()=>({progress:r(`질문`,`Question`),back:r(`이전`,`Back`),next:r(`다음`,`Next`),skip:r(`건너뛰기`,`Skip`),submit:r(`제출`,`Submit`)})),l=A(()=>JSON.stringify({answers:z(i),submitted:z(a)},null,2));var u=Zh(),d=L(u),f=L(d),p=L(f);{let e=A(()=>r(`보고서 설정 설문`,`Report configuration survey`));Be(p,{get questions(){return z(s)},get labels(){return z(c)},get label(){return z(e)},onsubmit:e=>D(a,e,!0),get answers(){return z(i)},set answers(e){D(i,e,!0)}})}N(f),N(d);var m=E(d,2),h=L(m);{let e=A(()=>r(`현재 상태`,`Current state`));Q(h,{get code(){return z(l)},language:`json`,get label(){return z(e)},copy:!1})}N(m),N(u),o(e,u)}var $h=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main trace-preview svelte-iu7kq4"><!> <!> <!></div> <div class="example-feedback"><!></div></div>`),eg=l(`<div class="example-options svelte-iu7kq4"><h3 class="example-options-title"> </h3> <label class="svelte-iu7kq4"><span class="svelte-iu7kq4"> </span> <!></label> <!> <!></div>`),tg=l(`<div class="example-layout-shell"><!></div>`);function ng(e,i){H(i,!0);let a=e=>{var r=$h(),i=L(r),a=L(i);{let e=e=>{ve(e,{name:`check`,size:`1rem`})},r=e=>{t();var r=n();V(e=>d(r,e),[()=>l(`검색 의도와 범위를 확인했습니다.`,`Identified search intent and scope.`)]),o(e,r)},i=A(()=>l(`요청 분석`,`Analyze request`)),s=A(()=>l(`완료`,`Success`));Ge(a,{get title(){return z(i)},status:`success`,get statusLabel(){return z(s)},leading:e,description:r,$$slots:{leading:!0,description:!0}})}var s=E(a,2);{let e=e=>{ve(e,{name:`search`,size:`1rem`})},r=e=>{t();var r=n();V(e=>d(r,e),[()=>l(`문서와 작업에서 근거를 수집합니다.`,`Collecting evidence from documents and tasks.`)]),o(e,r)},i=e=>{t();var r=n(`1.8s`);o(e,r)},a=A(()=>l(`관련 문서 검색`,`Search related documents`));Ge(s,{get title(){return z(a)},get status(){return z(u)},get statusLabel(){return z(g)},get disabled(){return z(p)},get open(){return z(f)},set open(e){D(f,e,!0)},leading:e,description:r,trailing:i,children:(e,t)=>{{let t=A(()=>l(`검색 요청`,`Search request`));Q(e,{get code(){return z(v)},language:`json`,get label(){return z(t)},copy:!1,lineNumbers:!1})}},$$slots:{leading:!0,description:!0,trailing:!0,default:!0}})}var c=E(s,2);{let e=e=>{ve(e,{name:`history`,size:`1rem`})},r=e=>{t();var r=n();V(e=>d(r,e),[()=>l(`검색 단계가 끝나면 시작합니다.`,`Starts when search is complete.`)]),o(e,r)},i=A(()=>l(`응답 작성`,`Compose response`)),a=A(()=>l(`대기 중`,`Queued`));Ge(c,{get title(){return z(i)},status:`queued`,get statusLabel(){return z(a)},leading:e,description:r,$$slots:{leading:!0,description:!0}})}N(i);var m=E(i,2),h=L(m);{let e=A(()=>l(`현재 상태`,`Current state`));Q(h,{get code(){return z(_)},language:`json`,get label(){return z(e)},copy:!1})}N(m),N(r),o(e,r)},s=e=>{var r=eg(),i=L(r),a=L(i,!0);N(i);var s=E(i,2),c=L(s),m=L(c,!0);N(c);var g=E(c,2);Z(g,{get options(){return z(h)},get value(){return z(u)},set value(e){D(u,e,!0)}}),N(s);var _=E(s,2);Oe(_,{get checked(){return z(f)},set checked(e){D(f,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`상세 내용 펼치기`,`Expand details`)]),o(e,i)},$$slots:{default:!0}});var v=E(_,2);Oe(v,{get checked(){return z(p)},set checked(e){D(p,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`펼침 동작 비활성화`,`Disable disclosure`)]),o(e,i)},$$slots:{default:!0}}),N(r),V((e,t)=>{d(a,e),d(m,t)},[()=>l(`옵션`,`Options`),()=>l(`검색 단계 상태`,`Search step status`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(`running`),f=R(!0),p=R(!1),m=R(70),h=A(()=>[{value:`queued`,label:l(`대기 중`,`Queued`)},{value:`running`,label:l(`실행 중`,`Running`)},{value:`success`,label:l(`완료`,`Success`)},{value:`error`,label:l(`오류`,`Error`)}]),g=A(()=>z(h).find(e=>e.value===z(u))?.label??z(u)),_=A(()=>JSON.stringify({status:z(u),open:z(f),disabled:z(p)},null,2)),v=A(()=>JSON.stringify({query:`deployment checklist`,sources:[`docs`,`tasks`]},null,2));var y=tg(),b=L(y);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(b,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(m)},set size(e){D(m,e,!0)}})}N(y),o(e,y),r()}var rg=l(`<span class="step-number svelte-57d9nl" aria-hidden="true"> </span>`),ig=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="sortable-list-example svelte-57d9nl"><!></div></div> <div class="example-feedback"><!></div></div>`),ag=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!> <!></div>`),og=l(`<div class="example-layout-shell"><!></div>`);function sg(e,r){let i=e=>{var t=ig(),n=L(t),r=L(n),i=L(r);{let e=(e,t=u,n)=>{let r=()=>(n?.()).index;Le(e,{get title(){return z(_)[t()]},size:`sm`,media:e=>{var t=rg(),n=L(t,!0);N(t),V(()=>d(n,r()+1)),o(e,t)},$$slots:{media:!0}})},t=A(()=>c(`변환 단계`,`Transform steps`));Ku(i,{get strategy(){return z(f)},get labels(){return z(v)},get disabled(){return z(m)},get label(){return z(t)},getKey:e=>e,getLabel:e=>z(_)[e],isFixed:e=>z(p)&&e===`locked`,onreorder:(e,t)=>D(h,t,!0),get items(){return z(l)},set items(e){D(l,e,!0)},children:e,$$slots:{default:!0}})}N(r),N(n);var a=E(n,2),s=L(a);{let e=A(()=>c(`현재 상태`,`Current state`));Q(s,{get code(){return z(b)},language:`json`,get label(){return z(e)},copy:!1})}N(a),N(t),o(e,t)},a=e=>{var r=ag(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return z(y)},get invalid(){return i()},get value(){return z(f)},set value(e){D(f,e,!0)}})},t=A(()=>c(`이동 방식`,`Reorder strategy`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var l=E(s,2);Oe(l,{get checked(){return z(p)},set checked(e){D(p,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`권한 검사 위치 고정`,`Fix the Check access position`)]),o(e,i)},$$slots:{default:!0}});var u=E(l,2);Oe(u,{get checked(){return z(m)},set checked(e){D(m,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`목록 이동 비활성화`,`Disable reordering`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(P([`load`,`validate`,`locked`,`normalize`,`save`])),f=R(`move`),p=R(!0),m=R(!1),h=R(null),g=R(70),_=A(()=>({load:c(`원본 읽기`,`Load records`),validate:c(`형식 검증`,`Validate format`),locked:c(`권한 검사`,`Check access`),normalize:c(`값 정규화`,`Normalize values`),save:c(`결과 저장`,`Save results`)})),v=A(()=>({menu:e=>c(`${e} 순서 변경`,`Reorder ${e}`),up:c(`위로 이동`,`Move up`),down:c(`아래로 이동`,`Move down`),fixed:c(`위치 고정`,`Fixed`),instructions:c(`이동 메뉴를 사용하거나 Alt 키와 위쪽 또는 아래쪽 화살표를 누르세요.`,`Use the move menu or press Alt with the Up or Down arrow.`),moved:(e,t,n)=>c(`${e} 항목이 ${n}개 중 ${t}번째로 이동했습니다.`,`${e} moved to position ${t} of ${n}.`)})),y=A(()=>[{value:`move`,label:c(`삽입 이동`,`Insert`)},{value:`swap`,label:c(`자리 교환`,`Swap`)}]),b=A(()=>JSON.stringify({items:z(l),strategy:z(f),fixed:z(p),disabled:z(m),lastMove:z(h)},null,2));var x=og(),S=L(x);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(S,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(g)},set size(e){D(g,e,!0)}})}N(x),o(e,x)}var cg=l(`<div class="example-stack"><strong> </strong> <!></div>`),lg=l(`<div class="example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`);function ug(t,n){H(n,!0);let i=w(n,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=Mt(),l=A(()=>({light:a(`라이트`,`Light`),dark:a(`다크`,`Dark`),system:a(`시스템`,`System`)})),f=A(()=>({neutral:a(`중립`,`Neutral`),blue:a(`파랑`,`Blue`),violet:a(`보라`,`Violet`),green:a(`초록`,`Green`)}));var p=c(),m=B(p);e(m,()=>`${s.mode}-${s.preset}-${s.density}`,e=>{tt(e,{scope:`local`,get initialMode(){return s.mode},get initialPreset(){return s.preset},get density(){return s.density},persist:!1,class:`example-full-theme-stage theme-example-stage`,children:(e,t=u)=>{var n=lg(),r=L(n),i=L(r);Ae(i,{padding:`comfortable`,children:(e,n)=>{var r=cg(),i=L(r),s=L(i);N(i);var c=E(i,2);{let e=A(()=>a(`색상 모드`,`Color mode`)),t=A(()=>a(`라이트`,`Light`)),n=A(()=>a(`다크`,`Dark`)),r=A(()=>a(`시스템`,`System`)),i=A(()=>a(`색상 프리셋`,`Color preset`)),o=A(()=>a(`중립`,`Neutral`)),s=A(()=>a(`파랑`,`Blue`)),l=A(()=>a(`보라`,`Violet`)),u=A(()=>a(`초록`,`Green`));ct(c,{showPreset:!0,get modeLabel(){return z(e)},get lightLabel(){return z(t)},get darkLabel(){return z(n)},get systemLabel(){return z(r)},get presetLabel(){return z(i)},get neutralLabel(){return z(o)},get blueLabel(){return z(s)},get violetLabel(){return z(l)},get greenLabel(){return z(u)}})}N(r),V(()=>d(s,`${z(f)[t().preset]??``} · ${z(l)[t().mode]??``}`)),o(e,r)},$$slots:{default:!0}}),N(r);var s=E(r,2),c=L(s);{let e=A(()=>JSON.stringify({scope:t().scope,mode:t().mode,effectiveMode:t().effectiveMode,preset:t().preset,density:t().density,template:t().template??null},null,2)),n=A(()=>a(`현재 상태`,`Current state`));Q(c,{get code(){return z(e)},language:`json`,get label(){return z(n)},copy:!1})}N(s),N(n),o(e,n)},$$slots:{default:!0}})}),o(t,p),r()}var dg=l(`<div class="example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`);function fg(t,n){H(n,!0);let i=w(n,`locale`,3,`ko`);function a(e,t){return i()===`en`?t:e}let s=Mt();var l=c(),d=B(l);e(d,()=>`${s.mode}-${s.preset}-${s.density}`,e=>{tt(e,{scope:`local`,get initialMode(){return s.mode},get initialPreset(){return s.preset},get density(){return s.density},persist:!1,class:`example-full-theme-stage theme-example-stage`,children:(e,t=u)=>{var n=dg(),r=L(n),i=L(r);{let e=A(()=>a(`색상 모드`,`Color mode`)),t=A(()=>a(`라이트`,`Light`)),n=A(()=>a(`다크`,`Dark`)),r=A(()=>a(`시스템`,`System`)),o=A(()=>a(`색상 프리셋`,`Color preset`)),s=A(()=>a(`중립`,`Neutral`)),c=A(()=>a(`파랑`,`Blue`)),l=A(()=>a(`보라`,`Violet`)),u=A(()=>a(`초록`,`Green`));ct(i,{showPreset:!0,get modeLabel(){return z(e)},get lightLabel(){return z(t)},get darkLabel(){return z(n)},get systemLabel(){return z(r)},get presetLabel(){return z(o)},get neutralLabel(){return z(s)},get blueLabel(){return z(c)},get violetLabel(){return z(l)},get greenLabel(){return z(u)}})}N(r);var s=E(r,2),c=L(s);{let e=A(()=>JSON.stringify({scope:t().scope,mode:t().mode,effectiveMode:t().effectiveMode,preset:t().preset,density:t().density,template:t().template??null},null,2)),n=A(()=>a(`현재 상태`,`Current state`));Q(c,{get code(){return z(e)},language:`json`,get label(){return z(n)},copy:!1})}N(s),N(n),o(e,n)},$$slots:{default:!0}})}),o(t,l),r()}var pg=l(`<div class="example-preview-main"><div class="example-stack toast-policy-example"><div class="example-row"><!> <!></div> <!></div></div> <div class="example-feedback"><!></div>`,1),mg=l(`<div class="example-preview example-feedback-layout"><!></div>`),hg=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!></div>`),gg=l(`<div class="example-layout-shell"><!></div>`);function _g(i,a){H(a,!0);let s=r=>{var i=mg(),a=L(i);e(a,()=>z(m),e=>{Qn(e,{get state(){return z(m)},children:(e,r)=>{var i=pg(),a=B(i),s=L(a),c=L(s),l=L(c);W(l,{onclick:y,children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>u(`알림 ${z(p)+1}개 추가`,`Add ${z(p)+1} notifications`)]),o(e,i)},$$slots:{default:!0}});var h=E(l,2);{let e=A(()=>!z(m).items.length);W(h,{variant:`secondary`,get disabled(){return z(e)},onclick:()=>z(m).items[0]&&z(m).dismiss(z(m).items[0].id),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>u(`가장 오래된 표시 중 알림 닫기`,`Dismiss the oldest visible notification`)]),o(e,i)},$$slots:{default:!0}})}N(c);var _=E(c,2);{let e=A(()=>u(`${z(f)} 알림`,`${z(f)} notifications`));ar(_,{get label(){return z(e)},closeLabel:e=>u(`${e} 닫기`,`Dismiss ${e}`)})}N(s),N(a);var v=E(a,2),b=L(v);{let e=A(()=>u(`현재 상태`,`Current state`));Q(b,{get code(){return z(g)},language:`json`,get label(){return z(e)},copy:!1})}N(v),o(e,i)},$$slots:{default:!0}})}),N(i),o(r,i)},c=e=>{var t=hg(),n=L(t),r=L(n,!0);N(n);var i=E(n,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get value(){return z(f)},get options(){return _},onvaluechange:x,get invalid(){return i()}})},t=A(()=>u(`알림 초과 처리 정책`,`Toast overflow policy`));G(i,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var a=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;{let t=A(()=>String(z(p)));Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get value(){return z(t)},get options(){return v},onvaluechange:S,get invalid(){return i()}})}},t=A(()=>u(`동시에 보이는 알림 수`,`Visible notification count`));G(a,{get label(){return z(t)},children:e,$$slots:{default:!0}})}N(t),V(e=>d(r,e),[()=>u(`옵션`,`Options`)]),o(e,t)},l=w(a,`locale`,3,`ko`);function u(e,t){return l()===`en`?t:e}let f=R(`queue`),p=R(2),m=R(Gn({maxVisible:2,defaultDuration:12e3,overflow:`queue`})),h=R(70),g=A(()=>JSON.stringify({policy:z(f),capacity:z(p),visible:z(m).items.map(({id:e,title:t,tone:n})=>({id:e,title:t,tone:n}))},null,2)),_=[{value:`queue`,label:`queue`},{value:`dismiss-oldest`,label:`dismiss-oldest`}],v=[1,2,3].map(e=>({value:String(e),label:String(e)}));function y(){z(m).clear();for(let e=0;e<z(p)+1;e+=1)z(m).push({title:u(`${e+1}번째 알림`,`Notification ${e+1}`),description:u(`예제 알림 ${e+1}`,`Sample notification ${e+1}`),tone:e===z(p)?`warning`:`info`})}function b(e,t){z(m).destroy(),D(f,e,!0),D(p,t,!0),D(m,Gn({maxVisible:t,defaultDuration:12e3,overflow:e}))}function x(e){(e===`queue`||e===`dismiss-oldest`)&&b(e,z(p))}function S(e){b(z(f),Number(e))}ne(()=>z(m).destroy());var C=gg(),T=L(C);{let e=A(()=>u(`예제 미리보기`,`Example preview`)),t=A(()=>u(`예제 옵션`,`Example options`));K(T,{class:`example-layout`,get primary(){return s},get secondary(){return c},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(h)},set size(e){D(h,e,!0)}})}N(C),o(i,C),r()}var vg=l(`<div class="example-preview-main"><div class="example-stack"><div class="example-row"><!> <!> <!></div> <!></div></div> <div class="example-feedback"><!></div>`,1),yg=l(`<div class="example-preview example-feedback-layout"><!></div>`),bg=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!> <!> <!> <!></div>`),xg=l(`<div class="example-layout-shell"><!></div>`);function Sg(e,i){H(i,!0);let a=e=>{var r=yg();Qn(L(r),{get state(){return u},children:(e,r)=>{var i=vg(),a=B(i),s=L(a),c=L(s),_=L(c);W(_,{onclick:()=>u.push({title:l(`예제 알림`,`Sample notification`),description:l(`선택한 색상과 동작을 적용했습니다.`,`The selected tone and behavior are applied.`),tone:z(p),duration:6e3,showProgress:z(m),autoDismiss:z(h),dismissible:z(g)}),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`설정한 알림 표시`,`Show configured notification`)]),o(e,i)},$$slots:{default:!0}});var y=E(_,2);W(y,{variant:`danger`,onclick:()=>u.push({title:l(`작업 실패`,`Job failed`),description:l(`예제 데이터 스키마를 확인하세요.`,`Check the sample data schema.`),tone:`danger`,duration:0,showProgress:!1,autoDismiss:!1,dismissible:!0}),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`고정 알림 표시`,`Show persistent notification`)]),o(e,i)},$$slots:{default:!0}});var b=E(y,2);W(b,{variant:`ghost`,onclick:()=>u.clear(),children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`알림 모두 지우기`,`Clear notifications`)]),o(e,i)},$$slots:{default:!0}}),N(c);var x=E(c,2);{let e=A(()=>l(`예제 알림`,`Example notifications`));ar(x,{get label(){return z(e)},closeLabel:e=>l(`${e} 닫기`,`Dismiss ${e}`),get position(){return z(f)}})}N(s),N(a);var S=E(a,2),C=L(S);{let e=A(()=>l(`현재 상태`,`Current state`));Q(C,{get code(){return z(v)},language:`json`,get label(){return z(e)},copy:!1})}N(S),o(e,i)},$$slots:{default:!0}}),N(r),o(e,r)},s=e=>{var r=bg(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return y},get invalid(){return i()},get value(){return z(f)},set value(e){D(f,e,!0)}})},t=A(()=>l(`위치`,`Position`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var c=E(s,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return b},get invalid(){return i()},get value(){return z(p)},set value(e){D(p,e,!0)}})},t=A(()=>l(`색상`,`Tone`));G(c,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var u=E(c,2);Oe(u,{get checked(){return z(m)},set checked(e){D(m,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`진행 표시`,`Show progress`)]),o(e,i)},$$slots:{default:!0}});var _=E(u,2);Oe(_,{get checked(){return z(h)},set checked(e){D(h,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`자동 닫기`,`Auto-dismiss`)]),o(e,i)},$$slots:{default:!0}});var v=E(_,2);Oe(v,{get checked(){return z(g)},set checked(e){D(g,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`닫기 허용`,`Dismissible`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=Gn({defaultDuration:6e3}),f=R(`bottom-end`),p=R(`success`),m=R(!0),h=R(!0),g=R(!0),_=R(70),v=A(()=>JSON.stringify({position:z(f),tone:z(p),showProgress:z(m),autoDismiss:z(h),dismissible:z(g),notifications:u.items.map(({id:e,title:t,tone:n})=>({id:e,title:t,tone:n}))},null,2)),y=[{value:`top-start`,label:`top-start`},{value:`top-center`,label:`top-center`},{value:`top-end`,label:`top-end`},{value:`bottom-start`,label:`bottom-start`},{value:`bottom-center`,label:`bottom-center`},{value:`bottom-end`,label:`bottom-end`}],b=[{value:`info`,label:`info`},{value:`success`,label:`success`},{value:`warning`,label:`warning`},{value:`danger`,label:`danger`}];ne(()=>u.destroy());var x=xg(),S=L(x);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(S,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(_)},set size(e){D(_,e,!0)}})}N(x),o(e,x),r()}var Cg=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><!></div> <div class="example-feedback"><!></div></div>`),wg=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!> <!> <!></div>`),Tg=l(`<div class="example-layout-shell"><!></div>`);function Eg(e,r){let i=e=>{var t=Cg(),n=L(t),r=L(n);{let e=(e,t=u)=>{{let n=A(()=>z(f)?c(`작업 정보 확인됨`,`Job details viewed`):c(`작업 정보 보기`,`View job details`));ge(e,se(t,{get label(){return z(n)},variant:`secondary`,get disabled(){return z(l)},get"aria-pressed"(){return z(f)},onclick:()=>D(f,!0),children:(e,t)=>{{let t=A(()=>z(f)?`check`:`info`);ve(e,{get name(){return z(t)},size:`1rem`})}},$$slots:{default:!0}}))}},t=A(()=>c(`작업 ID와 실행 정보를 확인합니다.`,`View the job ID and run details.`));Ws(r,{get content(){return z(t)},get disabled(){return z(l)},get side(){return z(p)},get align(){return z(m)},get sideOffset(){return z(h)},children:e,$$slots:{default:!0}})}N(n);var i=E(n,2),a=L(i);{let e=A(()=>c(`현재 상태`,`Current state`));Q(a,{get code(){return z(_)},language:`json`,get label(){return z(e)},copy:!1})}N(i),N(t),o(e,t)},a=e=>{var r=wg(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return z(v)},get invalid(){return i()},get value(){return z(p)},set value(e){D(p,e,!0)}})},t=A(()=>c(`표시 방향`,`Placement side`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var u=E(s,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return z(y)},get invalid(){return i()},get value(){return z(m)},set value(e){D(m,e,!0)}})},t=A(()=>c(`정렬`,`Alignment`));G(u,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var f=E(u,2);{let e=A(()=>c(`트리거와 간격`,`Trigger gap`));Te(f,{get label(){return z(e)},min:0,max:12,formatValue:e=>`${e}px`,get value(){return z(h)},set value(e){D(h,e,!0)}})}var g=E(f,2);Oe(g,{get checked(){return z(l)},set checked(e){D(l,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>c(`툴팁과 트리거 비활성화`,`Disable tooltip and trigger`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>c(`옵션`,`Options`)]),o(e,r)},s=w(r,`locale`,3,`ko`);function c(e,t){return s()===`en`?t:e}let l=R(!1),f=R(!1),p=R(`top`),m=R(`center`),h=R(2),g=R(70),_=A(()=>JSON.stringify({disabled:z(l),viewed:z(f),side:z(p),align:z(m),sideOffset:z(h)},null,2)),v=A(()=>[{value:`top`,label:c(`위`,`Top`)},{value:`right`,label:c(`오른쪽`,`Right`)},{value:`bottom`,label:c(`아래`,`Bottom`)},{value:`left`,label:c(`왼쪽`,`Left`)}]),y=A(()=>[{value:`start`,label:c(`시작`,`Start`)},{value:`center`,label:c(`가운데`,`Center`)},{value:`end`,label:c(`끝`,`End`)}]);var b=Tg(),x=L(b);{let e=A(()=>c(`예제 미리보기`,`Example preview`)),t=A(()=>c(`예제 옵션`,`Example options`));K(x,{class:`example-layout`,get primary(){return i},get secondary(){return a},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(g)},set size(e){D(g,e,!0)}})}N(b),o(e,b)}var Dg=l(`<div class="example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!> <!></div></div> <div class="example-feedback"><!></div></div>`);function Og(e,t){let n=w(t,`locale`,3,`ko`);function r(e,t){return n()===`en`?t:e}let i=A(()=>[{value:`list`,label:r(`목록`,`List`)},{value:`board`,label:r(`보드`,`Board`)},{value:`timeline`,label:r(`타임라인`,`Timeline`),disabled:!0}]),a=A(()=>[{value:`owner`,label:r(`담당자`,`Owner`)},{value:`status`,label:r(`상태`,`Status`)},{value:`updated`,label:r(`수정일`,`Updated`)}]),s=R(`list`),c=R(P([`owner`,`status`])),l=A(()=>JSON.stringify({view:z(s),fields:z(c)},null,2));var u=Dg(),d=L(u),f=L(d),p=L(f);{let e=A(()=>r(`결과 보기 방식`,`Result view`));xe(p,{get items(){return z(i)},get label(){return z(e)},name:`view`,get value(){return z(s)},set value(e){D(s,e,!0)}})}var m=E(p,2);{let e=A(()=>r(`표시할 메타 정보`,`Metadata to display`));xe(m,{type:`multiple`,get items(){return z(a)},get label(){return z(e)},name:`fields`,get value(){return z(c)},set value(e){D(c,e,!0)}})}N(f),N(d);var h=E(d,2),g=L(h);{let e=A(()=>r(`현재 상태`,`Current state`));Q(g,{get code(){return z(l)},language:`json`,get label(){return z(e)},copy:!1})}N(h),N(u),o(e,u)}var kg=l(`<div class="example-preview example-feedback-layout"><div class="example-preview-main"><div class="example-stack"><!></div></div> <div class="example-feedback"><!></div></div>`),Ag=l(`<div class="example-options"><h3 class="example-options-title"> </h3> <!> <!> <!></div>`),jg=l(`<div class="example-layout-shell"><!></div>`);function Mg(e,i){H(i,!0);let a=e=>{var r=kg(),i=L(r),a=L(i);Lu(L(a),{get variant(){return z(p)},get size(){return z(m)},get disabled(){return z(f)},get pressed(){return z(u)},set pressed(e){D(u,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`중요 표시`,`Mark important`)]),o(e,i)},$$slots:{default:!0}}),N(a),N(i);var s=E(i,2),c=L(s);{let e=A(()=>l(`현재 상태`,`Current state`));Q(c,{get code(){return z(v)},language:`json`,get label(){return z(e)},copy:!1})}N(s),N(r),o(e,r)},s=e=>{var r=Ag(),i=L(r),a=L(i,!0);N(i);var s=E(i,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return g},get invalid(){return i()},get value(){return z(p)},set value(e){D(p,e,!0)}})},t=A(()=>l(`모양`,`Variant`));G(s,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var c=E(s,2);{let e=(e,t)=>{let n=()=>(t?.()).id,r=()=>(t?.()).describedBy,i=()=>(t?.()).invalid;Z(e,{get id(){return n()},get"aria-describedby"(){return r()},get options(){return _},get invalid(){return i()},get value(){return z(m)},set value(e){D(m,e,!0)}})},t=A(()=>l(`크기`,`Size`));G(c,{get label(){return z(t)},children:e,$$slots:{default:!0}})}var u=E(c,2);Oe(u,{get checked(){return z(f)},set checked(e){D(f,e,!0)},children:(e,r)=>{t();var i=n();V(e=>d(i,e),[()=>l(`비활성`,`Disabled`)]),o(e,i)},$$slots:{default:!0}}),N(r),V(e=>d(a,e),[()=>l(`옵션`,`Options`)]),o(e,r)},c=w(i,`locale`,3,`ko`);function l(e,t){return c()===`en`?t:e}let u=R(!1),f=R(!1),p=R(`outline`),m=R(`md`),h=R(70),g=[`ghost`,`outline`].map(e=>({value:e,label:e})),_=[`sm`,`md`,`lg`].map(e=>({value:e,label:e})),v=A(()=>JSON.stringify({pressed:z(u),variant:z(p),size:z(m),disabled:z(f)},null,2));var y=jg(),b=L(y);{let e=A(()=>l(`예제 미리보기`,`Example preview`)),t=A(()=>l(`예제 옵션`,`Example options`));K(b,{class:`example-layout`,get primary(){return a},get secondary(){return s},get primaryLabel(){return z(e)},get secondaryLabel(){return z(t)},min:55,max:80,get size(){return z(h)},set size(e){D(h,e,!0)}})}N(y),o(e,y),r()}var Ng={accordion:{component:cd,source:$.accordion},alert:{component:nd,source:$.alert},"alert-dialog":{component:ad,source:$[`alert-dialog`]},"aspect-ratio":{component:pd,source:$[`aspect-ratio`]},attachment:{component:bd,source:$.attachment},avatar:{component:wd,source:$.avatar},badge:{component:Od,source:$.badge},"bar-chart":{component:Nd,source:$[`bar-chart`]},breadcrumb:{component:Fd,source:$.breadcrumb},bubble:{component:Hd,source:$.bubble},button:{component:Kd,source:$.button},"button-group":{component:Zd,source:$[`button-group`]},card:{component:nf,source:$.card},calendar:{component:sf,source:$.calendar},carousel:{component:uf,source:$.carousel},checkbox:{component:mf,source:$.checkbox},"color-input":{component:gf,source:$[`color-input`]},collapsible:{component:xf,source:$.collapsible},"code-block":{component:Tf,source:$[`code-block`]},combobox:{component:Df,source:$.combobox},command:{component:kf,source:$.command},"context-menu":{component:Pf,source:$[`context-menu`]},"copy-button":{component:If,source:$[`copy-button`]},"data-table":{component:Bf,source:$[`data-table`]},"description-list":{component:Hf,source:$[`description-list`]},dialog:{component:Jf,source:$.dialog},"donut-chart":{component:Qf,source:$[`donut-chart`]},"dropdown-menu":{component:rp,source:$[`dropdown-menu`]},"empty-state":{component:ap,source:$[`empty-state`]},field:{component:lp,source:$.field},"hover-card":{component:fp,source:$[`hover-card`]},"icon-button":{component:gp,source:$[`icon-button`]},icon:{component:bp,source:$.icon},input:{component:wp,source:$.input},"input-group":{component:Mp,source:$[`input-group`]},"input-otp":{component:Pp,source:$[`input-otp`]},kbd:{component:Ip,source:$.kbd},label:{component:Bp,source:$.label},"line-chart":{component:Wp,source:$[`line-chart`]},masonry:{component:Yp,source:$.masonry},marker:{component:$p,source:$.marker},menubar:{component:tm,source:$.menubar},message:{component:lm,source:$.message},"native-select":{component:pm,source:$[`native-select`]},"navigation-menu":{component:hm,source:$[`navigation-menu`]},pagination:{component:ym,source:$.pagination},popover:{component:Sm,source:$.popover},progress:{component:Em,source:$.progress},"radio-group":{component:Om,source:$[`radio-group`]},"range-input":{component:Am,source:$[`range-input`]},resizable:{component:Im,source:$.resizable},select:{component:Bm,source:$.select},separator:{component:Wm,source:$.separator},skeleton:{component:Jm,source:$.skeleton},"scroll-area":{component:Qm,source:$[`scroll-area`]},"scroll-top":{component:th,source:$[`scroll-top`]},sheet:{component:ah,source:$.sheet},spinner:{component:sh,source:$.spinner},sidebar:{component:hh,source:$.sidebar},switch:{component:_h,source:$.switch},"tag-input":{component:xh,source:$[`tag-input`]},table:{component:Ch,source:$.table},tabs:{component:Dh,source:$.tabs},textarea:{component:jh,source:$.textarea},timeline:{component:Fh,source:$.timeline},"theme-provider":{component:ug,source:$[`theme-provider`]},"theme-toggle":{component:fg,source:$[`theme-toggle`]},"toast-provider":{component:_g,source:$[`toast-provider`]},toaster:{component:Sg,source:$.toaster},tooltip:{component:Eg,source:$.tooltip},"toggle-group":{component:Og,source:$[`toggle-group`]},toggle:{component:Mg,source:$.toggle},"date-picker":{component:zh,source:$[`date-picker`]},item:{component:Wh,source:$.item},"message-scroller":{component:Xh,source:$[`message-scroller`]},questionnaire:{component:Qh,source:$.questionnaire},trace:{component:ng,source:$.trace},"sortable-list":{component:sg,source:$[`sortable-list`]}},Pg=(e,t=u)=>{var n=Rg(),r=L(n,!0);N(n),V(e=>d(r,e),[()=>String(t().value)]),o(e,n)},Fg=l(`<sup class="svelte-1dvj3d7"> </sup>`),Ig=l(`<em class="svelte-1dvj3d7"> </em>`),Lg=l(`<span class="prop-name svelte-1dvj3d7"><code> </code><!><!></span>`),Rg=l(`<code> </code>`),zg=l(`<meta name="description"/>`),Bg=l(`<section id="icons" class="doc-section svelte-1dvj3d7"><h2 class="svelte-1dvj3d7"> </h2> <!></section>`),Vg=l(`<h3 class="svelte-1dvj3d7"> </h3> <p> </p> <!>`,1),Hg=l(`<li class="svelte-1dvj3d7"><code> </code></li>`),Ug=l(`<li> </li>`),Wg=l(`<!> <section id="example" class="doc-section svelte-1dvj3d7"><h2 class="svelte-1dvj3d7"> </h2> <p class="section-copy"> </p> <!></section> <section id="usage" class="doc-section docs-prose svelte-1dvj3d7"><h2 class="svelte-1dvj3d7"> </h2> <p> </p> <!> <!></section> <section id="props" class="doc-section svelte-1dvj3d7"><h2 class="svelte-1dvj3d7"> </h2> <p class="section-copy"> </p> <div class="api-table svelte-1dvj3d7"><!></div></section> <section id="states" class="doc-section svelte-1dvj3d7"><h2 class="svelte-1dvj3d7"> </h2> <ul class="tag-list svelte-1dvj3d7"></ul></section> <section id="keyboard" class="doc-section keyboard-notes svelte-1dvj3d7"><h2 class="svelte-1dvj3d7"> </h2> <ul class="svelte-1dvj3d7"></ul></section>`,1);function Gg(e,t){H(t,!0);let n=(e,t=u)=>{var n=Lg(),r=L(n),a=L(r,!0);N(r);var s=E(r),c=e=>{var t=Fg(),n=L(t,!0);N(t),V(e=>d(n,e),[()=>i.t(`필수`,`required`)]),o(e,t)};M(s,e=>{t().row.required&&e(c)});var l=E(s),f=e=>{var t=Ig(),n=L(t,!0);N(t),V(e=>d(n,e),[()=>i.t(`양방향`,`bindable`)]),o(e,t)};M(l,e=>{t().row.binding&&e(f)}),N(n),V(e=>d(a,e),[()=>String(t().value)]),o(e,n)},i=ye(),a=A(()=>Pn.find(e=>e.slug===t.data.slug)),s=A(()=>Ng[t.data.slug]),c=A(()=>Object.entries(z(a).props)),l=A(()=>z(c).map(([e,t])=>({id:e,name:e,type:t.type,defaultValue:t.default??`—`,required:t.required,binding:t.binding,description:i.locale===`en`&&`descriptionEn`in t?String(t.descriptionEn):t.description}))),p=A(()=>[{key:`name`,label:i.t(`속성`,`Prop`),cell:n},{key:`type`,label:i.t(`타입`,`Type`),cell:Pg},{key:`defaultValue`,label:i.t(`기본값`,`Default`),cell:Pg},{key:`description`,label:i.t(`설명`,`Description`)}]),m=A(()=>`import { ${z(a).name} } from 'soya-ui';`),g=A(()=>[...z(a).name===`Icon`?[{id:`icons`,ko:`아이콘 목록`,en:`Icon library`}]:[],{id:`example`,ko:`실행 예제`,en:`Live example`},{id:`usage`,ko:`사용법`,en:`Usage`},{id:`props`,ko:`속성`,en:`Props`},{id:`states`,ko:`상태`,en:`States`},{id:`keyboard`,ko:`키보드`,en:`Keyboard`}]),_=A(()=>Nn(z(a).name,i.locale)),y=A(()=>[{label:i.t(`가이드`,`Guides`)},{label:i.t(`컴포넌트`,`Components`),href:`/components`},{label:z(a).name,current:!0}]);v(`1dvj3d7`,e=>{var t=zg();V(()=>k(t,`content`,z(_))),h(()=>{j.title=`${z(a).name??``} — Soya UI`}),o(e,t)}),Hn(e,{get title(){return z(a).name},get description(){return z(_)},get toc(){return z(g)},get breadcrumbs(){return z(y)},children:(e,t)=>{var n=Wg(),r=B(n),c=e=>{var t=Bg(),n=L(t),r=L(n,!0);N(n),Qu(E(n,2),{get locale(){return i.locale}}),N(t),V(e=>d(r,e),[()=>i.t(`아이콘 목록`,`Icon library`)]),o(e,t)};M(r,e=>{z(a).name===`Icon`&&e(c)});var u=E(r,2),h=L(u),g=L(h,!0);N(h);var _=E(h,2),v=L(_,!0);N(_);var y=E(_,2);Un(y,{get component(){return z(s).component},get source(){return z(s).source},get name(){return z(a).name},get locale(){return i.locale}}),N(u);var b=E(u,2),x=L(b),S=L(x,!0);N(x);var C=E(x,2),w=L(C,!0);N(C);var T=E(C,2);{let e=A(()=>i.t(`가져오기 예시`,`Import example`));zn(T,{get code(){return z(m)},language:`typescript`,get label(){return z(e)}})}var ee=E(T,2),D=e=>{var t=Vg(),n=B(t),r=L(n,!0);N(n);var a=E(n,2),s=L(a,!0);N(a);var c=E(a,2);{let e=A(()=>i.t(`어댑터 가져오기`,`Adapter import`));zn(c,{code:`const { highlightCode } = await import('soya-ui/code-block/shiki');`,language:`typescript`,get label(){return z(e)}})}V((e,t)=>{d(r,e),d(s,t)},[()=>i.t(`Shiki 어댑터 선택 사용`,`Optional Shiki adapter`),()=>i.t(`CodeBlock은 추가 패키지 없이 안전한 일반 텍스트, 줄 번호, 줄바꿈과 원본 복사를 제공합니다. 구문 강조가 필요할 때만 앱에 Shiki를 설치하고 별도 하위 경로를 동적으로 가져옵니다.`,`Core provides safe plain text, line numbers, wrapping, and raw-source copying without an additional package. Install Shiki and dynamically import the separate subpath only when syntax highlighting is needed.`)]),o(e,t)};M(ee,e=>{z(a).name===`CodeBlock`&&e(D)}),N(b);var O=E(b,2),k=L(O),te=L(k,!0);N(k);var j=E(k,2),P=L(j,!0);N(j);var F=E(j,2),ne=L(F);{let e=A(()=>i.t(`${z(a).name} 공개 속성`,`${z(a).name} public props`)),t=A(()=>i.t(`공개 속성이 없습니다.`,`No public props.`));An(ne,{get rows(){return z(l)},get columns(){return z(p)},rowKey:e=>String(e.id),get caption(){return z(e)},get emptyLabel(){return z(t)}})}N(F),N(O);var re=E(O,2),I=L(re),ie=L(I,!0);N(I);var R=E(I,2);f(R,20,()=>z(a).states,e=>e,(e,t)=>{var n=Hg(),r=L(n),i=L(r,!0);N(r),N(n),V(()=>d(i,t)),o(e,n)}),N(R),N(re);var ae=E(re,2),oe=L(ae),se=L(oe,!0);N(oe);var ce=E(oe,2);f(ce,20,()=>i.locale===`en`&&`keyboardEn`in z(a)?z(a).keyboardEn:z(a).keyboard,e=>e,(e,t)=>{var n=Ug(),r=L(n,!0);N(n),V(()=>d(r,t)),o(e,n)}),N(ce),N(ae),V((e,t,n,r,i,a,o,s)=>{d(g,e),d(v,t),d(S,n),d(w,r),d(te,i),d(P,a),d(ie,o),d(se,s)},[()=>i.t(`실행 예제`,`Live example`),()=>i.t(`옵션을 바꾸며 동작을 확인하고, 선택한 언어의 예제 코드를 복사해 사용하세요.`,`Try the options and copy the example code in your selected language.`),()=>i.t(`사용법`,`Usage`),()=>i.t(`앱에서는 패키지 최상위에서 공개한 항목만 가져옵니다.`,`Consumer apps use the public export from the package root.`),()=>i.t(`속성`,`Props`),()=>i.t(`아래 항목은 패키지가 제공하는 공개 타입 계약입니다.`,`These entries are the public typed contract provided by the package.`),()=>i.t(`상태`,`States`),()=>i.t(`키보드와 포커스`,`Keyboard and focus`)]),o(e,n)},$$slots:{default:!0}}),r()}export{Gg as component,qu as universal};