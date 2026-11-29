/* Seven-segment readout, drawn as SVG markup (the flow step counter and the brand widgets). */
var SEGS = { '0':'abcdef','1':'bc','2':'abged','3':'abgcd','4':'fgbc','5':'afgcd','6':'afgedc','7':'abc','8':'abcdefg','9':'abcdfg','-':'g',' ':'' };
var GEO = { a:'2,0 10,0 9,2 3,2', b:'10,1 12,2 12,10 10,9 10,3', c:'10,12 12,11.5 12,20 10,21 10,13', d:'3,20 9,20 10,22 2,22', e:'0,11.5 2,12 2,19 0,20', f:'0,2 2,1 2,9 0,10', g:'2,10 10,10 10,12 2,12' };
export function seg7(str) {
  var x = 0, out = '';
  for (var i = 0; i < str.length; i++) {
    var ch = str[i];
    if (ch === '/') { out += '<path d="M' + (x + 7) + ' 1 L' + (x + 1) + ' 21" style="stroke:var(--led)" stroke-width="1.6"/>'; x += 10; continue; }
    var on = SEGS[ch] || '';
    for (var k in GEO) out += '<polygon transform="translate(' + x + ' 0) skewX(-6) translate(2 0)" points="' + GEO[k] + '" style="fill:' + (on.indexOf(k) > -1 ? 'var(--led)' : '#2B2B29') + '"/>';
    x += 16;
  }
  return '<svg viewBox="-1 0 ' + (x + 2) + ' 22" style="width:' + ((x + 2) * 22 / 22) + 'px">' + out + '</svg>';
}
