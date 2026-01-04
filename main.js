/******** BASIC STYLE ********/
document.body.style.margin = "0";
document.body.style.fontFamily = "'Segoe UI', 'Roboto', Arial, sans-serif";
document.body.style.background = "linear-gradient(135deg, #1e3c72 0%, #2a5298 25%, #7e8ba3 50%, #ff6b9d 75%, #1e3c72 100%)";
document.body.style.backgroundSize = "400% 400%";
document.body.style.animation = "gradientShift 15s ease infinite";
document.body.style.minHeight = "100vh";

/******** HEADER ********/
let header = document.createElement("div");
header.style.background = "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)";
header.style.color = "white";
header.style.padding = "25px";
header.style.display = "flex";
header.style.justifyContent = "center";
header.style.alignItems = "center";
header.style.position = "sticky";
header.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.4)";
header.style.top = "0";
header.style.zIndex = "1000";
header.style.backdropFilter = "blur(10px)";

let title = document.createElement("h2");
title.textContent = "My JavaScript Project";
title.style.margin = "0";
title.style.fontSize = "2rem";
title.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff, #ff6b9d)";
title.style.webkitBackgroundClip = "text";
title.style.webkitTextFillColor = "transparent";
title.style.backgroundClip = "text";
title.style.textAlign = "center";
title.style.fontWeight = "bold";
title.style.letterSpacing = "1px";

let menuBtn = document.createElement("div");
menuBtn.textContent = "☰";
menuBtn.style.cursor = "pointer";
menuBtn.style.fontSize = "32px";
menuBtn.style.padding = "8px 15px";
menuBtn.style.borderRadius = "10px";
menuBtn.style.transition = "all 0.3s ease";
menuBtn.style.position = "absolute";
menuBtn.style.left = "20px";
menuBtn.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff)";
menuBtn.style.boxShadow = "0 4px 15px rgba(0, 212, 255, 0.4)";
menuBtn.onmouseover = () => {
  menuBtn.style.background = "linear-gradient(135deg, #5b9fff, #ff6b9d)";
  menuBtn.style.transform = "scale(1.1)";
  menuBtn.style.boxShadow = "0 6px 20px rgba(255, 107, 157, 0.5)";
};
menuBtn.onmouseout = () => {
  menuBtn.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff)";
  menuBtn.style.transform = "scale(1)";
  menuBtn.style.boxShadow = "0 4px 15px rgba(0, 212, 255, 0.4)";
};

header.appendChild(menuBtn);
header.appendChild(title);
document.body.appendChild(header);

/******** MENU ********/
let menu = document.createElement("div");
menu.style.background = "linear-gradient(135deg, rgba(26, 26, 46, 0.95), rgba(22, 33, 62, 0.95))";
menu.style.backdropFilter = "blur(15px)";
menu.style.display = "none";
menu.style.position = "absolute";
menu.style.top = "80px";
menu.style.left = "20px";
menu.style.borderRadius = "15px";
menu.style.boxShadow = "0 15px 35px rgba(0, 0, 0, 0.5)";
menu.style.overflow = "hidden";
menu.style.zIndex = "999";
menu.style.minWidth = "220px";
menu.style.border = "1px solid rgba(0, 212, 255, 0.3)";
menu.style.textAlign = "left";

["Home","Service","About","Contact"].forEach(p=>{
  let m = document.createElement("div");
  m.textContent = p;
  m.style.color = "white";
  m.style.padding = "18px 25px";
  m.style.cursor = "pointer";
  m.style.transition = "all 0.3s ease";
  m.style.borderBottom = "1px solid rgba(0, 212, 255, 0.2)";
  m.style.textAlign = "left";
  m.style.fontSize = "1.1rem";
  m.style.fontWeight = "500";
  m.onmouseover = () => {
    m.style.background = "linear-gradient(135deg, rgba(0, 212, 255, 0.3), rgba(255, 107, 157, 0.3))";
    m.style.transform = "translateX(8px)";
    m.style.borderLeft = "4px solid #00d4ff";
    m.style.paddingLeft = "21px";
  };
  m.onmouseout = () => {
    m.style.background = "transparent";
    m.style.transform = "translateX(0)";
    m.style.borderLeft = "none";
    m.style.paddingLeft = "25px";
  };
  m.onclick = ()=>showPage(p);
  menu.appendChild(m);
});

