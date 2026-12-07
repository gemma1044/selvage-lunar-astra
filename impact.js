import * as T from 'three';
// Short-lived fibres ejected around the pin's contact point.
export function scatter(scene,point,fx){let pts=[];for(let i=0;i<9;i++){let d=new T.Vector3(Math.random()-.5,Math.random()-.36,Math.random()-.5).normalize();pts.push(point.clone().addScaledVector(d,.024),point.clone().addScaledVector(d,.06+Math.random()*.09))}let o=new T.LineSegments(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0xffbe77}));scene.add(o);fx.push({o,life:.17})}
