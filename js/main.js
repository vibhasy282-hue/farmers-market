const vendors=[
 {n:"Hollis Family Farm",c:"Produce",d:"Tomatoes, corn and peaches, picked the morning of."},
 {n:"Green Thumb Gardens",c:"Produce",d:"Salad greens, herbs and seasonal flowers."},
 {n:"Birch Lane Bakery",c:"Baked goods",d:"Sourdough, seeded rye and fruit hand pies."},
 {n:"Sweet Clover Honey",c:"Produce",d:"Raw wildflower honey and beeswax candles."},
 {n:"Meadowbrook Dairy",c:"Dairy and eggs",d:"Pasture-raised eggs, butter and fresh cheese."},
 {n:"Fern & Fiber",c:"Crafts",d:"Hand-dyed wool, knit hats and woven baskets."}
];
const list=document.getElementById('list');
function render(f){
  list.innerHTML="";
  vendors.filter(v=>f==="all"||v.c===f).forEach(v=>{
    const d=document.createElement('div');d.className='v';
    const h=document.createElement('h3');h.textContent=v.n;
    const t=document.createElement('span');t.className='tag';t.textContent=v.c;
    const p=document.createElement('p');p.textContent=v.d;
    d.append(h,t,p);list.append(d);
  });
}
render("all");
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  render(b.dataset.f);
}));
document.getElementById('f').addEventListener('submit',e=>{
  e.preventDefault();
  document.getElementById('msg').textContent="Thanks! This demo form doesn’t send yet. Connect it to your email or form service to receive applications.";
});
