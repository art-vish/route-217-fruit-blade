import assert from 'node:assert/strict'
import {PerspectiveCamera} from 'three'
import {Motor,runSpeed,walkSpeed} from './motor.js'
import {point,heading,shoulder} from './course.js'

assert.equal(runSpeed,5.64*1.20)
assert.equal(walkSpeed,2.88)
const settings={fov:74,follow:true}
const player=new Motor({wallX:()=>-2.6},new PerspectiveCamera(),{step(){}},settings)
const move={x:0,y:1,focus:false,run:true,crouch:false}
for(let i=0;i<81000;i++){
 const last=player.ground.clone()
 player.update(.01,move,1,i*.01)
 assert.ok(player.ground.distanceTo(last)<.069)
 assert.ok(Math.abs(player.yaw-heading(player.s))<.00001)
 assert.ok(player.u>=-2.03&&player.u<=2.016+shoulder(player.s))
}
assert.ok(player.distance>5300)
for(let i=0;i<35;i++)player.update(.01,{...move,y:-1,run:false},0,810+i*.01)
const furthest=player.distance
for(let i=0;i<180;i++)player.update(.01,{...move,y:-1,run:false},0,810+i*.01)
assert.ok(player.s<furthest&&player.distance===furthest)
for(const fov of [50,74,105]){
 settings.fov=fov
 player.pose(813,0,false)
 assert.equal(player.view.fov,fov)
}
for(let s of [0,24,72,144,248,960,4800,9600,98765]){
 assert.ok(point(s-.001).distanceTo(point(s+.001))<.00201)
}
console.log('Movement, bends, distance, FOV and centre line verified over '+Math.floor(furthest)+' m.')
