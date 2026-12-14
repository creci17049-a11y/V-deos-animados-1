// Adapted from local HyperFrames registry spring-pop (back.out) and yt-camera-move (power2.inOut).
// Original source and Apache-2.0 license in assets/hyperframes-reference. Sample only from current frame.
export const backOut=(u:number,s=1.7)=>{u=Math.max(0,Math.min(1,u));const v=u-1;return 1+(s+1)*v*v*v+s*v*v};
export const cubicInOut=(u:number)=>{u=Math.max(0,Math.min(1,u));return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2};
