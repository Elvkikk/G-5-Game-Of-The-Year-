(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),document.body.className=`bodyLoginView`;var e=document.createElement(`div`);e.id=`mainContainer`,e.className=`mainContainer`,document.body.appendChild(e);var t=document.createElement(`div`);t.textContent=`Du kan antingen logga in eller registrera dig för att börja spela!`,t.id=`registerOrLoginGreetingDiv`,t.className=`registerOrLoginGreetingDiv`,t.innerHTML=`
<h2>Välkommen Edward Bloom</h2>
<p>Vad vill du käka idag?</p>
`,e.appendChild(t);var n=document.createElement(`div`);n.id=`registerOrLoginContainerBefore`,n.className=`registerOrLoginContainerBefore`,e.appendChild(n);var r=document.createElement(`div`);r.innerHTML=`<button id="registerButton">Registrera dig för att börja spela!</button>`,r.id=`registerDivBefore`,r.className=`registerDivBefore`,n.appendChild(r);var i=document.createElement(`div`);i.innerHTML=`<button id="loginButton">Logga in för att börja spela!</button>`,i.id=`loginDivBefore`,i.className=`loginDivBefore`,n.appendChild(i);var a=document.createElement(`div`);a.id=`registerAndLoginContainerAfter`,a.className=`registerAndLoginContainerAfter`,e.appendChild(a);var o=document.createElement(`div`);o.id=`registerDivAfter`,o.className=`registerDivAfter`,o.innerHTML=`
    <h2 class="registerTitle">Registrera ditt konto</h2>
    <form id="registerForm">
    <!--fornanm, efternamn, email, användarnamn, lösenord-->
    <label for="firstName">Förnamn:</label>
    <input type="text" id="firstName" name="newFirstName" required />
    <br />
    <label for="lastName">Efternamn:</label>
    <input type="text" id="lastName" name="newLastName" required />
    <br />
    <label for="newEmail">E-post:</label>
    <input type="email" id="newEmail" name="newEmail" required />
    <br />
    <label for="newUsername">Användarnamn:</label>
    <input type="text" id="newUsername" name="newUsername" required />
    <br />
    <label for="newPassword">Lösenord:</label>
    <input type="password" id="newPassword" name="newPassword" required />
    <br />
    <label for="newPasswordConfirm">Bekräfta lösenord:</label>
    <input type="password" id="newPasswordConfirm" name="newPasswordConfirm" required />
    <br />
    <button type="submit">Registrera</button>
    </form>
    `;function s(){document.getElementById(`registerButton`)?.addEventListener(`click`,()=>{r.replaceWith(o),o.style.transform=`rotateY(90deg)`,requestAnimationFrame(()=>{requestAnimationFrame(()=>{o.style.transform=`rotateY(0deg)`})})})}function c(){let e=document.getElementById(`newPassword`),t=document.getElementById(`newPasswordConfirm`);e.value===t.value?t.setCustomValidity(``):t.setCustomValidity(`Lösenorden matchar inte.`)}var l=document.createElement(`div`);l.id=`loginDivAfter`,l.className=`loginDivAfter`,l.innerHTML=`
      <h2 class="loginTitle">Logga in</h2>
      <form id="loginForm">
        <label for="username">Användarnamn:</label>
        <input type="text" id="username" name="username" required />
        <br />
        <label for="password">Lösenord:</label>
        <input type="password" id="password" name="password" required />
        <br />
        <button type="submit">Logga in</button>
      </form>
    `;function u(){document.getElementById(`loginButton`)?.addEventListener(`click`,()=>{i.replaceWith(l),l.style.transform=`rotateX(90deg)`,requestAnimationFrame(()=>{requestAnimationFrame(()=>{l.style.transform=`rotateX(0deg)`})})})}function d(){let t=document.createElement(`button`);t.textContent=`Tillbaka`,t.id=`backButton`,t.className=`backButton`,e.appendChild(t),t.addEventListener(`click`,()=>{document.getElementById(`registerDivAfter`)&&o.replaceWith(r),document.getElementById(`loginDivAfter`)&&l.replaceWith(i),t.remove()})}s(),u(),d(),document.getElementById(`newPasswordConfirm`).addEventListener(`input`,c),document.getElementById(`loginForm`).addEventListener(`submit`,e=>{e.preventDefault();let t=document.getElementById(`username`).value,n=document.getElementById(`password`).value;console.log(`Användarnamn: ${t}, Lösenord: ${n}`)}),document.getElementById(`registerForm`).addEventListener(`submit`,e=>{e.preventDefault();let t=document.getElementById(`firstName`).value,n=document.getElementById(`lastName`).value,r=document.getElementById(`newEmail`).value,i=document.getElementById(`newUsername`).value,a=document.getElementById(`newPassword`).value;console.log(`Förnamn: ${t}, Efternamn: ${n}, E-post: ${r}, Användarnamn: ${i}, Lösenord: ${a}`)});var f=document.getElementById(`registerForm`);f&&f.addEventListener(`submit`,function(e){e.preventDefault();let t=document.getElementById(`firstName`).value,n=document.getElementById(`lastName`).value,r=document.getElementById(`newEmail`).value,i=document.getElementById(`newUsername`).value,a=document.getElementById(`newPassword`).value;if(a!==document.getElementById(`newPasswordConfirm`).value){alert(`*obs! Lösenorden matchar inte. Vänligen försök igen.`);return}let o={id:crypto.randomUUID(),firstName:t,lastName:n,email:r,username:i,password:a,score:0,highScore:0,joinedAt:new Date().toLocaleString()};p(o),fetch(`http://localhost:3002/users`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(o)}).catch(()=>console.warn(`json-server inte tillgänglig, användaren sparades bara i localStorage.`)),f.reset(),alert(`Registrering lyckades!`)});function p(e){let t=JSON.parse(localStorage.getItem(`users`)||`[]`);t.push(e),localStorage.setItem(`users`,JSON.stringify(t))}