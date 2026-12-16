function check(){
let t=document.getElementById('msg').value.toLowerCase();
let r=document.getElementById('result');
r.style.display='block';
if(t.includes('won')||t.includes('double')||t.includes('send')&&t.includes('claim')||t.includes('crypto')&&t.includes('double')||t.includes('urgent')){
r.innerHTML='<b style="color:red"> HIGH RISK - Looks like SCAM!</b><br>Do not send money. Do not click link. Report it.';
} else if(t.length<10){ r.innerHTML='Please paste a message first.'; }
else { r.innerHTML='<b style="color:green"> Looks fairly SAFE, but still be careful.</b><br>Always verify before sending money.'; }
}