document.body.appendChild(menu);

menuBtn.onclick = ()=>{
  menu.style.display = menu.style.display==="none"?"block":"none";
};

/******** CONTENT ********/
let content = document.createElement("div");
content.style.padding = "30px";
content.style.maxWidth = "1200px";
content.style.margin = "0 auto";
content.style.minHeight = "calc(100vh - 200px)";
document.body.appendChild(content);

/******** FOOTER ********/
let footer = document.createElement("div");
footer.textContent = "© 2025 Ruqiyo project";
footer.style.background = "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)";
footer.style.color = "white";
footer.style.textAlign = "center";
footer.style.padding = "25px";
footer.style.marginTop = "auto";
footer.style.boxShadow = "0 -8px 32px rgba(0, 0, 0, 0.4)";
footer.style.fontSize = "1.1rem";
footer.style.fontWeight = "500";
footer.style.letterSpacing = "1px";
document.body.appendChild(footer);

/******** PAGES ********/
function showPage(page){
  content.innerHTML = "";
  
  if(page==="Home"){
    let container = document.createElement("div");
    container.style.textAlign = "center";
    container.style.color = "white";
    container.style.padding = "60px 20px";
    
    let h = document.createElement("h1");
    h.textContent = "Welcome My Project";
    h.style.fontSize = "4rem";
    h.style.marginBottom = "25px";
    h.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff, #ff6b9d)";
    h.style.webkitBackgroundClip = "text";
    h.style.webkitTextFillColor = "transparent";
    h.style.backgroundClip = "text";
    h.style.fontWeight = "bold";
    h.style.letterSpacing = "2px";
    h.style.animation = "fadeIn 1s ease";
    
    let p = document.createElement("p");
    p.textContent = "Discover amazing JavaScript examples and learn programming";
    p.style.fontSize = "1.5rem";
    p.style.opacity = "0.95";
    p.style.textShadow = "2px 2px 4px rgba(0, 0, 0, 0.3)";
    p.style.animation = "fadeIn 1.5s ease";
    p.style.marginTop = "20px";
    
    container.appendChild(h);
    container.appendChild(p);
    // External About links for Home page
    let homeLinks = document.createElement("div");
    homeLinks.style.marginTop = "24px";
    homeLinks.style.textAlign = "center";
    let homeUl = document.createElement("ul");
    homeUl.style.listStyle = "none";
    homeUl.style.padding = "0";
    homeUl.style.display = "inline-block";
    homeUl.style.textAlign = "left";
    let makeHomeLink = (href, text) => {
      let li = document.createElement("li");
      li.style.margin = "6px 0";
      let a = document.createElement("a");
      a.href = href;
      a.textContent = text;
      a.target = "_blank";
      a.rel = "noopener";
      a.style.color = "#00d4ff";
      a.style.textDecoration = "underline";
      a.style.fontWeight = "600";
      li.appendChild(a);
      return li;
    };
    homeUl.appendChild(makeHomeLink("https://tourism.gov.so/about/","Somalia Tourism — About"));
    homeUl.appendChild(makeHomeLink("https://lets--travel.herokuapp.com/","Lets Travel — Site"));
    homeLinks.appendChild(homeUl);
    container.appendChild(homeLinks);
    content.appendChild(container);
  }
  
  if(page==="Service"){
    let container = document.createElement("div");
    container.style.background = "rgba(255, 255, 255, 0.98)";
    container.style.padding = "40px";
    container.style.borderRadius = "20px";
    container.style.boxShadow = "0 15px 40px rgba(0, 0, 0, 0.3)";
    container.style.backdropFilter = "blur(10px)";
    container.style.border = "1px solid rgba(0, 212, 255, 0.2)";
    
    let h = document.createElement("h1");
    h.textContent = "Chapter Examples";
    h.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff, #ff6b9d)";
    h.style.webkitBackgroundClip = "text";
    h.style.webkitTextFillColor = "transparent";
    h.style.backgroundClip = "text";
    h.style.marginBottom = "30px";
    h.style.textAlign = "center";
    h.style.fontSize = "3rem";
    h.style.fontWeight = "bold";
    
    let btnContainer = document.createElement("div");
    btnContainer.style.display = "flex";
    btnContainer.style.gap = "20px";
    btnContainer.style.justifyContent = "center";
    btnContainer.style.flexWrap = "wrap";
    btnContainer.style.marginBottom = "35px";
    
    [7,8,9].forEach(ch=>{
      let b = document.createElement("button");
      b.textContent = "Chapter "+ch;
      b.style.margin = "5px";
      b.style.padding = "15px 35px";
      b.style.fontSize = "1.2rem";
      b.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff)";
      b.style.color = "white";
      b.style.border = "none";
      b.style.borderRadius = "30px";
      b.style.cursor = "pointer";
      b.style.boxShadow = "0 6px 20px rgba(0, 212, 255, 0.4)";
      b.style.transition = "all 0.3s ease";
      b.style.fontWeight = "600";
      b.onmouseover = () => {
        b.style.transform = "translateY(-5px) scale(1.05)";
        b.style.background = "linear-gradient(135deg, #5b9fff, #ff6b9d)";
        b.style.boxShadow = "0 10px 30px rgba(255, 107, 157, 0.5)";
      };
      b.onmouseout = () => {
        b.style.transform = "translateY(0) scale(1)";
        b.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff)";
        b.style.boxShadow = "0 6px 20px rgba(0, 212, 255, 0.4)";
      };
      b.onclick = ()=>showChapter(ch);
      btnContainer.appendChild(b);
    });
    
    container.appendChild(h);
    container.appendChild(btnContainer);
    
    let ex = document.createElement("div");
    ex.id = "examples";
    ex.style.marginTop = "20px";
    container.appendChild(ex);
    
    content.appendChild(container);
  }
  
  if(page==="About"){
    let container = document.createElement("div");
    container.style.background = "rgba(255, 255, 255, 0.98)";
    container.style.padding = "40px";
    container.style.borderRadius = "20px";
    container.style.boxShadow = "0 15px 40px rgba(0, 0, 0, 0.3)";
    container.style.backdropFilter = "blur(10px)";
    container.style.border = "1px solid rgba(0, 212, 255, 0.2)";
    
    let imgDiv = document.createElement("div");
    imgDiv.style.textAlign = "center";
    imgDiv.style.display = "flex";
    imgDiv.style.justifyContent = "center";
    imgDiv.style.alignItems = "center";
    imgDiv.style.marginBottom = "30px";
    let img = document.createElement("img");
    img.src = "WhatsApp Image 2025-10-31 at 13.14.01_3a4472db.jpg";
    img.style.width = "300px";
    img.style.height = "400px";
    img.style.borderRadius = "15px";
    img.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.3)";
    img.style.objectFit = "cover";
    img.alt = "Profile Picture";
    imgDiv.appendChild(img);
    
    let infoDiv = document.createElement("div");
    let infoTitle = document.createElement("h1");
    infoTitle.textContent = "About Me";
    infoTitle.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff, #ff6b9d)";
    infoTitle.style.webkitBackgroundClip = "text";
    infoTitle.style.webkitTextFillColor = "transparent";
    infoTitle.style.backgroundClip = "text";
    infoTitle.style.marginBottom = "25px";
    infoTitle.style.fontSize = "3rem";
    infoTitle.style.textAlign = "center";
    infoTitle.style.fontWeight = "bold";
    infoDiv.appendChild(infoTitle);
    
    let cardsContainer = document.createElement("div");
    cardsContainer.style.display = "flex";
    cardsContainer.style.flexDirection = "column";
    cardsContainer.style.alignItems = "center";
    cardsContainer.style.gap = "15px";
    cardsContainer.style.maxWidth = "600px";
    cardsContainer.style.margin = "0 auto";
    
    ["Name: Ruqiyo Yuusuf Maxamed",
     "ID: C6240084",
     "phone: 61 2 49 26 46",
     
     "Class: CNS242",
     "University: just",
     "Faculty: IT",
     "Department: Network & Security",
     "Skills: Henna & Makeup"
    ].forEach(t=>{
      let p = document.createElement("p");
      p.textContent = t;
      p.style.padding = "15px";
      p.style.margin = "0";
      p.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff, #ff6b9d)";
      p.style.color = "white";
      p.style.borderRadius = "12px";
      p.style.fontSize = "1.15rem";
      p.style.boxShadow = "0 6px 20px rgba(0, 212, 255, 0.3)";
      p.style.fontWeight = "500";
      p.style.transition = "all 0.3s ease";
      p.style.textAlign = "center";
      p.style.width = "100%";
      cardsContainer.appendChild(p);
    });
    
    infoDiv.appendChild(cardsContainer);
    // External About links for About page
    let externalDiv = document.createElement("div");
    externalDiv.style.marginTop = "20px";
    externalDiv.style.textAlign = "center";

    let extTitle = document.createElement("h3");
    extTitle.textContent = "External About Links";
    extTitle.style.color = "#ffffff";
    extTitle.style.marginBottom = "12px";
    externalDiv.appendChild(extTitle);

    let ul = document.createElement("ul");
    ul.style.listStyle = "none";
    ul.style.padding = "0";
    ul.style.display = "inline-block";
    ul.style.textAlign = "left";

    let makeLinkItem = (href, text) => {
      let li = document.createElement("li");
      li.style.margin = "6px 0";
      let a = document.createElement("a");
      a.href = href;
      a.textContent = text;
      a.target = "_blank";
      a.rel = "noopener";
      a.style.color = "#00d4ff";
      a.style.textDecoration = "underline";
      a.style.fontWeight = "600";
      li.appendChild(a);
      return li;
    };

    ul.appendChild(makeLinkItem("https://tourism.gov.so/about/","Somalia Tourism — About"));
    ul.appendChild(makeLinkItem("https://lets--travel.herokuapp.com/","Lets Travel — Site"));

    externalDiv.appendChild(ul);
    infoDiv.appendChild(externalDiv);
    
    container.appendChild(imgDiv);
    container.appendChild(infoDiv);
    content.appendChild(container);
  }
  
  if(page==="Contact"){
    let container = document.createElement("div");
    container.style.background = "rgba(255, 255, 255, 0.98)";
    container.style.padding = "40px";
    container.style.borderRadius = "20px";
    container.style.boxShadow = "0 15px 40px rgba(0, 0, 0, 0.3)";
    container.style.backdropFilter = "blur(10px)";
    container.style.border = "1px solid rgba(0, 212, 255, 0.2)";
    container.style.maxWidth = "500px";
    container.style.margin = "0 auto";
    
    let h = document.createElement("h1");
    h.textContent = "Contact Form";
    h.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff, #ff6b9d)";
    h.style.webkitBackgroundClip = "text";
    h.style.webkitTextFillColor = "transparent";
    h.style.backgroundClip = "text";
    h.style.marginBottom = "30px";
    h.style.textAlign = "center";
    h.style.fontSize = "3rem";
    h.style.fontWeight = "bold";
    container.appendChild(h);
    
    ["Name","Username","Email","Password"].forEach(ph=>{
      let label = document.createElement("label");
      label.textContent = ph + ":";
      label.style.display = "block";
      label.style.marginTop = "15px";
      label.style.marginBottom = "5px";
      label.style.color = "#333";
      label.style.fontWeight = "bold";
      label.style.fontSize = "1.1rem";
      
      let i = document.createElement("input");
      i.placeholder = "Enter your " + ph.toLowerCase();
      i.required = true;
      i.style.display = "block";
      i.style.width = "100%";
      i.style.padding = "12px";
      i.style.margin = "8px 0";
      i.style.border = "2px solid #e2e8f0";
      i.style.borderRadius = "8px";
      i.style.fontSize = "1rem";
      i.style.transition = "all 0.3s ease";
      i.onfocus = () => {
        i.style.borderColor = "#00d4ff";
        i.style.boxShadow = "0 0 0 3px rgba(0, 212, 255, 0.2)";
      };
      i.onblur = () => {
        i.style.borderColor = "#e2e8f0";
        i.style.boxShadow = "none";
      };
      
      container.appendChild(label);
      container.appendChild(i);
    });
    
    let b = document.createElement("button");
    b.textContent = "Submit";
    b.style.width = "100%";
    b.style.padding = "15px";
    b.style.marginTop = "20px";
    b.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff)";
    b.style.color = "white";
    b.style.border = "none";
    b.style.borderRadius = "12px";
    b.style.fontSize = "1.3rem";
    b.style.fontWeight = "bold";
    b.style.cursor = "pointer";
    b.style.boxShadow = "0 6px 20px rgba(0, 212, 255, 0.4)";
    b.style.transition = "all 0.3s ease";
    b.onmouseover = () => {
      b.style.transform = "translateY(-5px) scale(1.02)";
      b.style.background = "linear-gradient(135deg, #5b9fff, #ff6b9d)";
      b.style.boxShadow = "0 10px 30px rgba(255, 107, 157, 0.5)";
    };
    b.onmouseout = () => {
      b.style.transform = "translateY(0) scale(1)";
      b.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff)";
      b.style.boxShadow = "0 6px 20px rgba(0, 212, 255, 0.4)";
    };
    b.onclick = () => {
      alert("Thank you! Your form has been submitted.");
    };
    container.appendChild(b);
    
    content.appendChild(container);
  }
  
  menu.style.display = "none";
}

