"use client";
import {useEffect} from "react";
export default function ReadingNav(){useEffect(()=>{
const root=document.getElementById('rs17')
if(!root)return
const nav=root.querySelector('nav'), button=root.querySelector('button')
if(!nav||!button)return
const links=Array.from(nav.querySelectorAll('a'))
const heads=Array.from(root.querySelectorAll('section'))
const bars=Array.from(document.querySelectorAll('header,body>nav,[role=banner],.site-header')).filter(el=>!root.contains(el))
nav.setAttribute('data-js','')
const update=()=>{
 let edge=0
 for(const el of bars){
  const r=el.getBoundingClientRect()
  if(r.top<=25&&r.bottom>0&&r.bottom<225)edge=Math.max(edge,r.bottom)
 }
 const top=Math.ceil(edge)+16
 root.style.setProperty('--bar',top+'px')
 let n=0
 heads.forEach((e,j)=>{if(e.getBoundingClientRect().top<=top+(innerWidth<=880?112:54))n=j})
 if(links[n]&&!links[n]!.hasAttribute('aria-current')){
  links.forEach(l=>l.removeAttribute('aria-current'))
  const a=links[n]!
  a.setAttribute('aria-current','location')
  button.textContent='Contents · '+(a.textContent||'').slice(2).trim()
  if(innerWidth>880){
   const y=a.getBoundingClientRect().top-nav.getBoundingClientRect().top
   if(y<0||y+a.offsetHeight>nav.clientHeight)nav.scrollTop+=y-68
  }
 }
}
const toggle=()=>button.setAttribute('aria-expanded',button.getAttribute('aria-expanded')==='true'?'false':'true')
const close=()=>button.setAttribute('aria-expanded','false')
links.forEach(l=>l.addEventListener('click',close))
button.addEventListener('click',toggle)
window.addEventListener('scroll',update,{passive:true})
window.addEventListener('resize',update)
update()
return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);button.removeEventListener('click',toggle);links.forEach(l=>l.removeEventListener('click',close))}

},[]);return null}