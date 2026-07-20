
let goods=JSON.parse(localStorage.goods||'[]');
let sales=JSON.parse(localStorage.sales||'{}');
function save(){localStorage.goods=JSON.stringify(goods);localStorage.sales=JSON.stringify(sales);}
function addItem(){let n=document.getElementById('n').value,p=+document.getElementById('p').value;if(!n||!p)return;goods.push({n,p});save();render();n.value='';}
function sell(i){let g=goods[i];sales[g.n]=(sales[g.n]||{c:0,p:g.p});sales[g.n].c++;save();render();}
function del(i){goods.splice(i,1);save();render();}
function render(){let q=document.getElementById('q').value.toLowerCase(),l=document.getElementById('list');l.innerHTML='';goods.forEach((g,i)=>{if(g.n.toLowerCase().includes(q))l.innerHTML+=`<div class=r>${g.n} ${g.p} сом <span><button onclick='sell(${i})'>➕</button><button onclick='del(${i})'>🗑️</button></span></div>`});let t=0,s=document.getElementById('sales');s.innerHTML='';for(let k in sales){t+=sales[k].c*sales[k].p;s.innerHTML+=`<li>${k} × ${sales[k].c}</li>`}document.getElementById('total').textContent='Выручка: '+t+' сом';}
function resetDay(){sales={};save();render();}
render();
