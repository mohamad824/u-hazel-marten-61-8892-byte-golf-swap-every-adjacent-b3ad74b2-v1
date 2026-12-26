const i=require('fs').readFileSync(0,'utf8');console.log(i.replace(/\n$/,'').split('\n').map(x=>x.replace(/(.)(.)/gu,'$2$1')).join('\n'))
