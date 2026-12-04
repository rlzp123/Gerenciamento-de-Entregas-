const STORAGE_KEY="ict-deliveries-v1";
const today=new Date(); const dateOffset=(days)=>{const d=new Date();d.setDate(d.getDate()+days);return d.toISOString().slice(0,10)};
const demo=[{id:crypto.randomUUID(),order:"PED-1024",customer:"Metalúrgica Horizonte",destination:"Av. Industrial, 450 — Sorocaba/SP",date:dateOffset(1),deliveredAt:"",status:"Em transporte",notes:"Recebimento no período da manhã."},{id:crypto.randomUUID(),order:"PED-1025",customer:"EletroCabos Brasil",destination:"Rua das Fábricas, 120 — Itu/SP",date:dateOffset(2),deliveredAt:"",status:"Em preparação",notes:""},{id:crypto.randomUUID(),order:"PED-1026",customer:"Construtora Vale Verde",destination:"Rod. João Leme, km 8 — Votorantim/SP",date:dateOffset(-1),deliveredAt:"",status:"Pendente",notes:"Confirmar janela de recebimento."}];
let deliveries=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null")||demo;
const $=id=>document.getElementById(id);
const save=()=>localStorage.setItem(STORAGE_KEY,JSON.stringify(deliveries));
const fmt=date=>date?new Date(date+"T12:00:00").toLocaleDateString("pt-BR"):"—";
const late=d=>d.status!=="Entregue"&&d.date<new Date().toISOString().slice(0,10);
const statusName=d=>late(d)?"Atrasada":d.status;
function render(){
 const pending=deliveries.filter(d=>d.status==="Pendente").length, transit=deliveries.filter(d=>d.status==="Em transporte").length, done=deliveries.filter(d=>d.status==="Entregue").length;
 $("totalStat").textContent=deliveries.length;$("pendingStat").textContent=pending;$("transitStat").textContent=transit;$("doneStat").textContent=done;$("navCount").textContent=deliveries.length;
 const q=$("searchInput").value.toLowerCase(),filter=$("statusFilter").value;
 const list=deliveries.filter(d=>(!q||[d.order,d.customer,d.destination].join(" ").toLowerCase().includes(q))&&(!filter||statusName(d)===filter||d.status===filter));
 $("recordCount").textContent=list.length+" registro"+(list.length===1?"":"s");$("emptyState").hidden=list.length>0;
 $("deliveryRows").innerHTML=list.map(d=>{const s=statusName(d),cls={"Pendente":"pendente","Em preparação":"preparacao","Em transporte":"transporte","Entregue":"entregue","Atrasada":"atrasada"}[s];return `<tr><td class="order-id">${escapeHtml(d.order)}</td><td class="customer-name">${escapeHtml(d.customer)}</td><td class="destination" title="${escapeHtml(d.destination)}">${escapeHtml(d.destination)}</td><td>${fmt(d.date)}</td><td>${fmt(d.deliveredAt)}</td><td><span class="status s-${cls}">${s}</span></td><td><div class="actions"><button class="icon-btn" title="Editar" data-edit="${d.id}">✎</button><button class="icon-btn" title="Excluir" data-delete="${d.id}">×</button></div></td></tr>`}).join("");
}
function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openForm(d){$("deliveryForm").reset();$("deliveryId").value=d?.id||"";$("modalTitle").textContent=d?"Editar entrega":"Nova entrega";$("orderNumber").value=d?.order||"";$("customer").value=d?.customer||"";$("destination").value=d?.destination||"";$("expectedDate").value=d?.date||dateOffset(1);$("actualDate").value=d?.deliveredAt||"";$("deliveryStatus").value=d?.status||"Pendente";$("notes").value=d?.notes||"";$("deliveryDialog").showModal();}
$("newDelivery").addEventListener("click",()=>openForm());$("closeDialog").addEventListener("click",()=>$("deliveryDialog").close());$("cancelDialog").addEventListener("click",()=>$("deliveryDialog").close());
$("deliveryForm").addEventListener("submit",e=>{e.preventDefault();const id=$("deliveryId").value;const item={id:id||crypto.randomUUID(),order:$("orderNumber").value.trim(),customer:$("customer").value.trim(),destination:$("destination").value.trim(),date:$("expectedDate").value,deliveredAt:$("deliveryStatus").value==="Entregue"?($("actualDate").value||new Date().toISOString().slice(0,10)):"",status:$("deliveryStatus").value,notes:$("notes").value.trim()};if(id)deliveries=deliveries.map(d=>d.id===id?item:d);else deliveries.unshift(item);save();render();$("deliveryDialog").close();});
$("deliveryRows").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");if(edit){const d=deliveries.find(x=>x.id===edit.dataset.edit);if(d)openForm(d);}if(del){const d=deliveries.find(x=>x.id===del.dataset.delete);if(d&&confirm("Excluir a entrega "+d.order+"?")){deliveries=deliveries.filter(x=>x.id!==d.id);save();render();}}});
$("searchInput").addEventListener("input",render);$("statusFilter").addEventListener("change",render);
save();render();