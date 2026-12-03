'use strict';
/* ================= DATA ================= */
/* Your plans (kept exactly as they were in Ginou) */
const PLANS={
  original:{name:"Original split",sub:"7 days",desc:"Your original 7-day split: chest & biceps, back & triceps, quads, shoulders and hamstrings, with two rest and cardio days.",days:[
    {name:"Chest & Biceps",type:"push",sections:[{label:"Chest",exs:[{n:"Chest press",s:"4×6–10"},{n:"DB chest press",s:"3×8–12"},{n:"Pec deck",s:"3×15–20"},{n:"Cable crossover",s:"3×12–15"}]},{label:"Biceps",exs:[{n:"Spider curl",s:"3×10–12"},{n:"Bicep curl",s:"3×10–12"},{n:"Hammer curl",s:"3×12–15"}]}]},
    {name:"Back & Triceps",type:"pull",sections:[{label:"Back",exs:[{n:"T-bar row",s:"4×8–10"},{n:"Lat pulldown",s:"3×10–12"},{n:"Low row",s:"3×10–12"},{n:"Bent-over row",s:"3×10–12"}]},{label:"Triceps",exs:[{n:"Triceps pushdown",s:"3×10–12"},{n:"French press",s:"3×10–12"}]}]},
    {name:"Legs (quad)",type:"legs",sections:[{label:"Quads",exs:[{n:"Squat",s:"4×6–10"},{n:"Hack squat",s:"3×8–12"},{n:"Leg extension",s:"3×8–10"},{n:"Leg curl",s:"3×10–12"},{n:"Abduction machine",s:"3×15–20"}]}]},
    {name:"Rest + Cardio",type:"rest",sections:[{label:"Cardio",exs:[{n:"Cardio",s:"30–60 min"}]}]},
    {name:"Shoulders",type:"push",sections:[{label:"Shoulders",exs:[{n:"Shoulder press",s:"3×5–8"},{n:"Lateral raises",s:"4×5–8"},{n:"Upright row",s:"4×5–8"},{n:"Reverse pec deck",s:"3×15–20"},{n:"Face pull",s:"3×15–20"}]}]},
    {name:"Hamstrings",type:"legs",sections:[{label:"Posterior",exs:[{n:"Squat",s:"4×8–10"},{n:"Stiff-leg deadlift",s:"3×8–10"},{n:"Leg curl",s:"4×10–12"},{n:"Leg extension",s:"3×8–10"}]}]},
    {name:"Rest + Cardio",type:"rest",sections:[{label:"Cardio",exs:[{n:"Cardio",s:"30–60 min"}]}]}
  ]},
  ppl:{name:"Push · Pull · Legs",sub:"7 days",desc:"Push, pull and legs twice a week with one rest and cardio day.",days:[
    {name:"Push",type:"push",sections:[{label:"Chest",exs:[{n:"Chest press",s:"4×6–10"},{n:"DB chest press",s:"3×8–12"},{n:"Pec deck",s:"3×15–20"},{n:"Cable crossover",s:"3×12–15"}]},{label:"Shoulders + Tri",exs:[{n:"Shoulder press",s:"3×5–8"},{n:"Lateral raises",s:"3×10–15"},{n:"Triceps pushdown",s:"3×10–12"},{n:"French press",s:"3×10–12"}]}]},
    {name:"Pull",type:"pull",sections:[{label:"Back",exs:[{n:"T-bar row",s:"4×8–10"},{n:"Lat pulldown",s:"3×10–12"},{n:"Low row",s:"3×10–12"},{n:"Bent-over row",s:"3×10–12"}]},{label:"Biceps + Rear",exs:[{n:"Spider curl",s:"3×10–12"},{n:"Hammer curl",s:"3×12–15"},{n:"Reverse pec deck",s:"3×15–20"},{n:"Face pull",s:"3×15–20"}]}]},
    {name:"Legs",type:"legs",sections:[{label:"Quads",exs:[{n:"Squat",s:"4×6–10"},{n:"Hack squat",s:"3×8–12"},{n:"Leg extension",s:"3×8–10"}]},{label:"Hamstrings",exs:[{n:"Stiff-leg deadlift",s:"3×8–10"},{n:"Leg curl",s:"4×10–12"},{n:"Abduction machine",s:"3×15–20"}]}]},
    {name:"Rest + Cardio",type:"rest",sections:[{label:"Cardio",exs:[{n:"Cardio",s:"30–60 min"}]}]},
    {name:"Push (repeat)",type:"push",sections:[{label:"Chest",exs:[{n:"Chest press",s:"4×6–10"},{n:"DB chest press",s:"3×8–12"},{n:"Pec deck",s:"3×15–20"},{n:"Cable crossover",s:"3×12–15"}]},{label:"Shoulders + Tri",exs:[{n:"Shoulder press",s:"3×5–8"},{n:"Front raises",s:"3×10–15"},{n:"Lateral raises",s:"3×10–15"},{n:"Triceps pushdown",s:"3×10–12"}]}]},
    {name:"Pull (repeat)",type:"pull",sections:[{label:"Back",exs:[{n:"T-bar row",s:"4×8–10"},{n:"Lat pulldown",s:"3×10–12"},{n:"Low row",s:"3×10–12"},{n:"Bent-over row",s:"3×10–12"}]},{label:"Biceps + Rear",exs:[{n:"Bicep curl",s:"3×10–12"},{n:"Hammer curl",s:"3×12–15"},{n:"Reverse pec deck",s:"3×15–20"},{n:"Face pull",s:"3×15–20"}]}]},
    {name:"Legs (repeat)",type:"legs",sections:[{label:"Posterior",exs:[{n:"Squat",s:"4×8–10"},{n:"Stiff-leg deadlift",s:"3×8–10"},{n:"Leg curl",s:"4×10–12"}]},{label:"Quad + Acc",exs:[{n:"Hack squat",s:"3×8–12"},{n:"Leg extension",s:"3×8–10"},{n:"Abduction machine",s:"3×15–20"}]}]}
  ]},
  ul:{name:"Upper · Lower",sub:"7 days",desc:"Three upper and three lower sessions with one rest and cardio day.",days:[
    {name:"Upper A",type:"upper",sections:[{label:"Chest + Back",exs:[{n:"Chest press",s:"4×6–10"},{n:"DB chest press",s:"3×8–12"},{n:"T-bar row",s:"4×8–10"},{n:"Bent-over row",s:"3×10–12"}]},{label:"Arms",exs:[{n:"Triceps pushdown",s:"3×10–12"},{n:"French press",s:"3×10–12"},{n:"Bicep curl",s:"3×10–12"},{n:"Hammer curl",s:"3×12–15"}]}]},
    {name:"Lower A",type:"lower",sections:[{label:"Quads",exs:[{n:"Squat",s:"4×6–10"},{n:"Hack squat",s:"3×8–12"},{n:"Leg extension",s:"3×8–10"}]},{label:"Hamstrings",exs:[{n:"Leg curl",s:"3×10–12"},{n:"Abduction machine",s:"3×15–20"}]}]},
    {name:"Rest + Cardio",type:"rest",sections:[{label:"Cardio",exs:[{n:"Cardio",s:"30–60 min"}]}]},
    {name:"Upper B",type:"upper",sections:[{label:"Shoulders",exs:[{n:"Shoulder press",s:"3×5–8"},{n:"Lateral raises",s:"4×5–8"},{n:"Upright row",s:"4×5–8"},{n:"Lat pulldown",s:"3×10–12"}]},{label:"Chest + Rear",exs:[{n:"Pec deck",s:"3×15–20"},{n:"Cable crossover",s:"3×12–15"},{n:"Reverse pec deck",s:"3×15–20"},{n:"Face pull",s:"3×15–20"}]}]},
    {name:"Lower B",type:"lower",sections:[{label:"Posterior",exs:[{n:"Squat",s:"4×8–10"},{n:"Stiff-leg deadlift",s:"3×8–10"},{n:"Leg curl",s:"4×10–12"}]},{label:"Accessory",exs:[{n:"Leg extension",s:"3×8–10"},{n:"Abduction machine",s:"3×15–20"}]}]},
    {name:"Upper C (light)",type:"upper",sections:[{label:"Full upper",exs:[{n:"DB chest press",s:"3×12–15"},{n:"Low row",s:"3×12–15"},{n:"Lateral raises",s:"3×15–20"},{n:"Face pull",s:"3×15–20"}]},{label:"Arms",exs:[{n:"Spider curl",s:"3×10–12"},{n:"Triceps pushdown",s:"3×12–15"}]}]},
    {name:"Lower C",type:"lower",sections:[{label:"Full legs",exs:[{n:"Squat",s:"3×10–12"},{n:"Hack squat",s:"3×10–12"},{n:"Leg curl",s:"3×12–15"},{n:"Leg extension",s:"3×12–15"},{n:"Stiff-leg deadlift",s:"3×10–12"},{n:"Abduction machine",s:"3×15–20"}]}]}
  ]},
  new4:{name:"4-Day split",sub:"4 days",desc:"Your 4-day split: chest & shoulders, back & forearms, quads & core, and arms.",days:[
    {name:"Chest & Shoulders",type:"push",sections:[{label:"Warm-up",exs:[{n:"Push-ups",s:"1×failure"}]},{label:"Chest",exs:[{n:"Bench press",s:"2×6"},{n:"Incline press",s:"3×12"},{n:"Pec deck",s:"3×20"}]},{label:"Shoulders",exs:[{n:"Reverse pec deck",s:"3×20"},{n:"Lateral raises",s:"3×12"}]}]},
    {name:"Back & Forearms",type:"pull",sections:[{label:"Back",exs:[{n:"Pull-ups",s:"3×6–12"},{n:"Bent-over row",s:"3×12"},{n:"Cable pullover",s:"3×20"},{n:"DB row",s:"3×20"}]},{label:"Forearms",exs:[{n:"Wrist curl",s:"3×12"},{n:"Farmer walk",s:"3×30–60s"}]}]},
    {name:"Quads, Abs & Calves",type:"legs",sections:[{label:"Quads",exs:[{n:"Squat",s:"3×6"},{n:"Leg press",s:"3×12"},{n:"Leg extension",s:"3×20"}]},{label:"Core",exs:[{n:"Stir the pot",s:"3×failure"}]},{label:"Calves & Core",exs:[{n:"Calf raises",s:"3×20"},{n:"Cable crunches",s:"3×20"}]}]},
    {name:"Arms",type:"upper",sections:[{label:"Biceps",exs:[{n:"Bicep curl",s:"3×6"},{n:"Hammer curl",s:"3×12"}]},{label:"Triceps",exs:[{n:"Close-grip bench",s:"3×12"},{n:"Triceps pushdown",s:"3×12"},{n:"Overhead extension",s:"3×12"}]}]}
  ]}
};

