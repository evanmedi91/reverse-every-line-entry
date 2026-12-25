with(require('fs'))writeSync(1,`${readFileSync(0)}`.replace(/.*/g,l=>[...l].reverse().join``))
//r