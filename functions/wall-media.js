// Картинки для стены. Принимаем только JPEG, PNG и GIF: разбираем файл по блокам, проверяем размеры и собираем заново
// без служебных данных (EXIF, геометка, комментарии, текстовые блоки) и без хвоста после конца файла.
const MAXW=1600;
function jpeg(b){
  if(b.length<200||b[0]!==0xFF||b[1]!==0xD8)return null;
  const parts=[b.subarray(0,2)];let i=2,w=0,h=0,scan=false;
  while(i<b.length-1){
    if(b[i]!==0xFF)return null;
    const m=b[i+1];
    if(m===0xFF){i++;continue;}
    if(m===0xD9){if(!scan||!w)return null;parts.push(Buffer.from([0xFF,0xD9]));return {buf:Buffer.concat(parts),w,h,mime:'image/jpeg'};}
    if(m===0xD8||m===0x00||(m>=0xD0&&m<=0xD7))return null;
    if(i+4>b.length)return null;
    const len=b.readUInt16BE(i+2);if(len<2||i+2+len>b.length)return null;
    const seg=b.subarray(i,i+2+len);
    if(m===0xC0||m===0xC1||m===0xC2){h=b.readUInt16BE(i+5);w=b.readUInt16BE(i+7);const c=b[i+9];if(w<40||h<40||w>MAXW||h>MAXW||(c!==1&&c!==3))return null;parts.push(seg);}
    else if(m===0xDB||m===0xC4||m===0xDD)parts.push(seg);
    else if(m===0xDA){
      if(!w)return null;scan=true;let j=i+2+len;
      while(j<b.length-1&&!(b[j]===0xFF&&b[j+1]!==0x00&&!(b[j+1]>=0xD0&&b[j+1]<=0xD7)&&b[j+1]!==0xFF))j++;
      if(j>=b.length-1)return null;
      parts.push(b.subarray(i,j));i=j;continue;
    }
    else if(!((m>=0xE0&&m<=0xEF)||m===0xFE))return null;
    i+=2+len;
  }
  return null;
}
const PSIG=Buffer.from([0x89,0x50,0x4E,0x47,0x0D,0x0A,0x1A,0x0A]);
function png(b){
  if(b.length<60||!b.subarray(0,8).equals(PSIG))return null;
  const parts=[PSIG];let i=8,w=0,h=0,dat=false;
  while(i+12<=b.length){
    const len=b.readUInt32BE(i),t=b.toString('latin1',i+4,i+8);if(len>b.length||i+12+len>b.length)return null;
    const seg=b.subarray(i,i+12+len);
    if(t==='IHDR'){if(w||len!==13)return null;w=b.readUInt32BE(i+8);h=b.readUInt32BE(i+12);if(w<40||h<40||w>MAXW||h>MAXW)return null;parts.push(seg);}
    else if(!w)return null;
    else if(t==='PLTE'||t==='tRNS')parts.push(seg);
    else if(t==='IDAT'){dat=true;parts.push(seg);}
    else if(t==='IEND'){if(!dat)return null;parts.push(seg);return {buf:Buffer.concat(parts),w,h,mime:'image/png'};}
    else if(t.charCodeAt(0)<97)return null;
    i+=12+len;
  }
  return null;
}
function gif(b){
  const s=b.toString('latin1',0,6);if(b.length<40||(s!=='GIF89a'&&s!=='GIF87a'))return null;
  const w=b.readUInt16LE(6),h=b.readUInt16LE(8),f=b[10];if(w<40||h<40||w>1000||h>1000)return null;
  let i=13+((f&0x80)?3*(2<<(f&7)):0),n=0;if(i>=b.length)return null;
  const parts=[Buffer.from('GIF89a'),b.subarray(6,i)];
  const skip=p=>{while(p<b.length&&b[p]!==0)p+=b[p]+1;return p<b.length?p+1:-1;};
  while(i<b.length){
    const c=b[i];
    if(c===0x3B){if(!n)return null;parts.push(Buffer.from([0x3B]));return {buf:Buffer.concat(parts),w,h,mime:'image/gif',frames:n};}
    if(c===0x21){const l=b[i+1],e=skip(i+2);if(e<0)return null;
      if(l===0xF9)parts.push(b.subarray(i,e));
      else if(l===0xFF&&b.toString('latin1',i+3,i+14)==='NETSCAPE2.0'&&e-i<=19)parts.push(b.subarray(i,e));
      i=e;continue;}
    if(c===0x2C){if(i+11>b.length)return null;const g=b[i+9];let p=i+10+((g&0x80)?3*(2<<(g&7)):0);
      if(b.readUInt16LE(i+1)+b.readUInt16LE(i+5)>w||b.readUInt16LE(i+3)+b.readUInt16LE(i+7)>h)return null;
      if(p+1>=b.length)return null;const e=skip(p+1);if(e<0||++n>300)return null;parts.push(b.subarray(i,e));i=e;continue;}
    return null;
  }
  return null;
}
module.exports.cleanMedia=b=>{if(!Buffer.isBuffer(b))return null;try{return jpeg(b)||png(b)||gif(b);}catch(e){return null;}};
