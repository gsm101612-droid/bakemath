(()=>{const $=id=>document.getElementById(id);document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
function g(){if(!$('ingredient'))return;let n=Number($('cups').value)||0,p=Number($('ingredient').value);$('grams-result').textContent=(n*p).toLocaleString('en-US',{maximumFractionDigits:2});$('grams-detail').textContent=`${n} cup(s) × ${p} g per cup`;}['ingredient','cups'].forEach(id=>$(id)?.addEventListener(id==='cups'?'input':'change',g));
const f={tsp:4.92892159375,tbsp:14.78676478125,floz:29.5735295625,cup:236.5882365,pint:473.176473,quart:946.352946,gallon:3785.411784,ml:1,liter:1000},nm={tsp:'teaspoons',tbsp:'tablespoons',floz:'US fluid ounces',cup:'US cups',pint:'US pints',quart:'US quarts',gallon:'US gallons',ml:'milliliters',liter:'liters'};
function v(){if(!$('volume-amount'))return;let n=Number($('volume-amount').value)||0,a=$('volume-from').value,b=$('volume-to').value,r=n*f[a]/f[b];$('volume-result').textContent=r.toLocaleString('en-US',{maximumFractionDigits:5});$('volume-unit-label').textContent=nm[b];$('volume-detail').textContent=`${n} ${nm[a]} = ${r.toLocaleString('en-US',{maximumFractionDigits:5})} ${nm[b]}`;}['volume-amount','volume-from','volume-to'].forEach(id=>$(id)?.addEventListener(id==='volume-amount'?'input':'change',v));$('swap-volume')?.addEventListener('click',()=>{let a=$('volume-from').value;$('volume-from').value=$('volume-to').value;$('volume-to').value=a;v();});v();
function t(){if(!$('temp-value'))return;let n=Number($('temp-value').value)||0,a=$('temp-from').value,b=$('temp-to').value,r=a===b?n:a==='f'?(n-32)*5/9:n*9/5+32,r2=Math.round(r*10)/10;$('temp-result').textContent=r2;$('temp-unit-label').textContent=b==='c'?'°C':'°F';$('temp-detail').textContent=`${n}°${a.toUpperCase()} = ${r2}°${b.toUpperCase()}`;}['temp-value','temp-from','temp-to'].forEach(id=>$(id)?.addEventListener(id==='temp-value'?'input':'change',t));$('swap-temp')?.addEventListener('click',()=>{let a=$('temp-from').value;$('temp-from').value=$('temp-to').value;$('temp-to').value=a;t();});t();
function s(){if(!$('recipe-input'))return;let n=Number($('scale-factor').value);if(n<=0){$('scale-message').textContent='Enter a multiplier greater than zero.';return;}$('recipe-output').value=$('recipe-input').value.split(/\r?\n/).map(line=>line.replace(/(\d+\/\d+|\d*\.\d+|\d+)/,m=>{let x=m.includes('/')?m.split('/').reduce((a,b)=>a/Number(b),Number(m.split('/')[0])):Number(m);return String(Math.round(x*n*100)/100);})).join('\n');$('scale-message').textContent=`Scaled by ${n}×. Check pan size and baking time.`;}$('scale-recipe')?.addEventListener('click',s);document.querySelectorAll('[data-factor]').forEach(b=>b.addEventListener('click',()=>{$('scale-factor').value=b.dataset.factor;s();}));$('copy-recipe')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('recipe-output').value);$('scale-message').textContent='Scaled ingredients copied.';}catch{$('recipe-output').select();document.execCommand('copy');}});if($('recipe-output'))s();
// Shared calculators used by clean SEO landing pages.
function initPairCalc(){
 const amount=document.getElementById('pair-amount'),out=document.getElementById('pair-result');
 if(!amount||!out)return;
 const mode=amount.dataset.mode;
 const update=()=>{
  const n=Number(amount.value)||0; let result=0,unit='';
  if(mode==='cups-grams'){const w=Number(document.getElementById('pair-ingredient').value);result=n*w;unit='grams';}
  else if(mode==='tablespoons-cups'){result=n/16;unit='US cups';}
  else if(mode==='teaspoons-tablespoons'){result=n/3;unit='tablespoons';}
  else if(mode==='cups-ounces'){result=n*8;unit='US fluid ounces';}
  else if(mode==='ml-cups'){result=n/236.5882365;unit='US cups';}
  else if(mode==='fahrenheit-celsius'||mode==='350f'||mode==='375f'){result=(n-32)*5/9;unit='°C';}
  else if(mode==='flour'||mode==='half-flour'){result=n*120;unit='grams';}
  else if(mode==='sugar'){result=n*200;unit='grams';}
  else if(mode==='butter'){result=n*227;unit='grams';}
  out.textContent=result.toLocaleString('en-US',{maximumFractionDigits:2})+' '+unit;
  const detail=document.getElementById('pair-detail');if(detail)detail.textContent=`${n} ${amount.dataset.inputunit||'units'} = ${result.toLocaleString('en-US',{maximumFractionDigits:2})} ${unit}`;
 };
 amount.addEventListener('input',update);
 document.getElementById('pair-ingredient')?.addEventListener('change',update);
 update();
}
initPairCalc();
})();