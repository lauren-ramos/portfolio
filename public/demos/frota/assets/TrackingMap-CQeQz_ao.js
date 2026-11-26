const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./leaflet-src-DEdNCUFk.js","./index-BEGHAS6o.js","./index-CXHMAHuY.css"])))=>i.map(i=>d[i]);
import{r as s,_ as d,j as i}from"./index-BEGHAS6o.js";const p=[-14.235,-51.9253],m=4;function h({markers:n}){const o=s.useRef(null),t=s.useRef(null),r=s.useRef(null);return s.useEffect(()=>{let l=!1;return d(()=>import("./leaflet-src-DEdNCUFk.js").then(e=>e.l),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>{if(l||!o.current||t.current)return;const a=e.default,c=a.map(o.current).setView(p,m);a.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{attribution:"© Esri",maxZoom:19}).addTo(c),a.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",{maxZoom:19}).addTo(c),t.current=c,r.current=a.layerGroup().addTo(c),f(a,c,r.current,n)}),()=>{var e;l=!0,(e=t.current)==null||e.remove(),t.current=null,r.current=null}},[]),s.useEffect(()=>{!t.current||!r.current||d(()=>import("./leaflet-src-DEdNCUFk.js").then(l=>l.l),__vite__mapDeps([0,1,2]),import.meta.url).then(l=>{const e=l.default;!t.current||!r.current||f(e,t.current,r.current,n)})},[n]),i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
        .tracking-marker-label {
          background: rgba(17, 24, 39, 0.85);
          color: #fff;
          border: none;
          border-radius: 6px;
          padding: 2px 6px;
          font-size: 11px;
          font-weight: 600;
          box-shadow: 0 1px 3px rgba(0,0,0,0.3);
        }
        .tracking-marker-label::before {
          display: none;
        }
      `}),i.jsx("div",{ref:o,className:"h-full w-full rounded-2xl"})]})}function f(n,o,t,r){if(t.clearLayers(),r.length===0){o.setView(p,m);return}const l=n.latLngBounds([]);for(const e of r){const a=e.online?"#16a34a":"#9ca3af",c=n.divIcon({className:"",html:`<svg width="26" height="34" viewBox="0 0 26 34" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 0C5.8 0 0 5.8 0 13c0 9.75 13 21 13 21s13-11.25 13-21C26 5.8 20.2 0 13 0z" fill="${a}" stroke="white" stroke-width="2"/>
        <circle cx="13" cy="13" r="5" fill="white"/>
      </svg>`,iconSize:[26,34],iconAnchor:[13,34]});n.marker([e.lat,e.lon],{icon:c}).bindTooltip(u(e.label),{permanent:!0,direction:"right",offset:[2,-30],className:"tracking-marker-label"}).bindPopup(`<strong>${u(e.label)}</strong><br/>${u(e.sublabel)}`).addTo(t),l.extend([e.lat,e.lon])}r.length===1?o.setView([r[0].lat,r[0].lon],15):o.fitBounds(l,{padding:[40,40],maxZoom:15})}function u(n){return n.replace(/[&<>"']/g,o=>{switch(o){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";default:return"&#39;"}})}export{h as TrackingMap};
