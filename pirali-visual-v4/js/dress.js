/* Additional costume layers in the existing animated character coordinate system. */
window.piraliDress=function(c,type,lean){
 const hero=type==='simona',off=type==='officer'||type==='general',green=type==='sword';
 const ink='#110f10',gold='#d5a456',edge='#ffdf87';
 const grad=(x,y,X,Y,...a)=>{let g=c.createLinearGradient(x,y,X,Y);a.forEach((s,i)=>g.addColorStop(i/(a.length-1),s));return g};
 function p(d,f,s,w=1){const a=new Path2D(d);if(f){c.fillStyle=f;c.fill(a)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(a)}}
 function oval(x,y,a,b,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()}
 c.save();c.lineJoin=c.lineCap='round';
 if(hero){
 const cloth=grad(-14,-8,10,9,'#986d42','#443a32','#19191d','#433b35','#161617');
 c.save();c.transform(1,0,lean*.036,1,0,0);
 p('M-12 -6 Q-18 2 -15 16 L-10 14 -9 17 -2 16 0 11 2 16 11 15 10 11 15 10 12 -5Z',cloth,ink,1.3);
 p('M-10 -2 Q-11 9 -14 15 L-9 13 -6 3 -7 15 -2 14 0 7 5 15 3 6 9 14 7 2Z','#0c0d11a0');
 p('M-14 14Q-10 10 -10 1M-7 15L-4 5M3 7L6 14M11 11L9 4',null,'#99704a',.85);c.restore();
 p('M-15 -4Q-9 -12 7 -9L14 -4 10 8Q-2 12 -11 7Z',cloth,ink);
 p('M-10 6Q0 10 10 6L10 9Q-1 13 -10 9Z','#633519','#1b1010');
 p('M-10 6Q0 10 10 6',null,'#ce8d47',.8);
 p('M-13 -7Q-6 4 9 8L12 4Q-3 0 -9 -10Z','#653b23',ink);
 for(let i=0;i<9;i++){c.save();c.translate(-10+i*2.38,-6+1.75*i-.052*i*i);c.rotate(-.7+i*.04);c.fillStyle='#261609';c.fillRect(-1.4,-2.8,2.8,5.6);c.fillStyle=grad(-1,0,1,0,'#9e5622','#ffda75','#854420');c.fillRect(-1,-2.5,2,4.2);c.fillStyle=edge;c.fillRect(-1,-2.6,2,1);c.restore()}
 p('M-12 -8Q-7 -1 8 3L13 -5 6 -13Z',cloth,ink);
 p('M-9 -7Q-4 -1 8 2M-11 -6L-15 6',null,'#bf8c52',.8);
 p('M-9 -8 Q-11 -19 -2 -21 Q7 -22 9 -13 L8 -7 1 -1 Q-4 -2 -9 -8Z',grad(-9,-18,7,-6,'#d09555','#645041','#323035','#151619','#39312b'),ink,1.5);
 p('M-8 -12Q-4 -19 -1 -20L1 -2M-7 -7Q-3 -4 1 -3L7 -8',null,'#b89a70',.82);
 p('M-8 -10Q-6 -6 -1 -4L-3 -9Z','#121215');
 }else{
 let light=off?'#75737a':green?'#94a36c':'#b86446',mid=off?'#282838':green?'#425739':'#78352b';
 p('M-13 -6Q0 -12 13 -6L10 9 -9 9Z',grad(-10,-5,8,10,light,mid,ink),ink);
 p('M-10 -6L7 9M10 -6L-7 9',null,ink,3.6);
 p('M-10 -6L7 9M10 -6L-7 9',null,off?gold:'#cbb386',2);
 for(let d of [-1,1]){c.save();c.translate(11*d,-4);c.rotate(-d*.33);c.fillStyle=off?gold:'#b12e21';c.fillRect(-2,-4,4,8);c.fillStyle=edge;c.fillRect(-2,-3,4,1.1);oval(0,2,1,1,edge);c.restore()}
 p('M-9 6H9V10H-9Z','#38231b',ink);p('M-3 6H3V10H-3Z',gold,ink,.6);
 oval(0,-11,9.5,9.5,ink);oval(0,-12,8.7,8.1,off?gold:'#b93928');oval(0,-11,8.2,7.1,grad(-6,-17,5,-4,light,mid,ink));
 p('M-7 -14Q0 -20 7 -14M-6 -7Q0 -4 6 -7',null,off?edge:'#e8ca8877',.85);
 oval(0,-14,2.2,2.2,gold);oval(0,-14,1,1,'#8d2115')
 }
 c.restore()
};