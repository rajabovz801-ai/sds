const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const {stripTypeScriptTypes}=require('node:module');
const route=fs.readFileSync(path.join(__dirname,'../app/api/challenge-mock/route.ts'),'utf8').replace(/^import .*;\s*$/gm,'');
const sandbox={process:{env:{}}};vm.createContext(sandbox);
vm.runInContext(stripTypeScriptTypes(route).replace(/export /g,'')+'\nglobalThis.test={gradeListening,answerReview};',sandbox);
const test=sandbox.test,payload={mock_day:60,answer_key:{2:['02079460385']},pair_groups:{}};
for(const answer of ['02079460385','0207 9460 385','020 7946 0385','0207-9460-385','(0207) 9460 385','0207 9460385','020 79460385']){
 const answers={2:answer};assert.equal(test.gradeListening(payload,answers).score,1);
 assert.equal(test.answerReview({listening:{payload},reading:[]},answers,{}).listening[1].status,'correct');
}
for(const answer of ['02079460386','0207946038','020794603855','0207ABC9460385','+442079460385',''])assert.equal(test.gradeListening(payload,{2:answer}).score,0);
assert.equal(test.gradeListening({...payload,mock_day:53},{2:'(0207) 9460 385'}).score,0);
assert.equal(test.gradeListening({...payload,answer_key:{1:['02079460385']}},{1:'(0207) 9460 385'}).score,0);
console.log('Day 60 phone formatting, wrong digits, review parity and isolation PASS');
