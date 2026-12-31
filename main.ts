import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let e=process.env,i=e.MAKEFUN_INPUT_DIR,o=e.MAKEFUN_OUTPUT_DIR
for(let f of R(i))W(o+'/'+f.slice(0,-2)+'out',(F(i+'/'+f).map(b=>b^32*((b|32)-97>>>0<26))+'').replace(/\n*$/,'\n'))