/******** CHAPTER EXAMPLES ********/
function showChapter(ch){
  let div = document.getElementById("examples");
  div.innerHTML = "";
  
  let h = document.createElement("h3");
  h.textContent = "Chapter "+ch+" – 6 Examples";
  h.style.background = "linear-gradient(135deg, #00d4ff, #5b9fff, #ff6b9d)";
  h.style.webkitBackgroundClip = "text";
  h.style.webkitTextFillColor = "transparent";
  h.style.backgroundClip = "text";
  h.style.marginBottom = "30px";
  h.style.fontSize = "2.5rem";
  h.style.textAlign = "center";
  h.style.fontWeight = "bold";
  div.appendChild(h);
  
  let examplesContainer = document.createElement("div");
  examplesContainer.style.display = "flex";
  examplesContainer.style.flexDirection = "column";
  examplesContainer.style.gap = "20px";
  examplesContainer.style.alignItems = "center";
  examplesContainer.style.maxWidth = "800px";
  examplesContainer.style.margin = "0 auto";
  
  if(ch===7){
    example(examplesContainer,"Example 1: Array Declaration","let fruits = [\"Apple\", \"Banana\", \"Mango\"];\nconsole.log(fruits);","#00d4ff");
    example(examplesContainer,"Example 2: Access Element","console.log(fruits[0]);","#5b9fff");
    example(examplesContainer,"Example 3: Push Method","fruits.push(\"Orange\");\nconsole.log(fruits);","#ff6b9d");
    example(examplesContainer,"Example 4: Pop Method","fruits.pop();\nconsole.log(fruits);","#00d4ff");
    example(examplesContainer,"Example 5: Unshift Method","fruits.unshift(\"Grapes\");\nconsole.log(fruits);","#5b9fff");
    example(examplesContainer,"Example 6: For Loop","for (let i = 0; i < fruits.length; i++) {\n  console.log(\"Fruit:\", fruits[i]);\n}","#ff6b9d");
  }
  
  if(ch===8){
    example(examplesContainer,"Example 1: Simple Function","function greet() {\n  console.log(\"Hello World\");\n}\ngreet();","#00d4ff");
    example(examplesContainer,"Example 2: Function with Parameter","function greetName(name) {\n  console.log(\"Hello \" + name);\n}\ngreetName(\"Ruqiyo\");","#5b9fff");
    example(examplesContainer,"Example 3: Function with Return","function add(a, b) {\n  return a + b;\n}\nconsole.log(add(4, 6));","#ff6b9d");
    example(examplesContainer,"Example 4: Arrow Function","const multiply = (x, y) => x * y;\nconsole.log(multiply(3, 5));","#00d4ff");
    example(examplesContainer,"Example 5: Function with Array","function showArray(arr) {\n  console.log(arr);\n}\nshowArray(fruits);","#5b9fff");
    example(examplesContainer,"Example 6: Arrow Function Expression","const sayHi = () => {\n  console.log(\"Hi\");\n};\nsayHi();","#ff6b9d");
  }
  
  if(ch===9){
    example(examplesContainer,"Example 1: Object Creation","let student = {\n  name: \"Ruqiyo\",\n  age: 20\n};\nconsole.log(student);","#00d4ff");
    example(examplesContainer,"Example 2: Access Property","console.log(student.name);","#5b9fff");
    example(examplesContainer,"Example 3: Update Property","student.age = 21;\nconsole.log(student.age);","#ff6b9d");
    example(examplesContainer,"Example 4: Add Property","student.course = \"JavaScript\";\nconsole.log(student);","#00d4ff");
    example(examplesContainer,"Example 5: Delete Property","delete student.age;\nconsole.log(student);","#5b9fff");
    example(examplesContainer,"Example 6: Object Method","let person = {\n  name: \"Ali\",\n  greet: function () {\n    console.log(\"Hello \" + this.name);\n  }\n};\nperson.greet();","#ff6b9d");
  }
  
  div.appendChild(examplesContainer);
}

