(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`:host {\r
  display: inline-block;\r
  width: 100%;\r
  min-width: 312px;\r
  height: 55px;\r
}\r
button {\r
  font-family: "Poppins", sans-serif;\r
  font-weight: 500;\r
  font-size: 22px;\r
\r
  width: 100%;\r
  height: 100%;\r
}\r
/* button:hover {\r
  transform: scale(1.05);\r
} */\r
button:active {\r
  transform: scale(0.95);\r
}\r
.outlined {\r
  background-color: transparent;\r
  border: solid 2px #000;\r
  border-radius: 4px;\r
}\r
.primary {\r
  background-color: #9cbbe9;\r
  color: #000000;\r
\r
  border: none;\r
  border-radius: 4px;\r
}\r
.primary:active {\r
  background-color: #778fb2;\r
}\r
`;function t(){class t extends HTMLElement{constructor(){super(),this.isOutlined=!1,this.attachShadow({mode:`open`})}isOutlined;render(t,n){let r=document.createElement(`style`);r.textContent=e;let i=document.createElement(`button`);i.textContent=this.textContent,i.className=n,t.appendChild(r),t.appendChild(i)}connectedCallback(){if(!this.shadowRoot)return console.log(`ERR: ShadowDoom has not been attached`);let e=this.getAttribute(`button-type`);e===`outlined`&&(this.isOutlined=!0),this.render(this.shadowRoot,e||`primary`)}}customElements.define(`button-custom-element`,t)}var n=`header {\r
  background-color: #ff8282;\r
  height: 60px;\r
  width: 100%;\r
  text-align: center;\r
  margin: 0;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
}\r
h4 {\r
  margin: 0;\r
}\r
`,r=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`})}render(e){e.innerHTML=`
        <header>
          <h4>Header</h4>
        </header>
      `;let t=document.createElement(`style`);t.textContent=n,e.appendChild(t)}connectedCallback(){this.shadowRoot&&this.render(this.shadowRoot)}};function i(){customElements.define(`header-custom-element`,r)}var a=`:host {\r
  min-width: 312px;\r
\r
  display: flex;\r
  flex-direction: column;\r
}\r
\r
input {\r
  height: 55px;\r
  padding-left: 13px;\r
  border: 2px solid black;\r
  border-radius: 4px;\r
  font-family: "Poppins", sans-serif;\r
  font-size: 18px;\r
}\r
`,o=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`}),this.inputEl=document.createElement(`input`)}labelAttribute=`Label`;inputPlaceHolder=`Placeholder`;inputId=`input`;inputEl;getInputValue(){return this.inputEl.value}render(e){let t=document.createElement(`style`);t.textContent=a;let n=document.createElement(`label`);n.textContent=this.labelAttribute,this.inputEl.placeholder=this.inputPlaceHolder,this.inputEl.id=this.inputId,e.appendChild(n),e.appendChild(this.inputEl),e.appendChild(t)}connectedCallback(){if(!this.shadowRoot)return console.log(`no existe shadowDoom`);this.hasAttribute(`label`)&&(this.labelAttribute=this.getAttribute(`label`)),this.hasAttribute(`input-placeholder`)&&(this.inputPlaceHolder=this.getAttribute(`input-placeholder`)),this.hasAttribute(`input-id`)&&(this.inputId=this.getAttribute(`input-id`)),this.render(this.shadowRoot)}};function s(){customElements.define(`input-custom-element`,o)}var c=`* {\r
  font-family: "Poppins", sans-serif;\r
  margin: 0;\r
}\r
.title {\r
  font-size: 48px;\r
  font-weight: 700;\r
  text-align: start;\r
}\r
.subtitle {\r
  font-size: 38px;\r
  font-weight: 700;\r
  text-align: start;\r
}\r
.large {\r
  font-size: 22px;\r
  font-weight: 500;\r
  text-align: center;\r
}\r
.body {\r
  font-weight: 400;\r
  font-size: 18px;\r
}\r
`,l=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`}),this.txtTagBytxtType={title:`h1`,subtitle:`h2`,large:`p`,body:`p`},this.getTag=e=>this.txtTagBytxtType[e]}txtTagBytxtType;getTag;render(e){let t=document.createElement(`style`);t.textContent=c,e.appendChild(t)}connectedCallback(){if(!this.shadowRoot)return console.error(`no existe shadow root`);this.render(this.shadowRoot);let e=this.getAttribute(`text-type`),t=this.getTag(e),n=document.createElement(t);n.classList.add(e),n.textContent=this.textContent,this.shadowRoot.appendChild(n)}};function u(){customElements.define(`text-custom-element`,l)}var d=`:host {\r
  display: block;\r
}\r
.main-input {\r
  margin-bottom: 12px;\r
}\r
`,f={data:{usableId:0,tasks:[]},listeners:[function(){}],getState(){return this.data},setState(e){this.data={tasks:e.tasks,usableId:this.data.usableId+1},console.log(`local storage anterior: `,JSON.parse(localStorage.getItem(`data`))),localStorage.setItem(`data`,JSON.stringify(this.data));for(let e of this.listeners)e();console.log(`state data: `,this.data),console.log(`local storage: `,JSON.parse(localStorage.getItem(`data`)))},subscribe(e){this.listeners.push(e)},initState(){let e=localStorage.getItem(`data`);if(e!=null&&e!=``){let t=JSON.parse(e);this.setState(t)}else this.clearLocalStorage()},clearLocalStorage(){localStorage.removeItem(`data`)}};function p(){class e extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`})}render(e){let t=document.createElement(`style`);t.textContent=d;let n=document.createElement(`input-custom-element`);n.setAttribute(`label`,`Nuevo pendiente`),n.setAttribute(`input-placeholder`,`Tu tarea`),n.setAttribute(`input-id`,`task-input`),n.classList.add(`main-input`);let r=document.createElement(`button-custom-element`);r.textContent=`Agregar`,r.classList.add(`submit-button`),r.addEventListener(`click`,()=>{n.getInputValue();let e=f.getState();f.setState({...e,tasks:[...e.tasks,{name:n.getInputValue(),isCompleted:!1,id:e.usableId,isDeleted:!1}]})}),e.appendChild(t),e.appendChild(n),e.appendChild(r)}connectedCallback(){if(!this.shadowRoot)return console.log(`ERR`);this.render(this.shadowRoot)}}customElements.define(`form-custom-element`,e)}var m=`:host {\r
  background-color: green;\r
  height: 600px;\r
  display: block;\r
}\r
`;function h(){class e extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`})}render(e){let t=document.createElement(`style`);t.textContent=m,e.appendChild(t),f.subscribe(()=>{let t=f.getState();return this.shadowRoot?.replaceChildren(),t.tasks.forEach((n,r)=>{if(n.isDeleted==0&&n.isCompleted==0){let i=document.createElement(`task-item`);i.render(n.name,n.isCompleted),e.appendChild(i),i.shadowRoot.querySelector(`.check-button`)?.addEventListener(`click`,()=>{t.tasks[r].isCompleted=!t.tasks[r].isCompleted,f.setState({...t}),console.log(`se clicko la task`)}),i.shadowRoot.querySelector(`.delete-icon`)?.addEventListener(`click`,()=>{n.isCompleted,t.tasks[r].isDeleted=!t.tasks[r].isDeleted,f.setState({...t}),console.log(`se borro la task`)})}}),t.tasks.forEach((n,r)=>{if(n.isDeleted==0&&n.isCompleted==1){let i=document.createElement(`task-item`);i.render(n.name,n.isCompleted),e.appendChild(i),i.shadowRoot.querySelector(`.check-button`)?.addEventListener(`click`,()=>{t.tasks[r].isCompleted=!t.tasks[r].isCompleted,f.setState({...t}),console.log(`se clicko la task`)}),i.shadowRoot.querySelector(`.delete-icon`)?.addEventListener(`click`,()=>{t.tasks[r].isDeleted=!t.tasks[r].isDeleted,f.setState({...t}),console.log(`se borro la task`)})}}),!0})}connectedCallback(){if(!this.shadowRoot)return console.log(`ERR`);this.render(this.shadowRoot)}}customElements.define(`task-list`,e)}var g=`:host {\r
  box-sizing: border-box;\r
}\r
.root {\r
  max-width: 311px;\r
  height: 112px;\r
\r
  display: grid;\r
  grid-template-columns: 13px 1fr 38px;\r
  grid-template-rows: 22px 1fr 34px;\r
\r
  background-color: #fff599;\r
}\r
.root:hover {\r
  border: solid 2px black;\r
}\r
.completed {\r
  text-decoration: line-through;\r
}\r
.text {\r
  grid-column: 2;\r
  grid-row: 2;\r
}\r
.check-button {\r
  width: 21px;\r
  height: 21px;\r
  padding: 0;\r
\r
  grid-column: 3;\r
  grid-row: 2;\r
}\r
.check-icon {\r
  display: none;\r
}\r
.completed .check-icon {\r
  display: inherit;\r
}\r
.delete-icon {\r
  display: none;\r
  grid-column: 3;\r
  grid-row: 3;\r
}\r
.root:hover .delete-icon {\r
  display: inherit;\r
}\r
`,_=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:`open`})}render(e,t){let n=document.createElement(`style`);n.textContent=g;let r=document.createElement(`div`);r.classList.add(`root`);let i=document.createElement(`text-custom-element`);i.textContent=e,i.classList.add(`text`),i.setAttribute(`text-type`,`body`);let a=document.createElement(`button`);a.classList.add(`check-button`);let o=document.createElement(`img`);o.classList.add(`check-icon`),o.src=`/src/components/task-item/check_icon.svg`,a.appendChild(o);let s=document.createElement(`img`);s.classList.add(`delete-icon`),s.src=`/src/components/task-item/delete_icon.svg`,t&&r.classList.add(`completed`),this.shadowRoot.appendChild(n),r.appendChild(i),r.appendChild(a),r.appendChild(s),this.shadowRoot.appendChild(r)}};function v(){customElements.define(`task-item`,_)}function y(){i(),u(),t(),s(),p(),v(),h(),f.initState(),console.log(`hi, i´m main function`)}y();