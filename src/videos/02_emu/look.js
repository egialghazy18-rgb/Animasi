import {SH} from './shots';
export const TOD=SH.map((s)=>[s.t0,s.tod==='sunset'?'golden':'day']);
export const INTERIOR={shots:[],centre:[0,0],pool:[0,0,0],lamp:[0,2.3,0],lampPt:[0,2.25,0],cool:[0,2.2,0],warm:[0,2.7,0]};
export const MOOD=()=>0;