function example(parent,title,text,color){
  let box = document.createElement("div");
  let gradientColors = {
    "#00d4ff": "linear-gradient(135deg, #00d4ff, #5b9fff)",
    "#5b9fff": "linear-gradient(135deg, #5b9fff, #00d4ff)",
    "#ff6b9d": "linear-gradient(135deg, #ff6b9d, #5b9fff)"
  };
  box.style.background = gradientColors[color] || "linear-gradient(135deg, " + color + ", #5b9fff)";
  box.style.padding = "25px";
  box.style.margin = "0";
  box.style.borderRadius = "18px";
  box.style.boxShadow = "0 8px 25px rgba(0, 0, 0, 0.25)";
  box.style.transition = "all 0.4s ease";
  box.style.color = "white";
  box.style.border = "1px solid rgba(255, 255, 255, 0.2)";
  box.style.width = "100%";
  box.style.maxWidth = "700px";
  box.onmouseover = () => {
    box.style.transform = "translateY(-8px) scale(1.02)";
    box.style.boxShadow = "0 15px 35px rgba(0, 0, 0, 0.4)";
    box.style.border = "1px solid rgba(255, 255, 255, 0.4)";
  };
  box.onmouseout = () => {
    box.style.transform = "translateY(0) scale(1)";
    box.style.boxShadow = "0 8px 25px rgba(0, 0, 0, 0.25)";
    box.style.border = "1px solid rgba(255, 255, 255, 0.2)";
  };
  
  let h = document.createElement("strong");
  h.textContent = title;
  h.style.display = "block";
  h.style.fontSize = "1.4rem";
  h.style.marginBottom = "15px";
  h.style.textShadow = "2px 2px 4px rgba(0, 0, 0, 0.3)";
  h.style.fontWeight = "bold";
  
  let codeDiv = document.createElement("div");
  codeDiv.style.background = "rgba(0, 0, 0, 0.25)";
  codeDiv.style.padding = "15px";
  codeDiv.style.borderRadius = "10px";
  codeDiv.style.marginTop = "12px";
  codeDiv.style.backdropFilter = "blur(5px)";
  
  let p = document.createElement("code");
  p.textContent = text;
  p.style.color = "#fff";
  p.style.fontFamily = "'Courier New', monospace";
  p.style.fontSize = "1rem";
  p.style.display = "block";
  p.style.fontWeight = "500";
  
  codeDiv.appendChild(p);
  box.appendChild(h);
  box.appendChild(codeDiv);
  parent.appendChild(box);
}

/******** ANIMATIONS ********/
let style = document.createElement("style");
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  @keyframes gradientShift {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
`;
document.head.appendChild(style);

/******** DEFAULT ********/
showPage("Home");
