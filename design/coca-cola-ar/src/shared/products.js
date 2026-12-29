// Real products from coca-cola.com/ar/es brand pages (names, taglines, formats as written on the site).
const BRANDS=[
 {id:"coca-cola",name:"Coca‑Cola",url:"https://www.coca-cola.com/ar/es/brands/coca-cola"},
 {id:"fanta",name:"Fanta",url:"https://www.coca-cola.com/ar/es/brands/fanta"},
 {id:"sprite",name:"Sprite",url:"https://www.coca-cola.com/ar/es/brands/sprite"},
 {id:"powerade",name:"Powerade",url:"https://www.coca-cola.com/ar/es/brands/powerade"},
 {id:"smartwater",name:"smartwater",url:"https://www.coca-cola.com/ar/es/brands/smartwater"},
 {id:"ades",name:"AdeS",url:"https://www.coca-cola.com/ar/es/brands/ades"}
];
const PRODUCTS=[
 {b:0,name:"Coca‑Cola Sabor Original",big:"Coca‑Cola",tag:"Sabor Original",desc:"Lo ‘urgente’ puede esperar, disfrutar juntos no.",bg:"#ea0000",ink:"#ffffff",glow:"#ff4d4d",img:"{{IMG:coca-original.webp}}",w:254,h:853},
 {b:0,name:"Coca‑Cola Zero",big:"Zero",tag:"Zero",desc:"¿La mejor Coca‑Cola de todas? Gran sabor.",bg:"#121212",ink:"#ffffff",glow:"#ea0000",img:"{{IMG:coca-zero.webp}}",w:246,h:842},
 {b:1,name:"Fanta Naranja Zero",big:"Fanta",tag:"Naranja · Sin azúcares",desc:"La diversión nunca termina.",bg:"#f58220",ink:"#2a1205",glow:"#ffb066",img:"{{IMG:fanta-naranja.webp}}",w:246,h:717},
 {b:1,name:"Fanta Pomelo",big:"Pomelo",tag:"Pomelo",desc:"La diversión nunca termina.",bg:"#14532d",ink:"#f4ffc2",glow:"#a7d129",img:"{{IMG:fanta-pomelo.webp}}",w:246,h:716},
 {b:2,name:"Sprite Lima‑Limón",big:"Sprite",tag:"Lima‑Limón",desc:"Tu Sprite de siempre pero más refrescante.",bg:"#067a38",ink:"#ffffff",glow:"#7be05a",img:"{{IMG:sprite-lima.webp}}",w:248,h:865},
 {b:2,name:"Sprite Zero",big:"Zero",tag:"Zero · Sin azúcares",desc:"Transparente pero más verde.",bg:"#0b3d22",ink:"#efffd2",glow:"#8bd13a",img:"{{IMG:sprite-zero.webp}}",w:222,h:770},
 {b:3,name:"Powerade Mountain Blast",big:"Mountain",tag:"Mountain Blast · ION4",desc:"Powerade con ION4: 4 electrolitos.",bg:"#0a4fd6",ink:"#ffffff",glow:"#4fa3ff",img:"{{IMG:pwd-mountain.webp}}",w:263,h:861},
 {b:3,name:"Powerade Gold Rush",big:"Gold Rush",tag:"Gold Rush · ION4",desc:"Powerade con ION4: 4 electrolitos.",bg:"#f2b705",ink:"#1f1500",glow:"#ffe27a",img:"{{IMG:pwd-gold.webp}}",w:265,h:854},
 {b:3,name:"Powerade Frutas Tropicales",big:"Tropical",tag:"Frutas Tropicales · ION4",desc:"Powerade con ION4: 4 electrolitos.",bg:"#c8102e",ink:"#ffffff",glow:"#ff6b6b",img:"{{IMG:pwd-tropical.webp}}",w:263,h:862},
 {b:4,name:"smartwater sin gas",big:"smartwater",tag:"Sin gas · Botella 591 ml",desc:"Inspirada en las nubes. Hidratación que se siente.",bg:"#bfe3f5",ink:"#06304a",glow:"#ffffff",img:"{{IMG:sw-591.webp}}",w:202,h:676},
 {b:4,name:"smartwater con gas",big:"Con gas",tag:"Con gas",desc:"Inspirada en las nubes. Hidratación que se siente.",bg:"#2ba8e0",ink:"#03263a",glow:"#b8ecff",img:"{{IMG:sw-congas.webp}}",w:242,h:815},
 {b:5,name:"AdeS Soja + Jugo de Naranja",big:"Naranja",tag:"Soja + Jugo de Naranja",desc:"Tan nutritivo como placentero.",bg:"#f58a1f",ink:"#2a1205",glow:"#ffc27a",img:"{{IMG:ades-naranja.webp}}",w:255,h:672},
 {b:5,name:"AdeS Soja + Jugo de Durazno",big:"Durazno",tag:"Soja + Jugo de Durazno",desc:"Tan nutritivo como placentero.",bg:"#e8806a",ink:"#2a0e08",glow:"#ffc1b3",img:"{{IMG:ades-durazno.webp}}",w:255,h:672},
 {b:5,name:"AdeS Soja sabor Frutilla",big:"Frutilla",tag:"Soja sabor Frutilla",desc:"Tan nutritivo como placentero.",bg:"#c23b63",ink:"#ffffff",glow:"#ff8fb0",img:"{{IMG:ades-frutilla.webp}}",w:255,h:670}
];
const SHOP="https://tienda.coca-cola.com.ar/";
