let i='';process.stdin.setEncoding('utf8');process.stdin.on('data',c=>i+=c);process.stdin.on('end',()=>{i=i.replace(/(.)(.)/gu,'$2$1');process.stdout.write(i.endsWith('\n')?i:i+'\n')})
