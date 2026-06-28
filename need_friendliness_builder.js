/********************************** 
 * Need_Friendliness_Builder *
 **********************************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2024.2.4.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'need_friendliness_builder';  // from the Builder filename that created this script
let expInfo = {
    'participant': '001',
    'session': '001',
    'age': '',
    'gender': ['男', '女'],
};

// Start code blocks for 'Before Experiment'
var need_rank_order, need_rank_warning, need_rank_labels, need_rank_key_to_letter, need_rank_display;
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color('white'),
  units: 'norm',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(instructionRoutineBegin());
flowScheduler.add(instructionRoutineEachFrame());
flowScheduler.add(instructionRoutineEnd());
const need_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(need_loopLoopBegin(need_loopLoopScheduler));
flowScheduler.add(need_loopLoopScheduler);
flowScheduler.add(need_loopLoopEnd);


flowScheduler.add(need_rankingRoutineBegin());
flowScheduler.add(need_rankingRoutineEachFrame());
flowScheduler.add(need_rankingRoutineEnd());
const group_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(group_loopLoopBegin(group_loopLoopScheduler));
flowScheduler.add(group_loopLoopScheduler);
flowScheduler.add(group_loopLoopEnd);















flowScheduler.add(attention_checkRoutineBegin());
flowScheduler.add(attention_checkRoutineEachFrame());
flowScheduler.add(attention_checkRoutineEnd());
flowScheduler.add(debriefRoutineBegin());
flowScheduler.add(debriefRoutineEachFrame());
flowScheduler.add(debriefRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'need_conditions.xlsx', 'path': 'need_conditions.xlsx'},
    {'name': 'group_conditions.xlsx', 'path': 'group_conditions.xlsx'},
    {'name': 'scenario_friendly.xlsx', 'path': 'scenario_friendly.xlsx'},
    {'name': 'scenario_explicit.xlsx', 'path': 'scenario_explicit.xlsx'},
    {'name': 'scenario_implicit.xlsx', 'path': 'scenario_implicit.xlsx'},
    {'name': 'scenario_feeling_conditions.xlsx', 'path': 'scenario_feeling_conditions.xlsx'},
    {'name': 'state_selfesteem_conditions.xlsx', 'path': 'state_selfesteem_conditions.xlsx'},
    {'name': 'negative_affect_conditions.xlsx', 'path': 'negative_affect_conditions.xlsx'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.WARNING);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2024.2.4';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var instructionClock;
var instruction_text;
var key_resp;
var need_ratingClock;
var need_question;
var need_prompt;
var need_resp;
var need_rankingClock;
var need_rank_text;
var rank_key_resp;
var scenario_introClock;
var scenario_intro_text;
var scenario_intro_key;
var scenario_readClock;
var scenario_title;
var scenario_text;
var scenario_prompt;
var scenario_key_resp;
var scenario_feeling_itemClock;
var sf_question;
var sf_prompt;
var sf_resp;
var state_selfesteem_itemClock;
var se_question;
var se_prompt;
var se_resp;
var negative_affect_itemClock;
var na_question;
var na_prompt;
var na_resp;
var manipulation_checkClock;
var mc_text;
var mc_resp;
var attention_checkClock;
var attn_text;
var attn_resp;
var debriefClock;
var debrief_text;
var mouse_end;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "instruction"
  instructionClock = new util.Clock();
  instruction_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'instruction_text',
    text: '欢迎参加本实验。\n\n本实验包括需求认同度评分、需求排序、情境阅读和问卷。\n请按页面提示认真作答。\n\n所有评分均使用鼠标点击作答，不需要键盘数字键。\n按空格开始实验。',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.05], draggable: false, height: 0.085,  wrapWidth: 1.45, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: 0.0 
  });
  
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "need_rating"
  need_ratingClock = new util.Clock();
  need_question = new visual.TextStim({
    win: psychoJS.window,
    name: 'need_question',
    text: '',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.1,  wrapWidth: 1.55, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: 0.0 
  });
  
  need_prompt = new visual.TextStim({
    win: psychoJS.window,
    name: 'need_prompt',
    text: '请根据你当前阶段（近一个月）的真实感受，评价你对以下说法的认同程度。\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n1=完全不同意       2=不太同意            3=一般               4=比较同意             5=完全同意\n\n请用鼠标点击 1、2、3、4、5 作答。',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.1], draggable: false, height: 0.05,  wrapWidth: 1.75, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: -1.0 
  });
  
  need_resp = new visual.Slider({
    win: psychoJS.window, name: 'need_resp',
    startValue: undefined,
    size: [1.35, 0.14], pos: [0, (- 0.2)], ori: 0, units: psychoJS.window.units,
    labels: ["1", "2", "3", "4", "5"], fontSize: 0.045, ticks: [],
    granularity: 1, style: ["RADIO"],
    color: new util.Color('black'), markerColor: new util.Color('black'), lineColor: new util.Color('black'), 
    opacity: 1, fontFamily: 'Microsoft YaHei', bold: true, italic: false, depth: -2, 
    flip: false,
  });
  
  // Initialize components for Routine "need_ranking"
  need_rankingClock = new util.Clock();
  need_rank_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'need_rank_text',
    text: '',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.02], draggable: false, height: 0.07,  wrapWidth: 1.75, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: -1.0 
  });
  
  rank_key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "scenario_intro"
  scenario_introClock = new util.Clock();
  scenario_intro_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'scenario_intro_text',
    text: '在接下来的环节中，你将阅读几个日常生活场景。请你尽可能将自己\n代入其中，像亲身经历一样去感受。\n\n同时，请你在阅读过程中留心自己情绪和感受的细微变化——例如，\n你可能会感到轻松、平静、不适、被忽视或者其他任何情绪。不需要\n刻意分析或评判，只需保持对内在状态的觉察即可。\n\n每个场景阅读完毕后，请按空格键继续。所有场景阅读完成后，我们\n会请你回答一些关于当下感受的问题。\n\n准备好了请按空格键开始。',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.02], draggable: false, height: 0.07,  wrapWidth: 1.62, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: 0.0 
  });
  
  scenario_intro_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "scenario_read"
  scenario_readClock = new util.Clock();
  scenario_title = new visual.TextStim({
    win: psychoJS.window,
    name: 'scenario_title',
    text: '',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.62], draggable: false, height: 0.06,  wrapWidth: 1.5, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: 0.0 
  });
  
  scenario_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'scenario_text',
    text: '',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.12], draggable: false, height: 0.07,  wrapWidth: 1.45, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: -1.0 
  });
  
  scenario_prompt = new visual.TextStim({
    win: psychoJS.window,
    name: 'scenario_prompt',
    text: '请认真阅读以上情境，并尽可能想象自己正处在该情境中。\n阅读完成后按空格键继续。',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, (- 0.72)], draggable: false, height: 0.045,  wrapWidth: 1.45, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: -2.0 
  });
  
  scenario_key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "scenario_feeling_item"
  scenario_feeling_itemClock = new util.Clock();
  sf_question = new visual.TextStim({
    win: psychoJS.window,
    name: 'sf_question',
    text: '',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.1,  wrapWidth: 1.55, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: 0.0 
  });
  
  sf_prompt = new visual.TextStim({
    win: psychoJS.window,
    name: 'sf_prompt',
    text: '请根据你在刚才几个情境中的整体感受，评价以下描述在多大程度上符合你的情况（1=完全不符合，5=完全符合）。\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n1 = 完全不符合       2 = 比较不符合          3 = 一般               4 = 比较符合             5 = 完全符合\n\n请用鼠标点击 1、2、3、4、5 作答。',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.1], draggable: false, height: 0.05,  wrapWidth: 1.75, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: -1.0 
  });
  
  sf_resp = new visual.Slider({
    win: psychoJS.window, name: 'sf_resp',
    startValue: undefined,
    size: [1.35, 0.14], pos: [0, (- 0.2)], ori: 0, units: psychoJS.window.units,
    labels: ["1", "2", "3", "4", "5"], fontSize: 0.045, ticks: [],
    granularity: 1, style: ["RADIO"],
    color: new util.Color('black'), markerColor: new util.Color('black'), lineColor: new util.Color('black'), 
    opacity: 1, fontFamily: 'Microsoft YaHei', bold: true, italic: false, depth: -2, 
    flip: false,
  });
  
  // Initialize components for Routine "state_selfesteem_item"
  state_selfesteem_itemClock = new util.Clock();
  se_question = new visual.TextStim({
    win: psychoJS.window,
    name: 'se_question',
    text: '',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.1,  wrapWidth: 1.55, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: 0.0 
  });
  
  se_prompt = new visual.TextStim({
    win: psychoJS.window,
    name: 'se_prompt',
    text: '请根据刚才三个情境带给你的此刻真实感受评价。\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n1 = 完全不符合       2 = 比较不符合          3 = 一般               4 = 比较符合             5 = 完全符合\n\n请用鼠标点击 1、2、3、4、5 作答。',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.1], draggable: false, height: 0.05,  wrapWidth: 1.75, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: -1.0 
  });
  
  se_resp = new visual.Slider({
    win: psychoJS.window, name: 'se_resp',
    startValue: undefined,
    size: [1.35, 0.14], pos: [0, (- 0.2)], ori: 0, units: psychoJS.window.units,
    labels: ["1", "2", "3", "4", "5"], fontSize: 0.045, ticks: [],
    granularity: 1, style: ["RADIO"],
    color: new util.Color('black'), markerColor: new util.Color('black'), lineColor: new util.Color('black'), 
    opacity: 1, fontFamily: 'Microsoft YaHei', bold: true, italic: false, depth: -2, 
    flip: false,
  });
  
  // Initialize components for Routine "negative_affect_item"
  negative_affect_itemClock = new util.Clock();
  na_question = new visual.TextStim({
    win: psychoJS.window,
    name: 'na_question',
    text: '',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.15], draggable: false, height: 0.1,  wrapWidth: 1.5, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: 0.0 
  });
  
  na_prompt = new visual.TextStim({
    win: psychoJS.window,
    name: 'na_prompt',
    text: '请根据刚才三个情境带给你的此刻焦虑/消极情绪感受评价。\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n1 = 完全没有         2 = 比较少            3 = 中等                 4 = 比较多               5 = 非常多\n\n请用鼠标点击 1、2、3、4、5 作答。',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.1], draggable: false, height: 0.05,  wrapWidth: 1.75, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: -1.0 
  });
  
  na_resp = new visual.Slider({
    win: psychoJS.window, name: 'na_resp',
    startValue: undefined,
    size: [1.35, 0.14], pos: [0, (- 0.2)], ori: 0, units: psychoJS.window.units,
    labels: ["1", "2", "3", "4", "5"], fontSize: 0.045, ticks: [],
    granularity: 1, style: ["RADIO"],
    color: new util.Color('black'), markerColor: new util.Color('black'), lineColor: new util.Color('black'), 
    opacity: 1, fontFamily: 'Microsoft YaHei', bold: true, italic: false, depth: -2, 
    flip: false,
  });
  
  // Initialize components for Routine "manipulation_check"
  manipulation_checkClock = new util.Clock();
  mc_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'mc_text',
    text: '综合刚才三个情境，你感受到的整体氛围是？\n\n1（非常不友善）—— 2 —— 3 —— 4（中立）—— 5 —— 6 —— 7（非常友善）\n\n请用鼠标点击 1、2、3、4、5、6、7 作答。',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.05], draggable: false, height: 0.055,  wrapWidth: 1.5, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: 0.0 
  });
  
  mc_resp = new visual.Slider({
    win: psychoJS.window, name: 'mc_resp',
    startValue: undefined,
    size: [1.55, 0.14], pos: [0, (- 0.35)], ori: 0, units: psychoJS.window.units,
    labels: ["1", "2", "3", "4", "5", "6", "7"], fontSize: 0.045, ticks: [],
    granularity: 1, style: ["RADIO"],
    color: new util.Color('black'), markerColor: new util.Color('black'), lineColor: new util.Color('black'), 
    opacity: 1, fontFamily: 'Microsoft YaHei', bold: true, italic: false, depth: -1, 
    flip: false,
  });
  
  // Initialize components for Routine "attention_check"
  attention_checkClock = new util.Clock();
  attn_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'attn_text',
    text: '请选择“非常不同意”。\n\n1. 非常不同意\u30002. 不同意\u30003. 一般\u30004. 同意\u30005. 非常同意\n\n请用鼠标点击 1、2、3、4、5 作答。',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.05], draggable: false, height: 0.06,  wrapWidth: 1.4, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: 0.0 
  });
  
  attn_resp = new visual.Slider({
    win: psychoJS.window, name: 'attn_resp',
    startValue: undefined,
    size: [1.35, 0.14], pos: [0, (- 0.35)], ori: 0, units: psychoJS.window.units,
    labels: ["1", "2", "3", "4", "5"], fontSize: 0.045, ticks: [],
    granularity: 1, style: ["RADIO"],
    color: new util.Color('black'), markerColor: new util.Color('black'), lineColor: new util.Color('black'), 
    opacity: 1, fontFamily: 'Microsoft YaHei', bold: true, italic: false, depth: -1, 
    flip: false,
  });
  
  // Initialize components for Routine "debrief"
  debriefClock = new util.Clock();
  debrief_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'debrief_text',
    text: '实验结束，感谢你的参与。\n\n本实验中的情境均为虚构材料，用于研究不同环境氛围下的即时心理感受。\n\n如果你在实验后感到不适，请及时休息，或联系学校心理咨询中心获得支持。\n\n点击退出。',
    font: 'Microsoft YaHei',
    units: undefined, 
    pos: [0, 0.05], draggable: false, height: 0.055,  wrapWidth: 1.55, ori: 0,
    languageStyle: 'LTR',
    color: new util.Color('black'),  opacity: 1,
    depth: 0.0 
  });
  
  mouse_end = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_end.mouseClock = new util.Clock();
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var instructionMaxDurationReached;
var _key_resp_allKeys;
var instructionMaxDuration;
var instructionComponents;
function instructionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instruction' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    instructionClock.reset();
    routineTimer.reset();
    instructionMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    psychoJS.experiment.addData('instruction.started', globalClock.getTime());
    instructionMaxDuration = null
    // keep track of which components have finished
    instructionComponents = [];
    instructionComponents.push(instruction_text);
    instructionComponents.push(key_resp);
    
    for (const thisComponent of instructionComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function instructionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instruction' ---
    // get current time
    t = instructionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instruction_text* updates
    if (t >= 0.0 && instruction_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instruction_text.tStart = t;  // (not accounting for frame time here)
      instruction_text.frameNStart = frameN;  // exact frame index
      
      instruction_text.setAutoDraw(true);
    }
    
    
    // *key_resp* updates
    if (t >= 0.0 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        key_resp.duration = _key_resp_allKeys[_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of instructionComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instructionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instruction' ---
    for (const thisComponent of instructionComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('instruction.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "instruction" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var need_loop;
function need_loopLoopBegin(need_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    need_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'need_conditions.xlsx',
      seed: undefined, name: 'need_loop'
    });
    psychoJS.experiment.addLoop(need_loop); // add the loop to the experiment
    currentLoop = need_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisNeed_loop of need_loop) {
      snapshot = need_loop.getSnapshot();
      need_loopLoopScheduler.add(importConditions(snapshot));
      need_loopLoopScheduler.add(need_ratingRoutineBegin(snapshot));
      need_loopLoopScheduler.add(need_ratingRoutineEachFrame());
      need_loopLoopScheduler.add(need_ratingRoutineEnd(snapshot));
      need_loopLoopScheduler.add(need_loopLoopEndIteration(need_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function need_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(need_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function need_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var group_loop;
function group_loopLoopBegin(group_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    group_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: TrialHandler.importConditions(psychoJS.serverManager, 'group_conditions.xlsx', util.randint(0, 3).toString()),
      seed: undefined, name: 'group_loop'
    });
    psychoJS.experiment.addLoop(group_loop); // add the loop to the experiment
    currentLoop = group_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisGroup_loop of group_loop) {
      snapshot = group_loop.getSnapshot();
      group_loopLoopScheduler.add(importConditions(snapshot));
      group_loopLoopScheduler.add(scenario_introRoutineBegin(snapshot));
      group_loopLoopScheduler.add(scenario_introRoutineEachFrame());
      group_loopLoopScheduler.add(scenario_introRoutineEnd(snapshot));
      const scenario_loopLoopScheduler = new Scheduler(psychoJS);
      group_loopLoopScheduler.add(scenario_loopLoopBegin(scenario_loopLoopScheduler, snapshot));
      group_loopLoopScheduler.add(scenario_loopLoopScheduler);
      group_loopLoopScheduler.add(scenario_loopLoopEnd);
      const sf_loopLoopScheduler = new Scheduler(psychoJS);
      group_loopLoopScheduler.add(sf_loopLoopBegin(sf_loopLoopScheduler, snapshot));
      group_loopLoopScheduler.add(sf_loopLoopScheduler);
      group_loopLoopScheduler.add(sf_loopLoopEnd);
      const se_loopLoopScheduler = new Scheduler(psychoJS);
      group_loopLoopScheduler.add(se_loopLoopBegin(se_loopLoopScheduler, snapshot));
      group_loopLoopScheduler.add(se_loopLoopScheduler);
      group_loopLoopScheduler.add(se_loopLoopEnd);
      const na_loopLoopScheduler = new Scheduler(psychoJS);
      group_loopLoopScheduler.add(na_loopLoopBegin(na_loopLoopScheduler, snapshot));
      group_loopLoopScheduler.add(na_loopLoopScheduler);
      group_loopLoopScheduler.add(na_loopLoopEnd);
      group_loopLoopScheduler.add(manipulation_checkRoutineBegin(snapshot));
      group_loopLoopScheduler.add(manipulation_checkRoutineEachFrame());
      group_loopLoopScheduler.add(manipulation_checkRoutineEnd(snapshot));
      group_loopLoopScheduler.add(group_loopLoopEndIteration(group_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


var scenario_loop;
function scenario_loopLoopBegin(scenario_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    scenario_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: scenario_file,
      seed: undefined, name: 'scenario_loop'
    });
    psychoJS.experiment.addLoop(scenario_loop); // add the loop to the experiment
    currentLoop = scenario_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisScenario_loop of scenario_loop) {
      snapshot = scenario_loop.getSnapshot();
      scenario_loopLoopScheduler.add(importConditions(snapshot));
      scenario_loopLoopScheduler.add(scenario_readRoutineBegin(snapshot));
      scenario_loopLoopScheduler.add(scenario_readRoutineEachFrame());
      scenario_loopLoopScheduler.add(scenario_readRoutineEnd(snapshot));
      scenario_loopLoopScheduler.add(scenario_loopLoopEndIteration(scenario_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function scenario_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(scenario_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function scenario_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var sf_loop;
function sf_loopLoopBegin(sf_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    sf_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'scenario_feeling_conditions.xlsx',
      seed: undefined, name: 'sf_loop'
    });
    psychoJS.experiment.addLoop(sf_loop); // add the loop to the experiment
    currentLoop = sf_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisSf_loop of sf_loop) {
      snapshot = sf_loop.getSnapshot();
      sf_loopLoopScheduler.add(importConditions(snapshot));
      sf_loopLoopScheduler.add(scenario_feeling_itemRoutineBegin(snapshot));
      sf_loopLoopScheduler.add(scenario_feeling_itemRoutineEachFrame());
      sf_loopLoopScheduler.add(scenario_feeling_itemRoutineEnd(snapshot));
      sf_loopLoopScheduler.add(sf_loopLoopEndIteration(sf_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function sf_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(sf_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function sf_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var se_loop;
function se_loopLoopBegin(se_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    se_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'state_selfesteem_conditions.xlsx',
      seed: undefined, name: 'se_loop'
    });
    psychoJS.experiment.addLoop(se_loop); // add the loop to the experiment
    currentLoop = se_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisSe_loop of se_loop) {
      snapshot = se_loop.getSnapshot();
      se_loopLoopScheduler.add(importConditions(snapshot));
      se_loopLoopScheduler.add(state_selfesteem_itemRoutineBegin(snapshot));
      se_loopLoopScheduler.add(state_selfesteem_itemRoutineEachFrame());
      se_loopLoopScheduler.add(state_selfesteem_itemRoutineEnd(snapshot));
      se_loopLoopScheduler.add(se_loopLoopEndIteration(se_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function se_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(se_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function se_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var na_loop;
function na_loopLoopBegin(na_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    na_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'negative_affect_conditions.xlsx',
      seed: undefined, name: 'na_loop'
    });
    psychoJS.experiment.addLoop(na_loop); // add the loop to the experiment
    currentLoop = na_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisNa_loop of na_loop) {
      snapshot = na_loop.getSnapshot();
      na_loopLoopScheduler.add(importConditions(snapshot));
      na_loopLoopScheduler.add(negative_affect_itemRoutineBegin(snapshot));
      na_loopLoopScheduler.add(negative_affect_itemRoutineEachFrame());
      na_loopLoopScheduler.add(negative_affect_itemRoutineEnd(snapshot));
      na_loopLoopScheduler.add(na_loopLoopEndIteration(na_loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function na_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(na_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function na_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


async function group_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(group_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function group_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var need_ratingMaxDurationReached;
var need_ratingMaxDuration;
var need_ratingComponents;
function need_ratingRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'need_rating' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    need_ratingClock.reset();
    routineTimer.reset();
    need_ratingMaxDurationReached = false;
    // update component parameters for each repeat
    need_question.setText(need_item);
    need_resp.reset()
    psychoJS.experiment.addData('need_rating.started', globalClock.getTime());
    need_ratingMaxDuration = null
    // keep track of which components have finished
    need_ratingComponents = [];
    need_ratingComponents.push(need_question);
    need_ratingComponents.push(need_prompt);
    need_ratingComponents.push(need_resp);
    
    for (const thisComponent of need_ratingComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function need_ratingRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'need_rating' ---
    // get current time
    t = need_ratingClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *need_question* updates
    if (t >= 0.0 && need_question.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      need_question.tStart = t;  // (not accounting for frame time here)
      need_question.frameNStart = frameN;  // exact frame index
      
      need_question.setAutoDraw(true);
    }
    
    
    // *need_prompt* updates
    if (t >= 0.0 && need_prompt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      need_prompt.tStart = t;  // (not accounting for frame time here)
      need_prompt.frameNStart = frameN;  // exact frame index
      
      need_prompt.setAutoDraw(true);
    }
    
    
    // *need_resp* updates
    if (t >= 0.0 && need_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      need_resp.tStart = t;  // (not accounting for frame time here)
      need_resp.frameNStart = frameN;  // exact frame index
      
      need_resp.setAutoDraw(true);
    }
    
    
    // Check need_resp for response to end Routine
    if (need_resp.getRating() !== undefined && need_resp.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of need_ratingComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var _need_raw_num;
var _need_reverse;
function need_ratingRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'need_rating' ---
    for (const thisComponent of need_ratingComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('need_rating.stopped', globalClock.getTime());
    psychoJS.experiment.addData('need_resp.response', need_resp.getRating());
    psychoJS.experiment.addData('need_resp.rt', need_resp.getRT());
    // Run 'End Routine' code from need_score_code
    let _need_raw = need_resp.getRating();
    let _need_raw_num = Number(_need_raw);
    if (Number.isNaN(_need_raw_num)) {
      _need_raw_num = undefined;
    }
    let _need_reverse = Number.parseInt(need_reverse);
    if (Number.isNaN(_need_reverse)) {
      _need_reverse = 0;
    }
    let _need_scored = ((_need_raw_num !== undefined) && (_need_reverse === 1)) ? (6 - _need_raw_num) : _need_raw_num;
    psychoJS.experiment.addData('need_resp.raw', _need_raw_num);
    psychoJS.experiment.addData('need_resp.scored', _need_scored);
    psychoJS.experiment.addData('need_reverse_applied', _need_reverse);
    psychoJS.experiment.addData(String(need_code) + '_raw', _need_raw_num);
    psychoJS.experiment.addData(String(need_code) + '_scored', _need_scored);
    
    // the Routine "need_rating" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var need_rankingMaxDurationReached;
var need_rank_order;
var need_rank_warning;
var need_rank_labels;
var need_rank_key_to_letter;
var need_rank_display;
var _rank_key_resp_allKeys;
var need_rankingMaxDuration;
var need_rankingComponents;
function need_rankingRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'need_ranking' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    need_rankingClock.reset();
    routineTimer.reset();
    need_rankingMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from rank_code
    need_rank_order = [];
    need_rank_warning = '';
    need_rank_labels = {
      'A': '安全需求',
      'B': '归属需求',
      'C': '尊重需求',
      'D': '自我实现需求'
    };
    need_rank_key_to_letter = {
      'a': 'A', '1': 'A',
      'b': 'B', '2': 'B',
      'c': 'C', '3': 'C',
      'd': 'D', '4': 'D'
    };
    need_rank_display = '';
    psychoJS.eventManager.clearEvents();
    
    rank_key_resp.keys = undefined;
    rank_key_resp.rt = undefined;
    _rank_key_resp_allKeys = [];
    psychoJS.experiment.addData('need_ranking.started', globalClock.getTime());
    need_rankingMaxDuration = null
    // keep track of which components have finished
    need_rankingComponents = [];
    need_rankingComponents.push(need_rank_text);
    need_rankingComponents.push(rank_key_resp);
    
    for (const thisComponent of need_rankingComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function need_rankingRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'need_ranking' ---
    // get current time
    t = need_rankingClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from rank_code
    let _rank_keys = psychoJS.eventManager.getKeys({keyList: ['a', 'b', 'c', 'd', '1', '2', '3', '4', 'backspace', 'delete', 'return', 'enter', 'space']});
    for (const _rank_key of _rank_keys) {
      if (Object.prototype.hasOwnProperty.call(need_rank_key_to_letter, _rank_key)) {
        let _letter = need_rank_key_to_letter[_rank_key];
        if (!need_rank_order.includes(_letter)) {
          need_rank_order.push(_letter);
          need_rank_warning = '';
        } else {
          need_rank_warning = '该需求已经选择过，请选择其他需求。';
        }
      } else if ((_rank_key === 'backspace') || (_rank_key === 'delete')) {
        if (need_rank_order.length > 0) {
          need_rank_order.pop();
          need_rank_warning = '';
        }
      } else if ((_rank_key === 'return') || (_rank_key === 'enter') || (_rank_key === 'space')) {
        if (need_rank_order.length === 4) {
          continueRoutine = false;
        } else {
          need_rank_warning = '请先完成4个需求的排序，再按 Enter 提交。';
        }
      }
    }
    let _selected_lines = [];
    for (let _idx = 0; _idx < need_rank_order.length; _idx++) {
      let _letter = need_rank_order[_idx];
      _selected_lines.push(`${_idx + 1}. ${_letter}. ${need_rank_labels[_letter]}`);
    }
    let _selected_text = (_selected_lines.length === 0) ? '当前排序：尚未选择' : ('当前排序：\n' + _selected_lines.join('\n'));
    let _need_rank_rest = [];
    for (const _letter of ['A', 'B', 'C', 'D']) {
      if (!need_rank_order.includes(_letter)) {
        _need_rank_rest.push(`${_letter}. ${need_rank_labels[_letter]}`);
      }
    }
    let _rest_text = '待选择：' + ((_need_rank_rest.length > 0) ? _need_rank_rest.join('  ') : '已全部选择');
    let _warning_text = need_rank_warning ? ('\n\n' + need_rank_warning) : '';
    need_rank_display = (
      '需求重要性排序\n\n' +
      '请将以下四种需求，按照对你当前阶段的重要性由高到低排序（1=最重要，4=最不重要）。\n\n' +
      '按 A/B/C/D 依次选择需求；也可以按 1/2/3/4 对应 A/B/C/D。\n' +
      'Backspace 可撤销上一步；选满4项后按 Enter 提交。\n\n' +
      'A. 安全需求    B. 归属需求    C. 尊重需求    D. 自我实现需求\n\n' +
      _selected_text + '\n\n' + _rest_text + _warning_text
    );
    
    
    if (need_rank_text.status === PsychoJS.Status.STARTED){ // only update if being drawn
      need_rank_text.setText(need_rank_display, false);
    }
    
    // *need_rank_text* updates
    if (t >= 0.0 && need_rank_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      need_rank_text.tStart = t;  // (not accounting for frame time here)
      need_rank_text.frameNStart = frameN;  // exact frame index
      
      need_rank_text.setAutoDraw(true);
    }
    
    
    // *rank_key_resp* updates
    if (t >= 0.0 && rank_key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rank_key_resp.tStart = t;  // (not accounting for frame time here)
      rank_key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { rank_key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { rank_key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { rank_key_resp.clearEvents(); });
    }
    
    if (rank_key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = rank_key_resp.getKeys({keyList: ['a', 'b', 'c', 'd', '1', '2', '3', '4', 'backspace', 'delete', 'return', 'enter', 'space'], waitRelease: false});
      _rank_key_resp_allKeys = _rank_key_resp_allKeys.concat(theseKeys);
      if (_rank_key_resp_allKeys.length > 0) {
        rank_key_resp.keys = _rank_key_resp_allKeys[_rank_key_resp_allKeys.length - 1].name;  // just the last key pressed
        rank_key_resp.rt = _rank_key_resp_allKeys[_rank_key_resp_allKeys.length - 1].rt;
        rank_key_resp.duration = _rank_key_resp_allKeys[_rank_key_resp_allKeys.length - 1].duration;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of need_rankingComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function need_rankingRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'need_ranking' ---
    for (const thisComponent of need_rankingComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('need_ranking.stopped', globalClock.getTime());
    // Run 'End Routine' code from rank_code
    let need_rank_order_letters = need_rank_order.join('>');
    let need_rank_order_labels = need_rank_order.map((_letter) => need_rank_labels[_letter]).join('>');
    psychoJS.experiment.addData('need_rank_order_letters', need_rank_order_letters);
    psychoJS.experiment.addData('need_rank_order_labels', need_rank_order_labels);
    for (let _idx = 0; _idx < need_rank_order.length; _idx++) {
      let _letter = need_rank_order[_idx];
      psychoJS.experiment.addData(`need_rank_${_idx + 1}_letter`, _letter);
      psychoJS.experiment.addData(`need_rank_${_idx + 1}_label`, need_rank_labels[_letter]);
    }
    for (const _letter of ['A', 'B', 'C', 'D']) {
      let _rank_value = need_rank_order.includes(_letter) ? (need_rank_order.indexOf(_letter) + 1) : '';
      psychoJS.experiment.addData(need_rank_labels[_letter] + '_rank', _rank_value);
    }
    psychoJS.experiment.addData('need_rank_response_mode', 'keyboard');
    psychoJS.experiment.nextEntry();
    
    rank_key_resp.stop();
    // the Routine "need_ranking" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var scenario_introMaxDurationReached;
var _scenario_intro_key_allKeys;
var scenario_introMaxDuration;
var scenario_introComponents;
function scenario_introRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'scenario_intro' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    scenario_introClock.reset();
    routineTimer.reset();
    scenario_introMaxDurationReached = false;
    // update component parameters for each repeat
    scenario_intro_key.keys = undefined;
    scenario_intro_key.rt = undefined;
    _scenario_intro_key_allKeys = [];
    psychoJS.experiment.addData('scenario_intro.started', globalClock.getTime());
    scenario_introMaxDuration = null
    // keep track of which components have finished
    scenario_introComponents = [];
    scenario_introComponents.push(scenario_intro_text);
    scenario_introComponents.push(scenario_intro_key);
    
    for (const thisComponent of scenario_introComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function scenario_introRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'scenario_intro' ---
    // get current time
    t = scenario_introClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *scenario_intro_text* updates
    if (t >= 0.0 && scenario_intro_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      scenario_intro_text.tStart = t;  // (not accounting for frame time here)
      scenario_intro_text.frameNStart = frameN;  // exact frame index
      
      scenario_intro_text.setAutoDraw(true);
    }
    
    
    // *scenario_intro_key* updates
    if (t >= 0.0 && scenario_intro_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      scenario_intro_key.tStart = t;  // (not accounting for frame time here)
      scenario_intro_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { scenario_intro_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { scenario_intro_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { scenario_intro_key.clearEvents(); });
    }
    
    if (scenario_intro_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = scenario_intro_key.getKeys({keyList: ['space'], waitRelease: false});
      _scenario_intro_key_allKeys = _scenario_intro_key_allKeys.concat(theseKeys);
      if (_scenario_intro_key_allKeys.length > 0) {
        scenario_intro_key.keys = _scenario_intro_key_allKeys[_scenario_intro_key_allKeys.length - 1].name;  // just the last key pressed
        scenario_intro_key.rt = _scenario_intro_key_allKeys[_scenario_intro_key_allKeys.length - 1].rt;
        scenario_intro_key.duration = _scenario_intro_key_allKeys[_scenario_intro_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of scenario_introComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function scenario_introRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'scenario_intro' ---
    for (const thisComponent of scenario_introComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('scenario_intro.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(scenario_intro_key.corr, level);
    }
    psychoJS.experiment.addData('scenario_intro_key.keys', scenario_intro_key.keys);
    if (typeof scenario_intro_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('scenario_intro_key.rt', scenario_intro_key.rt);
        psychoJS.experiment.addData('scenario_intro_key.duration', scenario_intro_key.duration);
        routineTimer.reset();
        }
    
    scenario_intro_key.stop();
    // the Routine "scenario_intro" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var scenario_readMaxDurationReached;
var _scenario_key_resp_allKeys;
var scenario_readMaxDuration;
var scenario_readComponents;
function scenario_readRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'scenario_read' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    scenario_readClock.reset();
    routineTimer.reset();
    scenario_readMaxDurationReached = false;
    // update component parameters for each repeat
    scenario_title.setText((("\u3010" + scenario_name) + "\u60c5\u5883\u3011"));
    scenario_text.setText(scenario_body);
    scenario_key_resp.keys = undefined;
    scenario_key_resp.rt = undefined;
    _scenario_key_resp_allKeys = [];
    psychoJS.experiment.addData('scenario_read.started', globalClock.getTime());
    scenario_readMaxDuration = null
    // keep track of which components have finished
    scenario_readComponents = [];
    scenario_readComponents.push(scenario_title);
    scenario_readComponents.push(scenario_text);
    scenario_readComponents.push(scenario_prompt);
    scenario_readComponents.push(scenario_key_resp);
    
    for (const thisComponent of scenario_readComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function scenario_readRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'scenario_read' ---
    // get current time
    t = scenario_readClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *scenario_title* updates
    if (t >= 0.0 && scenario_title.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      scenario_title.tStart = t;  // (not accounting for frame time here)
      scenario_title.frameNStart = frameN;  // exact frame index
      
      scenario_title.setAutoDraw(true);
    }
    
    
    // *scenario_text* updates
    if (t >= 0.0 && scenario_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      scenario_text.tStart = t;  // (not accounting for frame time here)
      scenario_text.frameNStart = frameN;  // exact frame index
      
      scenario_text.setAutoDraw(true);
    }
    
    
    // *scenario_prompt* updates
    if (t >= 0.0 && scenario_prompt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      scenario_prompt.tStart = t;  // (not accounting for frame time here)
      scenario_prompt.frameNStart = frameN;  // exact frame index
      
      scenario_prompt.setAutoDraw(true);
    }
    
    
    // *scenario_key_resp* updates
    if (t >= 0.0 && scenario_key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      scenario_key_resp.tStart = t;  // (not accounting for frame time here)
      scenario_key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { scenario_key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { scenario_key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { scenario_key_resp.clearEvents(); });
    }
    
    if (scenario_key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = scenario_key_resp.getKeys({keyList: ['space'], waitRelease: false});
      _scenario_key_resp_allKeys = _scenario_key_resp_allKeys.concat(theseKeys);
      if (_scenario_key_resp_allKeys.length > 0) {
        scenario_key_resp.keys = _scenario_key_resp_allKeys[_scenario_key_resp_allKeys.length - 1].name;  // just the last key pressed
        scenario_key_resp.rt = _scenario_key_resp_allKeys[_scenario_key_resp_allKeys.length - 1].rt;
        scenario_key_resp.duration = _scenario_key_resp_allKeys[_scenario_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of scenario_readComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function scenario_readRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'scenario_read' ---
    for (const thisComponent of scenario_readComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('scenario_read.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(scenario_key_resp.corr, level);
    }
    psychoJS.experiment.addData('scenario_key_resp.keys', scenario_key_resp.keys);
    if (typeof scenario_key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('scenario_key_resp.rt', scenario_key_resp.rt);
        psychoJS.experiment.addData('scenario_key_resp.duration', scenario_key_resp.duration);
        routineTimer.reset();
        }
    
    scenario_key_resp.stop();
    // the Routine "scenario_read" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var scenario_feeling_itemMaxDurationReached;
var scenario_feeling_itemMaxDuration;
var scenario_feeling_itemComponents;
function scenario_feeling_itemRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'scenario_feeling_item' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    scenario_feeling_itemClock.reset();
    routineTimer.reset();
    scenario_feeling_itemMaxDurationReached = false;
    // update component parameters for each repeat
    sf_question.setText(sf_item);
    sf_resp.reset()
    psychoJS.experiment.addData('scenario_feeling_item.started', globalClock.getTime());
    scenario_feeling_itemMaxDuration = null
    // keep track of which components have finished
    scenario_feeling_itemComponents = [];
    scenario_feeling_itemComponents.push(sf_question);
    scenario_feeling_itemComponents.push(sf_prompt);
    scenario_feeling_itemComponents.push(sf_resp);
    
    for (const thisComponent of scenario_feeling_itemComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function scenario_feeling_itemRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'scenario_feeling_item' ---
    // get current time
    t = scenario_feeling_itemClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *sf_question* updates
    if (t >= 0.0 && sf_question.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sf_question.tStart = t;  // (not accounting for frame time here)
      sf_question.frameNStart = frameN;  // exact frame index
      
      sf_question.setAutoDraw(true);
    }
    
    
    // *sf_prompt* updates
    if (t >= 0.0 && sf_prompt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sf_prompt.tStart = t;  // (not accounting for frame time here)
      sf_prompt.frameNStart = frameN;  // exact frame index
      
      sf_prompt.setAutoDraw(true);
    }
    
    
    // *sf_resp* updates
    if (t >= 0.0 && sf_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sf_resp.tStart = t;  // (not accounting for frame time here)
      sf_resp.frameNStart = frameN;  // exact frame index
      
      sf_resp.setAutoDraw(true);
    }
    
    
    // Check sf_resp for response to end Routine
    if (sf_resp.getRating() !== undefined && sf_resp.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of scenario_feeling_itemComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function scenario_feeling_itemRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'scenario_feeling_item' ---
    for (const thisComponent of scenario_feeling_itemComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('scenario_feeling_item.stopped', globalClock.getTime());
    psychoJS.experiment.addData('sf_resp.response', sf_resp.getRating());
    psychoJS.experiment.addData('sf_resp.rt', sf_resp.getRT());
    // the Routine "scenario_feeling_item" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var state_selfesteem_itemMaxDurationReached;
var state_selfesteem_itemMaxDuration;
var state_selfesteem_itemComponents;
function state_selfesteem_itemRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'state_selfesteem_item' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    state_selfesteem_itemClock.reset();
    routineTimer.reset();
    state_selfesteem_itemMaxDurationReached = false;
    // update component parameters for each repeat
    se_question.setText(se_item);
    se_resp.reset()
    psychoJS.experiment.addData('state_selfesteem_item.started', globalClock.getTime());
    state_selfesteem_itemMaxDuration = null
    // keep track of which components have finished
    state_selfesteem_itemComponents = [];
    state_selfesteem_itemComponents.push(se_question);
    state_selfesteem_itemComponents.push(se_prompt);
    state_selfesteem_itemComponents.push(se_resp);
    
    for (const thisComponent of state_selfesteem_itemComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function state_selfesteem_itemRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'state_selfesteem_item' ---
    // get current time
    t = state_selfesteem_itemClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *se_question* updates
    if (t >= 0.0 && se_question.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      se_question.tStart = t;  // (not accounting for frame time here)
      se_question.frameNStart = frameN;  // exact frame index
      
      se_question.setAutoDraw(true);
    }
    
    
    // *se_prompt* updates
    if (t >= 0.0 && se_prompt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      se_prompt.tStart = t;  // (not accounting for frame time here)
      se_prompt.frameNStart = frameN;  // exact frame index
      
      se_prompt.setAutoDraw(true);
    }
    
    
    // *se_resp* updates
    if (t >= 0.0 && se_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      se_resp.tStart = t;  // (not accounting for frame time here)
      se_resp.frameNStart = frameN;  // exact frame index
      
      se_resp.setAutoDraw(true);
    }
    
    
    // Check se_resp for response to end Routine
    if (se_resp.getRating() !== undefined && se_resp.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of state_selfesteem_itemComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function state_selfesteem_itemRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'state_selfesteem_item' ---
    for (const thisComponent of state_selfesteem_itemComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('state_selfesteem_item.stopped', globalClock.getTime());
    psychoJS.experiment.addData('se_resp.response', se_resp.getRating());
    psychoJS.experiment.addData('se_resp.rt', se_resp.getRT());
    // the Routine "state_selfesteem_item" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var negative_affect_itemMaxDurationReached;
var negative_affect_itemMaxDuration;
var negative_affect_itemComponents;
function negative_affect_itemRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'negative_affect_item' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    negative_affect_itemClock.reset();
    routineTimer.reset();
    negative_affect_itemMaxDurationReached = false;
    // update component parameters for each repeat
    na_question.setText(na_item);
    na_resp.reset()
    psychoJS.experiment.addData('negative_affect_item.started', globalClock.getTime());
    negative_affect_itemMaxDuration = null
    // keep track of which components have finished
    negative_affect_itemComponents = [];
    negative_affect_itemComponents.push(na_question);
    negative_affect_itemComponents.push(na_prompt);
    negative_affect_itemComponents.push(na_resp);
    
    for (const thisComponent of negative_affect_itemComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function negative_affect_itemRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'negative_affect_item' ---
    // get current time
    t = negative_affect_itemClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *na_question* updates
    if (t >= 0.0 && na_question.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      na_question.tStart = t;  // (not accounting for frame time here)
      na_question.frameNStart = frameN;  // exact frame index
      
      na_question.setAutoDraw(true);
    }
    
    
    // *na_prompt* updates
    if (t >= 0.0 && na_prompt.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      na_prompt.tStart = t;  // (not accounting for frame time here)
      na_prompt.frameNStart = frameN;  // exact frame index
      
      na_prompt.setAutoDraw(true);
    }
    
    
    // *na_resp* updates
    if (t >= 0.0 && na_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      na_resp.tStart = t;  // (not accounting for frame time here)
      na_resp.frameNStart = frameN;  // exact frame index
      
      na_resp.setAutoDraw(true);
    }
    
    
    // Check na_resp for response to end Routine
    if (na_resp.getRating() !== undefined && na_resp.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of negative_affect_itemComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function negative_affect_itemRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'negative_affect_item' ---
    for (const thisComponent of negative_affect_itemComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('negative_affect_item.stopped', globalClock.getTime());
    psychoJS.experiment.addData('na_resp.response', na_resp.getRating());
    psychoJS.experiment.addData('na_resp.rt', na_resp.getRT());
    // the Routine "negative_affect_item" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var manipulation_checkMaxDurationReached;
var manipulation_checkMaxDuration;
var manipulation_checkComponents;
function manipulation_checkRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'manipulation_check' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    manipulation_checkClock.reset();
    routineTimer.reset();
    manipulation_checkMaxDurationReached = false;
    // update component parameters for each repeat
    mc_resp.reset()
    psychoJS.experiment.addData('manipulation_check.started', globalClock.getTime());
    manipulation_checkMaxDuration = null
    // keep track of which components have finished
    manipulation_checkComponents = [];
    manipulation_checkComponents.push(mc_text);
    manipulation_checkComponents.push(mc_resp);
    
    for (const thisComponent of manipulation_checkComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function manipulation_checkRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'manipulation_check' ---
    // get current time
    t = manipulation_checkClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *mc_text* updates
    if (t >= 0.0 && mc_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mc_text.tStart = t;  // (not accounting for frame time here)
      mc_text.frameNStart = frameN;  // exact frame index
      
      mc_text.setAutoDraw(true);
    }
    
    
    // *mc_resp* updates
    if (t >= 0.0 && mc_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mc_resp.tStart = t;  // (not accounting for frame time here)
      mc_resp.frameNStart = frameN;  // exact frame index
      
      mc_resp.setAutoDraw(true);
    }
    
    
    // Check mc_resp for response to end Routine
    if (mc_resp.getRating() !== undefined && mc_resp.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of manipulation_checkComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function manipulation_checkRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'manipulation_check' ---
    for (const thisComponent of manipulation_checkComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('manipulation_check.stopped', globalClock.getTime());
    psychoJS.experiment.addData('mc_resp.response', mc_resp.getRating());
    psychoJS.experiment.addData('mc_resp.rt', mc_resp.getRT());
    // the Routine "manipulation_check" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var attention_checkMaxDurationReached;
var attention_checkMaxDuration;
var attention_checkComponents;
function attention_checkRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'attention_check' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    attention_checkClock.reset();
    routineTimer.reset();
    attention_checkMaxDurationReached = false;
    // update component parameters for each repeat
    attn_resp.reset()
    psychoJS.experiment.addData('attention_check.started', globalClock.getTime());
    attention_checkMaxDuration = null
    // keep track of which components have finished
    attention_checkComponents = [];
    attention_checkComponents.push(attn_text);
    attention_checkComponents.push(attn_resp);
    
    for (const thisComponent of attention_checkComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function attention_checkRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'attention_check' ---
    // get current time
    t = attention_checkClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *attn_text* updates
    if (t >= 0.0 && attn_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      attn_text.tStart = t;  // (not accounting for frame time here)
      attn_text.frameNStart = frameN;  // exact frame index
      
      attn_text.setAutoDraw(true);
    }
    
    
    // *attn_resp* updates
    if (t >= 0.0 && attn_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      attn_resp.tStart = t;  // (not accounting for frame time here)
      attn_resp.frameNStart = frameN;  // exact frame index
      
      attn_resp.setAutoDraw(true);
    }
    
    
    // Check attn_resp for response to end Routine
    if (attn_resp.getRating() !== undefined && attn_resp.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of attention_checkComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function attention_checkRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'attention_check' ---
    for (const thisComponent of attention_checkComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('attention_check.stopped', globalClock.getTime());
    psychoJS.experiment.addData('attn_resp.response', attn_resp.getRating());
    psychoJS.experiment.addData('attn_resp.rt', attn_resp.getRT());
    // the Routine "attention_check" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var debriefMaxDurationReached;
var gotValidClick;
var debriefMaxDuration;
var debriefComponents;
function debriefRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'debrief' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    debriefClock.reset();
    routineTimer.reset();
    debriefMaxDurationReached = false;
    // update component parameters for each repeat
    // setup some python lists for storing info about the mouse_end
    // current position of the mouse:
    mouse_end.x = [];
    mouse_end.y = [];
    mouse_end.leftButton = [];
    mouse_end.midButton = [];
    mouse_end.rightButton = [];
    mouse_end.time = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('debrief.started', globalClock.getTime());
    debriefMaxDuration = null
    // keep track of which components have finished
    debriefComponents = [];
    debriefComponents.push(debrief_text);
    debriefComponents.push(mouse_end);
    
    for (const thisComponent of debriefComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var prevButtonState;
var _mouseButtons;
var _mouseXYs;
function debriefRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'debrief' ---
    // get current time
    t = debriefClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *debrief_text* updates
    if (t >= 0.0 && debrief_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      debrief_text.tStart = t;  // (not accounting for frame time here)
      debrief_text.frameNStart = frameN;  // exact frame index
      
      debrief_text.setAutoDraw(true);
    }
    
    // *mouse_end* updates
    if (t >= 0.0 && mouse_end.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mouse_end.tStart = t;  // (not accounting for frame time here)
      mouse_end.frameNStart = frameN;  // exact frame index
      
      mouse_end.status = PsychoJS.Status.STARTED;
      mouse_end.mouseClock.reset();
      prevButtonState = mouse_end.getPressed();  // if button is down already this ISN'T a new click
      }
    if (mouse_end.status === PsychoJS.Status.STARTED) {  // only update if started and not finished!
      _mouseButtons = mouse_end.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          _mouseXYs = mouse_end.getPos();
          mouse_end.x.push(_mouseXYs[0]);
          mouse_end.y.push(_mouseXYs[1]);
          mouse_end.leftButton.push(_mouseButtons[0]);
          mouse_end.midButton.push(_mouseButtons[1]);
          mouse_end.rightButton.push(_mouseButtons[2]);
          mouse_end.time.push(mouse_end.mouseClock.getTime());
          // end routine on response
          continueRoutine = false;
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of debriefComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function debriefRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'debrief' ---
    for (const thisComponent of debriefComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('debrief.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('mouse_end.x', mouse_end.x);
    psychoJS.experiment.addData('mouse_end.y', mouse_end.y);
    psychoJS.experiment.addData('mouse_end.leftButton', mouse_end.leftButton);
    psychoJS.experiment.addData('mouse_end.midButton', mouse_end.midButton);
    psychoJS.experiment.addData('mouse_end.rightButton', mouse_end.rightButton);
    psychoJS.experiment.addData('mouse_end.time', mouse_end.time);
    
    // the Routine "debrief" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