/* Training programs */
const PROGRAMS=[
{id:'p_strength',name:'Strength Foundations',cat:'strength',level:'Beginner',desc:'Learn the main barbell lifts and get stronger across the whole body with three full-body sessions a week.',days:[
 {name:'Full Body A',type:'full',sections:[{label:'Main lifts',exs:[{n:'Squat',s:'3×5'},{n:'Bench press',s:'3×5'},{n:'Bent-over row',s:'3×8'}]},{label:'Core',exs:[{n:'Plank',s:'3×30s'}]}]},
 {name:'Full Body B',type:'full',sections:[{label:'Main lifts',exs:[{n:'Deadlift',s:'3×5'},{n:'Shoulder press',s:'3×5'},{n:'Lat pulldown',s:'3×10'}]},{label:'Carry',exs:[{n:'Farmer walk',s:'3×40s'}]}]},
 {name:'Full Body C',type:'full',sections:[{label:'Main lifts',exs:[{n:'Squat',s:'3×5'},{n:'Incline press',s:'3×8'},{n:'DB row',s:'3×10'}]},{label:'Core',exs:[{n:'Dead bug',s:'3×10/side'}]}]}
]},
{id:'p_hyper',name:'Hypertrophy Builder',cat:'hypertrophy',level:'Intermediate',desc:'An upper/lower split with moderate reps and enough weekly volume to build muscle across four sessions.',days:[
 {name:'Upper A',type:'upper',sections:[{label:'Push',exs:[{n:'Bench press',s:'4×8–10'},{n:'DB chest press',s:'3×10–12'},{n:'Lateral raises',s:'3×12–15'}]},{label:'Pull',exs:[{n:'Lat pulldown',s:'4×10–12'},{n:'Low row',s:'3×10–12'}]},{label:'Arms',exs:[{n:'Triceps pushdown',s:'3×12'}]}]},
 {name:'Lower A',type:'lower',sections:[{label:'Legs',exs:[{n:'Squat',s:'4×8–10'},{n:'Stiff-leg deadlift',s:'3×10'},{n:'Leg press',s:'3×12'},{n:'Leg curl',s:'3×12'},{n:'Calf raises',s:'4×15'}]}]},
 {name:'Upper B',type:'upper',sections:[{label:'Push',exs:[{n:'Incline press',s:'4×8–10'},{n:'Cable crossover',s:'3×12–15'}]},{label:'Pull',exs:[{n:'Pull-ups',s:'4×6–10'},{n:'DB row',s:'3×10–12'},{n:'Face pull',s:'3×15'}]},{label:'Arms',exs:[{n:'Bicep curl',s:'3×10–12'}]}]},
 {name:'Lower B',type:'lower',sections:[{label:'Legs',exs:[{n:'Hack squat',s:'4×10'},{n:'Hip thrust',s:'3×10'},{n:'Walking lunge',s:'3×12/leg'},{n:'Leg extension',s:'3×12–15'},{n:'Leg curl',s:'3×12'}]}]}
]},
{id:'p_func',name:'Functional Fitness',cat:'functional',level:'Intermediate',desc:'Carries, hinges, jumps and conditioning that carry over to everyday strength, balance and endurance.',days:[
 {name:'Power & Carry',type:'full',sections:[{label:'Circuit',exs:[{n:'Kettlebell swing',s:'4×15'},{n:'Goblet squat',s:'3×12'},{n:'Push-ups',s:'3×12'},{n:'Box jump',s:'3×8'},{n:'Farmer walk',s:'4×40s'}]}]},
 {name:'Pull & Hinge',type:'full',sections:[{label:'Strength',exs:[{n:'Deadlift',s:'4×6'},{n:'DB row',s:'3×10'},{n:'Walking lunge',s:'3×10/leg'}]},{label:'Finisher',exs:[{n:'Med ball slam',s:'3×12'},{n:'Plank',s:'3×40s'}]}]},
 {name:'Conditioning',type:'full',sections:[{label:'Intervals',exs:[{n:'Rowing machine',s:'5×250m'},{n:'Burpee',s:'4×10'},{n:'Kettlebell swing',s:'3×20'}]},{label:'Core',exs:[{n:'Bird dog',s:'3×10/side'}]}]}
]},
{id:'p_cardio',name:'Cardio Engine',cat:'cardio',level:'Beginner',desc:'Build your aerobic base with steady sessions and short, manageable intervals.',days:[
 {name:'Steady State',type:'cardio',sections:[{label:'Cardio',exs:[{n:'Incline walk',s:'30 min'}]}]},
 {name:'Intervals',type:'cardio',sections:[{label:'Warm-up',exs:[{n:'Easy bike',s:'5 min'}]},{label:'Work',exs:[{n:'Bike intervals',s:'8×30s hard / 90s easy'}]}]},
 {name:'Mixed Cardio',type:'cardio',sections:[{label:'Cardio',exs:[{n:'Rowing machine',s:'10 min'},{n:'Jump rope',s:'5×1 min'},{n:'Incline walk',s:'10 min'}]}]}
]},
{id:'p_mob',name:'Mobility & Flexibility',cat:'mobility',level:'Beginner',desc:'Short routines for hips, spine and shoulders so you move better and recover between training days.',days:[
 {name:'Hips & Spine',type:'mobility',sections:[{label:'Flow',exs:[{n:'Cat-cow',s:'2×10'},{n:"World's greatest stretch",s:'2×5/side'},{n:'Hip flexor stretch',s:'2×45s/side'},{n:"Child's pose",s:'2×45s'}]}]},
 {name:'Shoulders & Upper Back',type:'mobility',sections:[{label:'Flow',exs:[{n:'Thoracic rotation',s:'2×10/side'},{n:'Band pull-apart',s:'2×15'},{n:'Face pull',s:'2×15'},{n:"Child's pose",s:'2×45s'}]}]},
 {name:'Lower Body',type:'mobility',sections:[{label:'Flow',exs:[{n:'Hamstring stretch',s:'2×45s/side'},{n:'Deep squat hold',s:'3×30s'},{n:'Pigeon stretch',s:'2×45s/side'}]}]}
]},
{id:'p_core',name:'Core Strength',cat:'core',level:'Intermediate',desc:'Train your trunk to resist extension, rotation and side-bending for a stronger, more stable core.',days:[
 {name:'Anti-Extension',type:'core',sections:[{label:'Core',exs:[{n:'Plank',s:'3×45s'},{n:'Dead bug',s:'3×10/side'},{n:'Ab wheel rollout',s:'3×8'},{n:'Cable crunches',s:'3×12'}]}]},
 {name:'Anti-Rotation',type:'core',sections:[{label:'Core',exs:[{n:'Pallof press',s:'3×10/side'},{n:'Side plank',s:'3×30s/side'},{n:'Bird dog',s:'3×10/side'},{n:'Stir the pot',s:'3×8'}]}]},
 {name:'Flexion & Hips',type:'core',sections:[{label:'Core',exs:[{n:'Hanging leg raise',s:'3×10'},{n:'Cable crunches',s:'3×15'},{n:'Dead bug',s:'3×10/side'},{n:'Side plank',s:'2×30s/side'}]}]}
]},
{id:'p_cali',name:'Calisthenics Progressions',cat:'calisthenics',level:'Advanced',desc:'Bodyweight strength built on dips, pull-ups, pistol squats and skill holds, with room to progress each week.',days:[
 {name:'Push',type:'push',sections:[{label:'Push',exs:[{n:'Dips',s:'4×8–12'},{n:'Pike push-up',s:'3×8–10'},{n:'Push-ups',s:'3×15'}]},{label:'Core',exs:[{n:'Plank',s:'3×60s'}]}]},
 {name:'Pull',type:'pull',sections:[{label:'Pull',exs:[{n:'Pull-ups',s:'5×6–10'},{n:'Inverted row',s:'4×10'}]},{label:'Core',exs:[{n:'Hanging leg raise',s:'3×10'}]}]},
 {name:'Legs',type:'legs',sections:[{label:'Legs',exs:[{n:'Pistol squat',s:'4×5/leg'},{n:'Walking lunge',s:'3×12/leg'},{n:'Box jump',s:'4×6'},{n:'Calf raises',s:'3×20'}]}]},
 {name:'Skills',type:'full',sections:[{label:'Holds',exs:[{n:'Handstand hold',s:'5×20s'},{n:'L-sit hold',s:'5×15s'}]},{label:'Volume',exs:[{n:'Dips',s:'3×10'},{n:'Pull-ups',s:'3×max'}]}]}
]},
{id:'p_endu',name:'Endurance Base',cat:'endurance',level:'Advanced',desc:'Longer aerobic work, a tempo day, high-rep strength and an easy recovery session every week.',days:[
 {name:'Long Run',type:'cardio',sections:[{label:'Run',exs:[{n:'Easy run',s:'45–60 min'}]}]},
 {name:'Tempo',type:'cardio',sections:[{label:'Warm-up',exs:[{n:'Easy run',s:'10 min'}]},{label:'Work',exs:[{n:'Tempo run',s:'3×8 min'}]}]},
 {name:'Strength Endurance',type:'full',sections:[{label:'Circuit',exs:[{n:'Goblet squat',s:'3×20'},{n:'Push-ups',s:'3×20'},{n:'Kettlebell swing',s:'3×25'},{n:'Walking lunge',s:'3×20/leg'},{n:'Plank',s:'3×60s'}]}]},
 {name:'Recovery',type:'mobility',sections:[{label:'Easy',exs:[{n:'Easy bike',s:'30 min'},{n:'Hamstring stretch',s:'2×45s/side'},{n:'Hip flexor stretch',s:'2×45s/side'}]}]}
]}
];

