const RECIPES=[
{t:"Lemon Herb Salmon",e:"🐟",c:"Dinner",d:["Healthy","Gluten-free"],m:25,l:"Easy",bg:"bg-chip-coral"},
{t:"Avocado Egg Toast",e:"🥑",c:"Breakfast",d:["Vegetarian"],m:12,l:"Easy",bg:"bg-chip-mint"},
{t:"Berry Overnight Oats",e:"🫐",c:"Breakfast",d:["Vegan","Healthy"],m:10,l:"Easy",bg:"bg-chip-sky"},
{t:"Garlic Shrimp Zoodles",e:"🍤",c:"Dinner",d:["Gluten-free","Healthy"],m:20,l:"Medium",bg:"bg-chip-yellow"},
{t:"Coconut Chickpea Curry",e:"🍛",c:"Dinner",d:["Vegan","Gluten-free"],m:35,l:"Medium",bg:"bg-chip-cream"},
{t:"Turkey Mango Tacos",e:"🌮",c:"Lunch",d:["Healthy"],m:22,l:"Easy",bg:"bg-chip-teal"},
{t:"Basil Pesto Pasta",e:"🍝",c:"Dinner",d:["Vegetarian"],m:18,l:"Easy",bg:"bg-chip-mint"},
{t:"Veggie Stir-Fry",e:"🥦",c:"Lunch",d:["Vegan","Healthy"],m:15,l:"Easy",bg:"bg-chip-yellow"},
{t:"Greek Chicken Wrap",e:"🌯",c:"Lunch",d:["Healthy"],m:14,l:"Easy",bg:"bg-chip-sky"},
{t:"Oat Banana Pancakes",e:"🥞",c:"Breakfast",d:["Vegetarian"],m:20,l:"Easy",bg:"bg-chip-cream"},
{t:"Quinoa Power Bowl",e:"🥗",c:"Lunch",d:["Vegan","Healthy"],m:25,l:"Easy",bg:"bg-chip-teal"},
{t:"Banana Nut Smoothie",e:"🍌",c:"Breakfast",d:["Vegan","Quick"],m:5,l:"Easy",bg:"bg-chip-yellow"}];
function card(r){return `<a href="recipe.html" class="block bg-surface rounded-lg border border-outline-subtle shadow-sm overflow-hidden hover:shadow-md transition-shadow">
<div class="${r.bg} h-44 flex items-center justify-center text-6xl">${r.e}</div>
<div class="p-4"><h3 class="font-headline text-title-md text-charcoal">${r.t}</h3>
<div class="flex justify-between items-center mt-3 text-body-sm text-muted"><span>⏱ ${r.m} min</span>
<span class="rounded-full px-3 py-1 text-label-sm ${r.l=='Easy'?'bg-sunny-yellow text-on-sunny-yellow':'bg-chip-coral text-charcoal'}">${r.l}</span></div></div></a>`}
function grid(id,list){document.getElementById(id).innerHTML=list.map(card).join('')||'<p class="text-muted col-span-full">No recipes match. Try removing a filter.</p>'}
