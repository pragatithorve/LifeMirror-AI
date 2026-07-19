let chart;

function analyze(){

let goal=document.getElementById("goal").value;

let study=+document.getElementById("study").value||0;
let sleep=+document.getElementById("sleep").value||0;
let mobile=+document.getElementById("mobile").value||0;
let exercise=+document.getElementById("exercise").value||0;

let total=study+sleep+mobile+exercise;

// ❌ validation
if(total>24){
document.getElementById("result").innerHTML="❌ Total hours cannot exceed 24";
return;
}

// ---------------- WEIGHTS ----------------
let w;

if(goal==="exam"){
    w={study:25,sleep:6,mobile:-5,exercise:3};
}
else if(goal==="fitness"){
    w={study:8,sleep:15,mobile:-2,exercise:20};
}
else{
    w={study:15,sleep:12,mobile:-3,exercise:10};
}

// ---------------- SCORES ----------------
let career=study*w.study + mobile*w.mobile;
let health=sleep*w.sleep + exercise*w.exercise + mobile*w.mobile;
let productivity=study*8 + exercise*5 + mobile*w.mobile;

function percent(x){
return Math.max(10,Math.min(100,x));
}

let c=percent(career);
let h=percent(health);
let p=percent(productivity);

// ---------------- RISK (DYNAMIC) ----------------
let riskList=[];

if(sleep<5) riskList.push("⚠️ Severe Health Risk");
else if(sleep<7) riskList.push("⚠️ Moderate Health Risk");

if(mobile>8) riskList.push("🚨 High Digital Addiction Risk");
else if(mobile>5) riskList.push("📱 Screen Time Warning");

if(study<2) riskList.push("📚 Academic Risk");

let riskHTML=riskList.length?riskList.join("<br>"):"✅ No Major Risk";

// ---------------- FREE TIME (DYNAMIC PLAN) ----------------
let free=24-total;

let studyTime=Math.round(free*0.5);
let exerciseTime=Math.round(free*0.2);
let relaxTime=Math.round(free*0.2);
let restTime=free-(studyTime+exerciseTime+relaxTime);

let plan=`
📚 Study: ${studyTime} hrs<br>
🏃 Exercise: ${exerciseTime} hrs<br>
🎮 Relax: ${relaxTime} hrs<br>
😴 Rest: ${restTime} hrs<br>
`;

// ---------------- ADVICE (DYNAMIC) ----------------
let advice="";

if(c<50) advice+="📚 Increase study focus<br>";
if(h<50) advice+="😴 Improve sleep quality<br>";
if(p<50) advice+="📱 Reduce mobile usage<br>";

if(advice==="") advice="🏆 Excellent balance, keep going!";

// ---------------- CHART ----------------
let ctx=document.getElementById("chart").getContext("2d");
if(chart) chart.destroy();

chart=new Chart(ctx,{
type:"bar",
data:{
labels:["Career","Health","Productivity"],
datasets:[{data:[c,h,p]}]
}
});

// ---------------- OUTPUT ----------------
document.getElementById("result").innerHTML=`

<h3>📊 Scores</h3>

Career ${c}%
<div class="bar"><div class="fill" style="width:${c}%"></div></div>

Health ${h}%
<div class="bar"><div class="fill" style="width:${h}%"></div></div>

Productivity ${p}%
<div class="bar"><div class="fill" style="width:${p}%"></div></div>

<h3>⚠️ Risk</h3>
${riskHTML}

<h3>⏱ Free Time Plan</h3>
${plan}

<h3>🧠 Advice</h3>
${advice}

<h3>🎯 Summary</h3>
${c>70?"Excellent Career 👍":"Improve Career 📚"}
`;
}