/* Exercise library */
const EX_LIB=[
{name:"Bench press",muscle:"Chest",equip:"Barbell",instr:["Lie flat, grip the bar slightly wider than shoulders.","Lower the bar to mid-chest with control.","Press up until your arms are straight."],tip:"Keep shoulder blades pinched and feet planted."},
{name:"Chest press",muscle:"Chest",equip:"Machine",instr:["Sit with the handles level with your mid-chest.","Press forward until your arms are nearly straight.","Return slowly to a stretch."],tip:"Keep your shoulder blades against the pad."},
{name:"Incline press",muscle:"Chest",equip:"Barbell",instr:["Set the bench to 30–45 degrees.","Lower the bar to your upper chest.","Press up and slightly back over your face."],tip:"A higher incline shifts work toward the shoulders."},
{name:"DB chest press",muscle:"Chest",equip:"Dumbbell",instr:["Hold a dumbbell in each hand at chest level.","Press both up until they nearly touch.","Lower with control into a deep stretch."],tip:"Dumbbells allow a greater range of motion than a barbell."},
{name:"Pec deck",muscle:"Chest",equip:"Machine",instr:["Sit with your back flat and forearms on the pads.","Squeeze the pads together in front of you.","Return slowly to a stretch."],tip:"Keep your elbows at chest height throughout."},
{name:"Cable crossover",muscle:"Chest",equip:"Cable",instr:["Set pulleys high and grab both handles.","Bring your hands together in front of your chest.","Control the return to a stretch."],tip:"Lean slightly forward and lead with your elbows."},
{name:"Push-ups",muscle:"Chest",equip:"Bodyweight",instr:["Hands under shoulders, body in a straight line.","Lower until your chest nearly touches the floor.","Press back up."],tip:"Keep your core tight to stop your hips sagging."},
{name:"T-bar row",muscle:"Back",equip:"Barbell",instr:["Straddle the bar and hinge at the hips.","Pull the handle to your stomach.","Lower under control."],tip:"Keep your back flat, never rounded."},
{name:"Lat pulldown",muscle:"Back",equip:"Cable",instr:["Grip the bar wider than your shoulders.","Pull it down to your upper chest.","Control it back up to a full stretch."],tip:"Drive your elbows down and back; avoid leaning too far."},
{name:"Bent-over row",muscle:"Back",equip:"Barbell",instr:["Hinge forward with a flat back.","Pull the bar to your lower ribs.","Lower slowly."],tip:"Brace your core and keep the bar close to your body."},
{name:"DB row",muscle:"Back",equip:"Dumbbell",instr:["Place one hand and knee on a bench.","Pull the dumbbell to your hip.","Lower to a full stretch."],tip:"Avoid twisting your torso to lift the weight."},
{name:"Cable pullover",muscle:"Back",equip:"Cable",instr:["Face a high pulley with arms extended.","Pull the bar down to your thighs with straight arms.","Return slowly overhead."],tip:"Feel the stretch in your lats at the top."},
{name:"Low row",muscle:"Back",equip:"Cable",instr:["Sit tall and grab the handle.","Pull to your stomach, squeezing your back.","Extend your arms forward under control."],tip:"Keep your chest up and shoulders down."},
{name:"Pull-ups",muscle:"Back",equip:"Bodyweight",instr:["Hang from the bar, hands shoulder-width or wider.","Pull until your chin clears the bar.","Lower fully."],tip:"Use a band or assisted machine if needed."},
{name:"Deadlift",muscle:"Back",equip:"Barbell",instr:["Stand with the bar over mid-foot, hands just outside your legs.","Brace, keep your back flat and push the floor away to stand up.","Lower the bar by hinging at the hips, keeping it close."],tip:"Keep the bar touching your legs the whole way."},
{name:"Inverted row",muscle:"Back",equip:"Bodyweight",instr:["Hang under a bar set at waist height, body straight.","Pull your chest to the bar.","Lower with control."],tip:"Bend your knees to make it easier."},
{name:"Shoulder press",muscle:"Shoulders",equip:"Barbell",instr:["Press the bar or dumbbells from shoulder height.","Push overhead until your arms are straight.","Lower back to your shoulders."],tip:"Don't arch your lower back excessively."},
{name:"Lateral raises",muscle:"Shoulders",equip:"Dumbbell",instr:["Hold dumbbells at your sides.","Raise them out to shoulder height.","Lower slowly."],tip:"Lead with your elbows and keep a slight bend."},
{name:"Front raises",muscle:"Shoulders",equip:"Dumbbell",instr:["Hold dumbbells in front of your thighs.","Raise to shoulder height.","Lower with control."],tip:"Avoid swinging; keep the motion strict."},
{name:"Reverse pec deck",muscle:"Shoulders",equip:"Machine",instr:["Sit facing the pad and grab the handles.","Pull your arms back and out, squeezing rear delts.","Return slowly."],tip:"Keep a soft bend in your elbows."},
{name:"Face pull",muscle:"Shoulders",equip:"Cable",instr:["Set a rope at face height.","Pull toward your face with elbows high.","Return under control."],tip:"Excellent for posture and shoulder health."},
{name:"Upright row",muscle:"Shoulders",equip:"Barbell",instr:["Hold the bar with a narrow grip.","Pull up to chest height, elbows leading.","Lower slowly."],tip:"Stop if you feel any shoulder pinching."},
{name:"Band pull-apart",muscle:"Shoulders",equip:"Band",instr:["Hold a band in front of you at shoulder height.","Pull it apart until it touches your chest.","Return slowly."],tip:"Keep your shoulders down, away from your ears."},
{name:"Pike push-up",muscle:"Shoulders",equip:"Bodyweight",instr:["Start in a push-up with hips raised into an inverted V.","Bend your elbows to lower your head toward the floor.","Press back up."],tip:"Elevate your feet to make it harder."},
{name:"Handstand hold",muscle:"Shoulders",equip:"Bodyweight",instr:["Kick up against a wall with hands shoulder-width apart.","Push the floor away and keep your body straight.","Hold, then come down with control."],tip:"Start with your chest facing the wall if kicking up is hard."},
{name:"Bicep curl",muscle:"Biceps",equip:"Barbell",instr:["Hold the bar at your thighs.","Curl up to your chest.","Lower fully."],tip:"Keep your elbows pinned to your sides."},
{name:"DB curl",muscle:"Biceps",equip:"Dumbbell",instr:["Hold dumbbells at your sides.","Curl up, rotating palms upward.","Lower slowly."],tip:"Avoid swinging your torso."},
{name:"Hammer curl",muscle:"Biceps",equip:"Dumbbell",instr:["Hold dumbbells with palms facing in.","Curl up keeping the neutral grip.","Lower with control."],tip:"Targets the brachialis and forearms."},
{name:"Spider curl",muscle:"Biceps",equip:"Dumbbell",instr:["Lie chest-down on an incline bench.","Curl the weight up with arms hanging straight.","Lower slowly."],tip:"Removes momentum for a strict contraction."},
{name:"Triceps pushdown",muscle:"Triceps",equip:"Cable",instr:["Grip the bar or rope at a high pulley.","Push down until your arms are straight.","Return to 90 degrees."],tip:"Keep your elbows tucked at your sides."},
{name:"French press",muscle:"Triceps",equip:"Barbell",instr:["Hold the bar overhead or lying down.","Lower behind your head by bending the elbows.","Extend back up."],tip:"Keep elbows pointing forward, not flaring out."},
{name:"Overhead extension",muscle:"Triceps",equip:"Dumbbell",instr:["Hold a dumbbell overhead with both hands.","Lower it behind your head.","Extend back up."],tip:"Keep your upper arms still."},
{name:"Close-grip bench",muscle:"Triceps",equip:"Barbell",instr:["Grip the bar shoulder-width or narrower.","Lower to your lower chest, elbows tucked.","Press up."],tip:"Emphasizes triceps over chest."},
{name:"Dips",muscle:"Triceps",equip:"Bodyweight",instr:["Support yourself on parallel bars with straight arms.","Lower until your shoulders are just below your elbows.","Press back up."],tip:"Lean forward for more chest, stay upright for more triceps."},
{name:"Squat",muscle:"Legs",equip:"Barbell",instr:["Bar on upper back, feet shoulder-width.","Sit down and back until thighs are parallel.","Drive up through your heels."],tip:"Keep your chest up and knees tracking over your toes."},
{name:"Hack squat",muscle:"Legs",equip:"Machine",instr:["Shoulders under the pads, feet on the platform.","Lower until your thighs are parallel.","Press back up."],tip:"Foot placement shifts emphasis; higher equals more glutes."},
{name:"Leg press",muscle:"Legs",equip:"Machine",instr:["Feet on the platform shoulder-width.","Lower until your knees reach about 90 degrees.","Press back without locking out hard."],tip:"Don't let your lower back round off the pad."},
{name:"Leg extension",muscle:"Legs",equip:"Machine",instr:["Sit with your shins behind the pad.","Extend your legs straight.","Lower slowly."],tip:"Squeeze your quads hard at the top."},
{name:"Leg curl",muscle:"Legs",equip:"Machine",instr:["Pad rests on your lower calves.","Curl your heels toward your glutes.","Lower under control."],tip:"Avoid jerking the weight."},
{name:"Stiff-leg deadlift",muscle:"Legs",equip:"Barbell",instr:["Hold the bar with a slight knee bend.","Hinge at the hips, lowering the bar down your legs.","Stand up by squeezing your glutes."],tip:"Keep the bar close and back flat; feel the hamstring stretch."},
{name:"Abduction machine",muscle:"Legs",equip:"Machine",instr:["Sit with the pads on the outside of your thighs.","Push your legs outward.","Return slowly."],tip:"Lean forward slightly to target the glutes more."},
{name:"Calf raises",muscle:"Legs",equip:"Machine",instr:["Balls of your feet on the platform.","Rise onto your toes as high as possible.","Lower into a deep stretch."],tip:"Pause at the top and bottom for a full range."},
{name:"Goblet squat",muscle:"Legs",equip:"Dumbbell",instr:["Hold a dumbbell vertically at your chest.","Sit down between your knees, chest tall.","Drive up through your whole foot."],tip:"Elbows inside your knees at the bottom helps you stay upright."},
{name:"Hip thrust",muscle:"Legs",equip:"Barbell",instr:["Upper back on a bench, bar across your hips.","Drive your hips up until your body is straight from shoulders to knees.","Lower with control."],tip:"Tuck your chin and squeeze your glutes at the top."},
{name:"Walking lunge",muscle:"Legs",equip:"Dumbbell",instr:["Step forward and lower until both knees are near 90 degrees.","Push through the front heel to bring the back leg through.","Alternate legs as you walk."],tip:"Keep your torso upright and your steps long enough."},
{name:"Box jump",muscle:"Legs",equip:"Box",instr:["Stand a short step from a sturdy box.","Swing your arms and jump, landing softly with bent knees.","Stand up fully, then step down."],tip:"Step down rather than jumping down to protect your joints."},
{name:"Pistol squat",muscle:"Legs",equip:"Bodyweight",instr:["Stand on one leg with the other leg out in front.","Lower as far as you can control on one leg.","Drive back up."],tip:"Hold onto a post or squat to a box while you build up."},
{name:"Plank",muscle:"Core",equip:"Bodyweight",instr:["Forearms and toes on the floor.","Keep your body in a straight line.","Hold and breathe steadily."],tip:"Squeeze glutes and brace your core; don't let hips sag."},
{name:"Cable crunches",muscle:"Core",equip:"Cable",instr:["Kneel facing a high pulley, rope by your head.","Crunch down by contracting your abs.","Return slowly."],tip:"Round your spine; move with your abs, not your arms."},
{name:"Stir the pot",muscle:"Core",equip:"Bodyweight",instr:["Forearms on a stability ball in a plank.","Make small circles with your arms.","Keep your body rigid."],tip:"An advanced anti-rotation core exercise."},
{name:"Dead bug",muscle:"Core",equip:"Bodyweight",instr:["Lie on your back, arms up, knees bent at 90 degrees.","Lower the opposite arm and leg toward the floor.","Return and switch sides."],tip:"Keep your lower back pressed into the floor."},
{name:"Bird dog",muscle:"Core",equip:"Bodyweight",instr:["Start on hands and knees.","Reach one arm forward and the opposite leg back.","Pause, return, and switch sides."],tip:"Keep your hips level, as if balancing a cup on your back."},
{name:"Side plank",muscle:"Core",equip:"Bodyweight",instr:["Lie on your side with your elbow under your shoulder.","Lift your hips so your body forms a straight line.","Hold, then switch sides."],tip:"Stack your feet, or stagger them for balance."},
{name:"Ab wheel rollout",muscle:"Core",equip:"Ab wheel",instr:["Kneel holding the wheel under your shoulders.","Roll forward slowly as far as you can control.","Pull back using your abs."],tip:"Stop before your lower back starts to sag."},
{name:"Pallof press",muscle:"Core",equip:"Cable",instr:["Stand side-on to a cable set at chest height.","Press the handle straight out in front of you.","Resist the twist, then bring it back."],tip:"Stand tall with your hips square to the front."},
{name:"Hanging leg raise",muscle:"Core",equip:"Bodyweight",instr:["Hang from a bar with straight arms.","Raise your legs by curling your pelvis up.","Lower slowly without swinging."],tip:"Bend your knees to make it easier."},
{name:"L-sit hold",muscle:"Core",equip:"Bodyweight",instr:["Support yourself on parallettes, dip bars or the floor.","Lift your legs straight out in front.","Hold with your shoulders pushed down."],tip:"Tuck your knees to build up to straight legs."},
{name:"Wrist curl",muscle:"Forearms",equip:"Dumbbell",instr:["Forearms on your thighs, palms up, holding weight.","Curl the weight up using only your wrists.","Lower slowly."],tip:"Flip your palms down to train the other side."},
{name:"Farmer walk",muscle:"Forearms",equip:"Dumbbell",instr:["Hold heavy dumbbells at your sides.","Walk with an upright posture.","Keep your core braced."],tip:"Grip, traps and core all get worked."},
{name:"Kettlebell swing",muscle:"Full body",equip:"Kettlebell",instr:["Hike the kettlebell back between your legs.","Snap your hips forward to swing it to chest height.","Let it fall back and hinge into the next rep."],tip:"It's a hip hinge, not a squat or a front raise."},
{name:"Med ball slam",muscle:"Full body",equip:"Medicine ball",instr:["Raise the ball overhead, reaching tall.","Slam it into the floor in front of you.","Pick it up and repeat."],tip:"Use your whole body and exhale on each slam."},
{name:"Burpee",muscle:"Full body",equip:"Bodyweight",instr:["Squat down and place your hands on the floor.","Jump your feet back to a plank, then back in.","Jump up with your arms overhead."],tip:"Keep a steady pace you can hold for every rep."},
{name:"Cardio",muscle:"Cardio",equip:"Any",instr:["Choose a machine or activity you enjoy.","Maintain a steady, conversational pace.","Aim for 30–60 minutes."],tip:"Low-intensity cardio aids recovery between sessions."},
{name:"Rowing machine",muscle:"Cardio",equip:"Machine",instr:["Push with your legs first, then lean back slightly.","Pull the handle to your lower ribs.","Return arms, then body, then legs."],tip:"Most of the power comes from your legs."},
{name:"Incline walk",muscle:"Cardio",equip:"Treadmill",instr:["Set an incline you can walk on without holding the rails.","Walk at a brisk, steady pace.","Keep your breathing controlled enough to talk."],tip:"Increase the incline before the speed as you get fitter."},
{name:"Bike intervals",muscle:"Cardio",equip:"Bike",instr:["Warm up with easy pedalling.","Pedal hard for the work interval.","Recover with easy pedalling, then repeat."],tip:"Hard but controlled; keep your form for every interval."},
{name:"Easy bike",muscle:"Cardio",equip:"Bike",instr:["Set a light resistance.","Pedal at a relaxed, conversational pace.","Keep a steady cadence throughout."],tip:"This is recovery; finish feeling better than you started."},
{name:"Jump rope",muscle:"Cardio",equip:"Jump rope",instr:["Hold the handles at hip height.","Turn the rope with your wrists and hop lightly.","Land on the balls of your feet."],tip:"Small hops; most of the motion is in the wrists."},
{name:"Easy run",muscle:"Cardio",equip:"None",instr:["Start slowly for the first few minutes.","Hold a relaxed pace where you can speak in full sentences.","Finish with a few minutes of walking."],tip:"Most endurance gains come from easy running."},
{name:"Tempo run",muscle:"Cardio",equip:"None",instr:["Warm up with easy running.","Run each interval at a comfortably hard pace.","Jog easily between intervals."],tip:"You should manage a few words, not full sentences."},
{name:"Cat-cow",muscle:"Mobility",equip:"Bodyweight",instr:["Start on hands and knees.","Round your back up, tucking your chin.","Drop your belly and lift your chest."],tip:"Move slowly with your breath."},
{name:"World's greatest stretch",muscle:"Mobility",equip:"Bodyweight",instr:["Step into a deep lunge, hands on the floor.","Drop your inside elbow toward your front foot.","Rotate and reach that arm to the ceiling."],tip:"Keep the back knee straight to stretch the hip."},
{name:"Hip flexor stretch",muscle:"Mobility",equip:"Bodyweight",instr:["Kneel on one knee with the other foot in front.","Tuck your pelvis and shift your hips forward.","Hold and breathe, then switch sides."],tip:"Squeeze the glute of the back leg to feel it more."},
{name:"Child's pose",muscle:"Mobility",equip:"Bodyweight",instr:["Kneel and sit back toward your heels.","Reach your arms forward along the floor.","Breathe slowly into your back."],tip:"Widen your knees if your hips feel tight."},
{name:"Thoracic rotation",muscle:"Mobility",equip:"Bodyweight",instr:["Lie on your side, knees bent, arms together in front.","Open the top arm across to the other side.","Follow your hand with your eyes, then return."],tip:"Keep your knees together so the movement comes from your upper back."},
{name:"Hamstring stretch",muscle:"Mobility",equip:"Bodyweight",instr:["Put one heel on a low step with the leg straight.","Hinge forward from the hips with a flat back.","Hold, then switch sides."],tip:"Reach your chest forward rather than rounding down."},
{name:"Deep squat hold",muscle:"Mobility",equip:"Bodyweight",instr:["Lower into your deepest comfortable squat.","Keep your heels down and chest up.","Hold and breathe."],tip:"Hold onto something sturdy if you need balance."},
{name:"Pigeon stretch",muscle:"Mobility",equip:"Bodyweight",instr:["Bring one shin forward across your body on the floor.","Extend the other leg straight back.","Lower your chest toward the floor and hold."],tip:"Put a cushion under your hip if it doesn't reach the floor."}
];

const TYPES=['push','pull','legs','upper','lower','full','cardio','mobility','core','rest'];
const TYPECOL={push:"#5A7FB0",pull:"#4F9070",legs:"#B5904E",upper:"#7E6BB8",lower:"#A86E8C",full:"#B9694A",cardio:"#C05A6C",mobility:"#4B9895",core:"#8E8A4C",rest:"#7A808C"};
const CATS=['strength','hypertrophy','functional','cardio','mobility','core','calisthenics','endurance'];
const CAT={strength:'Strength',hypertrophy:'Hypertrophy',functional:'Functional',cardio:'Cardio',mobility:'Mobility',core:'Core',calisthenics:'Calisthenics',endurance:'Endurance',yours:'Your plans'};
const LEVELS=['Beginner','Intermediate','Advanced'];
