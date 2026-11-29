export function containRect(srcWidth,srcHeight,dstWidth,dstHeight){
 if(![srcWidth,srcHeight,dstWidth,dstHeight].every(v=>Number.isFinite(v)&&v>0))return null;
 const s=Math.min(dstWidth/srcWidth,dstHeight/srcHeight),width=srcWidth*s,height=srcHeight*s;
 return {x:(dstWidth-width)/2,y:(dstHeight-height)/2,width,height};
}
